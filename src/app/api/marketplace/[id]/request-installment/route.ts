import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { z } from 'zod';

const requestSchema = z.object({
  downPayment: z.number().positive(),
  months: z.number().int().min(1).max(12),
});

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> } // params is a Promise in Next.js 15
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await req.json();
    const { downPayment, months } = requestSchema.parse(body);

    // 1. Fetch Item
    const item = await prisma.marketplaceItem.findUnique({
      where: { id },
      include: { seller: true }
    });

    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    if (item.sellerId === session.user.id) {
      return NextResponse.json({ error: 'Cannot request installment on your own item' }, { status: 400 });
    }
    
    // 2. Validate Amounts
    // Ensure down payment is at least 20% (or whatever business logic)
    const minDownPayment = Math.floor(item.price * 0.2);
    if (downPayment < minDownPayment) {
        return NextResponse.json({ 
            error: `Down payment must be at least ${minDownPayment} DZD (20%)` 
        }, { status: 400 });
    }

    const remainingAmount = item.price - downPayment;
    const monthlyPayment = Math.ceil(remainingAmount / months);

    // 3. Create Plan
    const plan = await prisma.installmentPlan.create({
      data: {
        marketplaceItemId: item.id,
        buyerId: session.user.id,
        sellerId: item.sellerId,
        totalAmount: item.price,
        downPayment,
        monthlyPayment,
        numberOfMonths: months,
        status: 'PENDING',
      }
    });

    return NextResponse.json(plan, { status: 201 });

  } catch (error) {
    console.error('[INSTALLMENT_REQUEST_ERROR]', error);
    if (error instanceof z.ZodError) {
        return NextResponse.json({ error: 'Invalid input', details: (error as z.ZodError).issues }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
