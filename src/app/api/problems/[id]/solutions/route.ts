import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { logActivity } from "@/lib/activity-logger";

// POST /api/problems/[id]/solutions - Add a solution/answer
const solutionSchema = z.object({
  content: z.string().min(1, "Answer cannot be empty"),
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

    const validation = solutionSchema.safeParse(body);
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

    const solution = await prisma.comment.create({
      data: {
        content: validation.data.content,
        problemId,
        authorId: session.user.id,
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

    // Update problem status if first answer
    if (problem.status === "OPEN") {
      await prisma.problem.update({
        where: { id: problemId },
        data: { status: "ANSWERED" },
      });
    }

    // Log the activity
    await logActivity({
      userId: session.user.id,
      type: 'POSTED_SOLUTION',
      targetId: solution.id,
      metadata: {
        problemId: problem.id,
        problemTitle: problem.title,
      },
    });

    return NextResponse.json(solution, { status: 201 });
  } catch (error) {
    console.error("Error creating solution:", error);
    return NextResponse.json(
      { error: "Failed to create solution" },
      { status: 500 }
    );
  }
}

// GET /api/problems/[id]/solutions - Get all solutions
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

    const solutions = await prisma.comment.findMany({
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
      },
    });

    return NextResponse.json(solutions);
  } catch (error) {
    console.error("Error fetching solutions:", error);
    return NextResponse.json(
      { error: "Failed to fetch solutions" },
      { status: 500 }
    );
  }
}
