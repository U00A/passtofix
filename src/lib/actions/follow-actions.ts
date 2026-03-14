'use server';

import prisma from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

// ─────────────────────────────────────────────
// Follow / Unfollow Actions
// ─────────────────────────────────────────────

export async function followUser(targetId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Unauthorized');
  if (session.user.id === targetId) throw new Error('Cannot follow yourself');

  try {
    await prisma.follow.create({
      data: {
        followerId: session.user.id,
        followingId: targetId,
      },
    });
    revalidatePath('/feed');
    return { success: true };
  } catch (error: any) {
    // Unique constraint = already following
    if (error.code === 'P2002') return { success: true, alreadyFollowing: true };
    console.error('[FOLLOW_ERROR]', error);
    throw new Error('Failed to follow user');
  }
}

export async function unfollowUser(targetId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Unauthorized');

  try {
    await prisma.follow.delete({
      where: {
        followerId_followingId: {
          followerId: session.user.id,
          followingId: targetId,
        },
      },
    });
    revalidatePath('/feed');
    return { success: true };
  } catch (error) {
    console.error('[UNFOLLOW_ERROR]', error);
    throw new Error('Failed to unfollow user');
  }
}

export async function getFollowStatus(targetId: string): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.id) return false;

  const follow = await prisma.follow.findUnique({
    where: {
      followerId_followingId: {
        followerId: session.user.id,
        followingId: targetId,
      },
    },
  });

  return !!follow;
}

export async function getFollowCounts(userId: string) {
  const [followers, following] = await Promise.all([
    prisma.follow.count({ where: { followingId: userId } }),
    prisma.follow.count({ where: { followerId: userId } }),
  ]);

  return { followers, following };
}

export async function getFollowingIds(userId: string): Promise<string[]> {
  const follows = await prisma.follow.findMany({
    where: { followerId: userId },
    select: { followingId: true },
  });
  return follows.map((f) => f.followingId);
}

export async function isFollowingBatch(targetIds: string[]): Promise<Record<string, boolean>> {
  const session = await auth();
  if (!session?.user?.id) return {};

  const follows = await prisma.follow.findMany({
    where: {
      followerId: session.user.id,
      followingId: { in: targetIds },
    },
    select: { followingId: true },
  });

  const followedSet = new Set(follows.map((f) => f.followingId));
  return targetIds.reduce((acc, id) => {
    acc[id] = followedSet.has(id);
    return acc;
  }, {} as Record<string, boolean>);
}
