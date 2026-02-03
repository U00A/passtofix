import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { createConsultationChat } from '@/lib/chat-service';
import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * PATCH /api/consultations/[id]/accept
 * Expert accepts a consultation request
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
        status: true,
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
        { error: 'You are not authorized to accept this consultation' },
        { status: 403 }
      );
    }

    if (consultation.status !== 'PENDING') {
      return NextResponse.json(
        { error: `Cannot accept consultation with status: ${consultation.status}` },
        { status: 400 }
      );
    }

    // Use transaction to update consultation, create chat, and notify
    const { updated } = await prisma.$transaction(async (tx) => {
      // Update consultation status
      const updated = await tx.consultation.update({
        where: { id },
        data: {
          status: 'ACCEPTED',
          startedAt: new Date(),
        },
        include: {
          customer: {
            select: {
              id: true,
              name: true,
              email: true,
            }
          }
        }
      });

      // Create chat thread for consultation
      const chatThread = await createConsultationChat(
        updated.id,
        updated.customer.id,
        session.user.id!,
        tx
      );

      // Send notification to customer
      await tx.notification.create({
        data: {
          userId: updated.customer.id,
          type: 'SYSTEM',
          title: 'Consultation Accepted',
          content: `Your consultation request has been accepted. You can now start chatting with the expert.`,
          link: `/messages/${chatThread.id}`,
        }
      });

      return { updated, chatThread };
    });

    return NextResponse.json({
      success: true,
      consultation: {
        id: updated.id,
        status: updated.status,
        startedAt: updated.startedAt,
      }
    });

  } catch (error) {
    console.error('Error accepting consultation:', error);
    return NextResponse.json(
      { error: 'Failed to accept consultation' },
      { status: 500 }
    );
  }
}
