'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { UserRole, ReportStatus, TicketStatus, TicketPriority } from '@prisma/client';

async function checkAdmin() {
  const session = await auth();
  if (!session || session.user.role !== UserRole.ADMIN) {
    throw new Error("Unauthorized");
  }
}

export async function getAllUsers(query?: string) {
  await checkAdmin();
  
  const where = query ? {
    OR: [
      { email: { contains: query, mode: 'insensitive' as const } },
      { username: { contains: query, mode: 'insensitive' as const } },
      { name: { contains: query, mode: 'insensitive' as const } }
    ]
  } : {};

  return prisma.user.findMany({
    where,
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
  const [userCount, shopCount, problemCount, itemCount, reportCount, recentActivity] = await Promise.all([
    prisma.user.count(),
    prisma.businessProfile.count(),
    prisma.problem.count(),
    prisma.marketplaceItem.count(),
    prisma.report.count({ where: { status: 'PENDING' } }),
    prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: {
        id: true,
        name: true,
        createdAt: true,
        role: true,
      }
    })
  ]);

  return {
    userCount,
    shopCount,
    problemCount,
    itemCount,
    reportCount,
    recentActivity: recentActivity.map(u => ({
      id: u.id,
      type: u.role === 'ADMIN' ? 'ADMIN_JOIN' : 'USER_JOIN',
      message: `New ${u.role.toLowerCase()} joined: ${u.name || 'Anonymous'}`,
      time: u.createdAt
    }))
  };
}

export async function getDetailedStats(): Promise<{
  totalUsers: number;
  activeUsers: number;
  revenue: { total: number; monthly: number };
  content: { problems: number; solved: number; items: number; completedDeals: number };
  engagement: { monthlyActive: number; growth: number };
  recents: { problems: any[]; items: any[] };
}> {
  await checkAdmin();
  const now = new Date();
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [
    totalUsers,
    activeUsers,
    totalRevenue,
    monthlyRevenue,
    totalProblems,
    solvedProblems,
    totalMarketplaceItems,
    completedTransactions,
    recentLogins,
    recentProblems,
    recentItems
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { isActive: true } }),
    prisma.payment.aggregate({ _sum: { amount: true } }),
    prisma.payment.aggregate({ 
      where: { createdAt: { gte: thirtyDaysAgo } },
      _sum: { amount: true } 
    }),
    prisma.problem.count(),
    prisma.problem.count({ where: { status: 'SOLVED' } }),
    prisma.marketplaceItem.count(),
    prisma.transaction.count({ where: { status: 'COMPLETED' } }),
    prisma.user.count({ where: { lastLoginAt: { gte: thirtyDaysAgo } } }),
    prisma.problem.findMany({ orderBy: { createdAt: 'desc' }, take: 3, include: { author: true } }),
    prisma.marketplaceItem.findMany({ orderBy: { createdAt: 'desc' }, take: 3, include: { seller: true } })
  ]);

  return {
    totalUsers,
    activeUsers,
    revenue: {
      total: totalRevenue._sum.amount || 0,
      monthly: monthlyRevenue._sum.amount || 0
    },
    content: {
      problems: totalProblems,
      solved: solvedProblems,
      items: totalMarketplaceItems,
      completedDeals: completedTransactions
    },
    engagement: {
      monthlyActive: recentLogins,
      growth: await prisma.user.count({ where: { createdAt: { gte: thirtyDaysAgo } } })
    },
    recents: {
      problems: recentProblems,
      items: recentItems
    }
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
  revalidatePath('/admin/content');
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
      expertVerifiedAt: verified ? new Date() : null,
      isExpert: verified ? true : false
    }
  });
  revalidatePath('/admin/experts');
  return { success: true };
}

export async function getAllSupportTickets() {
  await checkAdmin();
  return prisma.supportTicket.findMany({
    include: {
      user: {
        select: { name: true, email: true }
      },
      _count: {
        select: { messages: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });
}

export async function getSupportTicket(ticketId: string) {
  await checkAdmin();
  return prisma.supportTicket.findUnique({
    where: { id: ticketId },
    include: {
      user: {
        select: { name: true, email: true, image: true }
      },
      messages: {
        include: {
          sender: {
            select: { name: true, role: true, image: true }
          }
        },
        orderBy: { createdAt: 'asc' }
      }
    }
  });
}

export async function addTicketMessage(ticketId: string, content: string) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const message = await prisma.ticketMessage.create({
    data: {
      content,
      ticketId,
      senderId: session.user.id,
      isAdmin: session.user.role === UserRole.ADMIN
    }
  });

  revalidatePath(`/admin/support/${ticketId}`);
  return { success: true, message };
}

export async function updateTicketStatus(ticketId: string, status: TicketStatus) {
  await checkAdmin();
  await prisma.supportTicket.update({
    where: { id: ticketId },
    data: { status }
  });
  revalidatePath('/admin/support');
  return { success: true };
}

export async function getSystemSettings() {
  await checkAdmin();
  let settings = await prisma.systemSettings.findUnique({
    where: { id: 'singleton' }
  });

  if (!settings) {
    settings = await prisma.systemSettings.create({
      data: { id: 'singleton' }
    });
  }

  return settings;
}

export async function updateSystemSettings(data: {
  maintenanceMode?: boolean;
  registrationOpen?: boolean;
  platformFeePercent?: number;
  supportEmail?: string;
}) {
  await checkAdmin();
  await prisma.systemSettings.update({
    where: { id: 'singleton' },
    data
  });
  revalidatePath('/admin/settings');
  return { success: true };
}
