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
  
  // Check if user is PRO, BUSINESS, or ADMIN
  const userRole = session.user.role;
  if (userRole !== 'PRO' && userRole !== 'BUSINESS' && userRole !== 'ADMIN') {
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
