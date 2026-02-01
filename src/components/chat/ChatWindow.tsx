'use client';

import { useEffect, useRef } from 'react';
import CallOverlay from './CallOverlay';
import { useWebRTC } from '@/hooks/useWebRTC';
import { useChat } from '@/hooks/useChat';
import { useSession } from 'next-auth/react';
import { Phone, Video, MoreVertical, Search, Info } from 'lucide-react';
import ChatInput from './ChatInput';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import OnlineStatus from './OnlineStatus';
import { ChatWindowProps } from '@/types/chat';

export default function ChatWindow({ threadId, recipient, initialMessages = [] }: ChatWindowProps) {
  const { data: session } = useSession();
  const { messages, setMessages, sendMessage, editMessage, deleteMessage, isTyping, typingUser, startTyping, stopTyping } = useChat(threadId);
  
  // WebRTC Hook
  const { 
    callStatus, 
    localStream, 
    remoteStream, 
    isVideoCall, 
    isMuted, 
    isVideoOff, 
    startCall, 
    acceptIncomingCall, 
    rejectIncomingCall, 
    endCall, 
    toggleAudio, 
    toggleVideo 
  } = useWebRTC(session?.user?.id || '', recipient.id);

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
    <div className="flex flex-col h-full bg-background/30 backdrop-blur-3xl relative overflow-hidden">
      {/* Call Overlay */}
      {callStatus !== 'idle' && (
        <CallOverlay
          status={callStatus}
          localStream={localStream}
          remoteStream={remoteStream}
          recipientName={recipient.name || 'User'}
          recipientImage={recipient.image}
          isVideoCall={isVideoCall}
          isMuted={isMuted}
          isVideoOff={isVideoOff}
          onAccept={acceptIncomingCall}
          onReject={rejectIncomingCall}
          onEnd={endCall}
          onToggleAudio={toggleAudio}
          onToggleVideo={toggleVideo}
        />
      )}

      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/40 bg-card/40 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="relative group cursor-pointer">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 p-0.5">
              <div className="w-full h-full rounded-full bg-background overflow-hidden relative">
                {recipient.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={recipient.image} alt={recipient.name || 'User'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-secondary text-primary font-bold text-lg">
                    {(recipient.name || 'U').charAt(0)}
                  </div>
                )}
              </div>
            </div>
            <div className="absolute bottom-0 right-0 ring-2 ring-card rounded-full">
              <OnlineStatus userId={recipient.id} />
            </div>
          </div>
          
          <div>
            <h2 className="font-semibold text-foreground text-lg leading-tight">{recipient.name}</h2>
            <div className="flex items-center gap-1.5 opacity-70">
              <OnlineStatus userId={recipient.id} showText />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => startCall(false)}
            className="p-2.5 hover:bg-secondary/80 border border-border/30 rounded-xl text-muted-foreground hover:text-primary transition-all hover:scale-105 active:scale-95 shadow-sm"
            title="Start Voice Call"
          >
            <Phone className="w-4 h-4" />
          </button>
          <button 
            onClick={() => startCall(true)}
            className="p-2.5 hover:bg-secondary/80 border border-border/30 rounded-xl text-muted-foreground hover:text-primary transition-all hover:scale-105 active:scale-95 shadow-sm"
            title="Start Video Call"
          >
            <Video className="w-4 h-4" />
          </button>
          <div className="w-px h-6 bg-border/40 mx-1" />
          <button className="p-2.5 hover:bg-secondary/80 border border-border/30 rounded-xl text-muted-foreground hover:text-primary transition-all hover:scale-105 active:scale-95 shadow-sm">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-secondary">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full flex items-center justify-center mb-2 animate-pulse">
              <span className="text-3xl">👋</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-semibold">Say hello!</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">
                Start the conversation with <span className="font-medium text-foreground">{recipient.name}</span>
              </p>
            </div>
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
