import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/analytics/end-session
// End an analytics session
export async function POST(req: NextRequest) {
  try {
    const { sessionId, storefrontId } = await req.json();

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Missing sessionId' },
        { status: 400 }
      );
    }

    const session = await prisma.analyticsSession.findUnique({
      where: { sessionId }
    });

    if (!session) {
      return NextResponse.json({ success: true }); // Session doesn't exist, that's fine
    }

    const duration = Math.floor((Date.now() - session.startedAt.getTime()) / 1000);

    await prisma.analyticsSession.update({
      where: { sessionId },
      data: {
        endedAt: new Date(),
        duration
      }
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Error ending session:', error);
    return NextResponse.json(
      { error: 'Failed to end session' },
      { status: 500 }
    );
  }
}
