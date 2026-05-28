import prisma from './prisma';

export type ActivityType = 
  | 'POSTED_PROBLEM'
  | 'POSTED_SOLUTION'
  | 'EARNED_ACHIEVEMENT'
  | 'CREATED_LISTING'
  | 'LEFT_REVIEW';

export async function logActivity({
  userId,
  type,
  targetId,
  metadata
}: {
  userId: string;
  type: ActivityType;
  targetId?: string;
  metadata?: any;
}) {
  try {
    await prisma.activityLog.create({
      data: {
        userId,
        type,
        targetId,
        metadata: metadata ? metadata : undefined,
      },
    });
  } catch (error) {
    console.error(`[ActivityLogger] Failed to log activity for user ${userId}:`, error);
    // Non-blocking error. We do not throw because activity logs shouldn't break the main request.
  }
}
