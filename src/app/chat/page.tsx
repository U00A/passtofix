"use client";

import React, { useEffect, useState } from 'react';
import { useCometChat } from '@/providers/CometChatProvider';
import ChatList from '@/components/chat/ChatList';
import { MessageSquare, Loader2 } from 'lucide-react';
import { CometChat } from '@cometchat/chat-sdk-javascript';

interface ChatThread {
  id: string;
  participant: {
    id: string;
    name: string;
    username: string;
    image: string;
  };
  lastMessage: {
    content: string;
    createdAt: string;
  } | null;
  unreadCount: number;
  updatedAt: string;
}

export default function ChatLayoutPage() {
  const { isReady } = useCometChat();
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isReady) return;

    let isMounted = true;

    async function fetchThreads() {
      try {
        const limit = 30;
        const conversationsRequest = new CometChat.ConversationsRequestBuilder()
          .setLimit(limit)
          .build();
        
        const conversationList = await conversationsRequest.fetchNext();
        if (!isMounted) return;
        
        const formattedThreads: ChatThread[] = conversationList.map((conversation: any) => {
          const withUser = conversation.getConversationWith();
          const lastMessage = conversation.getLastMessage();
          
          let content = 'Attachment';
          if (lastMessage && lastMessage.getType() === 'text') {
            content = lastMessage.getText();
          } else if (lastMessage && lastMessage.getDeletedAt()) {
            content = 'This message was deleted';
          }

          const participantId = withUser.getUid ? withUser.getUid() : conversation.getConversationId();

          return {
            id: participantId,
            participant: {
              id: participantId,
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
        
        if (isMounted) {
          setThreads(formattedThreads);
        }
      } catch (error) {
        console.error('Failed to fetch threads:', error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    fetchThreads();

    return () => {
      isMounted = false;
    };
  }, [isReady]);

  if (!isReady || isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground font-medium">Loading chat session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div className="w-full md:w-[380px] flex-shrink-0">
        <ChatList threads={threads} />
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
