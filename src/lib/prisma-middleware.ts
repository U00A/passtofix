import { Prisma, PrismaClient } from '@prisma/client';

/**
 * Creates a Prisma Client extension that automatically updates trade counters and ratings
 * when transactions complete or reviews are created/updated/deleted.
 */
export function createTradeCounterExtension(prisma: PrismaClient) {
  return Prisma.defineExtension({
    name: 'tradeCounter',
    query: {
      transaction: {
        async update({ args, query }) {
          // Execute the update first
          const result = await query(args);

          // Check if status was changed to COMPLETED
          if (args.data?.status === 'COMPLETED') {
            // Fire and forget: update counters asynchronously
            (async () => {
              try {
                const transaction = await prisma.transaction.findUnique({
                  where: args.where,
                  select: {
                    id: true,
                    status: true,
                    buyerId: true,
                    sellerId: true
                  }
                });

                if (transaction && transaction.status === 'COMPLETED') {
                  // Increment buyer's purchase count
                  await prisma.user.update({
                    where: { id: transaction.buyerId },
                    data: { completedPurchases: { increment: 1 } }
                  });

                  // Increment seller's sales count
                  await prisma.user.update({
                    where: { id: transaction.sellerId },
                    data: { completedSales: { increment: 1 } }
                  });
                }
              } catch (error) {
                console.error('Failed to update trade counters asynchronously:', error);
              }
            })();
          }

          return result;
        },
      },
      review: {
        async create({ args, query }) {
          const result = await query(args);

          // Recalculate ratings for the reviewee
          if (args.data.revieweeId) {
            // Fire and forget
            recalculateUserRating(prisma, args.data.revieweeId as string).catch((error) => {
              console.error('Failed to recalculate user rating (create):', error);
            });
          }

          return result;
        },
        async update({ args, query }) {
          // Get the review first to find revieweeId
          // We keep this awaited to ensure we target the correct user before the review might change/move
          const review = await prisma.review.findUnique({
            where: args.where,
            select: { revieweeId: true }
          });

          const result = await query(args);

          if (review?.revieweeId) {
            // Fire and forget
            recalculateUserRating(prisma, review.revieweeId).catch((error) => {
              console.error('Failed to recalculate user rating (update):', error);
            });
          }

          return result;
        },
        async delete({ args, query }) {
          // Get the review before deletion
          // We keep this awaited because once deleted, we can't fetch it
          const review = await prisma.review.findUnique({
            where: args.where,
            select: { revieweeId: true }
          });

          const result = await query(args);

          if (review?.revieweeId) {
            // Fire and forget
            recalculateUserRating(prisma, review.revieweeId).catch((error) => {
              console.error('Failed to recalculate user rating (delete):', error);
            });
          }

          return result;
        },
      },
    },
  });
}

/**
 * Helper function to recalculate a user's average rating and total ratings
 */
async function recalculateUserRating(prisma: PrismaClient, revieweeId: string) {
  const stats = await prisma.review.aggregate({
    where: { revieweeId },
    _avg: { rating: true },
    _count: { id: true }
  });

  await prisma.user.update({
    where: { id: revieweeId },
    data: {
      averageRating: stats._avg.rating || 0,
      totalRatings: stats._count.id
    }
  });
}
