import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export default async function DashboardRedirectPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login?callbackUrl=/dashboard');
  }

  // Fetch fresh user data to get current role and subscription tier
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, subscriptionTier: true },
  });

  if (!user) {
    redirect('/login');
  }

  // Redirect based on highest privilege
  if (user.role === 'ADMIN' || user.role === 'MODERATOR') {
    redirect('/admin');
  }
  
  if (user.role === 'BUSINESS') {
    redirect('/dashboard/business');
  }

  if (user.subscriptionTier === 'EXPERT' || user.subscriptionTier === 'PRO') {
    redirect('/expert/dashboard');
  }

  // Fallback for regular users
  redirect('/profile');
}
