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
import MobilePageHeader from '@/components/layout/MobilePageHeader';

import { nudgeUserVector } from '@/lib/feed/dynamic-vector';

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getItem(id: string, userId?: string) {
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

    // Track view in FeedView system and nudge user vector
    if (userId) {
      // Create FeedView record
      prisma.feedView.create({
        data: {
          userId,
          itemId: id,
        }
      }).catch(err => console.error('[FEED_VIEW_TRACKING_FAILED]', err));

      // Nudge user vector slightly (lower weight for just viewing)
      nudgeUserVector(userId, id, 'marketplace', 0.01).catch(err => 
        console.error('[DYNAMIC_VECTOR_NUDGE_FAILED]', err)
      );
    }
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
  const item = await getItem(id, session?.user?.id);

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
    NEW: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800',
    LIKE_NEW: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800',
    GOOD: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800',
    FAIR: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800',
    FOR_PARTS: 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800',
  };

  const isOwner = session?.user?.id === item.sellerId;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090b] relative overflow-hidden font-sans text-zinc-900 dark:text-zinc-100 selection:bg-cyan-500/30">
      {/* Background ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-cyan-500/10 dark:bg-cyan-500/10 blur-[120px] pointer-events-none rounded-full opacity-60" />

      {/* Mobile Back Header */}
      <MobilePageHeader fallbackHref="/marketplace" className="relative z-10 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-900" />
      
      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-6 lg:py-8 max-w-[1400px]">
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

        <div className="grid gap-6 lg:gap-8 lg:grid-cols-[1fr_380px]">
          {/* Main Content */}
          <div className="min-w-0 space-y-6">
            {/* Seller Controls */}
            {isOwner && (
              <div className="bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 backdrop-blur-md rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-600">
                      <path d="M12 20h9"/>
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">You are the seller</span>
                </div>
                <SellerControls itemId={item.id} currentStatus={item.status as 'ACTIVE' | 'RESERVED' | 'SOLD' | 'EXPIRED'} />
              </div>
            )}

            {/* Gallery Card */}
            <div className="bg-white/60 dark:bg-zinc-900/40 backdrop-blur-2xl border border-white/40 dark:border-zinc-800/60 rounded-3xl overflow-hidden shadow-xl shadow-zinc-200/50 dark:shadow-black/50">
              <MarketplaceClient images={item.images.map(img => img.url)} />
            </div>

            {/* Product Details Card */}
            <div className="bg-white/60 dark:bg-zinc-900/40 backdrop-blur-2xl border border-white/40 dark:border-zinc-800/60 rounded-3xl p-6 md:p-8 shadow-xl shadow-zinc-200/50 dark:shadow-black/50">
              {/* Status Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full ${conditionColors[item.condition] || 'bg-secondary text-secondary-foreground'}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60"></span>
                  {conditionLabels[item.condition] || item.condition}
                </span>
                
                {item.status !== 'ACTIVE' && (
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full ${
                    item.status === 'SOLD' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-yellow-500 text-black'
                  }`}>
                    {item.status === 'SOLD' ? '✓ Sold' : '⏸ Reserved'}
                  </span>
                )}

                {item.negotiable && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-200 dark:border-emerald-800 rounded-full">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Negotiable
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-black text-black dark:text-white mb-4 leading-tight tracking-tight">
                {item.title}
              </h1>
              
              {/* Price */}
              <div className="flex items-baseline gap-2 mb-6">
                <div className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 tracking-tight">
                  {formatPrice(item.price)}
                </div>
              </div>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 md:gap-6 mb-8 pb-8 border-b border-zinc-200 dark:border-zinc-800">
                <span className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  {item.wilaya?.name || 'Algeria'}
                </span>
                <span className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  {formatRelativeTime(item.createdAt)}
                </span>
                <span className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                  {item.viewCount} views
                </span>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-400">
                    <line x1="17" y1="10" x2="3" y2="10"/>
                    <line x1="21" y1="6" x2="3" y2="6"/>
                    <line x1="21" y1="14" x2="3" y2="14"/>
                    <line x1="17" y1="18" x2="3" y2="18"/>
                  </svg>
                  Description
                </h2>
                <div className="prose dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {item.description.split('\n\n').map((p, i) => (
                    <p key={i} className="mb-4 last:mb-0">{p}</p>
                  ))}
                </div>
              </div>

              {/* Mobile-only Actions (hidden on desktop) */}
              <div className="lg:hidden flex flex-col gap-3 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                {!isOwner && (
                  <>
                    <ContactSellerButton
                      sellerId={item.sellerId}
                      sellerName={item.seller?.name || 'Seller'}
                      listingId={item.id}
                      listingTitle={item.title}
                      className="w-full py-4 text-base font-bold rounded-xl"
                    />
                    <InstallmentRequestDialog 
                      itemId={item.id}
                      price={item.price}
                      sellerId={item.sellerId}
                      currentUserId={session?.user?.id}
                      buttonClassName="w-full py-4 text-base font-bold rounded-xl border-2 border-cyan-500/20 text-cyan-700 dark:text-cyan-400 bg-cyan-50/50 dark:bg-cyan-900/20 hover:bg-cyan-100 dark:hover:bg-cyan-900/40"
                    />
                  </>
                )}
              </div>
            </div>

            {/* Similar Items */}
            {transformedSimilarItems.length > 0 && (
              <div className="mt-8">
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-400">
                    <rect x="3" y="3" width="7" height="7"/>
                    <rect x="14" y="3" width="7" height="7"/>
                    <rect x="14" y="14" width="7" height="7"/>
                    <rect x="3" y="14" width="7" height="7"/>
                  </svg>
                  Similar Items
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {transformedSimilarItems.map((similarItem) => (
                    <MarketplaceCard key={similarItem.id} item={similarItem} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {/* Quick Price Card */}
            <div className="hidden lg:block bg-gradient-to-br from-cyan-600 to-blue-700 dark:from-cyan-500/90 dark:to-blue-600/90 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-8 text-white shadow-2xl shadow-cyan-900/20 dark:shadow-cyan-900/40 overflow-hidden relative group">
              {/* Card internal glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/20 rounded-full blur-3xl group-hover:bg-white/30 transition-colors duration-500"></div>
              <div className="text-sm font-medium text-white/80 mb-1">Price</div>
              <div className="text-3xl font-black mb-4">{formatPrice(item.price)}</div>
              
              {!isOwner && (
                <div className="space-y-3">
                  <ContactSellerButton
                    sellerId={item.sellerId}
                    sellerName={item.seller?.name || 'Seller'}
                    listingId={item.id}
                    listingTitle={item.title}
                    className="w-full py-3.5 text-base font-bold rounded-xl bg-white text-cyan-600 hover:bg-zinc-100"
                  />
                  <InstallmentRequestDialog 
                    itemId={item.id}
                    price={item.price}
                    sellerId={item.sellerId}
                    currentUserId={session?.user?.id}
                    buttonClassName="w-full py-3.5 text-base font-bold rounded-xl bg-white/10 text-white hover:bg-white/20 border border-white/20 shadow-sm backdrop-blur-sm"
                  />
                </div>
              )}
            </div>

            {/* Seller Card */}
            <div className="bg-white/60 dark:bg-zinc-900/40 backdrop-blur-2xl border border-white/40 dark:border-zinc-800/60 rounded-3xl p-6 shadow-xl shadow-zinc-200/50 dark:shadow-black/50 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">Seller</h3>
              
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-2xl text-xl font-bold overflow-hidden shadow-md">
                  {item.seller?.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.seller.image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    getInitials(item.seller?.name || 'Seller')
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-base font-bold text-zinc-900 dark:text-white mb-0.5 truncate">
                    {item.seller?.name || 'Seller'}
                  </div>
                  {item.seller?.businessProfile?.verified && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-500/10 rounded-full">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Verified Business
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="text-center p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                  <div className="text-lg font-bold text-zinc-900 dark:text-white">{item.seller?.reputationPoints || 0}</div>
                  <div className="text-xs text-zinc-500">Reputation</div>
                </div>
                <div className="text-center p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                  <div className="text-lg font-bold text-zinc-900 dark:text-white">
                    {item.seller?.completedSales || 0}
                  </div>
                  <div className="text-xs text-zinc-500">Sales</div>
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

              {item.seller && (
                <Link 
                  href={`/profile/${item.seller.id}`} 
                  className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-xl transition-colors"
                >
                  View Profile
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </Link>
              )}
            </div>

            {/* Delivery Options */}
            <div className="bg-white/60 dark:bg-zinc-900/40 backdrop-blur-2xl border border-white/40 dark:border-zinc-800/60 rounded-3xl p-6 shadow-xl shadow-zinc-200/50 dark:shadow-black/50 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">Delivery</h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                  <div className="w-10 h-10 flex items-center justify-center bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">Local Pickup</div>
                    <div className="text-xs text-zinc-500">{item.wilaya?.name || 'Algeria'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                  <div className="w-10 h-10 flex items-center justify-center bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="1" y="3" width="15" height="13" />
                      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                      <circle cx="5.5" cy="18.5" r="2.5" />
                      <circle cx="18.5" cy="18.5" r="2.5" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">Shipping</div>
                    <div className="text-xs text-zinc-500">Contact for rates</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Safety Tips */}
            <div className="bg-gradient-to-br from-blue-50/80 to-cyan-50/80 dark:from-blue-900/20 dark:to-cyan-900/20 backdrop-blur-xl border border-blue-200/50 dark:border-blue-800/50 rounded-3xl p-6 shadow-xl shadow-zinc-200/50 dark:shadow-black/50">
              <h3 className="flex items-center gap-2 text-sm font-bold text-blue-700 dark:text-blue-400 mb-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                Safety Tips
              </h3>
              <ul className="text-xs text-blue-600/80 dark:text-blue-400/80 leading-relaxed space-y-2">
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1 h-1 rounded-full bg-blue-400 shrink-0"></span>
                  Meet in a public place for exchanges
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1 h-1 rounded-full bg-blue-400 shrink-0"></span>
                  Inspect the item before paying
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1 h-1 rounded-full bg-blue-400 shrink-0"></span>
                  Use secure payment methods
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1 h-1 rounded-full bg-blue-400 shrink-0"></span>
                  Report suspicious activity
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
