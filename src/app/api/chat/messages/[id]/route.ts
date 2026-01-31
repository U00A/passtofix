import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getIO } from '@/lib/socket';
import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * PATCH /api/chat/messages/[id]/edit
 * Edit a specific message
 */
export async function PATCH(
  req: NextRequest,
  { params }: RouteParams
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { content } = body;

    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    // Verify ownership and fetch message
    const message = await prisma.message.findUnique({
      where: { id },
      include: {
        thread: {
          select: { id: true }
        }
      }
    });

    if (!message) {
      return NextResponse.json({ error: 'Message not found' }, { status: 404 });
    }

    if (message.senderId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (message.isDeleted) {
      return NextResponse.json({ error: 'Cannot edit updated message' }, { status: 400 });
    }

    // Update message
    const updatedMessage = await prisma.message.update({
      where: { id },
      data: {
        content,
        editedAt: new Date(),
      },
      include: {
        sender: {
          select: { id: true, name: true, image: true, username: true }
        }
      }
    });

    // Notify thread participants
    try {
      const io = getIO();
      io.to(`thread:${message.threadId}`).emit('message_updated', updatedMessage);
    } catch (e) {
      console.error('Socket notification failed:', e);
    }

    return NextResponse.json(updatedMessage);
  } catch (error) {
    console.error('Error editing message:', error);
    return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
  }
}

/**
 * DELETE /api/chat/messages/[id]
 * Soft delete a message
 */
export async function DELETE(
  req: NextRequest,
  { params }: RouteParams
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const message = await prisma.message.findUnique({
      where: { id },
    });

    if (!message) {
      return NextResponse.json({ error: 'Message not found' }, { status: 404 });
    }

    if (message.senderId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Soft delete
    const deletedMessage = await prisma.message.update({
      where: { id },
      data: {
        isDeleted: true,
        content: 'This message was deleted', // Optional: clear content
        attachments: [], // Clear attachments
      },
      include: {
        sender: {
          select: { id: true, name: true, image: true, username: true }
        }
      }
    });

    // Notify thread participants
    try {
      const io = getIO();
      // We can emit 'message_updated' or a specific 'message_deleted'
      io.to(`thread:${message.threadId}`).emit('message_updated', deletedMessage);
    } catch (e) {
      console.error('Socket notification failed:', e);
    }

    return NextResponse.json({ success: true, message: deletedMessage });
  } catch (error) {
    console.error('Error deleting message:', error);
    return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
  }
}
