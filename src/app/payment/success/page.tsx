'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

import { useEffect, useState } from 'react';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get('id');
  const type = searchParams.get('type');
  const [status, setStatus] = useState('verifying');

  useEffect(() => {
    if (paymentId) {
      // Trigger verification endpoint (handles localhost & webhook gaps)
      fetch(`/api/payments/${paymentId}/verify`)
        .then(res => res.json())
        .then(data => {
            if (data.status === 'PAID') {
                setStatus('confirmed');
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
  }, [paymentId]);

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-white">Payment Successful!</h1>
        <p className="text-neutral-400">
          {status === 'verifying' ? 'Confirming transaction details...' : 
           status === 'error' ? 'There was an issue verifying your payment.' :
           type === 'expert' ? 'Your payment has been processed and your consultation chat is ready!' :
           'Your payment has been processed successfully!'}
        </p>

        {paymentId && (
          <div className="bg-neutral-950 rounded-lg p-3 text-sm text-neutral-500 break-all">
            Reference ID: {paymentId}
          </div>
        )}

        <div className="pt-4 space-y-3">
          <Link 
            href={type === 'expert' ? "/chat" : "/dashboard/purchases"}
            className="block w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-colors"
          >
            {type === 'expert' ? 'Go to Chat Inbox' : 'Go to Dashboard'}
          </Link>
          <Link 
            href={type === 'expert' ? "/experts" : "/marketplace"}
            className="block w-full py-3 px-4 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-xl transition-colors"
          >
            {type === 'expert' ? 'Browse More Experts' : 'Continue Shopping'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-neutral-950 flex items-center justify-center text-white">Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
