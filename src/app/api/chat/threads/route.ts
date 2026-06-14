import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Prisma } from '@prisma/client';

type ThreadWithRelations = Prisma.ChatThreadGetPayload<{
  include: {
    participants: {
      include: {
        user: {
          select: {
            id: true;
            name: true;
            image: true;
            presence: {
              select: {
                isOnline: true;
                lastSeen: true;
              };
            };
          };
        };
      };
    };
    messages: {
      orderBy: {
        createdAt: 'desc';
      };
      take: 1;
    };
    listing: {
      select: {
        id: true;
        title: true;
        images: true;
      };
    };
  };
}>;

const createThreadSchema = z.object({
  type: z.enum(['MARKETPLACE', 'CONSULTATION']),
  participantId: z.string(),
  listingId: z.string().optional(),
  consultationId: z.string().optional(),
});

/**
 * POST /api/chat/threads
 * Create or get existing chat thread
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validation = createThreadSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: validation.error.issues[0].message }, { status: 400 });
    }

    const { type, participantId, listingId, consultationId } = validation.data;
    const userId = session.user.id;

    if (userId === participantId) {
      return NextResponse.json({ error: 'Cannot chat with yourself' }, { status: 400 });
    }

    // Check for existing thread
    const existingThread = await prisma.chatThread.findFirst({
      where: {
        type,
        listingId,
        consultationId,
        participants: {
          every: {
            userId: { in: [userId, participantId] }
          }
        }
      }
    });

    if (existingThread) {
      return NextResponse.json({ thread: existingThread });
    }

    // --- Ensure both users exist on CometChat via REST API ---
    const COMETCHAT_APP_ID = process.env.NEXT_PUBLIC_COMETCHAT_APP_ID;
    const COMETCHAT_REGION = process.env.NEXT_PUBLIC_COMETCHAT_REGION;
    const COMETCHAT_API_KEY = process.env.COMETCHAT_API_KEY || process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY;

    if (COMETCHAT_APP_ID && COMETCHAT_REGION && COMETCHAT_API_KEY) {
      const baseUrl = `https://${COMETCHAT_APP_ID}.api-${COMETCHAT_REGION}.cometchat.io/v3`;
      const headers = {
        'Content-Type': 'application/json',
        'apikey': COMETCHAT_API_KEY,
        'accept': 'application/json',
      };

      const ensureUser = async (uid: string) => {
        try {
          const userRecord = await prisma.user.findUnique({ where: { id: uid } });
          if (!userRecord) return;
          
          // Check if exists
          const getRes = await fetch(`${baseUrl}/users/${uid}`, { headers });
          if (getRes.ok) return;

          // Create if missing
          const body: Record<string, string> = { uid, name: userRecord.name || 'User' };
          if (userRecord.image) body.avatar = userRecord.image;
          await fetch(`${baseUrl}/users`, { method: 'POST', headers, body: JSON.stringify(body) });
        } catch (e) {
          console.error(`Failed to ensure CometChat user ${uid}:`, e);
        }
      };

      await Promise.all([ensureUser(userId), ensureUser(participantId)]);
    }
    // ---------------------------------------------------------

    // Create new thread
    const thread = await prisma.chatThread.create({
      data: {
        type,
        listingId,
        consultationId,
        participants: {
          create: [
            { userId: userId, lastReadAt: new Date() },
            { userId: participantId, lastReadAt: new Date() }
          ]
        }
      },
      include: {
        participants: {
          include: {
            user: {
              select: { id: true, name: true, image: true, isExpert: true, expertVerified: true }
            }
          }
        },
        listing: {
          select: { id: true, title: true, price: true, images: true }
        }
      }
    });

    return NextResponse.json({ thread }, { status: 201 });

    } catch (error) {
    const err = error as Error & { code?: string };
    console.error('Error creating thread:', err);
    return NextResponse.json({ 
      error: 'Failed to create thread', 
      details: err.message,
      code: err.code 
    }, { status: 500 });
  }
}

/**
 * GET /api/chat/threads
 * List user's threads with last message and unread count
 */
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;

    const threads = await prisma.chatThread.findMany({
      where: {
        participants: {
          some: { userId }
        }
      },
      include: {
        participants: {
          include: {
            user: {
              select: { 
                id: true, 
                name: true, 
                image: true,
                presence: {
                  select: { isOnline: true, lastSeen: true }
                }
              }
            }
          }
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1
        },
        listing: {
          select: { 
            id: true, 
            title: true, 
            images: {
              select: { url: true },
              orderBy: { order: 'asc' },
              take: 1
            }
          }
        }
      },
      orderBy: { lastMessageAt: 'desc' }
    });

    // Transform to friendly format
    const transformedThreads = (threads as ThreadWithRelations[]).map((thread) => {
      const otherParticipant = thread.participants.find((p) => p.userId !== userId);
      const myParticipant = thread.participants.find((p) => p.userId === userId);
      
      const participantUser = otherParticipant?.user;
      
      return {
        id: thread.id,
        type: thread.type,
        participant: participantUser ? {
          ...participantUser,
          isOnline: participantUser.presence?.isOnline || false,
          lastSeen: participantUser.presence?.lastSeen || null,
        } : null,
        lastMessage: thread.messages[0] || null,
        unreadCount: myParticipant?.unreadCount || 0,
        listing: thread.listing ? {
          ...thread.listing,
          images: thread.listing.images.map((img: { url: string }) => img.url)
        } : null,
        updatedAt: thread.updatedAt
      };
    });

    return NextResponse.json({ threads: transformedThreads });

  } catch (error) {
    const err = error as Error & { code?: string };
    console.error('Error fetching threads:', err);
    return NextResponse.json({ 
      error: 'Failed to fetch threads',
      details: err.message,
      code: err.code
    }, { status: 500 });
  }
}
