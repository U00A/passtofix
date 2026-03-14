import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { getEnhancedFeed, FeedFilters } from '@/lib/feed/enhanced-algorithm';

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    const { searchParams } = new URL(req.url);

    // Parse pagination
    const limit = parseInt(searchParams.get('limit') || '20');
    const cursor = searchParams.get('cursor') || undefined;

    // Parse filters
    const filters: FeedFilters = {
      feedMode: (searchParams.get('feedMode') as any) || 'for-you',
      categories: searchParams.get('categories')?.split(',').filter(Boolean),
      wilayas: searchParams.get('wilayas')?.split(',').filter(Boolean),
      minPrice: searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : undefined,
      maxPrice: searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : undefined,
      contentType: (searchParams.get('contentType') as any) || 'all',
      sortBy: (searchParams.get('sortBy') as any) || undefined
    };

    const result = await getEnhancedFeed(
      session?.user?.id,
      limit,
      cursor,
      filters
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('[ENHANCED_FEED_ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to fetch feed' },
      { status: 500 }
    );
  }
}
