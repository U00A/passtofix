import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Schema for checkout request
const checkoutSchema = z.object({
  consultationId: z.string(),
  amount: z.number().min(50),
  metadata: z.any().optional(),
  redirectUrl: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validation = checkoutSchema.safeParse(body);

    if (!validation.success) {
      const issue = validation.error.issues[0];
      const message = issue.path.includes('amount') 
        ? 'Payment amount is too low. Minimum is 50 DZD.' 
        : issue.message;
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const { consultationId, amount, metadata, redirectUrl } = validation.data;
    const userId = session.user.id;

    // Chargily API Configuration
    const apiKey = process.env.CHARGILY_SECRET_KEY;
    if (!apiKey) {
      console.error('CHARGILY_SECRET_KEY is missing');
      return NextResponse.json({ error: 'Payment configuration error' }, { status: 500 });
    }

    // Verify or Calculate Fees
    let platformFee = 0;
    let netAmount = 0;
    const amountInCents = Math.round(amount * 100);

    // Verify Consultation and Calculate Fees
    const consultation = await prisma.consultation.findUnique({
      where: { id: consultationId }
    });

    if (!consultation) {
      return NextResponse.json({ error: 'Consultation not found' }, { status: 404 });
    }

    // Use consultation's pre-calculated fees if possible, or recalculate to match
    platformFee = consultation.platformFee;
    netAmount = consultation.expertEarnings;

    // Create Payment Record first
    const payment = await prisma.payment.create({
      data: {
        amount: amountInCents,
        currency: 'DZD',
        status: 'PENDING',
        payerId: userId,
        consultationId: consultationId,
        platformFee,
        netAmount,
        metadata: JSON.stringify(metadata || {}),
      }
    });

    // Derive base URL from request headers so redirects work on any environment
    const origin = req.headers.get('origin');
    const host = req.headers.get('host');
    const proto = req.headers.get('x-forwarded-proto') || 'http';
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || origin || `${proto}://${host}`;

    // Call Chargily API
    // Docs: https://dev.chargily.com/pay-v2/api-reference/checkouts/create
    const chargilyPayload = {
      amount: amount,
       // Checking docs: "amount": 1000 (DZD).
      currency: 'dzd',
      success_url: redirectUrl || `${baseUrl}/payment/success?id=${payment.id}`,
      failure_url: `${baseUrl}/payment/failed?id=${payment.id}`,
      metadata: {
        payment_id: payment.id,
        user_id: userId,
        ...metadata
      },
      webhook_endpoint: `${baseUrl}/api/payments/webhook`,
    };

    const response = await fetch('https://pay.chargily.net/test/api/v2/checkouts', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(chargilyPayload),
    });

    const chargilyData = await response.json();

    if (!response.ok) {
      console.error('Chargily Error:', chargilyData);
      // Rollback payment record if needed or mark failed
      await prisma.payment.update({
        where: { id: payment.id },
        data: { status: 'FAILED' }
      });
      return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 });
    }

    // Update payment with checkout details
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        chargilyCheckoutId: chargilyData.id,
        checkoutUrl: chargilyData.checkout_url,
      }
    });

    return NextResponse.json({ 
      checkoutUrl: chargilyData.checkout_url,
      paymentId: payment.id 
    });

  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
