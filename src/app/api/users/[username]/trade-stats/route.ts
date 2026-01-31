import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await params;
    // Find user by username or ID
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { username: username },
          { id: username }
        ]
      },
      select: {
        completedPurchases: true,
        completedSales: true,
        averageRating: true,
        totalRatings: true,
        isExpert: true,
        expertVerified: true,
        subscriptionTier: true,
        createdAt: true,
      }
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Calculate total trades
    const totalTrades = user.completedPurchases + user.completedSales;

    // Calculate account age in months
    const accountAgeMonths = Math.floor(
      (Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24 * 30)
    );

    const trustLevel = calculateTrustLevel(
      totalTrades,
      user.averageRating,
      accountAgeMonths
    );

    return NextResponse.json({
      totalTrades,
      completedPurchases: user.completedPurchases,
      completedSales: user.completedSales,
      averageRating: user.averageRating,
      totalRatings: user.totalRatings,
      isExpertVerified: user.expertVerified,
      subscriptionTier: user.subscriptionTier,
      accountAgeMonths,
      trustLevel,
    });
  } catch (error) {
    console.error('Error fetching trade stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trade stats' },
      { status: 500 }
    );
  }
}

/**
 * Calculate user trust level based on trade activity, ratings, and account age
 */
function calculateTrustLevel(
  totalTrades: number,
  avgRating: number,
  accountAgeMonths: number
): 'new' | 'trusted' | 'veteran' | 'elite' {
  const score = 
    (totalTrades * 2) + 
    (avgRating * 10) + 
    (accountAgeMonths * 0.5);

  if (score >= 100) return 'elite';
  if (score >= 50) return 'veteran';
  if (score >= 20) return 'trusted';
  return 'new';
}
