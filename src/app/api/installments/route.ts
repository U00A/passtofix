import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const plans = await prisma.installmentPlan.findMany({
      where: {
        OR: [
          { buyerId: session.user.id },
          { sellerId: session.user.id }
        ]
      },
      include: {
        marketplaceItem: {
            select: { title: true, price: true, slug: true, images: { take: 1 } }
        },
        buyer: { select: { name: true, image: true } },
        seller: { select: { name: true, image: true } },
        payments: { orderBy: { monthNumber: 'asc' } }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(plans);

  } catch (error) {
    console.error('[GET_INSTALLMENTS_ERROR]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
