import { differenceInYears, differenceInHours } from 'date-fns';
import prisma from "@/lib/prisma";
import { Prisma } from '@prisma/client';

export type AgeGroup = 'GEN_Z' | 'MILLENNIAL' | 'GEN_X' | 'BOOMER' | 'UNKNOWN';

export interface FeedProblem {
  id: string;
  title: string;
  content: string;
  category: { name: string; id: string };
  author: { name: string | null; image?: string | null; id: string; subscriptionTier?: string | null };
  createdAt: Date;
  viewCount: number;
  _count: {
    votes: number;
    comments: number;
  };
  images?: { url: string }[];
  wilaya?: { name: string } | null;
}

export interface FeedMarketplaceItem {
  id: string;
  title: string;
  price: number;
  images: { url: string }[];
  category: { name: string; id: string };
  condition: string;
  seller: { name: string | null; image?: string | null; id: string; subscriptionTier?: string | null };
  createdAt: Date;
  viewCount: number;
  wilaya: { name: string };
  _count: {
    wishlists: number;
  };
}

export type FeedItemType = 
  | { type: 'PROBLEM'; data: FeedProblem; score: number }
  | { type: 'MARKETPLACE'; data: FeedMarketplaceItem; score: number };

export type FeedMode = 'for-you' | 'trending' | 'latest' | 'following' | 'bookmarks';

export interface FeedFilters {
  feedMode?: FeedMode;
  categories?: string[];
  wilayas?: string[];
  minPrice?: number;
  maxPrice?: number;
  contentType?: 'all' | 'problems' | 'marketplace';
  sortBy?: 'newest' | 'popular' | 'trending';
}

export function calculateUserAgeGroup(birthDate: Date | string): AgeGroup {
  const date = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
  const age = differenceInYears(new Date(), date);

  if (age < 27) return 'GEN_Z';
  if (age < 43) return 'MILLENNIAL';
  if (age < 59) return 'GEN_X';
  return 'BOOMER';
}

/**
 * Calculate engagement score based on views, votes/likes, comments
 */
function calculateEngagementScore(
  viewCount: number,
  interactionCount: number,
  commentCount: number = 0
): number {
  // Normalize scores (views worth less than interactions)
  const viewScore = Math.log(viewCount + 1) * 0.3;
  const interactionScore = Math.log(interactionCount + 1) * 0.5;
  const commentScore = Math.log(commentCount + 1) * 0.2;
  
  return viewScore + interactionScore + commentScore;
}

/**
 * Calculate recency score (newer content scores higher)
 */
function calculateRecencyScore(createdAt: Date): number {
  const hoursOld = differenceInHours(new Date(), createdAt);
  // Exponential decay: content loses 50% score every 24 hours
  return Math.exp(-hoursOld / 24);
}

/**
 * Calculate relevance score based on user interests and category match
 */
function calculateRelevanceScore(
  categoryName: string,
  userInterests: string[]
): number {
  if (userInterests.length === 0) return 0.5; // Neutral score
  
  const categoryLower = categoryName.toLowerCase();
  const isRelevant = userInterests.some(interest => {
    const interestLower = interest.toLowerCase();
    return categoryLower.includes(interestLower) ||
           interestLower.includes(categoryLower);
  });
  
  return isRelevant ? 1.0 : 0.3;
}

interface FeedPreferences {
  maxContentAge?: number;
  showProblems?: boolean;
  showMarketplace?: boolean;
  minPrice?: number;
  maxPrice?: number;
  hiddenCategories?: string[];
  recencyWeight?: number;
  popularityWeight?: number;
  relevanceWeight?: number;
}

/**
 * Enhanced smart feed algorithm with multi-factor scoring
 */
