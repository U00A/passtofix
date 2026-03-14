'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import { Search, Plus } from 'lucide-react';
import OnlineStatus from './OnlineStatus';
import { User } from '@/types/chat';
import { CometChat } from '@cometchat/chat-sdk-javascript';
import { getIsCometChatInitialized } from '@/lib/cometchat-service';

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

export default function ChatList({ threads: initialThreads }: ChatListProps) {
  const pathname = usePathname();
  const [threads, setThreads] = useState<ChatThread[]>(initialThreads);

  useEffect(() => {
    if (!getIsCometChatInitialized()) return;
    
    let isMounted = true;

    const fetchConversations = async () => {
      try {
        // @ts-expect-error CometChat SDK types can be inconsistent for conversation types
        const conversationsRequest = new CometChat.ConversationsRequestBuilder()
          .setConversationType("group")
          .setLimit(50)
          .build();
        
        const conversations = await conversationsRequest.fetchNext();
        if (!isMounted) return;

        setThreads(prevThreads => {
          return prevThreads.map(thread => {
            const convo = conversations.find(
              c => c.getConversationType() === "group" &&
                   (c.getConversationWith() as CometChat.Group).getGuid() === thread.id
            );
            
            if (convo) {
              const lastMsg = convo.getLastMessage();
              let content = 'Message';
              if (lastMsg instanceof CometChat.TextMessage) {
                content = lastMsg.getText();
              } else if (lastMsg instanceof CometChat.MediaMessage) {
                content = 'Attached a file';
              }

              return {
                ...thread,
                unreadCount: convo.getUnreadMessageCount(),
                lastMessage: lastMsg ? {
                  content,
                  createdAt: new Date(lastMsg.getSentAt() * 1000).toISOString()
                } : thread.lastMessage
              };
            }
            return thread;
          });
        });
      } catch (err) {
        console.error("Failed to fetch CometChat conversations", err);
      }
    };

    fetchConversations();

    const listenerId = `CHAT_LIST_LISTENER_${Date.now()}`;
    CometChat.addMessageListener(
      listenerId,
      new CometChat.MessageListener({
        onTextMessageReceived: (textMessage: CometChat.TextMessage) => {
          if (!isMounted) return;
          const threadId = textMessage.getReceiverId();
          
          setThreads(prev => prev.map(t => {
            if (t.id === threadId) {
              // If we are currently viewing this thread, unread count shouldn't increment
              // But accurate unread counts require marking messages as read in the active ChatWindow
              const isActive = pathname === `/chat/${threadId}`;
              return {
                ...t,
                unreadCount: isActive ? 0 : t.unreadCount + 1,
                lastMessage: {
                  content: textMessage.getText(),
                  createdAt: new Date(textMessage.getSentAt() * 1000).toISOString()
                }
              };
            }
            return t;
          }));
        }
      })
    );

    return () => {
      isMounted = false;
      CometChat.removeMessageListener(listenerId);
    };
  }, [pathname]);

  return (
    <div className="flex flex-col h-full bg-background/50 backdrop-blur-xl border-r border-border/40">
      {/* Header */}
      <div className="p-4 border-b border-border/40 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Messages
          </h2>
          <button className="p-2 hover:bg-secondary/80 rounded-full transition-colors">
            <Plus className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search conversations..." 
            className="w-full pl-9 pr-4 py-2 bg-secondary/50 border border-border/40 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-secondary hover:scrollbar-thumb-muted-foreground/20">
        {threads.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center p-6 text-muted-foreground">
            <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">💬</span>
            </div>
            <p className="font-medium">No messages yet</p>
            <p className="text-sm mt-1 opacity-70">Start a chat with a verified expert</p>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {threads.map((thread) => {
              const isActive = pathname === `/chat/${thread.id}`;
              
              return (
                <Link
                  key={thread.id}
                  href={`/chat/${thread.id}`}
                  className={`group relative flex gap-3 p-3 rounded-xl transition-all duration-200 border border-transparent ${
                    isActive 
                      ? 'bg-primary/5 border-primary/10 shadow-sm' 
                      : 'hover:bg-card/40 hover:border-border/40 hover:shadow-sm'
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 rounded-full bg-secondary overflow-hidden ring-2 ring-background shadow-sm">
                      {thread.participant.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img 
                          src={thread.participant.image} 
                          alt="" 
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-purple-500/10 text-primary font-bold text-lg">
                          {(thread.participant.name || 'U').charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="absolute bottom-0 right-0">
                      <OnlineStatus userId={thread.participant.id} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <h3 className={`font-semibold truncate text-[15px] ${isActive ? 'text-primary' : 'text-foreground'}`}>
                        {thread.participant.name}
                      </h3>
                      <span className="text-[11px] text-muted-foreground whitespace-nowrap ml-2 opacity-70">
                        {thread.lastMessage 
                          ? formatDistanceToNow(new Date(thread.lastMessage.createdAt), { addSuffix: false }).replace('about ', '')
                          : ''
                        }
                      </span>
                    </div>

                    {thread.listing && (
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[10px] uppercase font-bold text-muted-foreground/70 bg-secondary/80 px-1.5 py-0.5 rounded-md">
                          Item
                        </span>
                        <span className="text-xs text-muted-foreground truncate opacity-80 group-hover:opacity-100 transition-opacity">
                          {thread.listing.title}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center mt-0.5">
                      <p className={`text-sm truncate pr-2 ${
                        thread.unreadCount > 0 
                          ? 'font-medium text-foreground' 
                          : 'text-muted-foreground/80'
                      }`}>
                        {thread.lastMessage?.content || 'Started a conversation'}
                      </p>
                      
                      {thread.unreadCount > 0 && (
                        <div className="min-w-[20px] h-5 px-1.5 flex items-center justify-center bg-primary text-primary-foreground text-[10px] font-bold rounded-full shadow-sm animate-in zoom-in-50">
                          {thread.unreadCount}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full" />
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
