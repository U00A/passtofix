"use server";

import prisma from "@/lib/prisma";

export async function getHomeStats() {
  try {
    const [userCount, solvedCount, itemsCount] = await Promise.all([
      prisma.user.count(),
      prisma.problem.count({
        where: { status: "SOLVED" },
      }),
      prisma.marketplaceItem.count({
        where: { status: "ACTIVE" },
      }),
    ]);

    return {
      userCount,
      solvedCount,
      itemsCount,
    };
  } catch (error) {
    console.error("Error fetching home stats:", error);
    return {
      userCount: 0,
      solvedCount: 0,
      itemsCount: 0,
    };
  }
}

export async function getRecentTestimonials() {
  try {
    const testimonials = await prisma.review.findMany({
      where: {
        rating: 5,
        content: { not: "" }, // Ensure content exists
      },
      take: 3,
      orderBy: { createdAt: "desc" },
      include: {
        reviewer: {
          select: {
            name: true,
            image: true,
            role: true, // Assuming role exists on User, based on my check earlier it does
          },
        },
      },
    });

    return testimonials;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return [];
  }
}

export async function getFeaturedMarketplaceItems() {
  try {
    const items = await prisma.marketplaceItem.findMany({
      where: { status: "ACTIVE" },
      take: 3,
      orderBy: { createdAt: "desc" },
      include: {
        seller: {
          select: { name: true, image: true },
        },
        images: {
          take: 1,
          orderBy: { order: "asc" },
        },
      },
    });
    return items;
  } catch (error) {
    console.error("Error fetching featured items:", error);
    return [];
  }
}
