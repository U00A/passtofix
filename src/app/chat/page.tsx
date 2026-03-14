import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import ChatList from '@/components/chat/ChatList';
import MobilePageHeader from '@/components/layout/MobilePageHeader';

export default async function ChatPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  // Fetch threads directly (SSR)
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
        images: Array.isArray(thread.listing.images) ? thread.listing.images.map((img: any) => typeof img === 'string' ? img : img.url || '') : [],
      } : undefined,
      updatedAt: thread.updatedAt.toISOString(),
    };
  });

  return (
    <>
      <div className="md:hidden shrink-0">
         <MobilePageHeader title="Messages" />
      </div>
      <div className="w-full flex-1 min-h-0 bg-background select-none">
        <div className="flex h-full overflow-hidden">
          {/* Thread List - always visible on mobile if no active chat, split on desktop */}
          <div className="w-full md:w-[320px] lg:w-[400px] shrink-0 h-full border-r border-border bg-card">
            <ChatList threads={transformedThreads} />
          </div>
          
          {/* Placeholder for no chat selected */}
          <div className="hidden md:flex flex-1 flex-col items-center justify-center p-8 text-center text-muted-foreground bg-secondary/10">
            <div className="bg-background/50 backdrop-blur-md p-8 rounded-3xl shadow-xl shadow-zinc-500/5 mb-8 border border-border/40">
              <svg className="w-20 h-20 text-primary/40 animate-pulse" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-3 tracking-tight">Your Messages</h2>
            <p className="max-w-md text-muted-foreground/80 leading-relaxed">
              Connect with certified experts and trusted sellers across Algeria. Select a conversation to start chatting.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
