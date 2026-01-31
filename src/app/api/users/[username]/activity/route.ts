import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

interface Activity {
  id: string;
  title: string;
  content?: string;
  createdAt: Date;
  type: "question" | "answer" | "listing";
  upvotes?: number;
  isAccepted?: boolean;
  problemId?: string;
  price?: number;
  status?: string;
}

// GET /api/users/[username]/activity - Get user activity
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await params;
    const { searchParams } = new URL(request.url);
    
    const type = searchParams.get("type") || "all";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    const user = await prisma.user.findUnique({
      where: { username },
      select: { id: true },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const activities: Activity[] = [];

    // Get problems/questions
    if (type === "all" || type === "questions") {
      const problems = await prisma.problem.findMany({
        where: { authorId: user.id },
        skip: type === "questions" ? skip : 0,
        take: type === "questions" ? limit : 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          content: true,
          viewCount: true,
          createdAt: true,
        },
      });
      
      activities.push(...problems.map(p => ({
        id: p.id,
        title: p.title,
        content: p.content.substring(0, 200),
        upvotes: p.viewCount,
        createdAt: p.createdAt,
        type: "question" as const,
      })));
    }

    // Get answers (using comments instead of non-existent Solution model)
    if (type === "all" || type === "answers") {
      const comments = await prisma.comment.findMany({
        where: { authorId: user.id },
        skip: type === "answers" ? skip : 0,
        take: type === "answers" ? limit : 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          content: true,
          createdAt: true,
          problem: {
            select: {
              id: true,
              title: true,
            },
          },
        },
      });
      
      activities.push(...comments.map(c => ({
        id: c.id,
        title: c.problem?.title || "Comment",
        content: c.content.substring(0, 200),
        createdAt: c.createdAt,
        problemId: c.problem?.id,
        type: "answer" as const,
      })));
    }

    // Get listings
    if (type === "all" || type === "listings") {
      const listings = await prisma.marketplaceItem.findMany({
        where: { sellerId: user.id },
        skip: type === "listings" ? skip : 0,
        take: type === "listings" ? limit : 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          price: true,
          status: true,
          createdAt: true,
        },
      });
      
      activities.push(...listings.map(l => ({
        id: l.id,
        title: l.title,
        price: l.price,
        status: l.status,
        createdAt: l.createdAt,
        type: "listing" as const,
      })));
    }

    // Sort by date if getting all types
    if (type === "all") {
      activities.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return NextResponse.json({
      activities: type === "all" ? activities.slice(0, limit) : activities,
      pagination: {
        page,
        limit,
      },
    });
  } catch (error) {
    console.error("Error fetching activity:", error);
    return NextResponse.json(
      { error: "Failed to fetch activity" },
      { status: 500 }
    );
  }
}
