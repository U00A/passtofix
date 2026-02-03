import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * PATCH /api/consultations/[id]/complete
 * Expert marks a consultation as complete
 */
export async function PATCH(
  req: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Verify consultation exists and user is the expert
    const consultation = await prisma.consultation.findUnique({
      where: { id },
      select: {
        id: true,
        expertId: true,
        customerId: true,
        status: true,
        amount: true,
        expert: {
          select: {
            subscriptionTier: true,
            consultationsCount: true,
          }
        },
        chatThread: {
          select: {
            id: true,
          }
        }
      }
    });

    if (!consultation) {
      return NextResponse.json(
        { error: 'Consultation not found' },
        { status: 404 }
      );
    }

    if (consultation.expertId !== session.user.id) {
      return NextResponse.json(
        { error: 'You are not authorized to complete this consultation' },
        { status: 403 }
      );
    }

    if (consultation.status !== 'IN_PROGRESS') {
      return NextResponse.json(
        { error: `Cannot complete consultation with status: ${consultation.status}` },
        { status: 400 }
      );
    }

    // Calculate platform fee based on subscription tier
    let platformFeePercentage = 15; // Default 15%
    
    if (consultation.expert.subscriptionTier === 'EXPERT') {
      // EXPERT tier: 0% fee on first 10 consultations, then 10%
      if (consultation.expert.consultationsCount < 10) {
        platformFeePercentage = 0;
      } else {
        platformFeePercentage = 10;
      }
    }

    const platformFee = Math.round((consultation.amount * platformFeePercentage) / 100);
    const expertEarnings = consultation.amount - platformFee;

    // Update consultation and expert stats
    await prisma.$transaction([
      // Mark consultation as completed
      prisma.consultation.update({
        where: { id },
        data: {
          status: 'COMPLETED',
          completedAt: new Date(),
        }
      }),

      // Update expert stats (counter will be incremented by middleware)
      prisma.user.update({
        where: { id: consultation.expertId },
        data: {
          consultationsCount: { increment: 1 },
          consultationRevenue: { increment: expertEarnings },
        }
      })
    ]);

    // Send notification to customer to leave review
    if (consultation.chatThread) {
      await prisma.notification.create({
        data: {
          userId: consultation.customerId,
          type: 'REVIEW',
          title: 'Consultation Completed',
          content: 'The consultation has been marked as complete. Please leave a review for the expert.',
          link: `/chat/${consultation.chatThread.id}`,
        }
      });
    }

    // TODO: Process payment release

    return NextResponse.json({
      success: true,
      earnings: {
        total: consultation.amount / 100,
        platformFee: platformFee / 100,
        yourEarnings: expertEarnings / 100,
        feePercentage: platformFeePercentage,
      }
    });

  } catch (error) {
    console.error('Error completing consultation:', error);
    return NextResponse.json(
      { error: 'Failed to complete consultation' },
      { status: 500 }
    );
  }
}
