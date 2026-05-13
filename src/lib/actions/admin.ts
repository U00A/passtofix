'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { UserRole, ReportStatus } from '@prisma/client';

async function checkAdmin() {
  const session = await auth();
  if (!session || session.user.role !== UserRole.ADMIN) {
    throw new Error("Unauthorized");
  }
}

export async function getAllUsers() {
  await checkAdmin();
  return prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      email: true,
      name: true,
      username: true,
      role: true,
      createdAt: true,
      onboardingCompleted: true,
      subscriptionTier: true,
      isActive: true,
    }
  });
}

export async function getAllProblems() {
  await checkAdmin();
  return prisma.problem.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      author: {
        select: { name: true, username: true }
      }
    }
  });
}

export async function getAllMarketplaceItems() {
  await checkAdmin();
  return prisma.marketplaceItem.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      seller: {
        select: { name: true, username: true }
      }
    }
  });
}

export async function toggleUserStatus(userId: string, isActive: boolean) {
  await checkAdmin();
  await prisma.user.update({
    where: { id: userId },
    data: { isActive }
  });
  revalidatePath('/admin/users');
  return { success: true };
}

export async function deleteProblem(problemId: string) {
  await checkAdmin();
  await prisma.problem.delete({
    where: { id: problemId }
  });
  revalidatePath('/admin/content');
  return { success: true };
}

export async function deleteMarketplaceItem(itemId: string) {
  await checkAdmin();
  await prisma.marketplaceItem.delete({
    where: { id: itemId }
  });
  revalidatePath('/admin/content');
  return { success: true };
}

export async function getAdminStats() {
  await checkAdmin();
  const [userCount, shopCount, problemCount, itemCount, reportCount] = await Promise.all([
    prisma.user.count(),
    prisma.businessProfile.count(),
    prisma.problem.count(),
    prisma.marketplaceItem.count(),
    prisma.report.count({ where: { status: 'PENDING' } }),
  ]);

  return {
    userCount,
    shopCount,
    problemCount,
    itemCount,
    reportCount,
  };
}

export async function updateUserRole(userId: string, role: UserRole) {
  await checkAdmin();
  await prisma.user.update({
    where: { id: userId },
    data: { role }
  });
  revalidatePath('/admin/users');
  return { success: true };
}

export async function getAllShops() {
  await checkAdmin();
  return prisma.businessProfile.findMany({
    include: {
      user: {
        select: {
          email: true,
          username: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });
}

export async function verifyShop(shopId: string, verified: boolean) {
  await checkAdmin();
  await prisma.businessProfile.update({
    where: { id: shopId },
    data: { 
      verified,
      verifiedAt: verified ? new Date() : null
    }
  });
  revalidatePath('/admin/shops');
  return { success: true };
}

export async function getAllReports() {
  await checkAdmin();
  return prisma.report.findMany({
    include: {
      reporter: {
        select: { name: true, email: true }
      },
      reportedUser: {
        select: { name: true, username: true }
      },
      reportedProblem: {
        select: { title: true, slug: true }
      },
      reportedItem: {
        select: { title: true, slug: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });
}

export async function updateReportStatus(reportId: string, status: ReportStatus) {
  await checkAdmin();
  await prisma.report.update({
    where: { id: reportId },
    data: { status }
  });
  revalidatePath('/admin/problems');
  return { success: true };
}

export async function getExpertApplications() {
  await checkAdmin();
  return prisma.user.findMany({
    where: {
      isExpert: true,
      expertVerified: false
    },
    select: {
      id: true,
      name: true,
      email: true,
      username: true,
      expertBio: true,
      expertYearsExp: true,
      createdAt: true
    },
    orderBy: { createdAt: 'desc' }
  });
}

export async function verifyExpert(userId: string, verified: boolean) {
  await checkAdmin();
  await prisma.user.update({
    where: { id: userId },
    data: { 
      expertVerified: verified,
      expertVerifiedAt: verified ? new Date() : null
    }
  });
  revalidatePath('/admin/experts');
  return { success: true };
}
