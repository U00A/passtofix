'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function PaymentFailedContent() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get('id');
  const type = searchParams.get('type');

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-white">Payment Failed</h1>
        <p className="text-neutral-400">
          Something went wrong with your payment. No charges were made.
        </p>

        {paymentId && (
          <div className="bg-neutral-950 rounded-lg p-3 text-sm text-neutral-500 break-all">
            Reference ID: {paymentId}
          </div>
        )}

        <div className="pt-4 space-y-3">
          <Link 
            href={type === 'expert' ? "/experts" : "/marketplace"} 
            className="block w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-colors"
          >
            Try Again
          </Link>
          <Link 
            href="/" 
            className="block w-full py-3 px-4 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-xl transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentFailedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-neutral-950 flex items-center justify-center text-white">Loading...</div>}>
      <PaymentFailedContent />
    </Suspense>
  );
}
