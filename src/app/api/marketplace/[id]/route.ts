import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const updateListingSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  description: z.string().min(1, "Description is required").optional(),
  price: z.number().positive("Price must be positive").optional(),
  negotiable: z.boolean().optional(),
  condition: z.enum(["NEW", "LIKE_NEW", "GOOD", "FAIR", "FOR_PARTS"]).optional(),
  categoryId: z.string().min(1, "Category is required").optional(),
  brand: z.string().optional(),
  modelNumber: z.string().optional(),
  wilayaId: z.number().min(1, "Wilaya is required").optional(),
  localPickup: z.boolean().optional(),
  shippingAvailable: z.boolean().optional(),
  shippingCost: z.number().optional(),
  images: z.array(z.string()).optional(),
  // Inventory
  sku: z.string().nullable().optional(),
  barcode: z.string().nullable().optional(),
  stockQuantity: z.number().optional(),
  lowStockThreshold: z.number().optional(),
  trackInventory: z.boolean().optional(),
  stockStatus: z.string().optional(),
});

// GET /api/marketplace/[id] - Get a single item
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const item = await prisma.marketplaceItem.findUnique({
      where: { id },
      include: {
        seller: {
          select: {
            id: true,
            username: true,
            name: true,
            image: true,
            phone: true,
            createdAt: true,
            _count: {
              select: {
                marketplaceItems: true,
              },
            },
          },
        },
        category: true,
        wilaya: true,
        images: {
          orderBy: { order: "asc" },
        },
      },
    });

    if (!item) {
      return NextResponse.json(
        { error: "Item not found" },
        { status: 404 }
      );
    }

    // Increment view count
    await prisma.marketplaceItem.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error("Error fetching item:", error);
    return NextResponse.json(
      { error: "Failed to fetch item" },
      { status: 500 }
    );
  }
}

// PATCH /api/marketplace/[id] - Update an item
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();

    const validation = updateListingSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }
    const data = validation.data;

    // Check ownership
    const item = await prisma.marketplaceItem.findUnique({
      where: { id },
      select: { sellerId: true },
    });

    if (!item) {
      return NextResponse.json(
        { error: "Item not found" },
        { status: 404 }
      );
    }

    if (item.sellerId !== session.user.id) {
      return NextResponse.json(
        { error: "You can only edit your own listings" },
        { status: 403 }
      );
    }

    // Prepare update data
    const updateData: any = {
      updatedAt: new Date(),
    };
    if (data.title !== undefined) updateData.title = data.title;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.price !== undefined) updateData.price = data.price;
    if (data.negotiable !== undefined) updateData.negotiable = data.negotiable;
    if (data.condition !== undefined) updateData.condition = data.condition;
    if (data.categoryId !== undefined) updateData.categoryId = data.categoryId;
    if (data.brand !== undefined) updateData.brand = data.brand;
    if (data.modelNumber !== undefined) updateData.modelNumber = data.modelNumber;
    if (data.wilayaId !== undefined) updateData.wilayaId = data.wilayaId;
    if (data.localPickup !== undefined) updateData.localPickup = data.localPickup;
    if (data.shippingAvailable !== undefined) updateData.shippingAvailable = data.shippingAvailable;
    if (data.shippingCost !== undefined) updateData.shippingCost = data.shippingCost;
    if (data.sku !== undefined) updateData.sku = data.sku;
    if (data.barcode !== undefined) updateData.barcode = data.barcode;
    if (data.stockQuantity !== undefined) updateData.stockQuantity = data.stockQuantity;
    if (data.lowStockThreshold !== undefined) updateData.lowStockThreshold = data.lowStockThreshold;
    if (data.trackInventory !== undefined) updateData.trackInventory = data.trackInventory;
    if (data.stockStatus !== undefined) updateData.stockStatus = data.stockStatus;

    if (data.images !== undefined) {
      // First delete old images
      await prisma.marketplaceImage.deleteMany({
        where: { itemId: id }
      });
      // Then set up creation of new ones
      updateData.images = {
        create: data.images.map((url: string, index: number) => ({
          url,
          order: index,
        })),
      };
    }

    const updated = await prisma.marketplaceItem.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating item:", error);
    return NextResponse.json(
      { error: "Failed to update item" },
      { status: 500 }
    );
  }
}

// DELETE /api/marketplace/[id] - Delete an item
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const item = await prisma.marketplaceItem.findUnique({
      where: { id },
      select: { sellerId: true },
    });

    if (!item) {
      return NextResponse.json(
        { error: "Item not found" },
        { status: 404 }
      );
    }

    if (item.sellerId !== session.user.id) {
      return NextResponse.json(
        { error: "You can only delete your own listings" },
        { status: 403 }
      );
    }

    await prisma.marketplaceItem.delete({ where: { id } });

    return NextResponse.json({ message: "Item deleted" });
  } catch (error) {
    console.error("Error deleting item:", error);
    return NextResponse.json(
      { error: "Failed to delete item" },
      { status: 500 }
    );
  }
}
