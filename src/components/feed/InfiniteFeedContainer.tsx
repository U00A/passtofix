'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { FeedItemType, FeedFilters, FeedMode } from '@/lib/feed/enhanced-algorithm';
import { EnhancedFeedCard } from './EnhancedFeedCard';
import { useFeedModeListener } from './FeedSidebar';
import { Loader2, SlidersHorizontal, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InfiniteFeedContainerProps {
  initialItems: FeedItemType[];
  initialCursor?: string;
  feedMode?: FeedMode;
}

export function InfiniteFeedContainer({ 
  initialItems, 
  initialCursor,
  feedMode = 'for-you',
}: InfiniteFeedContainerProps) {
  const [items, setItems] = useState<FeedItemType[]>(initialItems);
  const [cursor, setCursor] = useState<string | undefined>(initialCursor);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [contentType, setContentType] = useState<'all' | 'problems' | 'marketplace'>('all');
  const [currentMode, setCurrentMode] = useState<FeedMode>(feedMode);
  const prevModeRef = useRef(feedMode);

  const observerTarget = useRef<HTMLDivElement>(null);

  // Listen for sidebar feed mode changes
  useFeedModeListener(useCallback((mode: FeedMode) => {
    setCurrentMode(mode);
  }, []));

  // Reset feed when mode changes (from prop or sidebar event)
  useEffect(() => {
    if (prevModeRef.current !== currentMode) {
      prevModeRef.current = currentMode;
      refreshFeed(currentMode, contentType);
    }
  }, [currentMode]);

  // Fetch more items
  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        limit: '20',
        feedMode: currentMode,
        contentType,
        ...(cursor && { cursor }),
      });

      const response = await fetch(`/api/feed/enhanced?${params}`);
      const data = await response.json();

      setItems(prev => [...prev, ...data.items]);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch (error) {
      console.error('Failed to load more items:', error);
    } finally {
      setIsLoading(false);
    }
  }, [cursor, hasMore, isLoading, currentMode, contentType]);

  // Refresh feed from scratch
  const refreshFeed = useCallback(async (mode: FeedMode, type: string) => {
    setIsLoading(true);
    setItems([]);
    setCursor(undefined);

    try {
      const params = new URLSearchParams({
        limit: '20',
        feedMode: mode,
        contentType: type,
      });

      const response = await fetch(`/api/feed/enhanced?${params}`);
      const data = await response.json();

      setItems(data.items);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch (error) {
      console.error('Failed to refresh feed:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleContentTypeChange = (type: 'all' | 'problems' | 'marketplace') => {
    setContentType(type);
    refreshFeed(currentMode, type);
  };

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [loadMore, hasMore, isLoading]);

  const contentTypes = [
    { id: 'all' as const, label: 'All' },
    { id: 'problems' as const, label: 'Problems' },
    { id: 'marketplace' as const, label: 'Marketplace' },
  ];

  return (
    <div className="w-full">
      {/* Inline Content Type Pills */}
      <div className="flex items-center gap-2 mb-6">
        <LayoutGrid className="w-4 h-4 text-muted-foreground" />
        {contentTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => handleContentTypeChange(type.id)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-semibold transition-all',
              contentType === type.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            {type.label}
          </button>
        ))}
      </div>

      {/* Feed Items */}
      <div className="space-y-4">
        {items.map((item, index) => (
          <EnhancedFeedCard 
            key={`${item.type}-${item.data.id}-${index}`}
            item={item}
          />
        ))}
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className="flex justify-center items-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      )}

      {/* Intersection Observer Target */}
      <div ref={observerTarget} className="h-10" />

      {/* End of Feed Message */}
      {!hasMore && items.length > 0 && (
        <div className="text-center py-10">
          <p className="text-sm text-muted-foreground">You&apos;ve reached the end</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && items.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted/50 flex items-center justify-center">
            <SlidersHorizontal className="w-7 h-7 text-muted-foreground" />
          </div>
          <p className="text-foreground font-semibold mb-1">No content found</p>
          <p className="text-sm text-muted-foreground">
            {currentMode === 'following' 
              ? 'Follow some users to see their posts here'
              : 'Try adjusting your filters or check back later'}
          </p>
        </div>
      )}
    </div>
  );
}
