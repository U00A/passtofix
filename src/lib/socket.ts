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
}

export interface ClientToServerEvents {
  join_thread: (threadId: string) => void;
  leave_thread: (threadId: string) => void;
  send_message: (data: { threadId: string; content: string; attachments?: string[] }) => void;
  typing_start: (threadId: string) => void;
  typing_stop: (threadId: string) => void;
  mark_read: (data: { threadId: string; messageIds: string[] }) => void;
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

      // In a real app, verify the token here. 
      // For now, we'll trust the userId passed in auth (CAUTION: Dev only)
      // Or better, assume next-auth session cookie is present if same domain
      // But for robustness let's require a userId in auth object for now to keep it simple 
      // and update later with proper JWT verification using next-auth secret.
      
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

    // Join user's personal room for notifications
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
        // Double check participation
        const participant = await prisma.chatParticipant.findUnique({
          where: { threadId_userId: { threadId, userId } }
        });

        if (!participant) return;

        // Create message
        const message = await prisma.message.create({
          data: {
            threadId,
            senderId: userId,
            content,
            attachments: attachments || [],
            type: 'TEXT', // Default
          },
          include: {
            sender: { select: { id: true, name: true, image: true, username: true } }
          }
        });

        // Update thread
        await prisma.chatThread.update({
          where: { id: threadId },
          data: { lastMessageAt: new Date() }
        });

        // Broadcast
        io?.to(`thread:${threadId}`).emit('new_message', message);
        
        // Notify offline participants (TODO: Push notifications)
        
      } catch (error) {
        console.error('Error sending message:', error);
      }
    });

    socket.on('mark_read', async ({ threadId, messageIds }) => {
      try {
        // Update lastReadAt in ChatParticipant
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
