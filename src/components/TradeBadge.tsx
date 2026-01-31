'use client';

import { Star, ShoppingBag, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TradeBadgeProps {
  totalTrades: number;
  averageRating: number;
  totalRatings: number;
  isExpertVerified?: boolean;
  variant?: 'compact' | 'detailed';
  className?: string;
}

export function TradeBadge({
  totalTrades,
  averageRating,
  totalRatings,
  isExpertVerified,
  variant = 'compact',
  className
}: TradeBadgeProps) {
  if (variant === 'compact') {
    return (
      <div className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full",
        "bg-neutral-100 dark:bg-neutral-900",
        "border border-neutral-200 dark:border-neutral-800",
        "text-sm font-medium text-neutral-900 dark:text-white",
        className
      )}>
        <ShoppingBag className="w-4 h-4" />
        <span>Trades: {totalTrades}</span>
        
        {totalRatings > 0 && (
          <>
            <span className="text-neutral-400">•</span>
            <Star className="w-4 h-4 fill-neutral-600 text-neutral-600 dark:fill-neutral-400 dark:text-neutral-400" />
            <span>{averageRating.toFixed(1)}</span>
          </>
        )}
        
        {isExpertVerified && (
          <Shield className="w-4 h-4 text-neutral-900 dark:text-white ml-0.5" />
        )}
      </div>
    );
  }

  return (
    <div className={cn(
      "flex flex-col gap-2 p-4 rounded-lg border",
      "bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-950 dark:to-neutral-900",
      "border-neutral-200 dark:border-neutral-800",
      className
    )}>
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-gray-900 dark:text-white">Trade History</h4>
        {isExpertVerified && (
          <div className="flex items-center gap-1 text-neutral-900 dark:text-white text-xs font-medium">
            <Shield className="w-3.5 h-3.5" />
            <span>Verified Expert</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-neutral-900 dark:text-white">{totalTrades}</span>
          <span className="text-xs text-gray-600 dark:text-gray-400">Total Trades</span>
        </div>
        
        {totalRatings > 0 ? (
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-neutral-600 text-neutral-600 dark:fill-neutral-400 dark:text-neutral-400" />
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {averageRating.toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-gray-600">
              {totalRatings} {totalRatings === 1 ? 'rating' : 'ratings'}
            </span>
          </div>
        ) : (
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-400">—</span>
            <span className="text-xs text-gray-600">No ratings yet</span>
          </div>
        )}
      </div>
    </div>
  );
}
