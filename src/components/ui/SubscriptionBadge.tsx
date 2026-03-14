'use client';

import { cn } from '@/lib/utils';
import { Zap, Crown, Sparkles } from 'lucide-react';

export type BadgeTier = 'FREE' | 'PRO' | 'EXPERT' | string | null | undefined;

interface SubscriptionBadgeProps {
  tier: BadgeTier;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const tierConfig: Record<string, {
  label: string;
  icon: typeof Zap;
  colors: string;
  iconColor: string;
  glow: string;
}> = {
  PRO: {
    label: 'Pro',
    icon: Zap,
    colors: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200/50 dark:border-amber-700/30',
    iconColor: 'text-amber-500',
    glow: 'shadow-amber-500/20',
  },
  EXPERT: {
    label: 'Business',
    icon: Crown,
    colors: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300 border-violet-200/50 dark:border-violet-700/30',
    iconColor: 'text-violet-500',
    glow: 'shadow-violet-500/20',
  },
};

const sizeConfig = {
  xs: { badge: 'px-1.5 py-0.5 text-[10px] gap-0.5', icon: 'w-2.5 h-2.5' },
  sm: { badge: 'px-2 py-0.5 text-xs gap-1', icon: 'w-3 h-3' },
  md: { badge: 'px-2.5 py-1 text-xs gap-1.5', icon: 'w-3.5 h-3.5' },
  lg: { badge: 'px-3 py-1.5 text-sm gap-2', icon: 'w-4 h-4' },
};

export default function SubscriptionBadge({
  tier,
  size = 'sm',
  showLabel = true,
  className,
}: SubscriptionBadgeProps) {
  const normalizedTier = (tier?.toUpperCase() || 'FREE');

  // FREE users get no badge
  if (normalizedTier === 'FREE' || !tierConfig[normalizedTier]) {
    return null;
  }

  const config = tierConfig[normalizedTier];
  const sizes = sizeConfig[size];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center font-bold rounded-full border transition-all',
        sizes.badge,
        config.colors,
        config.glow,
        'shadow-sm hover:shadow-md',
        className
      )}
    >
      <Icon className={cn(sizes.icon, config.iconColor, 'fill-current')} />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}

// Inline version for use next to usernames in feed cards
export function InlineTierBadge({ tier }: { tier: BadgeTier }) {
  const normalizedTier = (tier?.toUpperCase() || 'FREE');
  if (normalizedTier === 'FREE' || !tierConfig[normalizedTier]) return null;

  const config = tierConfig[normalizedTier];
  const Icon = config.icon;

  return (
    <span className={cn('inline-flex items-center gap-0.5 ml-1', config.iconColor)} title={config.label}>
      <Icon className="w-3 h-3 fill-current" />
    </span>
  );
}
