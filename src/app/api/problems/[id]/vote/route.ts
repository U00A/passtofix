import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const voteSchema = z.object({
  type: z.enum(["upvote", "downvote"]),
});

// POST /api/problems/[id]/vote - Vote on a problem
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

    const validation = voteSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid vote type" },
        { status: 400 }
      );
    }

    const voteType = validation.data.type;
    const isUpvote = voteType === "upvote";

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

    // Check for existing vote
    const existingVote = await prisma.vote.findUnique({
      where: {
        userId_problemId: {
          problemId,
          userId: session.user.id,
        },
      },
    });

    const voteValue = isUpvote ? 1 : -1;

    if (existingVote) {
      if (existingVote.value === voteValue) {
        // Remove vote if same type
        await prisma.vote.delete({
          where: { id: existingVote.id },
        });
        
        return NextResponse.json({ action: "removed", type: voteType });
      } else {
        // Change vote type
        await prisma.vote.update({
          where: { id: existingVote.id },
          data: { value: voteValue },
        });
        
        return NextResponse.json({ action: "changed", type: voteType });
      }
    }

    // Create new vote
    await prisma.vote.create({
      data: {
        problemId,
        userId: session.user.id,
        value: voteValue,
      },
    });

    return NextResponse.json({ action: "created", type: voteType });
  } catch (error) {
    console.error("Error voting:", error);
    return NextResponse.json(
      { error: "Failed to vote" },
      { status: 500 }
    );
  }
}
