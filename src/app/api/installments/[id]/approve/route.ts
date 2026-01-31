import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { addMonths } from 'date-fns';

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
    const plan = await prisma.installmentPlan.findUnique({
      where: { id },
    });

    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
    }

    if (plan.sellerId !== session.user.id) {
      return NextResponse.json({ error: 'Only the seller can approve' }, { status: 403 });
    }

    if (plan.status !== 'PENDING') {
      return NextResponse.json({ error: 'Plan is not pending' }, { status: 400 });
    }

    // Generate Payment Schedule
    const payments = [];
    const currentDate = new Date();

    for (let i = 1; i <= plan.numberOfMonths; i++) {
        const dueDate = addMonths(currentDate, i);
        payments.push({
            monthNumber: i,
            amount: plan.monthlyPayment,
            dueDate: dueDate,
            status: 'PENDING' as const,
        });
    }

    const updatedPlan = await prisma.installmentPlan.update({
      where: { id },
      data: {
        status: 'ACTIVE',
        approvedAt: new Date(),
        payments: {
            create: payments
        }
      },
      include: { payments: true }
    });

    return NextResponse.json(updatedPlan);

  } catch (error) {
    console.error('[APPROVE_INSTALLMENT_ERROR]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
