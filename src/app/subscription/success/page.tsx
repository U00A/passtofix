'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Loader2 } from 'lucide-react';

function SubscriptionSuccessContent() {
  const searchParams = useSearchParams();
  const subscriptionId = searchParams.get('id');
  const checkoutId = searchParams.get('checkout_id');
  const [status, setStatus] = useState<'verifying' | 'confirmed' | 'error'>('verifying');
  const [tier, setTier] = useState<string | null>(null);

  useEffect(() => {
    if (subscriptionId) {
      // Trigger verification endpoint
      const url = new URL(`/api/subscriptions/${subscriptionId}/verify`, window.location.origin);
      if (checkoutId) {
        url.searchParams.set('checkout_id', checkoutId);
      }
      
      fetch(url.toString())
        .then(res => res.json())
        .then(data => {
            if (data.status === 'ACTIVE') {
                setStatus('confirmed');
                if (data.subscription?.tier) {
                  setTier(data.subscription.tier);
                }
            } else {
                setStatus('error');
            }
        })
        .catch(err => {
            console.error('Verification failed', err);
            setStatus('error');
        });
    } else {
      setStatus('error');
    }
  }, [subscriptionId, checkoutId]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-[#090D10] px-4 pt-16">
      <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-3xl p-8 sm:p-10 shadow-xl border border-zinc-200 dark:border-zinc-800 text-center space-y-6">
        
        {status === 'verifying' ? (
          <>
            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <Loader2 className="w-10 h-10 text-blue-600 dark:text-blue-400 animate-spin" />
            </div>
            <h1 className="text-3xl font-bold mb-3 text-zinc-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
              Verifying Payment...
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
              Please wait a moment while we confirm your transaction with our payment provider.
            </p>
          </>
        ) : status === 'error' ? (
          <>
            <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 text-red-600 dark:text-red-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold mb-3 text-zinc-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
              Verification Failed
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
              There was an issue verifying your payment. If you were charged, please contact support.
            </p>
            <Link href="/dashboard" className="block w-full py-4 px-6 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold hover:scale-105 transition-transform">
              Return to Dashboard
            </Link>
          </>
        ) : (
          <>
            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h1 className="text-3xl font-bold mb-3 text-zinc-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
              Subscription Confirmed!
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
              Your payment was successful and your account has been fully upgraded. Thank you for choosing SGMHA!
            </p>
            
            {tier === 'EXPERT' ? (
              <div className="space-y-3 pt-4">
                <Link href="/expert/setup" className="block w-full py-4 px-6 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold hover:scale-105 transition-transform">
                  Complete Expert Setup
                </Link>
                <Link href="/expert/dashboard" className="block w-full py-4 px-6 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-full font-bold hover:scale-105 transition-transform">
                  Go to Expert Dashboard
                </Link>
              </div>
            ) : (
              <div className="pt-4">
                <Link href="/dashboard" className="block w-full py-4 px-6 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold hover:scale-105 transition-transform">
                  Go to Dashboard
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function SubscriptionSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-50 dark:bg-[#090D10] flex items-center justify-center text-zinc-900 dark:text-white">Loading...</div>}>
      <SubscriptionSuccessContent />
    </Suspense>
  );
}
