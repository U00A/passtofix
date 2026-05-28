import Link from 'next/link';
import MarketplaceCard from '@/components/marketplace/MarketplaceCard';
import prisma from '@/lib/prisma';
import { Prisma } from '@prisma/client';
import MarketplaceToolbar from '@/components/marketplace/MarketplaceToolbar';
import MarketplaceFilters from '@/components/marketplace/MarketplaceFilters';
import { MarketplaceLayoutWrapper } from '@/components/marketplace/MarketplaceLayoutWrapper';
import { getCachedCategories, getCachedWilayas } from '@/lib/cache';
import { Suspense } from 'react';
import { MarketplaceSkeleton } from '@/components/ui/Skeletons';
import { Plus } from 'lucide-react';

// --- async Feed Component ---
async function MarketplaceFeed({ searchParams }: { searchParams: { 
  category?: string; 
  q?: string; 
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
  condition?: string | string[];
  wilaya?: string;
  limit?: string;
}}) {
  const take = parseInt(searchParams.limit || '12', 10);
  const where: Prisma.MarketplaceItemWhereInput = { status: 'ACTIVE' };
  
  if (searchParams.category) where.categoryId = searchParams.category;
  if (searchParams.q) {
    where.OR = [
      { title: { contains: searchParams.q, mode: 'insensitive' } },
    ];
  }
  if (searchParams.minPrice || searchParams.maxPrice) {
    where.price = {};
    if (searchParams.minPrice) where.price.gte = parseFloat(searchParams.minPrice);
    if (searchParams.maxPrice) where.price.lte = parseFloat(searchParams.maxPrice);
  }
  if (searchParams.condition) {
    const conditions = Array.isArray(searchParams.condition) ? searchParams.condition : [searchParams.condition];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    where.condition = { in: conditions as any };
  }
  if (searchParams.wilaya) where.wilayaId = parseInt(searchParams.wilaya);

  let orderBy: Prisma.MarketplaceItemOrderByWithRelationInput = { createdAt: 'desc' };
  switch (searchParams.sort) {
    case 'price-low': orderBy = { price: 'asc' }; break;
    case 'price-high': orderBy = { price: 'desc' }; break;
    case 'popular': orderBy = { viewCount: 'desc' }; break;
    case 'newest': default: orderBy = { createdAt: 'desc' };
  }

  const items = await prisma.marketplaceItem.findMany({
    where,
    take,
    orderBy,
    include: {
      seller: { select: { id: true, name: true } },
      category: true,
      wilaya: true,
      images: { take: 1, orderBy: { order: 'asc' } },
    },
  });

  const transformedItems = items.map((item) => ({
    id: item.id,
    title: item.title,
    price: item.price,
    condition: item.condition as 'NEW' | 'LIKE_NEW' | 'GOOD' | 'FAIR' | 'FOR_PARTS',
    image: item.images[0]?.url || '/images/placeholder.jpg',
    location: item.wilaya?.name || 'Algeria',
    seller: item.seller?.name || 'Seller',
    viewCount: item.viewCount,
  }));

  if (transformedItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center bg-card rounded-xl border border-dashed border-border/50">
        <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">No items found</h3>
        <p className="text-muted-foreground mb-6 max-w-sm">No items match your selected filters. Try adjusting your search or category.</p>
        <Link href="/marketplace/new" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all">
          <Plus size={18} />
          Sell Something
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {transformedItems.map((item) => (
           <MarketplaceCard key={item.id} item={item} />
        ))}
      </div>
      {transformedItems.length === take && (
        <div className="flex justify-center mt-8">
          <Link 
            href={`?${new URLSearchParams({ 
              ...searchParams, 
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              condition: searchParams.condition as any,
              limit: (take + 12).toString() 
            } as Record<string, string>).toString()}`}
            className="px-8 py-3 bg-card border border-border text-foreground hover:bg-muted rounded-xl font-bold transition-all shadow-sm"
            scroll={false}
          >
            Load More
          </Link>
        </div>
      )}
    </>
  );
}

// --- Main Page Component ---
interface MarketplacePageProps {
  searchParams: Promise<{ 
    category?: string; 
    q?: string; 
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
    condition?: string | string[];
    wilaya?: string;
    limit?: string;
  }>;
}

export default async function MarketplacePage({ searchParams }: MarketplacePageProps) {
  const params = await searchParams;
  
  // Fast fetch for shell
  const [categories, wilayas, totalCount] = await Promise.all([
    getCachedCategories(),
    getCachedWilayas(),
    prisma.marketplaceItem.count(),
  ]);

  return (
    <MarketplaceLayoutWrapper
      sidebar={
        <MarketplaceFilters 
          categories={categories}
          wilayas={wilayas}
          totalCount={totalCount}
        />
      }
    >
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border relative">
        <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/10 dark:bg-cyan-500/5 blur-3xl pointer-events-none rounded-full" />
        <div className="relative z-10">
           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground mb-2">
            Market<span className="text-cyan-600 dark:text-cyan-400">Place</span>
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl">
            Find quality parts from trusted sellers. Discover, buy, and sell electronics components securely.
          </p>
        </div>
        <div className="flex gap-3 shrink-0 relative z-10">
          <Link 
            href="/marketplace/new" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5"
          >
            <Plus size={18} />
            <span>Sell Something</span>
          </Link>
        </div>
      </div>

      {/* Toolbar */}
      <MarketplaceToolbar />

      {/* Suspense Feed */}
      <Suspense fallback={<MarketplaceSkeleton />}>
        <MarketplaceFeed searchParams={params} />
      </Suspense>
    </MarketplaceLayoutWrapper>
  );
}
