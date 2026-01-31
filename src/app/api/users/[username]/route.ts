import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/users/[username] - Get user profile
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await params;

    const user = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        name: true,
        image: true,
        bio: true,
        reputationPoints: true,
        level: true,
        createdAt: true,
        wilaya: {
          select: {
            name: true,
          },
        },
        _count: {
          select: {
            problems: true,
            comments: true,
            marketplaceItems: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Get additional stats - use comments as answers
    const helpfulVotes = await prisma.vote.count({
      where: {
        comment: {
          authorId: user.id,
        },
        value: 1,
      },
    });

    return NextResponse.json({
      ...user,
      stats: {
        problems: user._count.problems,
        answers: user._count.comments,
        helpfulVotes: helpfulVotes,
        listings: user._count.marketplaceItems,
      },
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json(
      { error: "Failed to fetch user" },
      { status: 500 }
    );
  }
}
