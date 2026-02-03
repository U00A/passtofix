import { Prisma, PrismaClient } from '@prisma/client';

/**
 * Creates or retrieves a chat thread for a consultation.
 * Uses upsert to ensure idempotency.
 *
 * @param consultationId The ID of the consultation
 * @param customerId The ID of the customer
 * @param expertId The ID of the expert
 * @param tx Prisma transaction client or instance
 * @returns The chat thread
 */
export async function createConsultationChat(
  consultationId: string,
  customerId: string,
  expertId: string,
  tx: Prisma.TransactionClient | PrismaClient
) {
  return tx.chatThread.upsert({
    where: { consultationId },
    create: {
      type: 'CONSULTATION',
      consultationId,
      participants: {
        create: [
          { userId: customerId },
          { userId: expertId }
        ]
      }
    },
    update: {} // No update needed if exists
  });
}
