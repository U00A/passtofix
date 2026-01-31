import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    // Ideally this would integrate with a payment gateway (Chargily)
    // For now, we'll simulate a manual payment or cash confirmation
    
    // We assume ID passed is the PLAN ID, but usually we pay a specific InstallmentPayment
    // Let's assume we find the next pending payment for this plan
    
    const nextPayment = await prisma.installmentPayment.findFirst({
        where: {
            planId: id,
            status: 'PENDING'
        },
        orderBy: { monthNumber: 'asc' }
    });

    if (!nextPayment) {
        return NextResponse.json({ error: 'No pending payments found' }, { status: 404 });
    }

    const updatedPayment = await prisma.installmentPayment.update({
        where: { id: nextPayment.id },
        data: {
            status: 'PAID',
            paidDate: new Date()
        }
    });

    // Check if plan is complete
    const remaining = await prisma.installmentPayment.count({
        where: { planId: id, status: 'PENDING' }
    });

    if (remaining === 0) {
        await prisma.installmentPlan.update({
            where: { id },
            data: { status: 'COMPLETED', completedAt: new Date() }
        });
    } else {
        // Increment current month
        await prisma.installmentPlan.update({
            where: { id },
            data: { currentMonth: { increment: 1 } }
        });
    }

    return NextResponse.json(updatedPayment);

  } catch (error) {
    console.error('[PAY_INSTALLMENT_ERROR]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