export async function getEnhancedFeed(
  userId: string | undefined,
  limit: number = 20,
  cursor?: string,
  filters?: FeedFilters
): Promise<{ items: FeedItemType[]; nextCursor?: string; hasMore: boolean }> {
  
  // 1. Get user preferences and profile
  let interests: string[] = [];
  let preferences: FeedPreferences | null = null;
  let cachedVector: string | null = null;

  if (userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { 
        interests: true, 
        birthDate: true,
        feedPreferences: true,
      }
    });
    
    if (user) {
      interests = user.interests || [];
      preferences = user.feedPreferences as unknown as FeedPreferences;

      // Fetch the searchVector separately since it's an Unsupported type
      try {
        const vectorResult = await prisma.$queryRawUnsafe<Array<{ searchVector: string | null }>>(
          `SELECT "searchVector"::text FROM "User" WHERE id = $1`,
          userId
        );
        cachedVector = vectorResult[0]?.searchVector || null;
      } catch (e) {
        console.error("[AI Engine] Failed to fetch searchVector:", e);
        cachedVector = null;
      }
    }
  }

  // ... (rest of step 2 remains same until step 5)


  // 2. Build where clauses based on filters and preferences
  const showProblems = filters?.contentType === 'all' || filters?.contentType === 'problems' || !filters?.contentType;
  const showMarketplace = filters?.contentType === 'all' || filters?.contentType === 'marketplace' || !filters?.contentType;

  const categoryFilter = filters?.categories?.length ? { categoryId: { in: filters.categories } } : {};
  const wilayaFilter = filters?.wilayas?.length ? { wilayaId: { in: filters.wilayas.map(Number) } } : {};

  // Following mode: get list of followed user IDs
  let followingIds: string[] = [];
  if (filters?.feedMode === 'following' && userId) {
    const follows = await prisma.follow.findMany({
      where: { followerId: userId },
      select: { followingId: true },
    });
    followingIds = follows.map(f => f.followingId);
  }

  // Bookmarks mode: get list of bookmarked IDs
  let bookmarkedProblemIds: string[] = [];
  let bookmarkedItemIds: string[] = [];
  if (filters?.feedMode === 'bookmarks' && userId) {
    const interactions = await prisma.feedInteraction.findMany({
      where: { userId, type: 'bookmark' },
      select: { problemId: true, itemId: true }
    });
    bookmarkedProblemIds = interactions.filter(i => i.problemId).map(i => i.problemId as string);
    bookmarkedItemIds = interactions.filter(i => i.itemId).map(i => i.itemId as string);
  }

  // Date and Category Filters (respecting preferences and feed modes)
  const maxContentAgeDate = preferences?.maxContentAge
    ? new Date(Date.now() - preferences.maxContentAge * 24 * 60 * 60 * 1000)
    : undefined;

  const dateFilter = filters?.feedMode === 'trending'
    ? { createdAt: { gte: new Date(Date.now() - 48 * 60 * 60 * 1000) } }
    : maxContentAgeDate 
      ? { createdAt: { gte: maxContentAgeDate } }
      : {};

  const hiddenCategoryFilter = preferences?.hiddenCategories?.length
    ? { categoryId: { notIn: preferences.hiddenCategories } }
    : {};

  // 3. Fetch Problems
  let problems: FeedProblem[] = [];
  if (showProblems && (preferences?.showProblems !== false)) {
    const problemWhere: Prisma.ProblemWhereInput = {
      ...dateFilter,
      ...hiddenCategoryFilter,
      ...categoryFilter,
      ...wilayaFilter,
      deletedAt: null,
      status: { in: ['OPEN', 'ANSWERED'] },
      ...(filters?.feedMode === 'following'
        ? { authorId: { in: followingIds.length > 0 ? followingIds : ['NONE'] } }
        : {}),
      ...(filters?.feedMode === 'bookmarks'
        ? { id: { in: bookmarkedProblemIds.length > 0 ? bookmarkedProblemIds : ['NONE'] } }
        : {}),
    };

    problems = await prisma.problem.findMany({
      where: problemWhere,
      take: Math.ceil(limit * 0.7), // 70% problems
      orderBy: { createdAt: 'desc' },
      include: {
        category: { select: { name: true, id: true } },
        author: { select: { name: true, image: true, id: true, subscriptionTier: true } },
        images: { take: 1, select: { url: true } },
        wilaya: { select: { name: true } },
        _count: {
          select: {
            votes: true,
            comments: true
          }
        }
      }
    });
  }

  // 4. Fetch Marketplace Items
  let items: FeedMarketplaceItem[] = [];
  if (showMarketplace && (preferences?.showMarketplace !== false)) {
    const itemWhere: Prisma.MarketplaceItemWhereInput = {
      ...dateFilter,
      ...hiddenCategoryFilter,
      ...categoryFilter,
      ...wilayaFilter,
      status: 'ACTIVE',
      deletedAt: null,
      ...(filters?.feedMode === 'following'
        ? { sellerId: { in: followingIds.length > 0 ? followingIds : ['NONE'] } }
        : {}),
      ...(filters?.feedMode === 'bookmarks'
        ? { id: { in: bookmarkedItemIds.length > 0 ? bookmarkedItemIds : ['NONE'] } }
        : {}),
    };

    // Price filter (guard against null — Prisma rejects null for gte/lte)
    if (filters?.minPrice != null) {
      itemWhere.price = { ...(itemWhere.price as Prisma.IntFilter || {}), gte: filters.minPrice };
    }
    if (filters?.maxPrice != null) {
      itemWhere.price = { ...(itemWhere.price as Prisma.IntFilter || {}), lte: filters.maxPrice };
    }

    // Apply preferences
    if (preferences?.minPrice != null) {
      itemWhere.price = { ...(itemWhere.price as Prisma.IntFilter || {}), gte: preferences.minPrice };
    }
    if (preferences?.maxPrice != null) {
      itemWhere.price = { ...(itemWhere.price as Prisma.IntFilter || {}), lte: preferences.maxPrice };
    }
    if (preferences?.hiddenCategories?.length) {
      itemWhere.categoryId = { notIn: preferences.hiddenCategories };
    }

    items = await prisma.marketplaceItem.findMany({
      where: itemWhere,
      take: Math.ceil(limit * 0.3), // 30% marketplace
      orderBy: { createdAt: 'desc' },
      include: {
        category: { select: { name: true, id: true } },
        seller: { select: { name: true, image: true, id: true, subscriptionTier: true } },
        images: { take: 1, orderBy: { order: 'asc' }, select: { url: true } },
        wilaya: { select: { name: true } },
        _count: {
          select: {
            wishlists: true
          }
        }
      }
    });
  }

  // 5. Calculate scores for each item
  const weights = {
    recency: preferences?.recencyWeight || 0.3,
    popularity: preferences?.popularityWeight || 0.3,
    relevance: preferences?.relevanceWeight || 0.4,
    aiSemantic: 0.5 // Massive boost for pure AI matching
  };

  // 🤖 AI SEMANTIC DATABASE SEARCH (The Core Update)
  // Use the user's "brain" vector (searchVector) to perform Cosmos Mathematical Search 
  const aiProblemScores = new Map<string, number>();
  const aiItemScores = new Map<string, number>();

  if (userId && (cachedVector || interests.length > 0)) {
    try {
      let vectorStr = cachedVector;

      // If no cached vector, generate one from interests (Cold Start)
      if (!vectorStr) {
        const { default: EmbeddingEngine } = await import("@/lib/ai/embedding-engine");
        const userBrainContext = `Content related to ${interests.join(', ')} and matching user preferences.`;
        const vector = await EmbeddingEngine.generateEmbedding(userBrainContext);
        vectorStr = `[${vector.join(',')}]`;
        
        // Initialize the user's vector in the background for future use
        const { initializeUserVector } = await import("./dynamic-vector");
        initializeUserVector(userId, interests).catch(err => 
          console.error("[AI Engine] Failed to initialize user vector:", err)
        );
      }

      // Find the mathematically closest Problems using pgvector `<=>` operation (Cosine distance)
      const problemMatches = await prisma.$queryRaw<Array<{ id: string, ai_score: number }>>`
        SELECT id, 1 - (embedding <=> ${vectorStr}::vector) as ai_score
        FROM "Problem"
        WHERE embedding IS NOT NULL
        ORDER BY embedding <=> ${vectorStr}::vector ASC
        LIMIT 50
      `;
      problemMatches.forEach(m => aiProblemScores.set(m.id, m.ai_score));

      // Do the same for MarketplaceItems
      const itemMatches = await prisma.$queryRaw<Array<{ id: string, ai_score: number }>>`
        SELECT id, 1 - (embedding <=> ${vectorStr}::vector) as ai_score
        FROM "MarketplaceItem"
        WHERE embedding IS NOT NULL
        ORDER BY embedding <=> ${vectorStr}::vector ASC
        LIMIT 50
      `;
      itemMatches.forEach(m => aiItemScores.set(m.id, m.ai_score));
      
      if (problemMatches.length > 0) {
        console.log(`[AI Engine] Fusing semantic vectors into feed for user ${userId}. Match score: ${problemMatches[0]?.ai_score.toFixed(4)}`);
      }
    } catch (e) {
      console.error("[AI Engine] Skipping semantic search due to error:", e);
    }
  }


  const scoredProblems: FeedItemType[] = problems.map(p => {
    const recencyScore = calculateRecencyScore(p.createdAt);
    const engagementScore = calculateEngagementScore(p.viewCount, p._count.votes, p._count.comments);
    const keywordRelevanceScore = calculateRelevanceScore(p.category.name, interests);
    
    // Add the AI Semantic Math Score!
    const semanticMathScore = aiProblemScores.get(p.id) || 0;
    
    const totalScore = 
      (recencyScore * weights.recency) +
      (engagementScore * weights.popularity) +
      (keywordRelevanceScore * weights.relevance) +
      (semanticMathScore * weights.aiSemantic);

    return {
      type: 'PROBLEM' as const,
      data: p,
      score: totalScore
    };
  });

  const scoredItems: FeedItemType[] = items.map(m => {
    const recencyScore = calculateRecencyScore(m.createdAt);
    const engagementScore = calculateEngagementScore(m.viewCount, m._count.wishlists);
    const keywordRelevanceScore = calculateRelevanceScore(m.category.name, interests);
    
    // Add the AI Semantic Math Score!
    const semanticMathScore = aiItemScores.get(m.id) || 0;
    
    const totalScore = 
      (recencyScore * weights.recency) +
      (engagementScore * weights.popularity) +
      (keywordRelevanceScore * weights.relevance) +
      (semanticMathScore * weights.aiSemantic);

    return {
      type: 'MARKETPLACE' as const,
      data: m,
      score: totalScore
    };
  });

  // 6. Combine and sort by score
  const feed = [...scoredProblems, ...scoredItems];

  // Apply sort based on feedMode or explicit sortBy
  const effectiveSortBy = filters?.feedMode === 'latest' ? 'newest' 
    : filters?.feedMode === 'trending' ? 'popular'
    : filters?.sortBy;

  if (effectiveSortBy === 'newest') {
    feed.sort((a, b) => {
      const dateA = a.data.createdAt.getTime();
      const dateB = b.data.createdAt.getTime();
      return dateB - dateA;
    });
  } else if (effectiveSortBy === 'popular') {
    feed.sort((a, b) => {
      const scoreA = a.type === 'PROBLEM' 
        ? a.data._count.votes + a.data._count.comments 
        : a.data._count.wishlists;
      const scoreB = b.type === 'PROBLEM' 
        ? b.data._count.votes + b.data._count.comments 
        : b.data._count.wishlists;
      return scoreB - scoreA;
    });
  } else {
    // Default (for-you): sort by calculated score
    feed.sort((a, b) => b.score - a.score);
  }

  // 7. Pagination
  const paginatedFeed = feed.slice(0, limit);
  const hasMore = feed.length > limit;
  const nextCursor = hasMore ? paginatedFeed[paginatedFeed.length - 1].data.id : undefined;

  return {
    items: paginatedFeed,
    nextCursor,
    hasMore
  };
}

