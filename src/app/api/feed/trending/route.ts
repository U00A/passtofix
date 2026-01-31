import { NextRequest, NextResponse } from 'next/server';
import { getTrendingContent } from '@/lib/feed/enhanced-algorithm';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '10');

    const trending = await getTrendingContent(limit);

    return NextResponse.json(trending);
  } catch (error) {
    console.error('[TRENDING_FEED_ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to fetch trending content' },
      { status: 500 }
    );
  }
}
