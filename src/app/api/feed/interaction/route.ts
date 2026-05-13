import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { z } from 'zod';
import { nudgeUserVector } from '@/lib/feed/dynamic-vector';

const interactionSchema = z.object({
  type: z.enum(['like', 'bookmark', 'share', 'hide']),
  contentType: z.enum(['problem', 'marketplace']),
  contentId: z.string(),
  action: z.enum(['add', 'remove'])
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validation = interactionSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validation.error.issues },
        { status: 400 }
      );
    }

    const { type, contentType, contentId, action } = validation.data;

    if (action === 'add') {
      // Create interaction
      await prisma.feedInteraction.create({
        data: {
          userId: session.user.id,
          type,
          ...(contentType === 'problem' 
            ? { problemId: contentId } 
            : { itemId: contentId }
          )
        }
      });

      // Update user's search vector to reflect their interests (Dynamic Feed)
      if (type === 'like' || type === 'bookmark') {
        // Asynchronously nudge the user's brain vector
        nudgeUserVector(session.user.id, contentId, contentType).catch(err => 
          console.error('[DYNAMIC_VECTOR_NUDGE_FAILED]', err)
        );
      }

      return NextResponse.json({ success: true, action: 'added' });
    } else {
      // Remove interaction
      await prisma.feedInteraction.deleteMany({
        where: {
          userId: session.user.id,
          type,
          ...(contentType === 'problem' 
            ? { problemId: contentId } 
            : { itemId: contentId }
          )
        }
      });

      return NextResponse.json({ success: true, action: 'removed' });
    }
  } catch (error) {
    console.error('[FEED_INTERACTION_ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to process interaction' },
      { status: 500 }
    );
  }
}

// Get user's interactions for specific content
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const contentType = searchParams.get('contentType');
    const contentId = searchParams.get('contentId');

    if (!contentType || !contentId) {
      return NextResponse.json(
        { error: 'Missing contentType or contentId' },
        { status: 400 }
      );
    }

    const interactions = await prisma.feedInteraction.findMany({
      where: {
        userId: session.user.id,
        ...(contentType === 'problem' 
          ? { problemId: contentId } 
          : { itemId: contentId }
        )
      },
      select: {
        type: true
      }
    });

    const interactionMap = interactions.reduce((acc, curr) => {
      acc[curr.type] = true;
      return acc;
    }, {} as Record<string, boolean>);

    return NextResponse.json(interactionMap);
  } catch (error) {
    console.error('[GET_INTERACTIONS_ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to fetch interactions' },
      { status: 500 }
    );
  }
}