/**
 * Get trending content (high engagement in last 24h)
 */
export async function getTrendingContent(limit: number = 10): Promise<FeedItemType[]> {
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

  // Get trending problems
  const trendingProblems = await prisma.problem.findMany({
    where: {
      createdAt: { gte: oneDayAgo },
      deletedAt: null
    },
    take: Math.ceil(limit * 0.7),
    orderBy: {
      viewCount: 'desc'
    },
    include: {
      category: { select: { name: true, id: true } },
      author: { select: { name: true, image: true, id: true, subscriptionTier: true } },
      images: { take: 1, select: { url: true } },
      wilaya: { select: { name: true } },
      _count: {
        select: {
          votes: true,
          comments: true
        }
      }
    }
  });

  // Get trending marketplace items
  const trendingItems = await prisma.marketplaceItem.findMany({
    where: {
      createdAt: { gte: oneDayAgo },
      status: 'ACTIVE',
      deletedAt: null
    },
    take: Math.ceil(limit * 0.3),
    orderBy: {
      viewCount: 'desc'
    },
    include: {
      category: { select: { name: true, id: true } },
      seller: { select: { name: true, image: true, id: true, subscriptionTier: true } },
      images: { take: 1, orderBy: { order: 'asc' }, select: { url: true } },
      wilaya: { select: { name: true } },
      _count: {
        select: {
          wishlists: true
        }
      }
    }
  });

  const feed: FeedItemType[] = [
    ...trendingProblems.map(p => ({
      type: 'PROBLEM' as const,
      data: p,
      score: p.viewCount + p._count.votes * 2 + p._count.comments
    })),
    ...trendingItems.map(m => ({
      type: 'MARKETPLACE' as const,
      data: m,
      score: m.viewCount + m._count.wishlists * 2
    }))
  ];

  return feed.sort((a, b) => b.score - a.score).slice(0, limit);
}
