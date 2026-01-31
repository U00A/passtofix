import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/analytics/track-interaction
// Track a block interaction
export async function POST(req: NextRequest) {
  try {
    const { storefrontId, sessionId, blockType, blockId, action, metadata } = await req.json();

    if (!storefrontId || !sessionId || !blockType || !blockId || !action) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate action
    if (!['view', 'click', 'conversion'].includes(action)) {
      return NextResponse.json(
        { error: 'Invalid action type' },
        { status: 400 }
      );
    }

    // Track interaction
    await prisma.blockInteraction.create({
      data: {
        storefrontId,
        sessionId,
        blockType,
        blockId,
        action,
        metadata: metadata || undefined
      }
    });

    // Update session interaction count
    await prisma.analyticsSession.update({
      where: { sessionId },
      data: {
        interactions: { increment: 1 }
      }
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Error tracking interaction:', error);
    return NextResponse.json(
      { error: 'Failed to track interaction' },
      { status: 500 }
    );
  }
}
