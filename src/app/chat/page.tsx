"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MessageSquare, Search, Edit, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

export interface Thread {
  id: string;
  participant: { name: string; username: string; image: string };
  lastMessage: { content: string; createdAt: string };
  unreadCount: number;
  updatedAt: string;
}

export default function ChatLayoutPage() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchThreads() {
      try {
        const { CometChat } = await import('@cometchat/chat-sdk-javascript');
        
        const limit = 30;
        const conversationsRequest = new CometChat.ConversationsRequestBuilder()
          .setLimit(limit)
          .build();
        
        const conversationList = await conversationsRequest.fetchNext();
        
        const formattedThreads: Thread[] = conversationList.map((conversation: any) => {
          const withUser = conversation.getConversationWith();
          const lastMessage = conversation.getLastMessage();
          
          let content = 'Attachment';
          if (lastMessage && lastMessage.getType() === 'text') {
            content = lastMessage.getText();
          } else if (lastMessage && lastMessage.getDeletedAt()) {
             content = 'This message was deleted';
          }

          return {
            id: withUser.getUid ? withUser.getUid() : conversation.getConversationId(),
            participant: {
              name: withUser.getName ? withUser.getName() : 'Unknown',
              username: withUser.getUid ? withUser.getUid() : 'unknown',
              image: withUser.getAvatar ? withUser.getAvatar() : '',
            },
            lastMessage: {
              content,
              createdAt: lastMessage ? new Date(lastMessage.getSentAt() * 1000).toISOString() : new Date().toISOString(),
            },
            unreadCount: conversation.getUnreadMessageCount(),
            updatedAt: conversation.getUpdatedAt() ? new Date(conversation.getUpdatedAt() * 1000).toISOString() : new Date().toISOString(),
          };
        });
        
        setThreads(formattedThreads);
      } catch (error) {
        console.error('Failed to fetch threads:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchThreads();
  }, []);

  return (
    <div className="flex h-[calc(100vh-4rem)] w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div className="w-full md:w-[380px] flex-shrink-0 flex flex-col border-r border-border/40 bg-card/50 backdrop-blur-xl">
        <div className="p-4 border-b border-border/40 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">Messages</h1>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Edit className="w-5 h-5 text-muted-foreground" />
          </Button>
        </div>
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search messages..." 
              className="pl-9 bg-secondary/50 border-transparent focus-visible:ring-primary/20 rounded-full"
            />
          </div>
        </div>
        <ScrollArea className="flex-1 px-3">
          <div className="space-y-1 py-2">
            {isLoading ? (
              <div className="flex items-center justify-center py-10 text-muted-foreground">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : threads.length > 0 ? (
              threads.map((thread) => (
                <Link 
                  key={thread.id} 
                  href={`/chat/${thread.id}`}
                  className="flex items-center gap-4 p-3 rounded-2xl hover:bg-secondary/60 transition-all duration-200"
                >
                  <Avatar className="w-12 h-12 border-2 border-background shadow-sm">
                    <AvatarImage src={thread.participant.image} alt={thread.participant.name} />
                    <AvatarFallback className="bg-primary/10 text-primary">{thread.participant.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-semibold text-sm truncate">{thread.participant.name}</h3>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                        {new Date(thread.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate pr-6">
                      {thread.lastMessage.content}
                    </p>
                  </div>
                  {thread.unreadCount > 0 && (
                    <div className="absolute right-6 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-md shadow-blue-500/20">
                      {thread.unreadCount}
                    </div>
                  )}
                </Link>
              ))
            ) : (
              <div className="text-center py-10 text-muted-foreground text-sm">
                No conversations yet.
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
      
      {/* Empty State */}
      <div className="hidden md:flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-secondary/10 via-background to-secondary/5 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse duration-10000" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl -z-10" />
        
        <div className="bg-background/40 backdrop-blur-xl p-8 rounded-full shadow-2xl shadow-primary/5 mb-8 border border-border/50 ring-1 ring-white/10">
          <MessageSquare className="w-16 h-16 text-primary/40" strokeWidth={1.5} />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-3 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
          Your Conversations
        </h2>
        <p className="text-muted-foreground/80 text-center max-w-sm text-base leading-relaxed">
          Select a chat from the sidebar or start a new conversation to begin messaging.
        </p>
      </div>
    </div>
  );
}
