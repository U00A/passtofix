import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

/**
 * GET /api/usage-limits
 * Returns current usage limits for the authenticated user
 */
export async function GET() {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Fetch user with usage tracking data
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        role: true,
        activeListingsCount: true,
        problemsThisMonth: true,
        lastUsageReset: true,
      },
    });
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    
    // Define limits based on role
    const isFreeUser = user.role === 'USER';
    const MAX_LISTINGS = 3;
    const MAX_PROBLEMS = 5;
    
    // Calculate remaining quotas
    const listingsRemaining = isFreeUser 
      ? Math.max(0, MAX_LISTINGS - (user.activeListingsCount || 0))
      : -1; // -1 means unlimited
      
    const problemsRemaining = isFreeUser
      ? Math.max(0, MAX_PROBLEMS - (user.problemsThisMonth || 0))
      : -1;
    
    return NextResponse.json({
      role: user.role,
      isFreeUser,
      listings: {
        current: user.activeListingsCount || 0,
        max: isFreeUser ? MAX_LISTINGS : -1,
        remaining: listingsRemaining,
        canCreate: !isFreeUser || listingsRemaining > 0,
      },
      problems: {
        current: user.problemsThisMonth || 0,
        max: isFreeUser ? MAX_PROBLEMS : -1,
        remaining: problemsRemaining,
        canCreate: !isFreeUser || problemsRemaining > 0,
      },
      lastReset: user.lastUsageReset,
    });
  } catch (error) {
    console.error('Error fetching usage limits:', error);
    return NextResponse.json(
      { error: 'Failed to fetch usage limits' },
      { status: 500 }
    );
  }
}
