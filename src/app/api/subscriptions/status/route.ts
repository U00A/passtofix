import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

/**
 * GET /api/subscriptions/status
 * Get current subscription status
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

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        subscriptionTier: true,
        subscriptions: {
          where: {
            status: { in: ['ACTIVE', 'TRIALING', 'PAST_DUE'] }
          },
          orderBy: { createdAt: 'desc' },
          take: 1,
        }
      }
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const activeSubscription = user.subscriptions[0];

    if (!activeSubscription) {
      return NextResponse.json({
        tier: 'FREE',
        status: null,
        hasActiveSubscription: false,
      });
    }

    // Calculate days remaining
    const daysRemaining = Math.ceil(
      (activeSubscription.currentPeriodEnd.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    );

    return NextResponse.json({
      tier: user.subscriptionTier,
      status: activeSubscription.status,
      hasActiveSubscription: true,
      subscription: {
        id: activeSubscription.id,
        amount: activeSubscription.amount / 100,
        billingCycle: activeSubscription.billingCycle,
        currentPeriodStart: activeSubscription.currentPeriodStart,
        currentPeriodEnd: activeSubscription.currentPeriodEnd,
        daysRemaining,
        autoRenew: !activeSubscription.cancelAt,
      }
    });

  } catch (error) {
    console.error('Error fetching subscription status:', error);
    return NextResponse.json(
      { error: 'Failed to fetch subscription status' },
      { status: 500 }
    );
  }
}
