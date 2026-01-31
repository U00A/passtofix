import Link from 'next/link';
import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma';
import { formatPrice, getInitials, formatRelativeTime } from '@/lib/utils';
import MarketplaceCard from '@/components/marketplace/MarketplaceCard';

import MarketplaceClient from './MarketplaceClient';
import { auth } from '@/lib/auth';
import SellerControls from '@/components/marketplace/SellerControls';
import { SellerTrustBadge } from '@/components/SellerTrustBadge';
import ContactSellerButton from '@/components/marketplace/ContactSellerButton';
import InstallmentRequestDialog from '@/components/marketplace/InstallmentRequestDialog';

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getItem(id: string) {
  const item = await prisma.marketplaceItem.findUnique({
    where: { id },
    include: {
      seller: {
        select: {
          id: true,
          name: true,
          image: true,
          reputationPoints: true,
          createdAt: true,
          completedSales: true,
          averageRating: true,
          totalRatings: true,
          expertVerified: true,
          businessProfile: {
            select: { verified: true }
          }
        },
      },
      category: true,
      wilaya: true,
      images: { orderBy: { order: 'asc' } },
    },
  });

  if (item) {
    // Increment view count
    await prisma.marketplaceItem.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });
  }

  return item;
}

async function getSimilarItems(categoryId: string | null, currentId: string) {
  if (!categoryId) return [];
  return prisma.marketplaceItem.findMany({
    where: {
      categoryId,
      id: { not: currentId },
      status: 'ACTIVE',
    },
    take: 4,
    orderBy: { viewCount: 'desc' },
    include: {
      seller: { select: { name: true } },
      wilaya: true,
      images: { take: 1, orderBy: { order: 'asc' } },
    },
  });
}

const conditionLabels: Record<string, string> = {
  NEW: 'New',
  LIKE_NEW: 'Like New',
  GOOD: 'Good',
  FAIR: 'Fair',
  FOR_PARTS: 'For Parts',
};

