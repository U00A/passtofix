import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/experts/featured
// Get featured experts (top-rated, verified)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '6');

    const experts = await prisma.user.findMany({
      where: {
        isExpert: true,
        expertVerified: true,
        averageRating: {
          gte: 4.0 // Minimum 4.0 rating
        }
      },
      select: {
        id: true,
        name: true,
        image: true,
        expertBio: true,
        averageRating: true,
        totalRatings: true,
        consultationsCount: true,
        expertCategories: {
          select: {
            category: {
              select: {
                name: true
              }
            }
          }
        },
        wilaya: {
          select: {
            nameAr: true
          }
        }
      },
      orderBy: [
        { averageRating: 'desc' },
        { totalRatings: 'desc' },
        { consultationsCount: 'desc' }
      ],
      take: limit
    });

    return NextResponse.json({
      success: true,
      experts
    });

  } catch (error) {
    console.error('Error fetching featured experts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch experts' },
      { status: 500 }
    );
  }
}
