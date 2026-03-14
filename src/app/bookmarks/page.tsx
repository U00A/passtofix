import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { getEnhancedFeed } from '@/lib/feed/enhanced-algorithm';
import Link from 'next/link';
import { ArrowLeft, Bookmark as BookmarkIcon } from 'lucide-react';
import { Suspense } from 'react';
import { ProblemsSkeleton } from '@/components/ui/Skeletons';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import { InfiniteFeedContainer } from '@/components/feed/InfiniteFeedContainer';

async function BookmarksFeedData({ userId }: { userId: string }) {
  // fetch initial bookmarks
  const { items, nextCursor } = await getEnhancedFeed(userId, 20, undefined, { feedMode: 'bookmarks' });
  return (
    <InfiniteFeedContainer
      initialItems={items}
      initialCursor={nextCursor}
      feedMode="bookmarks"
    />
  );
}

export const metadata = {
  title: 'Saved Posts | SGMHA',
  description: 'Your saved problems and marketplace items.',
};

export default async function BookmarksPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  return (
    <>
      <MobilePageHeader title="Saved Posts" fallbackHref="/feed" />
      <div className="container mx-auto px-4 py-8 max-w-2xl min-h-screen">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
          <div>
            <Link href="/feed" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors">
              <ArrowLeft size={16} /> Back to Feed
            </Link>
            <h1 className="text-3xl sm:text-4xl font-mono uppercase tracking-tighter text-foreground mb-2 flex items-center gap-3">
              <BookmarkIcon className="w-8 h-8 text-primary" />
              Saved<span className="text-muted-foreground">_</span>Posts
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Privately saved problems, solutions, and marketplace items.
            </p>
          </div>
        </div>

        <Suspense fallback={<ProblemsSkeleton />}>
          <BookmarksFeedData userId={session.user.id} />
        </Suspense>
      </div>
    </>
  );
}
