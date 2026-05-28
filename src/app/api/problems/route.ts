import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { logActivity } from "@/lib/activity-logger";

// GET /api/problems - List problems with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const authorId = searchParams.get("authorId"); // NEW
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    const skip = (page - 1) * limit;

    // Build where clause
    const where: Record<string, unknown> = {};
    
    if (category) {
      where.categoryId = category;
    }
    
    if (status) {
      where.status = status;
    }
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
      ];
    }

    if (authorId) {
      where.authorId = authorId;
    }

    // Get problems
    const [problems, total] = await Promise.all([
      prisma.problem.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          author: {
            select: {
              id: true,
              username: true,
              name: true,
              image: true,
              reputationPoints: true,
            },
          },
          category: true,
          tags: {
            include: {
              tag: true,
            },
          },
          _count: {
            select: {
              comments: true,
              votes: true,
            },
          },
        },
      }),
      prisma.problem.count({ where }),
    ]);

    return NextResponse.json({
      problems,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching problems:", error);
    return NextResponse.json(
      { error: "Failed to fetch problems" },
      { status: 500 }
    );
  }
}

// POST /api/problems - Create a new problem
const createProblemSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  categoryId: z.string().min(1, "Category is required"),
  imageUrl: z.string().optional(),
  tags: z.array(z.string()).optional(),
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
    
    const validation = createProblemSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { title, content, categoryId, tags, imageUrl } = validation.data;

    // Generate slug
    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    
    let slug = baseSlug;
    let counter = 1;
    while (await prisma.problem.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    // Create problem (no excerpt field in schema - content is used directly)
    const problem = await prisma.problem.create({
      data: {
        title,
        slug,
        content,
        authorId: session.user.id,
        categoryId,
        images: imageUrl ? {
          create: { url: imageUrl, order: 0 }
        } : undefined,
        tags: tags ? {
          create: tags.map(tagName => ({
            tag: {
              connectOrCreate: {
                where: { name: tagName.toLowerCase() },
                create: { 
                  name: tagName.toLowerCase(),
                  slug: tagName.toLowerCase().replace(/\s+/g, "-"),
                },
              },
            },
          })),
        } : undefined,
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            name: true,
          },
        },
        category: true,
        tags: {
          include: {
            tag: true,
          },
        },
      },
    });

    // Asynchronously generate semantic meaning to power the Smart Feed algorithm
    try {
      const { default: EmbeddingEngine } = await import("@/lib/ai/embedding-engine");
      const textToEmbed = `${title}. ${content} ${tags ? tags.join(" ") : ""}`;
      
      const vector = await EmbeddingEngine.generateEmbedding(textToEmbed);
      
      // Store the resulting mathematical vector in the database via raw SQL (unsupported pgvector)
      const vectorString = `[${vector.join(',')}]`;
      await prisma.$executeRaw`UPDATE "Problem" SET embedding = ${vectorString}::vector WHERE id = ${problem.id}`;
    } catch (aiError) {
      console.error("[AI Engine] Failed to generate semantic vector:", aiError);
    }

    // Log the activity
    await logActivity({
      userId: session.user.id,
      type: 'POSTED_PROBLEM',
      targetId: problem.id,
      metadata: {
        title: problem.title,
        slug: problem.slug,
      },
    });

    return NextResponse.json(problem, { status: 201 });
  } catch (error) {
    console.error("Error creating problem:", error);
    return NextResponse.json(
      { error: "Failed to create problem" },
      { status: 500 }
    );
  }
}
