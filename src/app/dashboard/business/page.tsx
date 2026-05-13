import prisma from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import VendorPortal from '@/components/vendor/VendorPortal';

export const metadata = {
  title: 'Vendor Portal | SGMHA',
  description: 'Manage your business, products, orders, and analytics.',
};

export default async function BusinessDashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login?callbackUrl=/dashboard/business');
  }

  // Fetch the user with business profile
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      username: true,
      role: true,
      businessProfile: {
        select: {
          id: true,
          businessName: true,
          slug: true,
          description: true,
          logo: true,
          banner: true,
          phone: true,
          email: true,
          website: true,
          verified: true,
          workingHours: true,
          socialFacebook: true,
          socialInstagram: true,
        },
      },
    },
  });

  if (!user || user.role !== 'BUSINESS') {
    redirect('/');
  }

  // Fetch inventory items
  const inventory = await prisma.marketplaceItem.findMany({
    where: { sellerId: user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      images: { select: { id: true, url: true, alt: true } },
      category: { select: { name: true } },
    },
  });

  // Fetch categories and wilayas for the add product dialog
  const [categories, wilayas] = await Promise.all([
    prisma.category.findMany({
      select: { id: true, name: true, slug: true },
      orderBy: { order: 'asc' },
    }),
    prisma.wilaya.findMany({
      select: { id: true, name: true },
      orderBy: { id: 'asc' },
    }),
  ]);

  return (
    <VendorPortal
      businessProfile={user.businessProfile}
      username={user.username || user.id}
      initialInventory={inventory.map((item) => ({
        ...item,
        createdAt: item.createdAt.toISOString(),
      }))}
      categories={categories}
      wilayas={wilayas}
    />
  );
}
