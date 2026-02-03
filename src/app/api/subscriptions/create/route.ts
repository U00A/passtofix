import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schema for subscription creation
const subscriptionSchema = z.object({
  tier: z.enum(['PRO', 'EXPERT']),
  billingCycle: z.enum(['MONTHLY', 'YEARLY']),
});

// Pricing configuration (in cents/DA)
const PRICING = {
  PRO: {
    MONTHLY: 199900, // 1999 DA/month
    YEARLY: 1999900, // 19999 DA/year (16% savings)
  },
  EXPERT: {
    MONTHLY: 499900, // 4999 DA/month
    YEARLY: 4999900, // 49999 DA/year (16% savings)
  }
} as const;

/**
 * POST /api/subscriptions/create
 * Create a new subscription (upgrade or purchase)
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validation = subscriptionSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { tier, billingCycle } = validation.data;

    // Check current subscription status
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        subscriptionTier: true,
        subscriptions: {
          where: {
            status: { in: ['ACTIVE', 'TRIALING'] }
          },
          orderBy: { createdAt: 'desc' },
          take: 1,
        }
      }
    });

    // Check if user is downgrading (not allowed mid-cycle)
    if (user?.subscriptionTier === 'EXPERT' && tier === 'PRO') {
      return NextResponse.json(
        { error: 'Cannot downgrade from EXPERT to PRO. Cancel your current subscription first.' },
        { status: 400 }
      );
    }

    // Get amount
    const amount = PRICING[tier][billingCycle];

    // Calculate billing dates
    const startDate = new Date();
    const endDate = new Date(startDate);
    if (billingCycle === 'MONTHLY') {
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    // Create subscription
    const userId = session.user.id; // Extract before transaction to avoid type narrowing issues

    const subscription = await prisma.$transaction(async (tx) => {
      // Cancel any existing active subscriptions
      if (user?.subscriptions && user.subscriptions.length > 0) {
        await tx.subscription.update({
          where: { id: user.subscriptions[0].id },
          data: { status: 'CANCELED' }
        });
      }

      // Create new subscription
      const newSubscription = await tx.subscription.create({
        data: {
          userId: userId,
          tier,
          status: 'PENDING',
          amount,
          billingCycle,
          currentPeriodStart: startDate,
          currentPeriodEnd: endDate,
        }
      });

      return newSubscription;
    });

    // Create Chargily Pay checkout session
    const apiKey = process.env.CHARGILY_SECRET_KEY;
    let checkoutUrl = null;

    if (apiKey) {
      const chargilyPayload = {
        amount: amount / 100, // Convert cents to DA
        currency: 'dzd',
        success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/pricing?payment=success`,
        failure_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/pricing?payment=failed`,
        metadata: {
          subscription_id: subscription.id,
          user_id: userId,
          type: 'subscription'
        },
        webhook_endpoint: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/payments/webhook`,
      };

      try {
        const baseUrl = process.env.CHARGILY_API_URL || 'https://pay.chargily.net/test/api/v2';
        const response = await fetch(`${baseUrl}/checkouts`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(chargilyPayload),
        });

        if (response.ok) {
          const chargilyData = await response.json();
          checkoutUrl = chargilyData.checkout_url;
        } else {
          console.error('Chargily Subscription Error:', await response.text());
        }
      } catch (chargilyError) {
        console.error('Chargily Network Error:', chargilyError);
      }
    }

    return NextResponse.json({
      success: true,
      checkoutUrl,
      subscription: {
        id: subscription.id,
        tier: subscription.tier,
        amount: amount / 100, // Convert to DA
        billingCycle: subscription.billingCycle,
        currentPeriodEnd: subscription.currentPeriodEnd,
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating subscription:', error);
    return NextResponse.json(
      { error: 'Failed to create subscription' },
      { status: 500 }
    );
  }
}
