import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getEnhancedFeed } from '@/lib/feed/enhanced-algorithm';
import { InfiniteFeedContainer } from '@/components/feed/InfiniteFeedContainer';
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

export const metadata = {
  title: 'Feed | SGMHA',
  description: 'Your personalized electronics community feed.',
};

export default async function FeedPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  // Fetch all data in parallel for performance
  const [
    feedData,
    userStats,
    trendingTags,
    suggestedExperts,
    trendingProblems,
    topContributors
  ] = await Promise.all([
    getEnhancedFeed(session.user.id, 20),
    getUserFeedStats(),
    getTrendingTags(8),
    getSuggestedExperts(5),
    getTrendingProblems(5),
    getTopContributors(5),
  ]);

  const { items, nextCursor } = feedData;

  return (
    <PageWithSidebars
      leftSidebar={
        <FeedSidebar 
          userStats={userStats}
          trendingTags={trendingTags}
          suggestedUsers={suggestedExperts}
        />
      }
      rightSidebar={
        <FeedRightSidebar 
          trendingProblems={trendingProblems}
          topContributors={topContributors}
        />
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
        <InfiniteFeedContainer 
          initialItems={items}
          initialCursor={nextCursor}
        />
      </div>
    </PageWithSidebars>
  );
}
