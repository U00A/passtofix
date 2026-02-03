import Link from 'next/link';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import NewListingForm from './NewListingForm';
import prisma from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function NewListingPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login?callbackUrl=/marketplace/new');
  }

  // Fetch user with usage tracking data
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      role: true,
      activeListingsCount: true,
      problemsThisMonth: true,
    },
  });

  // Check if FREE user has reached listing limit
  const isFreeUser = user?.role === 'USER';
  const hasReachedLimit = isFreeUser && (user?.activeListingsCount || 0) >= 3;

  // Fetch data
  const [categories, wilayas] = await Promise.all([
    prisma.category.findMany({
      select: { id: true, name: true, icon: true, slug: true },
      orderBy: { order: 'asc' },
    }),
    prisma.wilaya.findMany({
      select: { id: true, name: true },
      orderBy: { id: 'asc' },
    }),
  ]);

  return (
    <>
      <MobilePageHeader title="New Listing" fallbackHref="/marketplace" />
      <div className="container mx-auto px-4 lg:px-8 py-6 lg:py-8 max-w-[1200px] animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="text-muted-foreground">/</span>
        <Link href="/marketplace" className="hover:text-primary transition-colors">Marketplace</Link>
        <span className="text-muted-foreground">/</span>
        <span className="text-foreground font-medium">Create Listing</span>
      </nav>

      {/* Conditional rendering based on usage limits */}
      {hasReachedLimit ? (
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-2xl p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 dark:bg-yellow-900/30 mb-4">
              <svg className="w-8 h-8 text-yellow-600 dark:text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Listing Limit Reached
            </h2>
            
            <p className="text-muted-foreground mb-6 text-base">
              You&apos;ve reached the maximum of <strong>3 active listings</strong> on the Free plan. 
              Upgrade to Pro for unlimited listings and more features!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link 
                href="/pricing" 
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Upgrade to Pro
              </Link>
              
              <Link 
                href="/marketplace" 
                className="inline-flex items-center justify-center px-6 py-3 bg-background border border-border text-foreground rounded-lg font-semibold hover:bg-accent transition-colors"
              >
                View My Listings
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <NewListingForm categories={categories} wilayas={wilayas} />
      )}
    </div>
    </>
  );
}
