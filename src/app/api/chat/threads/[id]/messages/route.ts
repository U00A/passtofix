import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/chat/threads/[id]/messages
 * Get messages for a specific thread with pagination
 */
export async function GET(
  req: NextRequest,
  { params }: RouteParams
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    // Verify participation
    const participant = await prisma.chatParticipant.findUnique({
      where: {
        threadId_userId: {
          threadId: id,
          userId: session.user.id
        }
      }
    });

    if (!participant) {
      return NextResponse.json({ error: 'Thread not found or access denied' }, { status: 404 });
    }

    const { searchParams } = new URL(req.url);
    const limit = Math.min(parseInt(searchParams.get('limit') || '50'), 100);
    const cursor = searchParams.get('cursor'); // message ID to start after

    const messages = await prisma.message.findMany({
      where: { threadId: id },
      take: limit + 1, // Get one extra to determine next cursor
      cursor: cursor ? { id: cursor } : undefined,
      orderBy: { createdAt: 'desc' },
      include: {
        sender: {
          select: { id: true, name: true, image: true }
        }
      }
    });

    let nextCursor: string | undefined = undefined;
    if (messages.length > limit) {
      const nextItem = messages.pop();
      nextCursor = nextItem?.id;
    }

    // Mark messages as read (reset unread count)
    // We can do this async or fire-and-forget
    await prisma.chatParticipant.update({
      where: {
        threadId_userId: {
          threadId: id,
          userId: session.user.id
        }
      },
      data: {
        unreadCount: 0,
        lastReadAt: new Date()
      }
    });

    return NextResponse.json({
      messages: messages.reverse(), // Client expects chronological
      nextCursor
    });

  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}
