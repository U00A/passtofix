'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { FeedItemType, FeedFilters } from '@/lib/feed/enhanced-algorithm';
import { EnhancedFeedCard } from './EnhancedFeedCard';
import { FeedControls } from './FeedControls';
import { Loader2 } from 'lucide-react';

interface InfiniteFeedContainerProps {
  initialItems: FeedItemType[];
  initialCursor?: string;
}

export function InfiniteFeedContainer({ initialItems, initialCursor }: InfiniteFeedContainerProps) {
  const [items, setItems] = useState<FeedItemType[]>(initialItems);
  const [cursor, setCursor] = useState<string | undefined>(initialCursor);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<FeedFilters>({
    contentType: 'all',
    sortBy: undefined
  });

  const observerTarget = useRef<HTMLDivElement>(null);

  // Fetch more items
  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        limit: '20',
        ...(cursor && { cursor }),
        ...(filters.categories?.length && { categories: filters.categories.join(',') }),
        ...(filters.wilayas?.length && { wilayas: filters.wilayas.join(',') }),
        ...(filters.minPrice !== undefined && { minPrice: filters.minPrice.toString() }),
        ...(filters.maxPrice !== undefined && { maxPrice: filters.maxPrice.toString() }),
        ...(filters.contentType && { contentType: filters.contentType }),
        ...(filters.sortBy && { sortBy: filters.sortBy })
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
  }, [cursor, hasMore, isLoading, filters]);

  // Refresh feed with new filters
  const refreshFeed = useCallback(async (newFilters: FeedFilters) => {
    setIsLoading(true);
    setFilters(newFilters);

    try {
      const params = new URLSearchParams({
        limit: '20',
        ...(newFilters.categories?.length && { categories: newFilters.categories.join(',') }),
        ...(newFilters.wilayas?.length && { wilayas: newFilters.wilayas.join(',') }),
        ...(newFilters.minPrice !== undefined && { minPrice: newFilters.minPrice.toString() }),
        ...(newFilters.maxPrice !== undefined && { maxPrice: newFilters.maxPrice.toString() }),
        ...(newFilters.contentType && { contentType: newFilters.contentType }),
        ...(newFilters.sortBy && { sortBy: newFilters.sortBy })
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

  return (
    <div className="w-full">
      {/* Feed Controls */}
      <FeedControls 
        currentFilters={filters}
        onFiltersChange={refreshFeed}
      />

      {/* Feed Items */}
      <div className="space-y-6 mt-6">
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
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        </div>
      )}

      {/* Intersection Observer Target */}
      <div ref={observerTarget} className="h-10" />

      {/* End of Feed Message */}
      {!hasMore && items.length > 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>You&apos;ve reached the end of the feed</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && items.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No items found</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
