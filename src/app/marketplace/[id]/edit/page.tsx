import Link from 'next/link';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import EditListingForm from './EditListingForm';
import prisma from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { notFound } from 'next/navigation';

export default async function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  const { id } = await params;

  if (!session?.user) {
    redirect(`/login?callbackUrl=/marketplace/${id}/edit`);
  }

  // Fetch the item
  const item = await prisma.marketplaceItem.findUnique({
    where: { id },
    include: {
      images: {
        orderBy: { order: 'asc' },
      },
    },
  });

  if (!item) {
    notFound();
  }

  // Check ownership
  if (item.sellerId !== session.user.id) {
    redirect('/marketplace');
  }

  // Fetch data
  const [categories, wilayas] = await Promise.all([
    prisma.category.findMany({
      select: { id: true, name: true, icon: true, slug: true },
      orderBy: { order: 'asc' },
    }),
    prisma.wilaya.findMany({
      select: { id: true, name: true },
      orderBy: { id: 'asc' },
    }),
  ]);

  return (
    <>
      <MobilePageHeader title="Edit Listing" fallbackHref="/my-listings" />
      <div className="container mx-auto px-4 lg:px-8 py-6 lg:py-8 max-w-[1200px] animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="text-muted-foreground">/</span>
          <Link href="/my-listings" className="hover:text-primary transition-colors">My Listings</Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-medium">Edit Listing</span>
        </nav>

        <EditListingForm 
          categories={categories} 
          wilayas={wilayas} 
          initialData={item} 
          listingId={id} 
        />
      </div>
    </>
  );
}
