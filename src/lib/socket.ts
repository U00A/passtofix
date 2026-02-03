import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { prisma } from './prisma';
import { Message } from '@/types/chat';

interface ThreadData {
  id: string;
  name?: string;
  lastMessageAt: Date;
  updatedAt: Date;
}

export interface ServerToClientEvents {
  new_message: (message: Message) => void;
  user_typing: (data: { userId: string; threadId: string }) => void;
  user_stopped_typing: (data: { userId: string; threadId: string }) => void;
  user_status_change: (data: { userId: string; isOnline: boolean }) => void;
  message_updated: (message: Message) => void;
  message_deleted: (message: Message) => void;
  thread_updated: (data: ThreadData) => void;
  // WebRTC Signaling
  call_incoming: (data: { callerId: string; offer: RTCSessionDescriptionInit; isVideo: boolean }) => void;
  call_accepted: (data: { answer: RTCSessionDescriptionInit }) => void;
  call_rejected: () => void;
  call_ended: () => void;
  ice_candidate: (data: { candidate: RTCIceCandidateInit }) => void;
}

export interface ClientToServerEvents {
  join_thread: (threadId: string) => void;
  leave_thread: (threadId: string) => void;
  send_message: (data: { threadId: string; content: string; attachments?: string[] }) => void;
  typing_start: (threadId: string) => void;
  typing_stop: (threadId: string) => void;
  mark_read: (data: { threadId: string; messageIds: string[] }) => void;
  // WebRTC Signaling
  start_call: (data: { recipientId: string; offer: RTCSessionDescriptionInit; isVideo: boolean }) => void;
  answer_call: (data: { callerId: string; answer: RTCSessionDescriptionInit }) => void;
  reject_call: (data: { callerId: string }) => void;
  end_call: (data: { recipientId: string }) => void;
  ice_candidate: (data: { recipientId: string; candidate: RTCIceCandidateInit }) => void;
}

interface InterServerEvents {
  ping: () => void;
}

interface SocketData {
  userId: string;
}

let io: SocketIOServer<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData> | null = null;

export function initializeSocket(httpServer: HTTPServer) {
  if (io) return io;

  io = new SocketIOServer(httpServer, {
    path: '/api/socket',
    addTrailingSlash: false,
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.use(async (socket, next) => {
    try {
      const userId = socket.handshake.auth.userId;
      
      if (!userId) {
        return next(new Error('Unauthorized: No userId provided'));
      }
      
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true }
      });

      if (!user) {
        return next(new Error('Unauthorized: User not found'));
      }

      socket.data.userId = user.id;
      next();
    } catch (error) {
      console.error('Authentication error:', error);
      next(new Error('Unauthorized'));
    }
  });

  io.on('connection', async (socket) => {
    const userId = socket.data.userId!;
    console.log(`User connected: ${userId}`);

    // Update presence
    await prisma.userPresence.upsert({
      where: { userId },
      create: { userId, isOnline: true, socketId: socket.id },
      update: { isOnline: true, socketId: socket.id, lastSeen: new Date() }
    });
    
    // Broadcast online status
    socket.broadcast.emit('user_status_change', { userId, isOnline: true });

    // Join user's personal room for notifications/calls
    socket.join(`user:${userId}`);

    // Handlers
    socket.on('join_thread', async (threadId) => {
      // Verify participation
      const thread = await prisma.chatThread.findFirst({
        where: {
          id: threadId,
          participants: { some: { userId } }
        }
      });

      if (thread) {
        socket.join(`thread:${threadId}`);
        console.log(`User ${userId} joined thread ${threadId}`);
      }
    });

    socket.on('leave_thread', (threadId) => {
      socket.leave(`thread:${threadId}`);
      console.log(`User ${userId} left thread ${threadId}`);
    });

    socket.on('typing_start', (threadId) => {
      socket.to(`thread:${threadId}`).emit('user_typing', { userId, threadId });
    });

    socket.on('typing_stop', (threadId) => {
      socket.to(`thread:${threadId}`).emit('user_stopped_typing', { userId, threadId });
    });

    socket.on('send_message', async ({ threadId, content, attachments }) => {
      try {
        const participant = await prisma.chatParticipant.findUnique({
          where: { threadId_userId: { threadId, userId } }
        });

        if (!participant) return;

        const [message] = await Promise.all([
          prisma.message.create({
            data: {
              threadId,
              senderId: userId,
              content,
              attachments: attachments || [],
              type: 'TEXT',
            },
            include: {
              sender: { select: { id: true, name: true, image: true, username: true } }
            }
          }),
          prisma.chatThread.update({
            where: { id: threadId },
            data: { lastMessageAt: new Date() }
          })
        ]);

        io?.to(`thread:${threadId}`).emit('new_message', message);
      } catch (error) {
        console.error('Error sending message:', error);
      }
    });

    socket.on('mark_read', async ({ threadId }) => {
      try {
        await prisma.chatParticipant.update({
          where: {
            threadId_userId: { threadId, userId }
          },
          data: {
            lastReadAt: new Date()
          }
        });
      } catch (error) {
        console.error('Error marking messages as read:', error);
      }
    });

    // WebRTC Handlers
    socket.on('start_call', ({ recipientId, offer, isVideo }) => {
      io?.to(`user:${recipientId}`).emit('call_incoming', { callerId: userId, offer, isVideo });
    });

    socket.on('answer_call', ({ callerId, answer }) => {
      io?.to(`user:${callerId}`).emit('call_accepted', { answer });
    });

    socket.on('reject_call', ({ callerId }) => {
      io?.to(`user:${callerId}`).emit('call_rejected');
    });

    socket.on('end_call', ({ recipientId }) => {
      io?.to(`user:${recipientId}`).emit('call_ended');
    });

    socket.on('ice_candidate', ({ recipientId, candidate }) => {
      io?.to(`user:${recipientId}`).emit('ice_candidate', { candidate });
    });

    socket.on('disconnect', async () => {
      console.log(`User disconnected: ${userId}`);
      
      await prisma.userPresence.update({
        where: { userId },
        data: { isOnline: false, lastSeen: new Date() }
      });
      
      socket.broadcast.emit('user_status_change', { userId, isOnline: false });
    });
  });

  return io;
}

export function getIO() {
  if (!io) {
    throw new Error('Socket.IO not initialized!');
  }
  return io;
}
