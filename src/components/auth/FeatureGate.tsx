'use client';

import { ReactNode } from 'react';
import { useSession } from 'next-auth/react';
import { getUserRole, hasFeatureAccess, UserRole } from '@/types/roles';
import { UpgradePrompt } from './UpgradePrompt';

interface FeatureGateProps {
  feature: 'unlimited_listings' | 'unlimited_problems' | 'expert_features' | 'storefront_builder' | 'analytics' | 'team_management' | 'installment_plans' | 'advanced_search' | 'bulk_operations' | 'ad_free' | 'priority_support';
  children: ReactNode;
  fallback?: ReactNode;
  showUpgradePrompt?: boolean;
}

/**
 * FeatureGate component - Controls access to features based on user role
 * 
 * @example
 * <FeatureGate feature="unlimited_listings">
 *   <CreateListingButton />
 * </FeatureGate>
 */
export function FeatureGate({ 
  feature, 
  children, 
  fallback,
  showUpgradePrompt = true
}: FeatureGateProps) {
  const { data: session } = useSession();
  const userRole = getUserRole(session?.user);
  
  const hasAccess = hasFeatureAccess(userRole, feature);
  
  if (hasAccess) {
    return <>{children}</>;
  }
  
  if (fallback) {
    return <>{fallback}</>;
  }
  
  if (showUpgradePrompt) {
    return <UpgradePrompt feature={feature} />;
  }
  
  return null;
}
