import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { z } from "zod";

const profileUpdateSchema = z.object({
  name: z.string().min(2).optional(),
  username: z.string().min(3).optional(),
  phone: z.string().optional(),
  wilayaId: z.number().optional(),
  bio: z.string().optional(),
  image: z.string().url().optional(),
  profileAccentColor: z.string().optional(),
  socialLinks: z.any().optional(),
});

// GET user profile - supports both current user and public profile by ID
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("id");
    
    // If ID is provided, fetch public profile
    if (userId) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          username: true,
          bio: true,
          image: true,
          banner: true,
          wilaya: { select: { name: true } },
          reputationPoints: true,
          level: true,
          role: true,
          createdAt: true,
          // Custom Fields
          interests: true,
          isExpert: true,
          expertBio: true,
          expertYearsExp: true,
          availabilityStatus: true,
          consultationRate: true,
          avgResponseTime: true,
          socialLinks: true,
          profileAccentColor: true,
          pinnedProblemId: true,
          pinnedItemId: true,
          portfolioItems: true,
          certifications: true,
          achievements: { include: { achievement: true } },
          businessProfile: { 
            include: { 
              services: true,
              gallery: true,
              teamMembers: true,
            } 
          },
          _count: {
            select: {
              problems: true,
              comments: true,
              marketplaceItems: true,
              followers: true,
              following: true,
              consultationsAsExpert: true,
            }
          }
        },
      });

      if (!user) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        );
      }

      // Get helpful votes (likes on comments)
      const helpfulVotes = await prisma.vote.count({
        where: {
          comment: { authorId: userId },
          value: 1,
        },
      });

      // Check if current user is following
      const session = await auth();
      let isFollowing = false;
      if (session?.user?.id) {
        const follow = await prisma.follow.findUnique({
          where: {
            followerId_followingId: {
              followerId: session.user.id,
              followingId: userId
            }
          }
        });
        isFollowing = !!follow;
      }

      return NextResponse.json({
        ...user,
        stats: {
          problems: user._count.problems,
          answers: user._count.comments,
          helpfulVotes: helpfulVotes,
          listings: user._count.marketplaceItems,
          followers: user._count.followers,
          following: user._count.following,
        },
        isFollowing
      });
    }

    // Otherwise, get current user's full profile
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        username: true,
        phone: true,
        bio: true,
        image: true,
        banner: true,
        wilayaId: true,
        wilaya: { select: { name: true } },
        reputationPoints: true,
        level: true,
        role: true,
        createdAt: true,
        interests: true,
        isExpert: true,
        expertBio: true,
        expertYearsExp: true,
        availabilityStatus: true,
        consultationRate: true,
        avgResponseTime: true,
        socialLinks: true,
        profileAccentColor: true,
        pinnedProblemId: true,
        pinnedItemId: true,
        portfolioItems: true,
        certifications: true,
        achievements: { include: { achievement: true } },
        businessProfile: { 
          include: { 
            services: true,
            gallery: true,
            teamMembers: true,
          } 
        },
        _count: {
          select: {
            problems: true,
            comments: true,
            marketplaceItems: true,
            followers: true,
            following: true,
            consultationsAsExpert: true,
          }
        }
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("Failed to fetch profile:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}

// PATCH update current user's profile
export async function PATCH(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validation = profileUpdateSchema.safeParse(body);
    
    if (!validation.success) {
      // Just for logging if it fails during testing
      console.error(validation.error);
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { username, ...rest } = validation.data;

    // Check if username is taken
    if (username) {
      const existingUser = await prisma.user.findFirst({
        where: {
          username,
          id: { not: session.user.id }
        }
      });
      
      if (existingUser) {
        return NextResponse.json(
          { error: "Username is already taken" },
          { status: 409 }
        );
      }
    }

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        ...(username && { username }),
        ...rest,
      },
      select: {
        id: true,
        name: true,
        email: true,
        username: true,
        phone: true,
        bio: true,
        image: true,
        wilayaId: true,
        profileAccentColor: true,
        socialLinks: true,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error("Failed to update profile:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
