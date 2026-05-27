import Link from 'next/link';
import { XCircle } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Payment Failed | SGMHA',
};

export default function SubscriptionFailedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-[#090D10] px-4 pt-16">
      <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-3xl p-8 sm:p-10 shadow-xl border border-zinc-200 dark:border-zinc-800 text-center">
        <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="text-3xl font-bold mb-3 text-zinc-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
          Payment Failed
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
          We couldn't process your subscription payment. Your card or account was not charged. Please try again.
        </p>
        <div className="flex flex-col gap-3">
          <Link href="/pricing" className="block w-full py-4 px-6 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold hover:scale-105 transition-transform">
            Try Again
          </Link>
          <Link href="/" className="block w-full py-4 px-6 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-full font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
