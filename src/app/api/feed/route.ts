import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { getSmartFeed } from '@/lib/feed-algorithm';

export async function GET(req: Request) {
  const session = await auth();
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') || '1');

  try {
    const feed = await getSmartFeed(session?.user?.id, 20, page);
    return NextResponse.json(feed);
  } catch (error) {
    console.error('[SMART_FEED_ERROR]', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
