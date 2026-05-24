import prisma from '@/lib/prisma';

export async function getShopByUsername(username: string) {
  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { username: username },
        { id: username },
        { businessProfile: { id: username } },
        { businessProfile: { slug: username } }
      ]
    },
    include: {
      businessProfile: true, // Get the visual profile
      wilaya: true
    }
  });

  if (!user || !user.businessProfile) {
    return null;
  }

  // Transform to the shape our UI expects
  return {
    id: user.businessProfile.id,
    userId: user.id,
    name: user.businessProfile.businessName,
    logo: user.businessProfile.logo || '/images/placeholder-shop.jpg',
    banner: user.businessProfile.banner || '/images/placeholder-banner.jpg',
    verified: user.businessProfile.verified,
    address: user.businessProfile.address || `${user.wilaya?.name || 'Algeria'}`,
    description: user.businessProfile.description,
    status: 'OPEN', // Placeholder until we parse workingHours
    themeConfig: user.businessProfile.themeConfig, // Pass raw JSON string
    socials: {
        facebook: user.businessProfile.socialFacebook,
        instagram: user.businessProfile.socialInstagram
    }
  };
}

export async function getShopItems(username: string) {
  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { username: username },
        { id: username },
        { businessProfile: { id: username } },
        { businessProfile: { slug: username } }
      ]
    },
    select: { id: true }
  });

  if (!user) return [];

  const items = await prisma.marketplaceItem.findMany({
    where: {
      sellerId: user.id,
      status: 'ACTIVE'
    },
    include: {
      images: true,
      category: true
    },
    orderBy: { createdAt: 'desc' }
  });

  return items.map(item => ({
    id: item.id,
    title: item.title,
    price: item.price,
    image: item.images[0]?.url || '/images/placeholder-item.jpg',
    category: item.category.name,
    condition: item.condition
  }));
}

export async function getShopCategories(username: string) {
    const user = await prisma.user.findFirst({
        where: {
          OR: [
            { username: username },
            { id: username },
            { businessProfile: { id: username } },
            { businessProfile: { slug: username } }
          ]
        },
        select: { id: true }
    });
    
    if (!user) return [];

    // Group items by category to count them
    const items = await prisma.marketplaceItem.findMany({
        where: { sellerId: user.id, status: 'ACTIVE' },
        include: { category: true }
    });

    // Count occurrences
    const counts: Record<string, { count: number, icon: string | null }> = {};
    
    items.forEach(item => {
        const catName = item.category.name;
        if (!counts[catName]) {
            counts[catName] = { count: 0, icon: item.category.icon };
        }
        counts[catName].count++;
    });

    return Object.entries(counts).map(([name, data]) => ({
        name,
        count: data.count,
        icon: data.icon // We might need to map string icons to Lucide later if we used string names in DB
    }));
}
