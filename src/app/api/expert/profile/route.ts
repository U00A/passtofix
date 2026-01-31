import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const profileSchema = z.object({
  bio: z.string().optional(),
  yearsOfExperience: z.number().min(0).optional(),
  consultationRate: z.number().min(0).optional(),
  minConsultation: z.number().min(15).optional(),
  categories: z.array(z.string()).optional(), // Array of Category IDs
});

export async function PATCH(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const body = await req.json();
    const validatedData = profileSchema.parse(body);

    // Verify user is expert
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { isExpert: true }
    });

    if (!user?.isExpert) {
      return new NextResponse('User is not an expert', { status: 403 });
    }

    // Update User fields
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        expertBio: validatedData.bio,
        expertYearsExp: validatedData.yearsOfExperience,
        consultationRate: validatedData.consultationRate,
        minConsultation: validatedData.minConsultation,
      }
    });

    // Update Categories if provided
    if (validatedData.categories) {
      // Transaction to replace categories
      await prisma.$transaction(async (tx) => {
        // Delete existing
        await tx.expertCategory.deleteMany({
          where: { userId: session.user.id }
        });

        // Create new
        if (validatedData.categories && validatedData.categories.length > 0) {
           await tx.expertCategory.createMany({
             data: validatedData.categories.map((catId) => ({
               userId: session.user.id,
               categoryId: catId
             }))
           });
        }
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
        return new NextResponse('Invalid request data', { status: 400 });
    }
    console.error('Error updating expert profile:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
