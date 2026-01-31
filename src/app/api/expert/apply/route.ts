import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Validation schema for expert application
const expertApplicationSchema = z.object({
  expertBio: z.string().min(100, 'Bio must be at least 100 characters').max(1000),
  expertYearsExp: z.number().int().min(1).max(50),
  categoryIds: z.array(z.string()).min(1, 'Select at least one category').max(5),
  consultationRate: z.number().int().min(50000, 'Minimum rate is 500 DA'), // In cents (500 DA = 50000 cents)
  minConsultation: z.number().int().min(15).max(180), // Minutes
});

/**
 * POST /api/expert/apply
 * Submit an application to become a verified expert
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Check if user already has an expert application
    const existingUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { isExpert: true, expertVerified: true }
    });

    if (existingUser?.expertVerified) {
      return NextResponse.json(
        { error: 'You are already a verified expert' },
        { status: 400 }
      );
    }

    if (existingUser?.isExpert) {
      return NextResponse.json(
        { error: 'Your expert application is pending review' },
        { status: 400 }
      );
    }

    // Parse and validate request body
    const body = await req.json();
    const validation = expertApplicationSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { expertBio, expertYearsExp, categoryIds, consultationRate, minConsultation } = validation.data;

    // Verify categories exist
    const categories = await prisma.category.findMany({
      where: { id: { in: categoryIds } }
    });

    if (categories.length !== categoryIds.length) {
      return NextResponse.json(
        { error: 'Invalid category IDs' },
        { status: 400 }
      );
    }
    
    // safe capture for tx
    const userId = session.user.id;

    // Update user and create expert categories
    await prisma.$transaction(async (tx) => {
      // Update user with expert info
      await tx.user.update({
        where: { id: userId },
        data: {
          isExpert: true,
          expertVerified: false, // Will be approved by admin
          expertBio,
          expertYearsExp,
          consultationRate,
          minConsultation,
        }
      });

      // Create expert category associations
      await tx.expertCategory.createMany({
        data: categoryIds.map(categoryId => ({
          userId: userId,
          categoryId,
        }))
      });
    });

    return NextResponse.json({
      success: true,
      message: 'Expert application submitted successfully. Pending admin review.'
    });

  } catch (error) {
    console.error('Error submitting expert application:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
