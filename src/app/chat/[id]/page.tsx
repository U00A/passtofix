"use client";

import React, { useEffect, useState, use } from 'react';
import { useCometChat } from '@/providers/CometChatProvider';
import ChatList from '@/components/chat/ChatList';
import ChatWindow from '@/components/chat/ChatWindow';
import { Loader2 } from 'lucide-react';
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

export default function ChatThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { isReady } = useCometChat();
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isReady) return;

    let isMounted = true;

    async function fetchThreadsAndData() {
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
            updatedAt: lastMessage ? new Date(lastMessage.getSentAt() * 1000).toISOString() : new Date().toISOString(),
          };
        });
        
        // If the URL has an ID but it's not in the conversation list (because no messages sent yet),
        // fetch the user details to allow starting a new conversation.
        if (resolvedParams.id) {
          const exists = formattedThreads.find(t => t.id === resolvedParams.id);
          if (!exists) {
            try {
              const user = await CometChat.getUser(resolvedParams.id);
              if (user && isMounted) {
                formattedThreads.unshift({
                  id: user.getUid(),
                  participant: {
                    id: user.getUid(),
                    name: user.getName(),
                    username: user.getUid(),
                    image: user.getAvatar() || '',
                  },
                  lastMessage: null,
                  unreadCount: 0,
                  updatedAt: new Date().toISOString(),
                });
              }
            } catch (err) {
              console.warn('Could not fetch user for new thread, trying backend sync...', err);
              // Fallback: Our backend /api/chat/threads now ensures both users exist on CometChat.
              // We call it here to "heal" the state if the user booked before the fix.
              try {
                await fetch('/api/chat/threads', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    type: 'CONSULTATION', // Or MARKETPLACE, the backend just ensures users exist
                    participantId: resolvedParams.id
                  }),
                });
                // Try fetching again now that backend synced them
                const user = await CometChat.getUser(resolvedParams.id);
                if (user && isMounted) {
                  formattedThreads.unshift({
                    id: user.getUid(),
                    participant: {
                      id: user.getUid(),
                      name: user.getName(),
                      username: user.getUid(),
                      image: user.getAvatar() || '',
                    },
                    lastMessage: null,
                    unreadCount: 0,
                    updatedAt: new Date().toISOString(),
                  });
                }
              } catch (healErr) {
                console.error('Failed to heal CometChat user state:', healErr);
              }
            }
          }
        }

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

    fetchThreadsAndData();

    return () => {
      isMounted = false;
    };
  }, [resolvedParams.id, isReady]);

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

  const activeThread = threads.find((t) => t.id === resolvedParams.id);

  if (!activeThread) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="text-center space-y-2">
          <p className="text-muted-foreground font-medium">Conversation not found</p>
        </div>
      </div>
    );
  }

  const recipient = {
    id: activeThread.participant.id,
    name: activeThread.participant.name,
    image: activeThread.participant.image,
    username: activeThread.participant.username,
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Sidebar - Hidden on mobile when a chat is open */}
      <div className="hidden md:block w-[380px] flex-shrink-0">
        <ChatList threads={threads} />
      </div>

      {/* Active Chat Area */}
      <div className="flex-1 min-w-0">
        <ChatWindow threadId={resolvedParams.id} recipient={recipient} />
      </div>
    </div>
  );
}
