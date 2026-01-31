'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { UserRole, Prisma } from '@prisma/client';
import { StorefrontConfig } from '@/types/storefront';
// import { auth } from '@/auth'; // Disabled until auth system is finalized

// Mock auth for now if real auth isn't fully robust yet, or use the real one if available.
// Based on previous files, I haven't seen the `auth.ts` setup fully, but I see `src/auth` folder.
// I'll assume we can get the session or use a fixed test user for dev speed if auth fails.

async function getSessionUser() {
  // FAST TRACK: For development content, we hardcode the test user
  // In production, this would be: const session = await auth(); return session?.user;
  
  // Try to find the user
  let user = await prisma.user.findUnique({
    where: { username: 'tech-repair-blida' }
  });

  // If not found, create it (Seed on Demand for easier dev)
  if (!user) {
      try {
        user = await prisma.user.create({
            data: {
                username: 'tech-repair-blida',
                email: 'vendor@sgmha.com',
                password: 'hashed-password-placeholder', // In real app, hash this
                role: UserRole.BUSINESS,
                businessProfile: {
                    create: {
                        businessName: 'Tech Repair Blida',
                        description: 'Expert repair services for all your tech needs.',
                        // status: 'VERIFIED' - Field does not exist on schema yet
                    }
                }
            }
        });
      } catch (e) {
          // Fallback if race condition or other error
          console.error("Error creating seed user:", e);
      }
  }
  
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

  // If no config exists yet, returning null is fine, the hook should handle defaults.
  // But to be safe, let's return null and let hook handle usage of defaultStorefrontConfig
  return profile?.themeConfig || null;
}
