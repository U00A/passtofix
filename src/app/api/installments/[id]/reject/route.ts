import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { NotificationType } from '@prisma/client';

// POST /api/installments/[id]/reject
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    // const body = await req.json();
    // const { reason } = body;

    const plan = await prisma.installmentPlan.findUnique({
      where: { id },
      select: {
        sellerId: true,
        status: true,
        buyerId: true,
        marketplaceItem: {
          select: {
            title: true
          }
        }
      }
    });

    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
    }

    if (plan.sellerId !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    if (plan.status !== 'PENDING') {
      return NextResponse.json({ error: 'Plan is not pending' }, { status: 400 });
    }

    await prisma.installmentPlan.update({
      where: { id },
      data: {
        status: 'CANCELLED',
        // defaultedAt? No. REJECTED is final state for non-started.
      }
    });

    // Notify Buyer
    await prisma.notification.create({
      data: {
        userId: plan.buyerId,
        type: NotificationType.TRANSACTION,
        title: 'Installment Plan Rejected',
        content: `Your installment plan for "${plan.marketplaceItem.title}" has been rejected by the seller.`,
        link: `/installments/${id}`,
      }
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Error rejecting installment plan:', error);
    return NextResponse.json({ error: 'Failed to reject plan' }, { status: 500 });
  }
}
