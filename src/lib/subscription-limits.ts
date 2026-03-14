// ─────────────────────────────────────────────
// Subscription Tier Limits & Configuration
// ─────────────────────────────────────────────

export type SubscriptionTier = 'FREE' | 'PRO' | 'EXPERT';

export interface TierConfig {
  tier: SubscriptionTier;
  label: string;
  maxListings: number | null; // null = unlimited
  sellingFeePercent: number;
  hasVerifiedBadge: boolean;
  hasCustomStorefront: boolean;
  hasPrioritySupport: boolean;
  canConsult: boolean;
  maxActiveProblems: number | null; // null = unlimited
}

export const TIER_CONFIGS: Record<SubscriptionTier, TierConfig> = {
  FREE: {
    tier: 'FREE',
    label: 'Free',
    maxListings: 3,
    sellingFeePercent: 5,
    hasVerifiedBadge: false,
    hasCustomStorefront: false,
    hasPrioritySupport: false,
    canConsult: false,
    maxActiveProblems: 5,
  },
  PRO: {
    tier: 'PRO',
    label: 'Pro',
    maxListings: null,
    sellingFeePercent: 0,
    hasVerifiedBadge: true,
    hasCustomStorefront: false,
    hasPrioritySupport: true,
    canConsult: true,
    maxActiveProblems: null,
  },
  EXPERT: {
    tier: 'EXPERT',
    label: 'Business',
    maxListings: null,
    sellingFeePercent: 0,
    hasVerifiedBadge: true,
    hasCustomStorefront: true,
    hasPrioritySupport: true,
    canConsult: true,
    maxActiveProblems: null,
  },
};

export type SubscriptionAction =
  | 'create_listing'
  | 'create_problem'
  | 'custom_storefront'
  | 'consult'
  | 'priority_support';

export function getSubscriptionLimits(tier: SubscriptionTier | string | undefined | null): TierConfig {
  const normalized = (tier?.toUpperCase() || 'FREE') as SubscriptionTier;
  return TIER_CONFIGS[normalized] || TIER_CONFIGS.FREE;
}

export function canPerformAction(
  tier: SubscriptionTier | string | undefined | null,
  action: SubscriptionAction,
  currentCount?: number
): { allowed: boolean; reason?: string; upgradeTarget?: SubscriptionTier } {
  const config = getSubscriptionLimits(tier);

  switch (action) {
    case 'create_listing':
      if (config.maxListings !== null && currentCount !== undefined && currentCount >= config.maxListings) {
        return {
          allowed: false,
          reason: `Free accounts are limited to ${config.maxListings} active listings. Upgrade to Pro for unlimited.`,
          upgradeTarget: 'PRO',
        };
      }
      return { allowed: true };

    case 'create_problem':
      if (config.maxActiveProblems !== null && currentCount !== undefined && currentCount >= config.maxActiveProblems) {
        return {
          allowed: false,
          reason: `Free accounts are limited to ${config.maxActiveProblems} active problems. Upgrade to Pro for unlimited.`,
          upgradeTarget: 'PRO',
        };
      }
      return { allowed: true };

    case 'custom_storefront':
      if (!config.hasCustomStorefront) {
        return {
          allowed: false,
          reason: 'Custom storefronts are available on the Business plan.',
          upgradeTarget: 'EXPERT',
        };
      }
      return { allowed: true };

    case 'consult':
      if (!config.canConsult) {
        return {
          allowed: false,
          reason: 'Expert consultations require a Pro or Business plan.',
          upgradeTarget: 'PRO',
        };
      }
      return { allowed: true };

    case 'priority_support':
      if (!config.hasPrioritySupport) {
        return {
          allowed: false,
          reason: 'Priority support is available on Pro and Business plans.',
          upgradeTarget: 'PRO',
        };
      }
      return { allowed: true };

    default:
      return { allowed: true };
  }
}
