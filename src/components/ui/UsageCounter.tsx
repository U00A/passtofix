'use client';

import { useSession } from 'next-auth/react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { AlertCircle, Package, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { getUserRole, UserRole, FREE_TIER_LIMITS } from '@/types/roles';

interface UsageCounterProps {
  className?: string;
}

/**
 * UsageCounter - Displays usage limits for FREE tier users
 * Shows listings and problems remaining with progress bars
 */
export function UsageCounter({ className }: UsageCounterProps) {
  const { data: session } = useSession();
  
  if (!session?.user) return null;
  
  const userRole = getUserRole(session.user);
  
  // Only show for FREE users
  if (userRole !== UserRole.FREE) return null;
  
  // Get usage data from user object
  const user = session.user as any;
  const problemsThisMonth = user.problemsThisMonth || 0;
  const activeListings = user.activeListingsCount || 0;
  
  const problemsRemaining = FREE_TIER_LIMITS.MAX_PROBLEMS_PER_MONTH - problemsThisMonth;
  const listingsRemaining = FREE_TIER_LIMITS.MAX_LISTINGS - activeListings;
  
  const problemsPercentage = (problemsThisMonth / FREE_TIER_LIMITS.MAX_PROBLEMS_PER_MONTH) * 100;
  const listingsPercentage = (activeListings / FREE_TIER_LIMITS.MAX_LISTINGS) * 100;
  
  const isLimitReached = problemsRemaining === 0 || listingsRemaining === 0;
  
  return (
    <div className={`bg-card border border-border rounded-xl p-5 ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            Your Usage (Free Plan)
          </h4>
          <p className="text-xs text-muted-foreground mt-1">
            Track your monthly limits
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Problems Counter */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">
                Problems this month
              </span>
            </div>
            <span className="text-sm font-semibold text-foreground">
              {problemsThisMonth}/{FREE_TIER_LIMITS.MAX_PROBLEMS_PER_MONTH}
            </span>
          </div>
          <Progress value={problemsPercentage} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">
            {problemsRemaining > 0 
              ? `${problemsRemaining} remaining` 
              : 'Limit reached - Upgrade to post more'}
          </p>
        </div>
        
        {/* Listings Counter */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">
                Active listings
              </span>
            </div>
            <span className="text-sm font-semibold text-foreground">
              {activeListings}/{FREE_TIER_LIMITS.MAX_LISTINGS}
            </span>
          </div>
          <Progress value={listingsPercentage} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">
            {listingsRemaining > 0 
              ? `${listingsRemaining} slots available` 
              : 'All slots used - Upgrade for unlimited'}
          </p>
        </div>
      </div>
      
      {isLimitReached && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button asChild className="w-full" size="sm">
            <Link href="/pricing">
              Upgrade to Pro - Unlimited Access
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
