'use client';

import { ShoppingBag, Star, Shield } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface SellerTrustBadgeProps {
  sellerId: string;
  sellerName: string;
  completedSales: number;
  averageRating: number;
  totalRatings: number;
  isExpertVerified?: boolean;
  className?: string;
}

export function SellerTrustBadge({
  sellerId,
  sellerName,
  completedSales,
  averageRating,
  totalRatings,
  isExpertVerified,
  className
}: SellerTrustBadgeProps) {
  return (
    <Link 
      href={`/profile/${sellerId}`}
      className={cn("group block", className)}
    >
      <div className="flex items-center gap-2 p-3 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-all">
        <div className="flex-1">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="font-medium text-gray-900 dark:text-white group-hover:text-black dark:group-hover:text-white transition-colors">
              {sellerName}
            </span>
            {isExpertVerified && (
              <Shield className="w-3.5 h-3.5 text-neutral-900 dark:text-white" aria-label="Verified Expert" />
            )}
          </div>
          
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-neutral-400">
            <div className="flex items-center gap-1">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{completedSales} {completedSales === 1 ? 'sale' : 'sales'}</span>
            </div>
            
            {totalRatings > 0 && (
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-neutral-900 text-neutral-900 dark:fill-white dark:text-white" />
                <span>{averageRating.toFixed(1)} ({totalRatings})</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
