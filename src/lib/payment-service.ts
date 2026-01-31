import { prisma } from '@/lib/prisma';
import { ConsultationType } from '@prisma/client';

export async function finalizePayment(paymentId: string, chargilyData?: any) {
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { consultation: true }
  });

  if (!payment) throw new Error('Payment not found');
  if (payment.status === 'PAID') return payment; // Already processed

  // 1. Update Payment
  const updatedPayment = await prisma.payment.update({
    where: { id: paymentId },
    data: {
      status: 'PAID',
      paidAt: new Date(),
      chargilyEventId: chargilyData?.event_id,
    }
  });

  // 2. Update Consultation & Create Chat
  if (payment.consultationId && payment.consultation) {
    const consultation = payment.consultation;
    
    // Update Consultation Status
    await prisma.consultation.update({
      where: { id: consultation.id },
      data: { 
        status: consultation.type === 'INSTANT_CHAT' ? 'IN_PROGRESS' : 'SCHEDULED' 
      }
    });

    // Create Chat Thread (if not exists)
    // We expect both Customer and Expert to be in the chat
    // Check if thread exists first
    const existingThread = await prisma.chatThread.findUnique({
        where: { consultationId: consultation.id }
    });

    if (!existingThread) {
        await prisma.chatThread.create({
            data: {
                type: 'CONSULTATION',
                consultationId: consultation.id,
                participants: {
                    create: [
                        { userId: consultation.customerId },
                        { userId: consultation.expertId }
                    ]
                }
            }
        });
        console.log(`Chat thread created for consultation ${consultation.id}`);
    }
  }

  return updatedPayment;
}
