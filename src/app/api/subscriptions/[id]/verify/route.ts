import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const subscription = await prisma.subscription.findUnique({
      where: { id },
      include: { user: true }
    });

    if (!subscription) {
      return NextResponse.json({ error: 'Subscription not found' }, { status: 404 });
    }

    // Verify ownership
    if (subscription.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // If it's already active, just return success
    if (subscription.status === 'ACTIVE') {
      return NextResponse.json({ status: 'ACTIVE', subscription });
    }

    // Call Chargily API to check the original checkout status if we have the checkout ID
    // Wait, the checkout URL is saved in `create` response, but not in DB.
    // If we can't look up by checkout ID, we check if the webhook processed it.
    // But what if it hasn't yet? We can do a fetch to Chargily if we passed checkout_id.
    // Let's check if the client passed `checkout_id` in search params
    const searchParams = req.nextUrl.searchParams;
    const checkoutId = searchParams.get('checkout_id');

    let isPaid = false;

    if (process.env.CHARGILY_SECRET_KEY && checkoutId) {
      const response = await fetch(`https://pay.chargily.net/test/api/v2/checkouts/${checkoutId}`, {
        headers: {
          'Authorization': `Bearer ${process.env.CHARGILY_SECRET_KEY}`
        }
      });
      
      if (response.ok) {
        const chargilyData = await response.json();
        if (chargilyData.status === 'paid') {
          isPaid = true;
        }
      }
    }

    // If the checkout is verified as paid but webhook hasn't fired yet
    if (isPaid && subscription.status !== 'ACTIVE') {
      // Manually process the upgrade
      const updatedSubscription = await prisma.subscription.update({
        where: { id },
        data: {
          status: 'ACTIVE',
          chargilySubId: checkoutId, // Store checkout ID as reference
          user: {
            update: {
              subscriptionTier: subscription.tier,
              subscriptionEndsAt: subscription.currentPeriodEnd,
              ...(subscription.tier === 'EXPERT' ? { isExpert: true } : {})
            }
          }
        }
      });

      return NextResponse.json({ status: 'ACTIVE', verified: true, subscription: updatedSubscription });
    } 

    return NextResponse.json({ status: subscription.status, verified: false });

  } catch (error) {
    console.error('Subscription verification error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
