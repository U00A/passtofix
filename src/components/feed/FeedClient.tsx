'use client';

import { useState } from 'react';
import { FeedMode } from '@/lib/feed/enhanced-algorithm';
import { InfiniteFeedContainer } from './InfiniteFeedContainer';
import type { FeedItemType } from '@/lib/feed/enhanced-algorithm';

interface FeedClientWrapperProps {
  initialItems: FeedItemType[];
  initialCursor?: string;
  onFeedModeChange?: (mode: FeedMode) => void;
}

export function FeedClientWrapper({ 
  initialItems, 
  initialCursor,
}: FeedClientWrapperProps) {
  const [feedMode, setFeedMode] = useState<FeedMode>('for-you');

  return (
    <InfiniteFeedContainer
      initialItems={initialItems}
      initialCursor={initialCursor}
      feedMode={feedMode}
    />
  );
}

// Export a context provider so FeedSidebar can change feedMode
import { createContext, useContext } from 'react';

interface FeedModeContextType {
  feedMode: FeedMode;
  setFeedMode: (mode: FeedMode) => void;
}

export const FeedModeContext = createContext<FeedModeContextType>({
  feedMode: 'for-you',
  setFeedMode: () => {},
});

export function useFeedMode() {
  return useContext(FeedModeContext);
}

export function FeedModeProvider({ 
  children, 
  initialItems, 
  initialCursor 
}: { 
  children: (props: { feedMode: FeedMode }) => React.ReactNode;
  initialItems: FeedItemType[];
  initialCursor?: string;
}) {
  const [feedMode, setFeedMode] = useState<FeedMode>('for-you');

  return (
    <FeedModeContext.Provider value={{ feedMode, setFeedMode }}>
      {children({ feedMode })}
    </FeedModeContext.Provider>
  );
}
