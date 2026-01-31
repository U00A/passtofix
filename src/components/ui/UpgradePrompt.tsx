'use client';

import { Lock, Zap, Store, BarChart3, Users, Search } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { UserRole } from '@/types/roles';

interface UpgradePromptProps {
  feature: string;
  currentRole: UserRole;
}

const FEATURE_BENEFITS: Record<string, {
  title: string;
  description: string;
  icon: any;
  requiredRole: UserRole;
}> = {
  unlimited_listings: {
    title: 'Upgrade to Pro',
    description: 'Get unlimited marketplace listings and reach more customers',
    icon: Zap,
    requiredRole: UserRole.PRO,
  },
  unlimited_problems: {
    title: 'Upgrade to Pro',
    description: 'Post unlimited problems and get expert help anytime',
    icon: Zap,
    requiredRole: UserRole.PRO,
  },
  expert_features: {
    title: 'Become an Expert',
    description: 'Upgrade to Pro and offer consultation services to earn money',
    icon: Zap,
    requiredRole: UserRole.PRO,
  },
  storefront_builder: {
    title: 'Upgrade to Business',
    description: 'Build your own online store with our powerful storefront builder',
    icon: Store,
    requiredRole: UserRole.BUSINESS,
  },
  analytics: {
    title: 'Unlock Analytics',
    description: 'Get detailed insights into your listings and customer behavior',
    icon: BarChart3,
    requiredRole: UserRole.PRO,
  },
  team_management: {
    title: 'Upgrade to Business',
    description: 'Add team members and manage your business collaboratively',
    icon: Users,
    requiredRole: UserRole.BUSINESS,
  },
  installment_plans: {
    title: 'Upgrade to Pro',
    description: 'Offer flexible payment plans to your customers',
    icon: Zap,
    requiredRole: UserRole.PRO,
  },
  advanced_search: {
    title: 'Upgrade to Pro',
    description: 'Access advanced search filters and saved searches',
    icon: Search,
    requiredRole: UserRole.PRO,
  },
};

export function UpgradePrompt({ feature, currentRole }: UpgradePromptProps) {
  const benefit = FEATURE_BENEFITS[feature] || {
    title: 'Upgrade Your Plan',
    description: 'Unlock this feature with a premium subscription',
    icon: Lock,
    requiredRole: UserRole.PRO,
  };
  
  const Icon = benefit.icon;
  
  return (
    <div className="text-center py-12 px-6 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl border border-border">
      <div className="max-w-md mx-auto">
        <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        
        <h3 className="text-2xl font-bold mb-3 text-foreground">
          {benefit.title}
        </h3>
        
        <p className="text-muted-foreground mb-6 text-base">
          {benefit.description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="lg" className="font-semibold">
            <Link href="/pricing">
              View Plans
            </Link>
          </Button>
          
          <Button asChild variant="outline" size="lg">
            <Link href="/">
              Learn More
            </Link>
          </Button>
        </div>
        
        {currentRole === UserRole.GUEST && (
          <p className="mt-4 text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="text-primary hover:underline font-medium">
              Log in
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
