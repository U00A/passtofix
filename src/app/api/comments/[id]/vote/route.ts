import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const voteSchema = z.object({
  type: z.enum(["UPVOTE", "DOWNVOTE", "REMOVE"]),
});

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    const { id: commentId } = await params;

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validation = voteSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: "Invalid vote type" }, { status: 400 });
    }

    const { type } = validation.data;
    const userId = session.user.id;

    // Check if comment exists
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!comment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    // Handle Vote
    // 1. Check existing vote
    const existingVote = await prisma.vote.findUnique({
      where: {
        userId_commentId: {
          userId,
          commentId,
        },
      },
    });

    if (type === "REMOVE") {
      if (existingVote) {
        await prisma.vote.delete({
          where: { id: existingVote.id },
        });
      }
    } else {
      const value = type === "UPVOTE" ? 1 : -1;

      if (existingVote) {
        if (existingVote.value !== value) {
          await prisma.vote.update({
            where: { id: existingVote.id },
            data: { value },
          });
        }
      } else {
        await prisma.vote.create({
          data: {
            value,
            userId,
            commentId,
          },
        });
      }
    }

    // Recalculate Comment Score (Optional: Optimistic UI handles it, but good to have)
    // We can stick to client optimistic updates.

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error voting on comment:", error);
    return NextResponse.json(
      { error: "Failed to vote" },
      { status: 500 }
    );
  }
}
