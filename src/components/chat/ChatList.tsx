'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import OnlineStatus from './OnlineStatus';
import { User } from '@/types/chat';

interface ChatThread {
  id: string;
  participant: User;
  lastMessage: {
    content: string;
    createdAt: string;
  } | null;
  unreadCount: number;
  listing?: {
    title: string;
    images: string[];
  };
  updatedAt: string;
}

interface ChatListProps {
  threads: ChatThread[];
}

export default function ChatList({ threads }: ChatListProps) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-card border-r border-border">
      <div className="p-4 border-b border-border">
        <h2 className="text-xl font-bold text-foreground">Messages</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {threads.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <p>No conversations yet</p>
          </div>
        ) : (
          threads.map((thread) => {
            const isActive = pathname === `/chat/${thread.id}`;
            
            return (
              <Link
                key={thread.id}
                href={`/chat/${thread.id}`}
                className={`block p-4 border-b border-border hover:bg-secondary/50 transition-colors ${
                  isActive ? 'bg-secondary/80 border-primary/50' : ''
                }`}
              >
                <div className="flex gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-secondary overflow-hidden">
                      {thread.participant.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={thread.participant.image} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-bold">
                          {(thread.participant.name || 'U').charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="absolute bottom-0 right-0 ring-2 ring-card rounded-full">
                       <OnlineStatus userId={thread.participant.id} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-semibold text-foreground truncate max-w-[120px]">
                        {thread.participant.name}
                      </h3>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                        {thread.lastMessage 
                          ? formatDistanceToNow(new Date(thread.lastMessage.createdAt), { addSuffix: true }).replace('about ', '')
                          : formatDistanceToNow(new Date(thread.updatedAt), { addSuffix: true }).replace('about ', '')
                        }
                      </span>
                    </div>

                    {thread.listing && (
                      <div className="text-xs text-primary mb-1 truncate flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        {thread.listing.title}
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <p className={`text-sm truncate max-w-[140px] ${thread.unreadCount > 0 ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
                        {thread.lastMessage?.content || 'Started a conversation'}
                      </p>
                      {thread.unreadCount > 0 && (
                        <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">
                          {thread.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
