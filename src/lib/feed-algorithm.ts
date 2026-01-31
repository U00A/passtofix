import { differenceInYears } from 'date-fns';
import prisma from "@/lib/prisma";

export type AgeGroup = 'GEN_Z' | 'MILLENNIAL' | 'GEN_X' | 'BOOMER' | 'UNKNOWN';

export interface Problem {
  id: string;
  title: string;
  description: string;
  category: { name: string };
  author: { name: string; image?: string };
  createdAt: Date;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  price: number;
  images: string[];
  category: string;
  condition: string;
}

export type FeedItemType = 
  | { type: 'PROBLEM'; data: Problem }
  | { type: 'MARKETPLACE'; data: MarketplaceItem };

export function calculateUserAgeGroup(birthDate: Date | string): AgeGroup {
  const date = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
  const age = differenceInYears(new Date(), date);

  if (age < 27) return 'GEN_Z'; // approx 1997-2012
  if (age < 43) return 'MILLENNIAL'; // approx 1981-1996
  if (age < 59) return 'GEN_X'; // approx 1965-1980
  return 'BOOMER'; // 1964 and older
}

export async function getSmartFeed(userId: string | undefined, limit: number = 20, page: number = 1): Promise<FeedItemType[]> {
  const skip = (page - 1) * limit;

  // 1. Get User Interests
  let interests: string[] = [];
  let ageGroup: AgeGroup = 'UNKNOWN';

  if (userId) {
      const user = await prisma.user.findUnique({
          where: { id: userId },
          select: { interests: true, birthDate: true }
      });
      if (user) {
          interests = user.interests || [];
          ageGroup = user.birthDate ? calculateUserAgeGroup(user.birthDate) : 'UNKNOWN';
      }
  }

  // 2. Fetch Relevant Problems
  // Strategies:
  // A. Match Category Name with Interests
  // B. Simple Heuristics for Age Group if no interests
  // C. Recent fallback
  const whereProblem = interests.length > 0 ? {
      OR: [
          { category: { name: { in: interests } } },
          { title: { contains: ageGroup === 'GEN_Z' ? 'Gaming' : 'Repair', mode: 'insensitive' as const } }
      ]
  } : {};

  const problems = await prisma.problem.findMany({
    where: whereProblem,
    take: limit,
    skip: skip,
    orderBy: { createdAt: 'desc' },
    include: {
        category: true,
        author: {
            select: { name: true, image: true }
        }
    }
  });

  // Fallback if not enough relevant problems (fill with general recent)
  if (problems.length < limit / 2) {
      const recentProblems = await prisma.problem.findMany({
          take: limit - problems.length,
          skip: skip, // Might duplicate if careful, but simple for now
          orderBy: { createdAt: 'desc' },
          where: { id: { notIn: problems.map(p => p.id) } }, // Avoid dupes
          include: {
              category: true,
              author: { select: { name: true, image: true } }
          }
      });
      problems.push(...recentProblems);
  }

  // 3. Fetch Marketplace Items
  const items = await prisma.marketplaceItem.findMany({
    where: { 
        status: 'ACTIVE',
        OR: interests.length > 0 ? [
            { category: { name: { in: interests } } }
        ] : undefined
    },
    take: Math.ceil(limit / 2), // Fetch enough for 2:1 ratio
    skip: Math.floor(skip / 2),
    orderBy: { createdAt: 'desc' },
    include: {
        category: true,
        images: { take: 1, orderBy: { order: 'asc' } }
    }
  });

  // Fill items if needed
  if (items.length < Math.ceil(limit/2)) {
      const generalItems = await prisma.marketplaceItem.findMany({
          where: { 
              status: 'ACTIVE',
              id: { notIn: items.map(i => i.id) }
          },
          take: Math.ceil(limit/2) - items.length,
          orderBy: { createdAt: 'desc' },
          include: {
              category: true,
              images: { take: 1, orderBy: { order: 'asc' } }
          }
      });
      items.push(...generalItems);
  }

  // 4. Interleave
  const feed: FeedItemType[] = [];
  let pIndex = 0;
  let mIndex = 0;

  while (pIndex < problems.length || mIndex < items.length) {
      // Add 2 Problems
      for (let i = 0; i < 2 && pIndex < problems.length; i++) {
          const p = problems[pIndex++];
          feed.push({ 
              type: 'PROBLEM', 
              data: {
                  id: p.id,
                  title: p.title,
                  description: p.content.substring(0, 150),
                  category: { name: p.category.name },
                  author: { name: p.author.name || 'Anonymous', image: p.author.image || undefined },
                  createdAt: p.createdAt
              }
          });
      }
      
      // Add 1 Item
      if (mIndex < items.length) {
          const m = items[mIndex++];
          feed.push({
              type: 'MARKETPLACE',
              data: {
                  id: m.id,
                  title: m.title,
                  price: m.price,
                  images: m.images.map(img => img.url),
                  category: m.category.name,
                  condition: m.condition
              }
          });
      }
  }

  return feed;
}
