'use server';

import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { calculateUserAgeGroup } from '@/lib/feed/enhanced-algorithm';
import { revalidatePath } from 'next/cache';

export async function completeOnboarding(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: 'Unauthorized' };
  }

  const birthDateStr = formData.get('birthDate') as string;
  const interestsStr = formData.get('interests') as string;

  if (!birthDateStr || !interestsStr) {
    return { success: false, error: 'Missing required fields' };
  }

  const birthDate = new Date(birthDateStr);
  const interests = JSON.parse(interestsStr) as string[];

  if (isNaN(birthDate.getTime())) {
    return { success: false, error: 'Invalid birth date' };
  }

  const ageGroup = calculateUserAgeGroup(birthDate);

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        birthDate,
        interests,
        ageGroup,
        onboardingCompleted: true
      }
    });

    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Onboarding Error:', error);
    return { success: false, error: 'Failed to save profile' };
  }
}

