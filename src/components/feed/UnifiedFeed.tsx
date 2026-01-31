'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { FeedItem } from './FeedItem';
import { Loader2 } from 'lucide-react';
import { FeedItemType } from '@/lib/feed-algorithm';

// Mock Fetcher for Client (In real app, this calls an API route)
// We will replace this with a Server Action or API call later
const fetchFeed = async ({ pageParam = 1 }): Promise<FeedItemType[]> => {
  const res = await fetch(`/api/feed?page=${pageParam}`);
  if (!res.ok) throw new Error('Network response was not ok');
  return res.json();
};

export default function UnifiedFeed() {
  const { ref, inView } = useInView();

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ['smartFeed'],
    queryFn: fetchFeed,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === 20 ? allPages.length + 1 : undefined;
    },
    initialPageParam: 1,
  });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (status === 'pending') return (
     <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
           <div key={i} className="h-64 w-full bg-zinc-100 dark:bg-white/5 animate-pulse rounded-xl" />
        ))}
     </div>
  );

  if (status === 'error') return (
     <div className="text-center py-10 text-red-500">
        Error loading feed. Please try again.
     </div>
  );

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      {data?.pages.map((page, i) => (
        <div key={i}>
          {page.map((item, index) => (
            <FeedItem key={`${item.type}-${item.data.id}`} item={item} index={index} />
          ))}
        </div>
      ))}
      
      <div ref={ref} className="py-8 text-center flex justify-center">
        {isFetchingNextPage && <Loader2 className="animate-spin text-zinc-500" />}
        {!hasNextPage && data && (
           <p className="text-zinc-500 text-sm">You've reached the end of the internet (or at least our feed).</p>
        )}
      </div>
    </div>
  );
}
