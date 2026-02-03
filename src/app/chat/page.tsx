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
        images: thread.listing.images.map((img: { url: string }) => img.url),
      } : undefined,
      updatedAt: thread.updatedAt.toISOString(),
    };
  });

  return (
    <>
      <MobilePageHeader title="Messages" />
      <div className="container mx-auto max-w-6xl h-[calc(100vh-64px)] md:h-[calc(100vh-80px)] py-6 px-4 md:px-6">
        <div className="grid md:grid-cols-3 h-full bg-card border border-border rounded-xl overflow-hidden shadow-lg">
          {/* Thread List - always visible on mobile if no active chat, split on desktop */}
          <div className="md:col-span-1 h-full border-r border-border">
            <ChatList threads={transformedThreads} />
          </div>
          
          {/* Placeholder for no chat selected */}
          <div className="hidden md:flex md:col-span-2 flex-col items-center justify-center p-8 text-center text-muted-foreground bg-secondary/20">
            <div className="bg-background p-6 rounded-full shadow-sm mb-6">
              <svg className="w-16 h-16 text-primary/50" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Select a conversation</h2>
            <p className="max-w-xs">
              Choose a thread from the list to start chatting with experts or sellers
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
