import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

// POST /api/problems/[id]/comments - Add a comment/answer
const commentSchema = z.object({
  content: z.string().min(1, "Answer cannot be empty"),
  parentId: z.string().optional(), // For replies
});

export async function POST(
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

    const { id: problemId } = await params;
    const body = await request.json();

    const validation = commentSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    // Check if problem exists
    const problem = await prisma.problem.findUnique({
      where: { id: problemId },
    });

    if (!problem) {
      return NextResponse.json(
        { error: "Problem not found" },
        { status: 404 }
      );
    }

    const comment = await prisma.comment.create({
      data: {
        content: validation.data.content,
        problemId,
        authorId: session.user.id,
        parentId: validation.data.parentId,
      },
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
      },
    });

    // Update problem status if first comment
    if (problem.status === "OPEN") {
      await prisma.problem.update({
        where: { id: problemId },
        data: { status: "ANSWERED" },
      });
    }

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error("Error creating comment:", error);
    return NextResponse.json(
      { error: "Failed to create comment" },
      { status: 500 }
    );
  }
}

// GET /api/problems/[id]/comments - Get all comments
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: problemId } = await params;
    const { searchParams } = new URL(request.url);
    const sortBy = searchParams.get("sortBy") || "votes";

    const orderBy = sortBy === "votes" 
      ? [{ voteScore: "desc" as const }]
      : [{ createdAt: searchParams.get("sortOrder") === "asc" ? "asc" as const : "desc" as const }];

    const comments = await prisma.comment.findMany({
      where: { problemId },
      orderBy,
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
        replies: {
          include: {
            author: {
              select: {
                id: true,
                username: true,
                name: true,
                image: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    return NextResponse.json(
      { error: "Failed to fetch comments" },
      { status: 500 }
    );
  }
}
