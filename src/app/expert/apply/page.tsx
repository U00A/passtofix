import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import ExpertApplicationForm from '@/components/expert/ExpertApplicationForm';
import Link from 'next/link';

export default async function ApplyExpertPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  // Check if user is already an expert or has pending application
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      isExpert: true,
      expertVerified: true,
    }
  });

  if (user?.expertVerified) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
        <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 rounded-xl p-8">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-green-700 dark:text-green-400 mb-2">
            You&apos;re Already a Verified Expert!
          </h1>
          <p className="text-green-600 dark:text-green-400 mb-6">
            You can manage your consultations and profile from your dashboard.
          </p>
          <Link href="/expert/dashboard" className="btn btn-primary">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (user?.isExpert && !user.expertVerified) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
        <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900 rounded-xl p-8">
          <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-yellow-700 dark:text-yellow-400 mb-2">
            Application Pending Review
          </h1>
          <p className="text-yellow-600 dark:text-yellow-400 mb-6">
            Your expert application is currently under review. We&apos;ll notify you once it&apos;s been processed (usually within 24-48 hours).
          </p>
          <Link href="/profile" className="btn btn-secondary">
            Back to Profile
          </Link>
        </div>
      </div>
    );
  }

  // Fetch categories for the form
  const categories = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      icon: true,
    },
    orderBy: { name: 'asc' }
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60 mb-4">
          Become a Verified Expert
        </h1>
        <p className="text-lg text-muted-foreground">
          Share your expertise with the SGMHA community and earn money helping others solve their tech problems.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 md:p-8 mb-8">
        <ExpertApplicationForm categories={categories} />
      </div>

      {/* Benefits Section */}
      <div className="max-w-3xl mx-auto mt-12">
        <h3 className="text-xl font-bold text-foreground mb-6 text-center">Expert Benefits</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-semibold text-foreground mb-1">Earn Money</h4>
            <p className="text-sm text-muted-foreground">Set your own rates and get paid for consultations</p>
          </div>

          <div className="text-center p-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-semibold text-foreground mb-1">Verified Badge</h4>
            <p className="text-sm text-muted-foreground">Stand out with a verified expert badge</p>
          </div>

          <div className="text-center p-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="font-semibold text-foreground mb-1">Priority Support</h4>
            <p className="text-sm text-muted-foreground">Get dedicated support for your expert account</p>
          </div>
        </div>
      </div>
    </div>
  );
}
