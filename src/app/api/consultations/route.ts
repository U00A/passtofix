import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Prisma } from '@prisma/client';

// Validation schema for consultation booking
const consultationSchema = z.object({
  expertId: z.string(),
  type: z.enum(['INSTANT', 'SCHEDULED']),
  scheduledAt: z.string().optional().or(z.literal('')),
  duration: z.number().int().min(15).max(180),
  topic: z.string().min(10).max(200),
  description: z.string().min(20).max(1000),
});

/**
 * POST /api/consultations
 * Book a consultation with an expert
 */
export async function POST(req: NextRequest) {
  try {
    console.log('Consultation API: calling auth()...');
    const session = await auth();
    console.log('Consultation API: session retrieved', session?.user?.email);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validation = consultationSchema.safeParse(body);

    if (!validation.success) {
      console.log('Validation failed:', JSON.stringify(validation.error));
      const errorMessage = validation.error.issues[0]?.message || 'Invalid request';
      return NextResponse.json(
        { error: errorMessage },
        { status: 400 }
      );
    }

    const { expertId, type, scheduledAt, duration, topic, description } = validation.data;

    // Verify expert exists and is verified
    const expert = await prisma.user.findUnique({
      where: { id: expertId },
      select: {
        expertVerified: true,
        isExpert: true,
        consultationRate: true,
        minConsultation: true,
      }
    });

    if (!expert?.expertVerified || !expert.isExpert) {
      return NextResponse.json(
        { error: 'Expert not found or not verified' },
        { status: 404 }
      );
    }

    // Validate duration meets minimum
    if (duration < (expert.minConsultation || 15)) {
      return NextResponse.json(
        { error: `Minimum consultation duration is ${expert.minConsultation} minutes` },
        { status: 400 }
      );
    }

    // Calculate total cost (rate is per hour in cents)
    // Default to 50000 cents (500 DZD/hr) if expert hasn't set a rate
    const hourlyRate = expert.consultationRate || 50000;
    const hours = duration / 60;
    const amount = Math.round(hourlyRate * hours);
    
    // Chargily requires minimum 50 DZD (5000 cents)
    if (amount < 5000) {
      return NextResponse.json(
        { error: `Consultation cost (${(amount / 100).toFixed(0)} DZD) is below the minimum payment of 50 DZD. Please select a longer duration.` },
        { status: 400 }
      );
    }
    
    const platformFee = Math.round(amount * 0.20); // 20% platform fee
    const expertEarnings = amount - platformFee;

    // Create consultation
    const consultation = await prisma.consultation.create({
      data: {
        customerId: session.user.id,
        expertId,
        type: type === 'INSTANT' ? 'INSTANT_CHAT' : 'SCHEDULED_CALL',
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        duration,
        topic,
        description,
        amount,
        platformFee,
        expertEarnings,
        status: 'PENDING',
      },
      include: {
        expert: {
          select: {
            id: true,
            name: true,
            image: true,
          }
        }
      }
    }) as Prisma.ConsultationGetPayload<{
      include: {
        expert: {
          select: {
            id: true;
            name: true;
            image: true;
          }
        }
      }
    }>;

    return NextResponse.json({
      success: true,
      consultation: {
        id: consultation.id,
        expert: consultation.expert,
        type: consultation.type === 'INSTANT_CHAT' ? 'INSTANT' : 'SCHEDULED',
        scheduledAt: consultation.scheduledAt,
        duration: consultation.duration,
        topic: consultation.topic,
        totalCost: amount / 100, // Convert to DA
        status: consultation.status,
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating consultation:', error);
    return NextResponse.json(
      { error: 'Failed to create consultation' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/consultations
 * List user's consultations (as customer or expert)
 */
export async function GET(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const role = searchParams.get('role') || 'customer'; // 'customer' or 'expert'
    const status = searchParams.get('status'); // Optional filter

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};
    
    if (role === 'expert') {
      where.expertId = session.user.id;
    } else {
      where.customerId = session.user.id;
    }

    if (status) {
      where.status = status;
    }

    const consultations = await prisma.consultation.findMany({
      where,
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            image: true,
          }
        },
        expert: {
          select: {
            id: true,
            name: true,
            image: true,
          }
        },
        review: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      consultations: consultations.map(c => ({
        id: c.id,
        customer: c.customer,
        expert: c.expert,
        type: c.type === 'INSTANT_CHAT' ? 'INSTANT' : 'SCHEDULED',
        scheduledAt: c.scheduledAt,
        startedAt: c.startedAt,
        endedAt: c.completedAt,
        duration: c.duration,
        topic: c.topic,
        description: c.description,
        totalCost: c.amount / 100,
        status: c.status,
        hasReview: !!c.review,
        createdAt: c.createdAt,
      }))
    });

  } catch (error) {
    console.error('Error fetching consultations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch consultations' },
      { status: 500 }
    );
  }
}
