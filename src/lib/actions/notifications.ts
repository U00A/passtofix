"use server";

import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function getNotifications(page = 1, limit = 20) {
  const session = await auth();
  if (!session?.user) {
    return { notifications: [], total: 0, unreadCount: 0 };
  }

  const userId = session.user.id;
  const skip = (page - 1) * limit;

  try {
    const [notifications, total, unreadCount] = await Promise.all([
      prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: limit,
        skip,
      }),
      prisma.notification.count({ where: { userId } }),
      prisma.notification.count({ where: { userId, read: false } }),
    ]);

    return { notifications, total, unreadCount };
  } catch (error) {
    console.error("Failed to fetch notifications:", error);
    return { notifications: [], total: 0, unreadCount: 0 };
  }
}

export async function markAsRead(notificationId: string) {
  const session = await auth();
  if (!session?.user) return { success: false };

  try {
    await prisma.notification.update({
      where: { id: notificationId, userId: session.user.id },
      data: { read: true },
    });
    revalidatePath("/notifications");
    revalidatePath("/", "layout");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to mark as read" };
  }
}

export async function markAllAsRead() {
  const session = await auth();
  if (!session?.user) return { success: false };

  try {
    await prisma.notification.updateMany({
      where: { userId: session.user.id, read: false },
      data: { read: true },
    });
    revalidatePath("/notifications");
    revalidatePath("/", "layout"); // Update header count
    return { success: true };
  } catch {
    return { success: false, error: "Failed to mark all as read" };
  }
}

export async function getUnreadNotificationCount() {
  const session = await auth();
  if (!session?.user) return 0;
  
  try {
    return await prisma.notification.count({ where: { userId: session.user.id, read: false } });
  } catch {
    return 0;
  }
}
