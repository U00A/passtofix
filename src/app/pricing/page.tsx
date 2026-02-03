import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import PricingPageClient from '@/components/pricing/PricingPageClient';
import MobilePageHeader from '@/components/layout/MobilePageHeader';

export default async function PricingPage() {
  const session = await auth();

  let currentTier = 'FREE';

  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { subscriptionTier: true }
    });
    currentTier = user?.subscriptionTier || 'FREE';
  }

  return (
    <>
      <MobilePageHeader title="Pricing" />
      <div className="container mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60 mb-4">
          Choose Your Plan
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Unlock premium features and grow your presence on SGMHA
        </p>
      </div>

      <PricingPageClient currentTier={currentTier} />

      {/* Money Back Guarantee */}
      <div className="max-w-2xl mx-auto mt-16 text-center">
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border border-green-200 dark:border-green-900 rounded-xl p-8">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-green-700 dark:text-green-400 mb-2">
            7-Day Money-Back Guarantee
          </h3>
          <p className="text-green-600 dark:text-green-400">
            Not satisfied? Get a full refund within the first 7 days, no questions asked.
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
