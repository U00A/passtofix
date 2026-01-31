'use client';

import { MarketplaceAdCard } from './MarketplaceAdCard';
// import { ProblemCard } from '@/components/problems/ProblemCard'; // Assuming this exists or will be adapted
import { motion } from 'framer-motion';

import { FeedItemType } from '@/lib/feed-algorithm';

export function FeedItem({ item, index }: { item: FeedItemType; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="mb-6"
    >
      {item.type === 'MARKETPLACE' ? (
        <MarketplaceAdCard item={item.data} />
      ) : (
        /* Placeholder for ProblemCard until we verify its props */
        <div className="p-4 bg-card border border-border rounded-xl">
            <h3 className="text-xl font-bold text-foreground">{item.data.title}</h3>
            <p className="text-muted-foreground mt-2 line-clamp-2">{item.data.description}</p>
            <div className="mt-4 flex gap-2">
                <span className="text-xs px-2 py-1 bg-secondary rounded-full text-secondary-foreground">{item.data.category.name}</span>
            </div>
        </div>
      )}
    </motion.div>
  );
}
