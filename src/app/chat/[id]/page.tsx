import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import ChatList from '@/components/chat/ChatList';
import ChatWindow from '@/components/chat/ChatWindow';
import MobilePageHeader from '@/components/layout/MobilePageHeader';

interface ChatPageProps {
  params: Promise<{ id: string }>;
}

export default async function ChatThreadPage({ params }: ChatPageProps) {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const { id: threadId } = await params;

  // Fetch threads for list
  const threads = await prisma.chatThread.findMany({
    where: {
      participants: {
        some: { userId: session.user.id }
      }
    },
    include: {
      participants: {
        include: {
          user: {
            select: { id: true, name: true, image: true, username: true }
          }
        }
      },
      messages: {
        orderBy: { createdAt: 'desc' },
        take: 1
      },
      listing: {
        select: { id: true, title: true, images: true }
      }
    },
    orderBy: { lastMessageAt: 'desc' }
  });

  const userId = session.user.id;

  const transformedThreads = threads.map(thread => {
    const otherParticipant = thread.participants.find(p => p.userId !== userId);
    const myParticipant = thread.participants.find(p => p.userId === userId);
      
    return {
      id: thread.id,
      participant: otherParticipant?.user || { id: 'unknown', name: 'Unknown', image: null, username: null },
      lastMessage: thread.messages[0] ? {
        content: thread.messages[0].content,
        createdAt: thread.messages[0].createdAt.toISOString(),
      } : null,
      unreadCount: myParticipant?.unreadCount || 0,
      listing: thread.listing ? {
        title: thread.listing.title,
        images: thread.listing.images.map((img: { url: string }) => img.url),
      } : undefined,
      updatedAt: thread.updatedAt.toISOString(),
    };
  });

  // Fetch current thread
  const currentThread = await prisma.chatThread.findFirst({
    where: {
      id: threadId,
      participants: {
        some: { userId: userId }
      }
    },
    include: {
      participants: {
        include: {
          user: {
            select: { id: true, name: true, image: true, username: true }
          }
        }
      },
      messages: {
        orderBy: { createdAt: 'desc' },
        take: 50,
        include: {
          sender: {
            select: { id: true, name: true, image: true, username: true }
          }
        }
      }
    }
  });

  if (!currentThread) {
    redirect('/chat');
  }

  const recipient = currentThread.participants.find(p => p.userId !== userId)?.user 
    || { id: 'unknown', name: 'Unknown User', image: null, username: 'unknown' };

  const formattedMessages = currentThread.messages.reverse().map(msg => ({
    id: msg.id,
    content: msg.content,
    type: msg.type,
    senderId: msg.senderId,
    threadId: msg.threadId,
    attachments: msg.attachments,
    readBy: msg.readBy,
    isDeleted: msg.isDeleted,
    editedAt: msg.editedAt,
    createdAt: msg.createdAt.toISOString(),
    updatedAt: msg.updatedAt.toISOString(),
    sender: msg.sender
  }));

  return (
    <>
      <MobilePageHeader fallbackHref="/chat" />
      <div className="container mx-auto max-w-6xl h-[calc(100vh-64px)] md:h-[calc(100vh-80px)] py-6 px-4 md:px-6">
        <div className="grid md:grid-cols-3 h-full bg-card border border-border rounded-xl overflow-hidden shadow-lg">
          {/* Thread List - hidden on mobile when chat open */}
          <div className="hidden md:block md:col-span-1 h-full border-r border-border">
            <ChatList threads={transformedThreads} />
          </div>
          
          {/* Chat Window */}
          <div className="col-span-1 md:col-span-2 h-full">
            <ChatWindow 
              threadId={threadId}
              recipient={recipient}
              initialMessages={formattedMessages}
            />
          </div>
        </div>
      </div>
    </>
  );
}
