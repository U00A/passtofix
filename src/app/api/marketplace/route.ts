import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { logActivity } from "@/lib/activity-logger";

// GET /api/marketplace - List marketplace items
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const category = searchParams.get("category");
    const condition = searchParams.get("condition");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const wilaya = searchParams.get("wilaya");
    const search = searchParams.get("search");
    const sellerId = searchParams.get("sellerId"); // NEW
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    const skip = (page - 1) * limit;

    // Build where clause
    const where: Record<string, unknown> = {
      // status: "ACTIVE", // Removed default ACTIVE filter to allow seeing other statuses if filtered by seller
    };
    
    // Only default to ACTIVE if not viewing specific seller's items (or if explicit status param added later)
    if (!sellerId) {
       where.status = "ACTIVE";
    }

    if (sellerId) {
      where.sellerId = sellerId;
    }
    
    if (category) {
      where.categoryId = category;
    }
    
    if (condition) {
      where.condition = condition;
    }
    
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) (where.price as Record<string, number>).gte = parseInt(minPrice);
      if (maxPrice) (where.price as Record<string, number>).lte = parseInt(maxPrice);
    }
    
    if (wilaya) {
      where.wilayaId = parseInt(wilaya);
    }
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const [items, total] = await Promise.all([
      prisma.marketplaceItem.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          seller: {
            select: {
              id: true,
              username: true,
              name: true,
              image: true,
            },
          },
          category: true,
          wilaya: true,
          images: {
            take: 1,
            orderBy: { order: "asc" },
          },
        },
      }),
      prisma.marketplaceItem.count({ where }),
    ]);

    return NextResponse.json({
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching marketplace items:", error);
    return NextResponse.json(
      { error: "Failed to fetch items" },
      { status: 500 }
    );
  }
}

// POST /api/marketplace - Create a listing
const createListingSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().positive("Price must be positive"),
  negotiable: z.boolean().optional().default(true),
  condition: z.enum(["NEW", "LIKE_NEW", "GOOD", "FAIR", "FOR_PARTS"]),
  categoryId: z.string().min(1, "Category is required"),
  brand: z.string().optional(),
  modelNumber: z.string().optional(),
  wilayaId: z.number().min(1, "Wilaya is required"),
  localPickup: z.boolean().optional().default(true),
  shippingAvailable: z.boolean().optional().default(false),
  shippingCost: z.number().optional(),
  images: z.array(z.string()).optional().default([]),
  // Inventory
  sku: z.string().nullable().optional(),
  barcode: z.string().nullable().optional(),
  stockQuantity: z.number().default(1),
  lowStockThreshold: z.number().default(5),
  trackInventory: z.boolean().default(false),
  stockStatus: z.string().default("in_stock"),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    const validation = createListingSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Generate slug
    const baseSlug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    
    let slug = baseSlug;
    let counter = 1;
    while (await prisma.marketplaceItem.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const item = await prisma.marketplaceItem.create({
      data: {
        title: data.title,
        slug,
        description: data.description,
        price: data.price,
        negotiable: data.negotiable,
        condition: data.condition,
        categoryId: data.categoryId,
        brand: data.brand,
        modelNumber: data.modelNumber,
        sellerId: session.user.id,
        wilayaId: data.wilayaId,
        localPickup: data.localPickup,
        shippingAvailable: data.shippingAvailable,
        shippingCost: data.shippingCost,
        // Inventory
        sku: data.sku,
        barcode: data.barcode,
        stockQuantity: data.stockQuantity,
        lowStockThreshold: data.lowStockThreshold,
        trackInventory: data.trackInventory,
        stockStatus: data.stockStatus,
        images: {
          create: data.images.map((url, index) => ({
            url,
            order: index,
          })),
        },
      },
      include: {
        seller: {
          select: {
            id: true,
            username: true,
            name: true,
          },
        },
        category: true,
        wilaya: true,
        images: true,
      },
    });

    // Log the activity
    await logActivity({
      userId: session.user.id,
      type: 'CREATED_LISTING',
      targetId: item.id,
      metadata: {
        title: item.title,
        slug: item.slug,
        price: item.price,
      },
    });

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error("Error creating listing:", error);
    return NextResponse.json(
      { error: "Failed to create listing" },
      { status: 500 }
    );
  }
}
