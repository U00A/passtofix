'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import { Search, Plus, MessageSquare, ArrowLeft } from 'lucide-react';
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
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!getIsCometChatInitialized()) return;
    
    let isMounted = true;

    const fetchConversations = async () => {
      try {
        // fetch all conversations (both group and user) so we match any thread type
        const conversationsRequest = new CometChat.ConversationsRequestBuilder()
          .setLimit(50)
          .build();
        
        const conversations = await conversationsRequest.fetchNext();
        if (!isMounted) return;

        setThreads(prevThreads => {
          return prevThreads.map(thread => {
            const convo = conversations.find(c => {
              const type = c.getConversationType();
              if (type === 'group') {
                return (c.getConversationWith() as CometChat.Group).getGuid() === thread.id;
              }
              if (type === 'user') {
                return (c.getConversationWith() as CometChat.User).getUid() === thread.participant?.id;
              }
              return false;
            });
            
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

  const filteredThreads = threads.filter(thread => 
    thread.participant.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    thread.listing?.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-background border-r border-border/40">
      {/* Header - More organized */}
      <div className="p-6 border-b border-border/40 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link 
              href="/feed" 
              className="p-1.5 hover:bg-secondary rounded-xl text-muted-foreground hover:text-foreground transition-all active:scale-95 border border-transparent hover:border-border/40 mr-1"
              title="Back to Feed"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <MessageSquare className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold tracking-tight">Messages</h2>
          </div>
          <button className="p-2 hover:bg-secondary rounded-xl transition-all active:scale-95 text-muted-foreground hover:text-primary border border-transparent hover:border-border/40">
            <Plus className="w-5 h-5" />
          </button>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search conversations..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-secondary/40 border border-border/40 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/20 transition-all placeholder:text-muted-foreground/60"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-secondary hover:scrollbar-thumb-muted-foreground/20">
        {filteredThreads.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center p-8 text-muted-foreground">
            <div className="w-16 h-16 bg-secondary/50 rounded-3xl flex items-center justify-center mb-4 border border-border/40">
              <span className="text-2xl">🔍</span>
            </div>
            <p className="font-semibold text-foreground">No matches found</p>
            <p className="text-sm mt-1 opacity-70">Try searching for a different name or item</p>
          </div>
        ) : (
          <div className="p-3 space-y-1.5">
            {filteredThreads.map((thread) => {
              const isActive = pathname === `/chat/${thread.id}`;
              
              return (
                <Link
                  key={thread.id}
                  href={`/chat/${thread.id}`}
                  className={`group relative flex gap-4 p-4 rounded-2xl transition-all duration-300 border ${
                    isActive 
                      ? 'bg-primary/[0.03] border-primary/10 shadow-sm shadow-primary/5' 
                      : 'hover:bg-secondary/40 hover:border-border/60 border-transparent'
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-secondary overflow-hidden ring-4 ring-background shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:-translate-y-0.5">
                      {thread.participant.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img 
                          src={thread.participant.image} 
                          alt="" 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-purple-500/5 text-primary font-bold text-xl uppercase">
                          {(thread.participant.name || 'U').charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 ring-4 ring-background rounded-full bg-background scale-110">
                      <OnlineStatus userId={thread.participant.id} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className={`font-bold truncate text-[15px] ${isActive ? 'text-primary' : 'text-foreground'}`}>
                        {thread.participant.name}
                      </h3>
                      <span className="text-[10px] font-medium text-muted-foreground/60 whitespace-nowrap ml-2 uppercase tracking-tighter">
                        {thread.lastMessage 
                          ? formatDistanceToNow(new Date(thread.lastMessage.createdAt), { addSuffix: false }).replace('about ', '')
                          : ''
                        }
                      </span>
                    </div>

                    {thread.listing && (
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[9px] uppercase font-black text-primary/60 bg-primary/5 px-1.5 py-0.5 rounded-md tracking-widest border border-primary/10">
                          Item
                        </span>
                        <span className="text-xs text-muted-foreground truncate font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                          {thread.listing.title}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <p className={`text-[13px] truncate pr-4 leading-tight ${
                        thread.unreadCount > 0 
                          ? 'font-bold text-foreground' 
                          : 'text-muted-foreground/70'
                      }`}>
                        {thread.lastMessage?.content || 'Started a conversation'}
                      </p>
                      
                      {thread.unreadCount > 0 && (
                        <div className="min-w-[22px] h-5 px-1.5 flex items-center justify-center bg-primary text-primary-foreground text-[10px] font-black rounded-lg shadow-lg shadow-primary/20 animate-in zoom-in-50 duration-300">
                          {thread.unreadCount}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-10 bg-primary rounded-r-2xl shadow-[2px_0_10px_rgba(var(--primary),0.3)]" />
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
