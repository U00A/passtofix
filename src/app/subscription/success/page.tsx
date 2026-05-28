import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Subscription Confirmed | SGMHA',
};

type Props = {
  searchParams: Promise<{ id?: string; fake?: string }>;
};

export default async function SubscriptionSuccessPage({ searchParams }: Props) {
  const { id, fake } = await searchParams;

  if (!id) {
    redirect('/');
  }

  // If this is a fake flow, only allow it in development mode to prevent production bypass
  if (fake === 'true' && process.env.NODE_ENV === 'development') {
    const subscription = await prisma.subscription.findUnique({ where: { id } });
    if (subscription && subscription.status === 'PENDING') {
      await prisma.$transaction([
        prisma.subscription.update({
          where: { id },
          data: { status: 'ACTIVE' }
        }),
        prisma.user.update({
          where: { id: subscription.userId },
          data: { subscriptionTier: subscription.tier }
        })
      ]);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-[#090D10] px-4 pt-16">
      <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-3xl p-8 sm:p-10 shadow-xl border border-zinc-200 dark:border-zinc-800 text-center">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h1 className="text-3xl font-bold mb-3 text-zinc-900 dark:text-white" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
          Subscription Confirmed!
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
          Your payment was successful and your account has been fully upgraded. Thank you for choosing SGMHA!
        </p>
        <Link href="/dashboard" className="block w-full py-4 px-6 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold hover:scale-105 transition-transform">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
