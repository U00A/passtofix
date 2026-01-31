"use server";

import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

export interface UserFeedStats {
  posts: number;
  helped: number;
  karma: number;
}

export interface TrendingTag {
  name: string;
  count: number;
}

export interface SuggestedUser {
  id: string;
  name: string;
  image: string | null;
  expertise: string | null;
  solutionCount: number;
}

export async function getUserFeedStats(): Promise<UserFeedStats | null> {
  const session = await auth();
  if (!session?.user?.id) return null;

  const userId = session.user.id;

  try {
    const [problemsCount, solutionsCount, totalVotes] = await Promise.all([
      // Count user's problems
      prisma.problem.count({ where: { authorId: userId } }),
      // Count problems where user's comment is the solution
      prisma.problem.count({ 
        where: { 
          solution: {
            authorId: userId
          }
        } 
      }),
      // Calculate karma from upvotes on user's content
      prisma.vote.count({
        where: {
          value: 1, // 1 = upvote
          OR: [
            { problem: { authorId: userId } },
            { comment: { authorId: userId } },
          ]
        }
      }),
    ]);

    return {
      posts: problemsCount,
      helped: solutionsCount,
      karma: totalVotes,
    };
  } catch (error) {
    console.error("Failed to get user feed stats:", error);
    return { posts: 0, helped: 0, karma: 0 };
  }
}

export async function getTrendingTags(limit = 8): Promise<TrendingTag[]> {
  try {
    const tags = await prisma.tag.findMany({
      take: limit,
      orderBy: {
        usageCount: 'desc'
      },
      select: {
        name: true,
        usageCount: true,
      }
    });

    return tags.map(tag => ({
      name: tag.name,
      count: tag.usageCount,
    }));
  } catch (error) {
    console.error("Failed to get trending tags:", error);
    return [];
  }
}

export async function getSuggestedExperts(limit = 5): Promise<SuggestedUser[]> {
  const session = await auth();
  const currentUserId = session?.user?.id;

  try {
    // Find users who have provided solutions to problems
    const usersWithSolutions = await prisma.user.findMany({
      where: {
        id: { not: currentUserId || undefined },
        comments: {
          some: {
            solutionFor: { isNot: null }
          }
        }
      },
      take: limit,
      select: {
        id: true,
        name: true,
        image: true,
        expertProfile: {
          select: {
            specializations: true,
          }
        },
        _count: {
          select: {
            comments: true
          }
        }
      }
    });

    // Get solution counts separately (more accurate)
    const expertsWithCounts = await Promise.all(
      usersWithSolutions.map(async (user) => {
        const solutionCount = await prisma.problem.count({
          where: {
            solution: {
              authorId: user.id
            }
          }
        });
        return {
          ...user,
          solutionCount
        };
      })
    );

    // Sort by solution count
    expertsWithCounts.sort((a, b) => b.solutionCount - a.solutionCount);

    return expertsWithCounts.map(user => ({
      id: user.id,
      name: user.name || "Expert",
      image: user.image,
      expertise: user.expertProfile?.specializations?.[0] || "Electronics Expert",
      solutionCount: user.solutionCount,
    }));
  } catch (error) {
    console.error("Failed to get suggested experts:", error);
    return [];
  }
}

export async function getTrendingProblems(limit = 5) {
  try {
    const problems = await prisma.problem.findMany({
      where: {
        status: { in: ['OPEN', 'ANSWERED'] },
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
        }
      },
      take: limit,
      orderBy: [
        { viewCount: 'desc' },
      ],
      select: {
        id: true,
        title: true,
        viewCount: true,
        _count: {
          select: { votes: true, comments: true }
        }
      }
    });

    return problems;
  } catch (error) {
    console.error("Failed to get trending problems:", error);
    return [];
  }
}

export async function getTopContributors(limit = 5) {
  try {
    // Get users with most accepted solutions
    const users = await prisma.user.findMany({
      where: {
        comments: {
          some: {
            solutionFor: { isNot: null }
          }
        }
      },
      take: limit * 2, // Get more to filter
      select: {
        id: true,
        name: true,
        image: true,
      }
    });

    // Get solution counts for each user
    const contributorsWithCounts = await Promise.all(
      users.map(async (user) => {
        const solutionCount = await prisma.problem.count({
          where: {
            solution: {
              authorId: user.id
            }
          }
        });
        return {
          id: user.id,
          name: user.name || "Contributor",
          image: user.image,
          solutionCount,
        };
      })
    );

    // Sort by solution count and take top N
    contributorsWithCounts.sort((a, b) => b.solutionCount - a.solutionCount);
    
    return contributorsWithCounts.slice(0, limit);
  } catch (error) {
    console.error("Failed to get top contributors:", error);
    return [];
  }
}
