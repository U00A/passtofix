'use client';

import { useState } from 'react';
import { FeedMode, FeedItemType } from '@/lib/feed/enhanced-algorithm';
import { InfiniteFeedContainer } from './InfiniteFeedContainer';
import { FeedModeContext } from './FeedClient';

interface FeedPageClientProps {
  initialItems: FeedItemType[];
  initialCursor?: string;
}

export default function FeedPageClient({ initialItems, initialCursor }: FeedPageClientProps) {
  const [feedMode, setFeedMode] = useState<FeedMode>('for-you');

  return (
    <FeedModeContext.Provider value={{ feedMode, setFeedMode }}>
      <InfiniteFeedContainer
        initialItems={initialItems}
        initialCursor={initialCursor}
        feedMode={feedMode}
      />
    </FeedModeContext.Provider>
  );
}
