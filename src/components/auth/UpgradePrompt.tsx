'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sparkles, Crown, Lock } from 'lucide-react';

interface UpgradePromptProps {
  feature?: string;
  requiredPlan?: 'BASIC' | 'PRO' | 'BUSINESS';
  title?: string;
  description?: string;
  compact?: boolean;
}

export function UpgradePrompt({
  feature,
  requiredPlan = 'PRO',
  title = 'Upgrade Required',
  description,
  compact = false
}: UpgradePromptProps) {
  const router = useRouter();

  const planNames = {
    BASIC: 'Basic',
    PRO: 'Pro',
    BUSINESS: 'Business'
  };

  const defaultDescription = `This feature requires a ${planNames[requiredPlan]} subscription or higher.`;

  if (compact) {
    return (
      <div className="flex items-center gap-2 p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
        <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
        <span className="text-sm text-amber-700 dark:text-amber-300">
          {planNames[requiredPlan]} feature
        </span>
        <Button
          size="sm"
          variant="ghost"
          className="ml-auto h-6 px-2 text-xs text-amber-700 hover:text-amber-800"
          onClick={() => router.push('/pricing')}
        >
          Upgrade
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
      <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center mb-4">
        {requiredPlan === 'BUSINESS' ? (
          <Crown className="w-8 h-8 text-amber-600 dark:text-amber-400" />
        ) : (
          <Sparkles className="w-8 h-8 text-amber-600 dark:text-amber-400" />
        )}
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 max-w-sm">
        {description || defaultDescription}
      </p>

      {feature && (
        <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
          Feature: <span className="font-medium">{feature.replace(/_/g, ' ')}</span>
        </p>
      )}

      <Button
        onClick={() => router.push('/pricing')}
        className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
      >
        <Sparkles className="w-4 h-4 mr-2" />
        View Plans
      </Button>
    </div>
  );
}
