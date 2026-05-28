import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import ExpertOnboardingWizard from '@/components/expert/ExpertOnboardingWizard';

export default async function ExpertSetupPage() {
  const session = await auth();
  
  // Check if user is authenticated
  if (!session?.user) {
    redirect('/login?callbackUrl=/expert/setup');
  }
  
  // Fetch the latest user data from DB to check current subscription tier
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, subscriptionTier: true }
  });

  if (!user) {
    redirect('/login');
  }

  // Allow if user has a PRO/EXPERT subscription, or is a BUSINESS/ADMIN role
  const hasAccess = 
    user.subscriptionTier === 'PRO' || 
    user.subscriptionTier === 'EXPERT' || 
    user.role === 'BUSINESS' || 
    user.role === 'ADMIN';

  if (!hasAccess) {
    redirect('/pricing?upgrade=true&feature=expert');
  }
  
  // Check if expert profile already exists
  const existingProfile = await prisma.expertProfile.findUnique({
    where: { userId: session.user.id },
    include: {
      services: true,
    },
  });
  
  // If profile exists and is complete, redirect to dashboard
  if (existingProfile && existingProfile.isProfileComplete) {
    redirect('/expert/dashboard');
  }
  
  return (
    <div className="min-h-screen">
      <ExpertOnboardingWizard initialData={existingProfile} />
    </div>
  );
}
