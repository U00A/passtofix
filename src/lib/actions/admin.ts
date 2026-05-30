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

async function logAdminAction(action: string, targetId?: string, details?: any) {
  const session = await auth();
  if (!session || session.user.role !== UserRole.ADMIN) return;
  await prisma.adminAuditLog.create({
    data: {
      adminId: session.user.id,
      action,
      targetId,
      details: details ? JSON.parse(JSON.stringify(details)) : undefined,
    }
  });
}

export async function getAllUsers(query?: string, page: number = 1, limit: number = 20) {
  await checkAdmin();
  
  const where = query ? {
    OR: [
      { email: { contains: query, mode: 'insensitive' as const } },
      { username: { contains: query, mode: 'insensitive' as const } },
      { name: { contains: query, mode: 'insensitive' as const } }
    ]
  } : {};

  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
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
    }),
    prisma.user.count({ where })
  ]);

  return {
    data,
    total,
    page,
    totalPages: Math.ceil(total / limit)
  };
}

export async function getAllProblems(page: number = 1, limit: number = 20) {
  await checkAdmin();
  const skip = (page - 1) * limit;
  const where = { deletedAt: null };
  const [data, total] = await Promise.all([
    prisma.problem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      include: {
        author: {
          select: { name: true, username: true }
        }
      }
    }),
    prisma.problem.count({ where })
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export async function getAllMarketplaceItems(page: number = 1, limit: number = 20) {
  await checkAdmin();
  const skip = (page - 1) * limit;
  const where = { deletedAt: null };
  const [data, total] = await Promise.all([
    prisma.marketplaceItem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      include: {
        seller: {
          select: { name: true, username: true }
        }
      }
    }),
    prisma.marketplaceItem.count({ where })
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export async function getReportedContent() {
  await checkAdmin();
  const [problems, items] = await Promise.all([
    prisma.problem.findMany({
      where: {
        deletedAt: null,
        reports: { some: {} }
      },
      include: {
        author: { select: { name: true, username: true } },
        reports: { select: { status: true } }
      },
      orderBy: { createdAt: 'desc' }
    }),
    prisma.marketplaceItem.findMany({
      where: {
        deletedAt: null,
        reports: { some: {} }
      },
      include: {
        seller: { select: { name: true, username: true } },
        reports: { select: { status: true } }
      },
      orderBy: { createdAt: 'desc' }
    })
  ]);
  return { problems, items };
}

export async function getAdminAuditLogs(page: number = 1, limit: number = 50) {
  await checkAdmin();
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.adminAuditLog.findMany({
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      include: {
        admin: { select: { name: true, email: true } }
      }
    }),
    prisma.adminAuditLog.count()
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export async function getAnnouncements() {
  await checkAdmin();
  return prisma.announcement.findMany({
    orderBy: { createdAt: 'desc' }
  });
}

export async function createAnnouncement(data: { title: string; content: string; type?: string; expiresAt?: Date; active?: boolean }) {
  await checkAdmin();
  await prisma.announcement.create({ data });
  revalidatePath('/admin/announcements');
  return { success: true };
}

export async function updateAnnouncement(id: string, data: { title?: string; content?: string; type?: string; expiresAt?: Date | null; active?: boolean }) {
  await checkAdmin();
  await prisma.announcement.update({ where: { id }, data });
  revalidatePath('/admin/announcements');
  return { success: true };
}

export async function deleteAnnouncement(id: string) {
  await checkAdmin();
  await prisma.announcement.delete({ where: { id } });
  revalidatePath('/admin/announcements');
  return { success: true };
}

export async function toggleUserStatus(userId: string, isActive: boolean) {
  await checkAdmin();
  await prisma.user.update({
    where: { id: userId },
    data: { isActive }
  });
  await logAdminAction('TOGGLE_USER_STATUS', userId, { isActive });
  revalidatePath('/admin/users');
  return { success: true };
}

export async function deleteProblem(problemId: string) {
  await checkAdmin();
  await prisma.problem.update({
    where: { id: problemId },
    data: { deletedAt: new Date() }
  });
  await logAdminAction('DELETE_PROBLEM', problemId);
  revalidatePath('/admin/content');
  return { success: true };
}

export async function deleteMarketplaceItem(itemId: string) {
  await checkAdmin();
  await prisma.marketplaceItem.update({
    where: { id: itemId },
    data: { deletedAt: new Date() }
  });
  await logAdminAction('DELETE_MARKETPLACE_ITEM', itemId);
  revalidatePath('/admin/content');
  return { success: true };
}

export async function getAdminStats() {
  await checkAdmin();
  const [userCount, shopCount, problemCount, itemCount, reportCount, recentActivity] = await Promise.all([
    prisma.user.count(),
    prisma.businessProfile.count(),
    prisma.problem.count({ where: { deletedAt: null } }),
    prisma.marketplaceItem.count({ where: { deletedAt: null } }),
    prisma.report.count({ where: { status: 'PENDING' } }),
    prisma.activityLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: { user: { select: { name: true, role: true } } }
    })
  ]);

  return {
    userCount,
    shopCount,
    problemCount,
    itemCount,
    reportCount,
    recentActivity: recentActivity.map(a => ({
      id: a.id,
      type: a.type,
      message: `${a.user?.name || 'User'} performed ${a.type}`,
      time: a.createdAt
    }))
  };
}

import { User, Problem, MarketplaceItem } from '@prisma/client';

export async function getDetailedStats(): Promise<{
  totalUsers: number;
  activeUsers: number;
  revenue: { total: number; monthly: number };
  content: { problems: number; solved: number; items: number; completedDeals: number };
  engagement: { monthlyActive: number; growth: number };
  recents: { 
    problems: (Problem & { author: User })[]; 
    items: (MarketplaceItem & { seller: User })[]; 
  };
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
  await logAdminAction('UPDATE_USER_ROLE', userId, { role });
  revalidatePath('/admin/users');
  return { success: true };
}

export async function getAllShops(page: number = 1, limit: number = 20) {
  await checkAdmin();
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.businessProfile.findMany({
      include: {
        user: {
          select: {
            email: true,
            username: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    }),
    prisma.businessProfile.count()
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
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
  await logAdminAction('VERIFY_SHOP', shopId, { verified });
  revalidatePath('/admin/shops');
  return { success: true };
}

export async function getAllReports(page: number = 1, limit: number = 20) {
  await checkAdmin();
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.report.findMany({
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
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    }),
    prisma.report.count()
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export async function updateReportStatus(reportId: string, status: ReportStatus) {
  await checkAdmin();
  await prisma.report.update({
    where: { id: reportId },
    data: { status }
  });
  await logAdminAction('UPDATE_REPORT_STATUS', reportId, { status });
  revalidatePath('/admin/content');
  return { success: true };
}

export async function getExpertApplications(page: number = 1, limit: number = 20) {
  await checkAdmin();
  const skip = (page - 1) * limit;
  const where = {
    isExpert: true,
    expertVerified: false
  };
  const [data, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        username: true,
        expertBio: true,
        expertYearsExp: true,
        createdAt: true
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    }),
    prisma.user.count({ where })
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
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
  await logAdminAction('VERIFY_EXPERT', userId, { verified });
  revalidatePath('/admin/experts');
  return { success: true };
}

export async function getAllSupportTickets(page: number = 1, limit: number = 20) {
  await checkAdmin();
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.supportTicket.findMany({
      include: {
        user: {
          select: { name: true, email: true }
        },
        _count: {
          select: { messages: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    }),
    prisma.supportTicket.count()
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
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

  if (session.user.role === UserRole.ADMIN) {
    await logAdminAction('ADD_TICKET_MESSAGE', ticketId);
  }

  revalidatePath(`/admin/support/${ticketId}`);
  return { success: true, message };
}

export async function updateTicketStatus(ticketId: string, status: TicketStatus) {
  await checkAdmin();
  await prisma.supportTicket.update({
    where: { id: ticketId },
    data: { status }
  });
  await logAdminAction('UPDATE_TICKET_STATUS', ticketId, { status });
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
  await logAdminAction('UPDATE_SYSTEM_SETTINGS', 'singleton', data);
  revalidatePath('/admin/settings');
  return { success: true };
}

export async function getTimeSeriesStats(days: number) {
  await checkAdmin();
  
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const [users, problems] = await Promise.all([
    prisma.user.findMany({
      where: { createdAt: { gte: startDate } },
      select: { createdAt: true }
    }),
    prisma.problem.findMany({
      where: { createdAt: { gte: startDate }, deletedAt: null },
      select: { createdAt: true }
    })
  ]);

  const stats = new Map<string, { date: string; signups: number; problems: number }>();
  
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    stats.set(dateStr, { date: dateStr, signups: 0, problems: 0 });
  }

  users.forEach(u => {
    const d = u.createdAt.toISOString().split('T')[0];
    if (stats.has(d)) stats.get(d)!.signups++;
  });

  problems.forEach(p => {
    const d = p.createdAt.toISOString().split('T')[0];
    if (stats.has(d)) stats.get(d)!.problems++;
  });

  return Array.from(stats.values());
}

export async function getAnnouncements(page: number = 1, limit: number = 20) {
  await checkAdmin();
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.announcement.findMany({
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    }),
    prisma.announcement.count()
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export async function createAnnouncement(data: { title: string; content: string; type?: string; active?: boolean; expiresAt?: Date }) {
  await checkAdmin();
  const announcement = await prisma.announcement.create({ data });
  await logAdminAction('CREATE_ANNOUNCEMENT', announcement.id, { title: data.title });
  revalidatePath('/admin/announcements');
  return { success: true, announcement };
}

export async function updateAnnouncement(id: string, data: Partial<{ title: string; content: string; type: string; active: boolean; expiresAt: Date | null }>) {
  await checkAdmin();
  const announcement = await prisma.announcement.update({ where: { id }, data });
  await logAdminAction('UPDATE_ANNOUNCEMENT', announcement.id, data);
  revalidatePath('/admin/announcements');
  return { success: true, announcement };
}

export async function deleteAnnouncement(id: string) {
  await checkAdmin();
  await prisma.announcement.delete({ where: { id } });
  await logAdminAction('DELETE_ANNOUNCEMENT', id);
  revalidatePath('/admin/announcements');
  return { success: true };
}
