import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

/**
 * POST /api/subscriptions/cancel
 * Cancel active subscription (at period end)
 */
export async function POST() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Find active subscription
    const activeSubscription = await prisma.subscription.findFirst({
      where: {
        userId: session.user.id,
        status: { in: ['ACTIVE', 'TRIALING'] }
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!activeSubscription) {
      return NextResponse.json(
        { error: 'No active subscription found' },
        { status: 404 }
      );
    }

    // Cancel subscription at period end (don't downgrade immediately)
    const updated = await prisma.subscription.update({
      where: { id: activeSubscription.id },
      data: {
        // Cancel at period end
        cancelAt: activeSubscription.currentPeriodEnd,
        // cancelAtPeriodEnd moved to metadata or inferred
      }
    });

    // TODO: Cancel in Chargily Pay system
    // await cancelChargilySubscription(updated.id);

    return NextResponse.json({
      success: true,
      message: 'Subscription will be canceled at the end of the billing period',
      subscription: {
        id: updated.id,
        tier: updated.tier,
        currentPeriodEnd: updated.currentPeriodEnd,
        cancelAt: updated.cancelAt,
      }
    });

  } catch (error) {
    console.error('Error canceling subscription:', error);
    return NextResponse.json(
      { error: 'Failed to cancel subscription' },
      { status: 500 }
    );
  }
}
