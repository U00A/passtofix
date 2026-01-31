import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { finalizePayment } from '@/lib/payment-service';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }



    const payment = await prisma.payment.findUnique({
      where: { id },
      include: { consultation: true }
    });

    if (!payment) {
        return NextResponse.json({ error: 'Payment not found' }, { status: 404 });
    }

    // Verify ownership
    if (payment.payerId !== session.user.id) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (payment.status === 'PAID') {
        return NextResponse.json({ status: 'PAID', payment });
    }

    // Call Chargily API to check status
    // For Test Mode, we might want to assume it's valid if we just came from success page?
    // Or we strictly verify.
    // Docs: GET https://pay.chargily.net/test/api/v2/checkouts/:id
    
    let isPaid = false;
    let chargilyData = null;

    if (process.env.CHARGILY_SECRET_KEY && payment.chargilyCheckoutId) {
        const response = await fetch(`https://pay.chargily.net/test/api/v2/checkouts/${payment.chargilyCheckoutId}`, {
            headers: {
                'Authorization': `Bearer ${process.env.CHARGILY_SECRET_KEY}`
            }
        });
        
        if (response.ok) {
            chargilyData = await response.json();
            if (chargilyData.status === 'paid') {
                isPaid = true;
            }
        }
    }

    // Localhost Override: If we are on localhost and verify flag is passed?
    // Or just trust the API check.
    // Since user paid on Chargily, API SHOULD return paid.
    
    // Fallback: If we can't verify (e.g. no checkout ID), maybe fail?
    // But Step 1994 showed successful checkout with ID.

    if (isPaid) {
        await finalizePayment(payment.id, chargilyData);
        return NextResponse.json({ status: 'PAID', verified: true });
    } 

    return NextResponse.json({ status: payment.status });

  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
