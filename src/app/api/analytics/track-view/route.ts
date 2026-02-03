import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/analytics/track-view
// Track a storefront view
export async function POST(req: NextRequest) {
  try {
    const { storefrontId, sessionId, referrer, userAgent } = await req.json();

    if (!storefrontId || !sessionId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get client info
    const ipAddress = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip');
    
    // Determine device type from user agent
    const getDeviceType = (ua: string) => {
      if (/mobile/i.test(ua)) return 'mobile';
      if (/tablet|ipad/i.test(ua)) return 'tablet';
      return 'desktop';
    };

    // Create or update session and track view in parallel
    const [session] = await Promise.all([
      prisma.analyticsSession.upsert({
        where: { sessionId },
        create: {
          sessionId,
          storefrontId,
          pageViews: 1,
          interactions: 0
        },
        update: {
          pageViews: { increment: 1 }
        }
      }),
      prisma.storefrontView.create({
        data: {
          storefrontId,
          sessionId,
          ipAddress: ipAddress || undefined,
          userAgent,
          referrer: referrer || undefined,
          device: getDeviceType(userAgent)
        }
      })
    ]);

    return NextResponse.json({ success: true, sessionId: session.sessionId });

  } catch (error) {
    console.error('Error tracking view:', error);
    return NextResponse.json(
      { error: 'Failed to track view' },
      { status: 500 }
    );
  }
}
