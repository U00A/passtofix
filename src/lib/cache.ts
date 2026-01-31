import { unstable_cache } from 'next/cache';
import prisma from '@/lib/prisma';

// Cache Categories for 1 hour
export const getCachedCategories = unstable_cache(
  async () => {
    return prisma.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        icon: true,
        _count: {
          select: { 
            problems: true,
            marketplaceItems: true 
          },
        },
      },
      orderBy: { order: 'asc' },
    });
  },
  ['categories-all'],
  { revalidate: 3600 }
);

// Cache Wilayas for 24 hours (they rarely change)
export const getCachedWilayas = unstable_cache(
  async () => {
    return prisma.wilaya.findMany({
      select: {
        id: true,
        name: true,
        nameAr: true,
      },
      orderBy: { id: 'asc' },
    });
  },
  ['wilayas-all'],
  { revalidate: 86400 }
);

// Cache Popular Tags for 10 minutes
export const getCachedPopularTags = unstable_cache(
  async () => {
    return prisma.tag.findMany({
      take: 10,
      orderBy: { usageCount: 'desc' },
      select: {
        name: true,
      },
    });
  },
  ['tags-popular'],
  { revalidate: 600 }
);
