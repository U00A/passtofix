import { Prisma, PrismaClient } from '@prisma/client';

/**
 * Creates a Prisma Client extension that automatically updates trade counters and ratings
 * when transactions complete or reviews are created/updated/deleted.
 */
export function createTradeCounterExtension() {
  return Prisma.defineExtension({
    name: 'tradeCounter',
    query: {
      transaction: {
        async update({ args, query }) {
          // Execute the update first
          const result = await query(args);

          // Check if status was changed to COMPLETED
          if (args.data?.status === 'COMPLETED') {
            const prisma = new PrismaClient();
            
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
            } finally {
              await prisma.$disconnect();
            }
          }

          return result;
        },
      },
      review: {
        async create({ args, query }) {
          const result = await query(args);

          // Recalculate ratings for the reviewee
          if (args.data.revieweeId) {
            const prisma = new PrismaClient();
            
            try {
              await recalculateUserRating(prisma, args.data.revieweeId as string);
            } finally {
              await prisma.$disconnect();
            }
          }

          return result;
        },
        async update({ args, query }) {
          // Get the review first to find revieweeId
          const prisma = new PrismaClient();
          
          try {
            const review = await prisma.review.findUnique({
              where: args.where,
              select: { revieweeId: true }
            });

            const result = await query(args);

            if (review?.revieweeId) {
              await recalculateUserRating(prisma, review.revieweeId);
            }

            return result;
          } finally {
            await prisma.$disconnect();
          }
        },
        async delete({ args, query }) {
          // Get the review before deletion
          const prisma = new PrismaClient();
          
          try {
            const review = await prisma.review.findUnique({
              where: args.where,
              select: { revieweeId: true }
            });

            const result = await query(args);

            if (review?.revieweeId) {
              await recalculateUserRating(prisma, review.revieweeId);
            }

            return result;
          } finally {
            await prisma.$disconnect();
          }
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

