import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import ChatList from '@/components/chat/ChatList';
import ChatWindow from '@/components/chat/ChatWindow';

interface ChatPageProps {
  params: Promise<{ id: string }>;
}

export default async function ChatThreadPage({ params }: ChatPageProps) {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const { id: threadId } = await params;
  const userId = session.user.id;

  // Fetch threads for sidebar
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
        images: Array.isArray(thread.listing.images)
          ? thread.listing.images.map((img: any) => typeof img === 'string' ? img : img?.url || '')
          : [],
      } : undefined,
      updatedAt: thread.updatedAt.toISOString(),
    };
  });

  // Fetch current thread
  const currentThread = await prisma.chatThread.findFirst({
    where: {
      id: threadId,
      participants: {
        some: { userId }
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
    <div className="flex flex-1 min-h-0 w-full overflow-hidden">
      {/* Thread list sidebar — hidden on mobile, fixed width on desktop */}
      <div className="hidden md:flex w-[320px] lg:w-[400px] shrink-0 h-full border-r border-border bg-card flex-col overflow-hidden">
        <ChatList threads={transformedThreads} />
      </div>
      
      {/* Chat window — takes remaining space */}
      <div className="relative flex-1 min-w-0">
        <div className="absolute inset-0 flex flex-col overflow-hidden">
          <ChatWindow 
            threadId={threadId}
            recipient={recipient}
            initialMessages={formattedMessages}
          />
        </div>
      </div>
    </div>
  );
}
