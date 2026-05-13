'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { UserRole, Prisma } from '@prisma/client';
import { StorefrontConfig } from '@/types/storefront';
import { auth } from '@/lib/auth';

async function getSessionUser() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  return user;
}

export async function updateBusinessProfile(formData: FormData) {
  const user = await getSessionUser();
  if (!user) throw new Error("Unauthorized");

  const businessName = formData.get('businessName') as string;
  const description = formData.get('description') as string;
  const banner = formData.get('banner') as string;
  const logo = formData.get('logo') as string;
  const status = formData.get('status') as string;
  const themeConfig = formData.get('themeConfig') as string;

  await prisma.businessProfile.update({
    where: { userId: user.id },
    data: {
        businessName,
        description,
        banner,
        logo,
        workingHours: JSON.stringify({ status: status }),
        themeConfig: themeConfig ? JSON.parse(themeConfig) : undefined // Ensure it's stored as JSON if it's a string, or direct object if schema allows
    }
  });

  revalidatePath(`/shops/${user.username}`);
  revalidatePath(`/dashboard/business/storefront`);
  
  return { success: true };
}

export async function getVendorStats() {
    // Mock stats for the dashboard page
    return {
        revenue: 450000,
        views: 1204,
        activeListings: 42,
        pendingOrders: 5
    };
}

export async function updateStorefrontConfigAction(config: StorefrontConfig) {
  const user = await getSessionUser();
  if (!user) throw new Error("Unauthorized");

  await prisma.businessProfile.update({
    where: { userId: user.id },
    data: {
      themeConfig: JSON.stringify(config) // Convert ThemeConfig to JSON string
    }
  });

  revalidatePath(`/shops/${user.username}`);
  revalidatePath(`/dashboard/business/design`); // Revalidate the editor page
  
  return { success: true };
}

export async function getStorefrontConfigAction() {
  const user = await getSessionUser();
  if (!user) return null;

  const profile = await prisma.businessProfile.findUnique({
    where: { userId: user.id },
    select: { themeConfig: true }
  });

  if (!profile?.themeConfig) return null;

  try {
    return JSON.parse(profile.themeConfig) as StorefrontConfig;
  } catch (e) {
    console.error("Failed to parse themeConfig in server action", e);
    return null;
  }
}
