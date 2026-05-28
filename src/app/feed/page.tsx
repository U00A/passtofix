import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import prisma from "@/lib/prisma";
import { getEnhancedFeed } from '@/lib/feed/enhanced-algorithm';
import FeedSidebar, { FeedRightSidebar } from '@/components/feed/FeedSidebar';
import { PageWithSidebars } from '@/components/layout/PageWithSidebars';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { 
  getUserFeedStats, 
  getTrendingTags, 
  getSuggestedExperts,
  getTrendingProblems,
  getTopContributors
} from '@/lib/actions/feed-sidebar';
import { isFollowingBatch } from '@/lib/actions/follow-actions';
import { Suspense } from 'react';
import { ProblemsSkeleton } from '@/components/ui/Skeletons';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import FeedPageClient from '@/components/feed/FeedPageClient';

// --- Data Fetching Components ---

async function FeedSidebarData() {
  try {
    const [userStats, trendingTags, suggestedExperts] = await Promise.all([
      getUserFeedStats(),
      getTrendingTags(8),
      getSuggestedExperts(5),
    ]);

    // Get follow status for suggested experts
    const expertIds = suggestedExperts.map(e => e.id);
    const followStatuses = await isFollowingBatch(expertIds).catch(() => ({}));

    return (
      <FeedSidebar 
        userStats={userStats}
        trendingTags={trendingTags}
        suggestedUsers={suggestedExperts}
        followStatuses={followStatuses}
      />
    );
  } catch (error) {
    console.error("[FeedSidebarData] Error:", error);
    return null; // Graceful fallback
  }
}

async function FeedRightSidebarData() {
  try {
    const [trendingProblems, topContributors] = await Promise.all([
      getTrendingProblems(5),
      getTopContributors(5),
    ]);

    return (
      <FeedRightSidebar 
        trendingProblems={trendingProblems}
        topContributors={topContributors}
      />
    );
  } catch (error) {
    console.error("[FeedRightSidebarData] Error:", error);
    return null; // Graceful fallback
  }
}

async function InfiniteFeedData({ userId }: { userId: string }) {
  try {
    const { items, nextCursor } = await getEnhancedFeed(userId, 20);
    return (
      <FeedPageClient
        initialItems={items}
        initialCursor={nextCursor}
      />
    );
  } catch (error: any) {
    console.error("[InfiniteFeedData] Error:", error);
    return (
      <div className="p-8 text-center bg-white/5 rounded-2xl border border-red-500/20">
        <p className="text-red-400 font-mono text-sm">Failed to load feed data: {error?.message || String(error)}</p>
        {error?.stack && <pre className="text-left text-xs mt-4 text-red-300 overflow-auto whitespace-pre-wrap text-left p-4 bg-black/50 rounded">{error.stack}</pre>}
      </div>
    );
  }
}

function SidebarSkeleton() {
  return (
    <div className="p-6 space-y-8 animate-pulse">
      <div className="h-32 bg-white/5 rounded-2xl" />
      <div className="space-y-4">
        <div className="h-4 w-24 bg-white/5 rounded" />
        <div className="space-y-2">
          <div className="h-10 bg-white/5 rounded-xl" />
          <div className="h-10 bg-white/5 rounded-xl" />
          <div className="h-10 bg-white/5 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Feed | SGMHA',
  description: 'Your personalized electronics community feed.',
};

export default async function FeedPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  // Global Onboarding Guard: Catch users who signed up via OAuth and skipped onboarding
  if (session.user.onboardingCompleted === false) {
    const dbUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { onboardingCompleted: true }
    });
    if (dbUser?.onboardingCompleted === false) {
      redirect('/onboarding');
    }
  }

  return (
    <>
      <MobilePageHeader title="Feed" />
      <PageWithSidebars
      leftSidebar={
        <Suspense fallback={<SidebarSkeleton />}>
          <FeedSidebarData />
        </Suspense>
      }
      rightSidebar={
        <Suspense fallback={<div className="space-y-6"><div className="h-64 bg-white/5 rounded-2xl animate-pulse" /><div className="h-48 bg-white/5 rounded-2xl animate-pulse" /></div>}>
          <FeedRightSidebarData />
        </Suspense>
      }
    >
      {/* Main Feed Content */}
      <div className="max-w-2xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
          <div>
            <h1 className="text-3xl sm:text-4xl font-mono uppercase tracking-tighter text-foreground mb-2">
              Your<span className="text-muted-foreground">_</span>Feed
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Discover problems, solutions, and marketplace items curated for you.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link 
              href="/problems/new" 
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm rounded-lg transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">New Post</span>
            </Link>
          </div>
        </div>

        {/* Infinite Feed */}
        <Suspense fallback={<ProblemsSkeleton />}>
          <InfiniteFeedData userId={session.user.id} />
        </Suspense>
      </div>
    </PageWithSidebars>
    </>
  );
}
