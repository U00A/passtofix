'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';

interface SubscriptionStatus {
  tier: string;
  status: string | null;
  hasActiveSubscription: boolean;
  subscription?: {
    id: string;
    amount: number;
    billingCycle: string;
    currentPeriodStart: string;
    currentPeriodEnd: string;
    daysRemaining: number;
    autoRenew: boolean;
  };
}

export default function SubscriptionManagementPage() {
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCanceling, setIsCanceling] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  useEffect(() => {
    fetchSubscriptionStatus();
  }, []);

  const fetchSubscriptionStatus = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/subscriptions/status');
      const data = await res.json();
      setSubscriptionStatus(data);
    } catch (error) {
      console.error('Error fetching subscription:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    setIsCanceling(true);
    try {
      const res = await fetch('/api/subscriptions/cancel', {
        method: 'POST',
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || 'Subscription canceled successfully');
        setShowCancelConfirm(false);
        fetchSubscriptionStatus();
      } else {
        toast.error(data.error || 'Failed to cancel subscription');
      }
    } catch (error) {
      toast.error('Failed to cancel subscription');
    } finally {
      setIsCanceling(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center text-muted-foreground">Loading subscription details...</div>
      </div>
    );
  }

  if (!subscriptionStatus?.hasActiveSubscription) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-card border border-border rounded-xl p-12">
            <h1 className="text-2xl font-bold text-foreground mb-4">No Active Subscription</h1>
            <p className="text-muted-foreground mb-8">
              You're currently on the FREE plan. Upgrade to unlock premium features!
            </p>
            <Link href="/pricing" className="btn btn-primary">
              View Pricing Plans
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const sub = subscriptionStatus.subscription!;
  
  const startTimestamp = new Date(sub.currentPeriodStart).getTime();
  const endTimestamp = new Date(sub.currentPeriodEnd).getTime();
  const nowTimestamp = Date.now();
  
  const totalDays = Math.max(1, (endTimestamp - startTimestamp) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.max(0, (nowTimestamp - startTimestamp) / (1000 * 60 * 60 * 24));
  const percentageRemaining = Math.max(0, Math.min(100, 100 - (daysPassed / totalDays) * 100));

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60 mb-4">
          Subscription Management
        </h1>
        <p className="text-lg text-muted-foreground">Manage your premium subscription</p>
      </div>

      {/* Current Plan */}
      <div className="bg-card border border-border rounded-xl p-8 mb-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {subscriptionStatus.tier} Plan
            </h2>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                subscriptionStatus.status === 'ACTIVE'
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
              }`}>
                {subscriptionStatus.status}
              </span>
              {sub.autoRenew && (
                <span className="text-sm text-muted-foreground">Auto-renewing</span>
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary">{sub.amount.toLocaleString()} DA</div>
            <div className="text-sm text-muted-foreground">
              per {sub.billingCycle === 'MONTHLY' ? 'month' : 'year'}
            </div>
          </div>
        </div>

        {/* Billing Period */}
        <div className="bg-secondary/30 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Current billing period</span>
            <span className="font-semibold text-foreground">
              {sub.daysRemaining} days remaining
            </span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
            <div
              className="bg-primary h-full transition-all"
              style={{ width: `${percentageRemaining}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
            <span>{new Date(sub.currentPeriodStart).toLocaleDateString()}</span>
            <span>{new Date(sub.currentPeriodEnd).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Features */}
        <div className="mb-6">
          <h3 className="font-semibold text-foreground mb-3">Your Benefits</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {subscriptionStatus.tier === 'PRO' && (
              <>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Unlimited posts, comments & listings
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Priority marketplace listing
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Premium badge on profile
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Ad-free experience
                </li>
              </>
            )}
            {subscriptionStatus.tier === 'EXPERT' && (
              <>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Everything in PRO
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Verified expert badge
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Accept paid consultations
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  10% platform fee (after 10 consultations)
                </li>
              </>
            )}
            {subscriptionStatus.tier === 'BUSINESS' && (
              <>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Everything in PRO & EXPERT
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Team management capabilities
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Priority customer support
                </li>
              </>
            )}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/pricing" className="btn btn-secondary flex-1">
              View Other Plans
            </Link>
            <button
              onClick={() => setShowCancelConfirm(true)}
              disabled={isCanceling || !sub.autoRenew}
              className="btn btn-destructive flex-1"
            >
              {sub.autoRenew ? 'Cancel Subscription' : 'Already Canceled'}
            </button>
          </div>
          
          {showCancelConfirm && sub.autoRenew && (
            <div className="p-4 border border-destructive/30 bg-destructive/10 rounded-lg mt-2">
              <p className="text-sm font-medium text-destructive mb-3">
                Are you sure you want to cancel your subscription? You will retain access until the end of your billing period.
              </p>
              <div className="flex gap-2">
                <button 
                  onClick={handleCancel} 
                  disabled={isCanceling}
                  className="px-4 py-2 bg-destructive text-destructive-foreground text-sm font-semibold rounded-md"
                >
                  {isCanceling ? 'Canceling...' : 'Yes, Cancel'}
                </button>
                <button 
                  onClick={() => setShowCancelConfirm(false)}
                  disabled={isCanceling}
                  className="px-4 py-2 bg-secondary text-secondary-foreground text-sm font-semibold rounded-md"
                >
                  Keep Subscription
                </button>
              </div>
            </div>
          )}
        </div>

        {!sub.autoRenew && (
          <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900 rounded-lg">
            <p className="text-sm text-yellow-700 dark:text-yellow-400">
              Your subscription has been canceled and will expire on {new Date(sub.currentPeriodEnd).toLocaleDateString()}. 
              You can continue using premium features until then.
            </p>
          </div>
        )}
      </div>

      {/* Billing History */}
      <div className="bg-card border border-border rounded-xl p-8">
        <h2 className="text-xl font-bold text-foreground mb-4">Billing History</h2>
        <p className="text-sm text-muted-foreground">Coming soon: View and download your payment invoices</p>
      </div>
    </div>
  );
}
