import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/expert/[id]
 * Get detailed expert profile
 */
export async function GET(
  req: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const expert = await prisma.user.findUnique({
      where: { 
        id,
        expertVerified: true,
        isExpert: true,
      },
      select: {
        id: true,
        name: true,
        username: true,
        image: true,
        bio: true,
        expertBio: true,
        expertYearsExp: true,
        consultationRate: true,
        minConsultation: true,
        consultationsCount: true,
        consultationRevenue: true,
        averageRating: true,
        totalRatings: true,
        subscriptionTier: true,
        createdAt: true,
        wilaya: {
          select: {
            id: true,
            name: true,
          }
        },
        expertCategories: {
          select: {
            category: {
              select: {
                id: true,
                name: true,
                slug: true,
                icon: true,
              }
            }
          }
        },
        _count: {
          select: {
            problems: true,
            comments: true,
          }
        }
      }
    });

    if (!expert) {
      return NextResponse.json(
        { error: 'Expert not found' },
        { status: 404 }
      );
    }

    // Get recent reviews (consultations with ratings)
    const recentReviews = await prisma.consultationReview.findMany({
      where: { 
        consultation: {
          expertId: id,
          status: 'COMPLETED'
        }
      },
      select: {
        id: true,
        rating: true,
        comment: true,
        createdAt: true,
        consultation: {
          select: {
            customer: {
              select: {
                name: true,
                image: true,
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    return NextResponse.json({
      id: expert.id,
      name: expert.name,
      username: expert.username,
      image: expert.image,
      bio: expert.bio,
      expertBio: expert.expertBio,
      yearsOfExperience: expert.expertYearsExp,
      hourlyRate: expert.consultationRate ? expert.consultationRate / 100 : 0,
      minimumDuration: expert.minConsultation,
      completedConsultations: expert.consultationsCount,
      totalRevenue: expert.consultationRevenue ? expert.consultationRevenue / 100 : 0,
      rating: expert.averageRating,
      reviewCount: expert.totalRatings,
      tier: expert.subscriptionTier,
      location: expert.wilaya?.name,
      joinedAt: expert.createdAt,
      categories: expert.expertCategories.map(ec => ec.category),
      stats: {
        questionsAnswered: expert._count.comments,
        problemsSolved: expert._count.problems,
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recentReviews: recentReviews.map((review: any) => ({
        id: review.id,
        rating: review.rating,
        comment: review.comment,
        date: review.createdAt,
        customerName: review.consultation?.customer?.name || 'Anonymous',
        customerImage: review.consultation?.customer?.image,
      }))
    });

  } catch (error) {
    console.error('Error fetching expert profile:', error);
    return NextResponse.json(
      { error: 'Failed to fetch expert profile' },
      { status: 500 }
    );
  }
}