export default async function MarketplaceItemPage({ params }: PageProps) {
  const { id } = await params;
  const session = await auth();
  const item = await getItem(id);

  if (!item) {
    notFound();
  }

  const similarItems = await getSimilarItems(item.categoryId, item.id);

  // Transform similar items for MarketplaceCard
  const transformedSimilarItems = similarItems.map((si) => ({
    id: si.id,
    title: si.title,
    price: si.price,
    condition: si.condition as 'NEW' | 'LIKE_NEW' | 'GOOD' | 'FAIR' | 'FOR_PARTS',
    image: si.images[0]?.url || '/images/placeholder.jpg',
    location: si.wilaya?.name || 'Algeria',
    seller: si.seller?.name || 'Seller',
  }));

  const conditionColors: Record<string, string> = {
    NEW: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    LIKE_NEW: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    GOOD: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    FAIR: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    FOR_PARTS: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <div className="container mx-auto px-4 lg:px-8 py-6 lg:py-8 max-w-[1400px]">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6 overflow-x-auto whitespace-nowrap pb-2 scrollbar-none">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="text-muted-foreground/50">/</span>
        <Link href="/marketplace" className="hover:text-primary transition-colors">Marketplace</Link>
        <span className="text-muted-foreground/50">/</span>
        {item.category && (
          <>
            <Link href={`/marketplace?category=${item.category.id}`} className="flex items-center hover:text-primary transition-colors">
              {item.category.icon?.startsWith('/') && (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={item.category.icon} 
                  alt="" 
                  className="w-3.5 h-3.5 object-contain mr-1"
                />
              )}
              {item.category.name}
            </Link>
            <span className="text-muted-foreground/50">/</span>
          </>
        )}
        <span className="text-foreground font-medium truncate max-w-[200px]">{item.title}</span>
      </nav>

      <div className="grid gap-6 lg:gap-8 lg:grid-cols-[1fr_360px]">
        {/* Main Content */}
        <div className="min-w-0">
          {/* Seller Controls */}
          {session?.user?.id === item.sellerId && (
            <div className="mb-6">
               <SellerControls itemId={item.id} currentStatus={item.status as 'ACTIVE' | 'RESERVED' | 'SOLD' | 'EXPIRED'} />
            </div>
          )}

          {/* Gallery */}
          <div className="bg-card border border-border rounded-xl overflow-hidden mb-8 shadow-sm">
             <MarketplaceClient images={item.images.map(img => img.url)} />
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 bg-card border border-border rounded-xl shadow-sm">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md uppercase tracking-wider ${conditionColors[item.condition] || 'bg-secondary text-secondary-foreground'}`}>
                {conditionLabels[item.condition] || item.condition}
              </span>
              
              {/* Status Badge - Show if not active */ }
              {item.status !== 'ACTIVE' && (
                <span className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md border uppercase tracking-wider ${
                  item.status === 'SOLD' 
                    ? 'bg-red-500/10 text-red-600 border-red-200 dark:border-red-900' 
                    : 'bg-yellow-500/10 text-yellow-600 border-yellow-200 dark:border-yellow-900'
                }`}>
                  {item.status === 'SOLD' ? 'Sold' : 'Reserved'}
                </span>
              )}
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">{item.title}</h1>
            
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-6">
              <div className="text-3xl md:text-4xl font-bold text-primary">{formatPrice(item.price)}</div>
              {item.negotiable && (
                <div className="inline-flex items-center gap-1 text-sm font-medium text-green-600 dark:text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Price is negotiable
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 md:gap-8 mb-8 pb-8 border-b border-border">
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {item.wilaya?.name || 'Algeria'}
              </span>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Listed {formatRelativeTime(item.createdAt)}
              </span>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                {item.viewCount} views
              </span>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">Description</h2>
              <div className="prose dark:prose-invert max-w-none text-muted-foreground text-sm leading-relaxed">
                {item.description.split('\n\n').map((p, i) => (
                  <p key={i} className="mb-4 last:mb-0">{p}</p>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 flex-wrap">
              <ContactSellerButton
                sellerId={item.sellerId}
                sellerName={item.seller?.name || 'Seller'}
                listingId={item.id}
                listingTitle={item.title}
                className="flex-1 py-3 text-base"
              />
              {session?.user?.id !== item.sellerId && (
                <InstallmentRequestDialog 
                  itemId={item.id}
                  price={item.price}
                  sellerId={item.sellerId}
                  currentUserId={session?.user?.id}
                />
              )}
            </div>
          </div>

          {/* Similar Items */}
          {transformedSimilarItems.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold text-foreground mb-6">Similar Items</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {transformedSimilarItems.map((similarItem) => (
                  <MarketplaceCard key={similarItem.id} item={similarItem} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Seller Card */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm sticky top-24">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
              <div className="w-14 h-14 flex items-center justify-center bg-primary/10 text-primary rounded-full text-xl font-bold overflow-hidden">
                {item.seller?.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.seller.image} alt="" className="w-full h-full object-cover" />
                ) : (
                  getInitials(item.seller?.name || 'Seller')
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-base font-semibold text-foreground mb-0.5 truncate">{item.seller?.name || 'Seller'}</div>
                {item.seller?.businessProfile?.verified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-primary bg-primary/10 rounded-full">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Verified
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-3 bg-secondary/50 rounded-lg">
                <div className="text-lg font-bold text-foreground">{item.seller?.reputationPoints || 0}</div>
                <div className="text-xs text-muted-foreground">Reputation</div>
              </div>
              <div className="text-center p-3 bg-secondary/50 rounded-lg">
                <div className="text-lg font-bold text-foreground">
                  {item.seller?.createdAt ? new Date(item.seller.createdAt).getFullYear() : '-'}
                </div>
                <div className="text-xs text-muted-foreground">Joined</div>
              </div>
            </div>

            {/* Seller Trust Badge */}
            <div className="mb-4">
              <SellerTrustBadge
                sellerId={item.seller.id}
                sellerName={item.seller.name || 'Seller'}
                completedSales={item.seller.completedSales}
                averageRating={item.seller.averageRating}
                totalRatings={item.seller.totalRatings}
                isExpertVerified={item.seller.expertVerified}
              />
            </div>

            <div className="flex flex-col gap-2">
              <button className="btn btn-primary w-full">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Message Seller
              </button>
              {item.seller && (
                <Link href={`/profile/${item.seller.id}`} className="text-center py-2 text-sm text-primary hover:underline transition-all">
                  View Seller Profile →
                </Link>
              )}
            </div>
          </div>

          {/* Delivery Options */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Delivery Options</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 flex items-center justify-center bg-secondary text-secondary-foreground rounded-lg shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Local Pickup</div>
                  <div className="text-xs text-muted-foreground">{item.wilaya?.name || 'Algeria'}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 flex items-center justify-center bg-secondary text-secondary-foreground rounded-lg shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Shipping Available</div>
                  <div className="text-xs text-muted-foreground">Contact seller for rates</div>
                </div>
              </div>
            </div>
          </div>

          {/* Safety Tips */}
          <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900 rounded-xl p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-400 mb-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Safety Tips
            </h3>
            <ul className="text-xs text-blue-600/80 dark:text-blue-400/80 leading-relaxed list-disc pl-4 space-y-1">
              <li>Meet in a public place for in-person exchanges</li>
              <li>Check the item before paying</li>
              <li>Pay only after receiving the item</li>
              <li>Use secure payment methods</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
