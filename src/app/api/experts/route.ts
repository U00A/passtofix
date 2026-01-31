import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/experts
 * List and search verified experts
 * Query params: category, search, page, limit
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get('category');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = Math.min(parseInt(searchParams.get('limit') || '12'), 50);
    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {
      expertVerified: true,
      isExpert: true,
    };

    if (categoryId) {
      where.expertCategories = {
        some: { categoryId }
      };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { expertBio: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Fetch experts with pagination
    const [experts, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          name: true,
          username: true,
          image: true,
          expertBio: true,
          expertYearsExp: true,
          consultationRate: true,
          minConsultation: true,
          consultationsCount: true,
          averageRating: true,
          totalRatings: true,
          subscriptionTier: true,
          expertCategories: {
            select: {
              category: {
                select: {
                  id: true,
                  name: true,
                  icon: true,
                }
              }
            }
          }
        },
        orderBy: [
          { consultationsCount: 'desc' },
          { averageRating: 'desc' },
        ],
        skip,
        take: limit,
      }),
      prisma.user.count({ where })
    ]);

    // Transform response
    const transformedExperts = experts.map(expert => ({
      id: expert.id,
      name: expert.name,
      username: expert.username,
      image: expert.image,
      bio: expert.expertBio,
      yearsOfExperience: expert.expertYearsExp,
      hourlyRate: expert.consultationRate ? expert.consultationRate / 100 : 0, // Convert cents to DA
      minimumDuration: expert.minConsultation,
      completedConsultations: expert.consultationsCount,
      rating: expert.averageRating,
      reviewCount: expert.totalRatings,
      tier: expert.subscriptionTier,
      categories: expert.expertCategories.map(ec => ec.category),
    }));

    return NextResponse.json({
      experts: transformedExperts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      }
    });

  } catch (error) {
    console.error('Error fetching experts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch experts' },
      { status: 500 }
    );
  }
}
