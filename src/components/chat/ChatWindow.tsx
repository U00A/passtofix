'use client';

import { useEffect, useRef } from 'react';
import { useChat } from '@/hooks/useChat';
import { useSession } from 'next-auth/react';
import ChatInput from './ChatInput';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import OnlineStatus from './OnlineStatus';
import { ChatWindowProps } from '@/types/chat';

export default function ChatWindow({ threadId, recipient, initialMessages = [] }: ChatWindowProps) {
  const { data: session } = useSession();
  const { messages, setMessages, sendMessage, editMessage, deleteMessage, isTyping, typingUser, startTyping, stopTyping } = useChat(threadId);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialMessages.length > 0) {
      setMessages(initialMessages);
    }
  }, [initialMessages, setMessages]);

  useEffect(() => {
    // Scroll to bottom on new message
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (!session?.user) return null;

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-border bg-card">
        <div className="w-10 h-10 rounded-full bg-secondary overflow-hidden">
          {recipient.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={recipient.image} alt={recipient.name || 'User'} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-bold">
              {(recipient.name || 'U').charAt(0)}
            </div>
          )}
        </div>
        <div>
          <h2 className="font-semibold text-foreground">{recipient.name}</h2>
          <OnlineStatus userId={recipient.id} showText />
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground opacity-50">
            <div className="bg-secondary/50 p-4 rounded-full mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p>Start a conversation with {recipient.name}</p>
          </div>
        ) : (
          messages.map((message, i) => {
            const isMe = message.senderId === session?.user?.id;
            const prevMessage = messages[i - 1];
            const isContinuous = prevMessage && prevMessage.senderId === message.senderId;
            
            return (
              <MessageBubble
                key={message.id || i}
                message={{
                   ...message,
                   sender: message.sender || (isMe ? {
                     id: session!.user.id!,
                     name: session!.user.name || null,
                     image: session!.user.image || null,
                     username: (session!.user as { username?: string | null }).username || null
                   } : {
                     id: recipient.id,
                     name: recipient.name || null,
                     image: recipient.image || null,
                     username: recipient.username || null
                   })
                }}
                isMe={isMe}
                isContinuous={isContinuous}
                onEdit={editMessage}
                onDelete={deleteMessage}
              />
            );
          })
        )}
        
        {isTyping && typingUser !== session?.user?.id && (
          <div className="flex items-center gap-2 mt-2">
            <div className="w-8 h-8 rounded-full bg-secondary overflow-hidden shrink-0">
               {recipient.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={recipient.image} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-primary/10" />
              )}
            </div>
            <div className="bg-secondary/50 rounded-2xl rounded-tl-sm px-3 py-2">
              <TypingIndicator />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <ChatInput
        onSendMessage={sendMessage}
        onTypingStart={startTyping}
        onTypingStop={stopTyping}
      />
    </div>
  );
}
