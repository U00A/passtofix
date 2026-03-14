import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import ChatList from '@/components/chat/ChatList';
import { MessageSquare } from 'lucide-react';

export default async function ChatPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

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
      participant: otherParticipant?.user || { id: 'unknown', name: 'Unknown', image: null, username: 'unknown' },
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

  return (
    <div className="flex flex-1 min-h-0 w-full overflow-hidden">
      {/* Thread List — full width on mobile, fixed sidebar on desktop */}
      <div className="w-full md:w-[320px] lg:w-[400px] shrink-0 h-full border-r border-border bg-card overflow-y-auto">
        <ChatList threads={transformedThreads} />
      </div>
      
      {/* Desktop placeholder when no chat is open */}
      <div className="hidden md:flex flex-1 flex-col items-center justify-center p-8 text-center text-muted-foreground bg-secondary/5">
        <div className="bg-background/50 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-zinc-500/5 mb-6 border border-border/40">
          <MessageSquare className="w-16 h-16 text-primary/30" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2 tracking-tight">Your Messages</h2>
        <p className="max-w-md text-muted-foreground/80 leading-relaxed text-sm">
          Select a conversation to start chatting with certified experts and trusted sellers.
        </p>
      </div>
    </div>
  );
}
