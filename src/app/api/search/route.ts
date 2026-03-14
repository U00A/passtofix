import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('q');

  if (!query || query.length < 2) {
    return NextResponse.json({ problems: [], marketplaceItems: [], users: [] });
  }

  try {
    const searchString = query.toLowerCase();

    // 1. Search Problems
    const problems = await prisma.problem.findMany({
      where: {
        OR: [
          { title: { contains: searchString, mode: 'insensitive' } },
          { content: { contains: searchString, mode: 'insensitive' } },
        ],
        deletedAt: null,
      },
      take: 10,
      select: {
        id: true,
        title: true,
        slug: true,
        createdAt: true,
        category: { select: { name: true } },
        author: { select: { name: true, image: true, id: true } },
      },
      orderBy: { createdAt: 'desc' }
    });

    // 2. Search Marketplace Items
    const marketplaceItems = await prisma.marketplaceItem.findMany({
      where: {
        OR: [
          { title: { contains: searchString, mode: 'insensitive' } },
          { description: { contains: searchString, mode: 'insensitive' } },
        ],
        deletedAt: null,
        status: 'ACTIVE',
      },
      take: 10,
      select: {
        id: true,
        title: true,
        slug: true,
        price: true,
        condition: true,
        createdAt: true,
        images: { take: 1, select: { url: true } },
        seller: { select: { name: true, image: true, id: true } },
      },
      orderBy: { createdAt: 'desc' }
    });

    // 3. Search Users
    const users = await prisma.user.findMany({
      where: {
        OR: [
          { name: { contains: searchString, mode: 'insensitive' } },
          { username: { contains: searchString, mode: 'insensitive' } },
          { bio: { contains: searchString, mode: 'insensitive' } },
        ]
      },
      take: 10,
      select: {
        id: true,
        name: true,
        username: true,
        image: true,
        bio: true,
        role: true,
        subscriptionTier: true,
      }
    });

    return NextResponse.json({
      problems,
      marketplaceItems,
      users,
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({ error: 'Failed to search' }, { status: 500 });
  }
}
