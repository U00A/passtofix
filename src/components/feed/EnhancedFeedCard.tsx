'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FeedItemType } from '@/lib/feed/enhanced-algorithm';
import { Heart, Bookmark, Share2, MessageCircle, Eye, MapPin, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { SocialActions } from './SocialActions';
import { InlineTierBadge } from '@/components/ui/SubscriptionBadge';
import { formatPrice } from '@/lib/utils';

interface EnhancedFeedCardProps {
  item: FeedItemType;
}

export function EnhancedFeedCard({ item }: EnhancedFeedCardProps) {
  if (item.type === 'PROBLEM') {
    return <ProblemCard problem={item.data} />;
  } else {
    return <MarketplaceCard marketplaceItem={item.data} />;
  }
}

function ProblemCard({ problem }: { problem: any }) {
  const imageUrl = problem.images?.[0]?.url;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <Link href={`/problems/${problem.id}`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3 group/user">
              <Link 
                href={`/profile/${problem.author.id}`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
              >
                {problem.author.image ? (
                  <div className="w-10 h-10 rounded-full overflow-hidden relative">
                    <Image src={problem.author.image} alt={problem.author.name || 'User'} fill className="object-cover" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
                    {problem.author.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                )}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white flex items-center gap-1 group-hover/user:text-blue-500 transition-colors">
                    {problem.author.name || 'Anonymous'}
                    <InlineTierBadge tier={problem.author.subscriptionTier} />
                  </p>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-2">
                    <Clock className="w-3 h-3" />
                    <span>{formatDistanceToNow(new Date(problem.createdAt), { addSuffix: true })}</span>
                    {problem.wilaya && (
                      <>
                        <span>•</span>
                        <MapPin className="w-3 h-3" />
                        <span>{problem.wilaya.name}</span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            </div>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {problem.category.name}
            </span>
          </div>

          {/* Content */}
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
            {problem.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 line-clamp-3 mb-4">
            {problem.content}
          </p>

          {/* Image */}
          {imageUrl && (
            <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
              <Image
                src={imageUrl}
                alt={problem.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          {/* Stats */}
          <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-4">
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{problem.viewCount}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Heart className="w-4 h-4" />
              <span>{problem._count.votes}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="w-4 h-4" />
              <span>{problem._count.comments}</span>
            </div>
          </div>
        </div>
      </Link>

      {/* Social Actions */}
      <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-3">
        <SocialActions 
          contentType="problem"
          contentId={problem.id}
        />
      </div>
    </div>
  );
}

function MarketplaceCard({ marketplaceItem }: { marketplaceItem: any }) {
  const imageUrl = marketplaceItem.images?.[0]?.url;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <Link href={`/marketplace/${marketplaceItem.id}`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3 group/user">
              <Link
                href={`/profile/${marketplaceItem.seller.id}`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
              >
                {marketplaceItem.seller.image ? (
                  <div className="w-10 h-10 rounded-full overflow-hidden relative">
                    <Image src={marketplaceItem.seller.image} alt={marketplaceItem.seller.name || 'User'} fill className="object-cover" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold">
                    {marketplaceItem.seller.name?.[0]?.toUpperCase() || 'S'}
                  </div>
                )}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white flex items-center gap-1 group-hover/user:text-green-500 transition-colors">
                    {marketplaceItem.seller.name || 'Seller'}
                    <InlineTierBadge tier={marketplaceItem.seller.subscriptionTier} />
                  </p>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-2">
                    <Clock className="w-3 h-3" />
                    <span>{formatDistanceToNow(new Date(marketplaceItem.createdAt), { addSuffix: true })}</span>
                    <span>•</span>
                    <MapPin className="w-3 h-3" />
                    <span>{marketplaceItem.wilaya.name}</span>
                  </div>
                </div>
              </Link>
            </div>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              {marketplaceItem.category.name}
            </span>
          </div>

          {/* Image */}
          {imageUrl && (
            <div className="relative w-full h-64 rounded-lg overflow-hidden mb-4">
              <Image
                src={imageUrl}
                alt={marketplaceItem.title}
                fill
                className="object-cover"
              />
              <div className="absolute top-3 right-3 px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full text-white font-bold">
                {formatPrice(marketplaceItem.price)}
              </div>
            </div>
          )}

          {/* Content */}
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
            {marketplaceItem.title}
          </h2>
          <div className="flex items-center space-x-2 mb-4">
            <span className="px-2 py-1 text-xs rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
              {marketplaceItem.condition}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-4">
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{marketplaceItem.viewCount}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bookmark className="w-4 h-4" />
              <span>{marketplaceItem._count.wishlists}</span>
            </div>
          </div>
        </div>
      </Link>

      {/* Social Actions */}
      <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-3">
        <SocialActions 
          contentType="marketplace"
          contentId={marketplaceItem.id}
        />
      </div>
    </div>
  );
}
