'use client';

import { useEffect, useRef } from 'react';
import CallOverlay from './CallOverlay';
import { useWebRTC } from '@/hooks/useWebRTC';
import { useChat } from '@/hooks/useChat';
import { useSession } from 'next-auth/react';
import { Phone, Video, MoreVertical, ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ChatInput from './ChatInput';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import OnlineStatus from './OnlineStatus';
import { ChatWindowProps } from '@/types/chat';

export default function ChatWindow({ threadId, recipient, initialMessages = [] }: ChatWindowProps) {
  const { data: session } = useSession();
  const router = useRouter();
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
    <div className="flex flex-col h-[100dvh] md:h-full bg-background relative overflow-hidden">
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

      {/* Subtle Background Gradients */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse duration-[10s]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] -z-10" />

      {/* Header - More organized and compact */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border/40 bg-background/60 backdrop-blur-xl sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push('/chat')}
            className="md:hidden p-2 -ml-2 hover:bg-secondary rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/10 to-purple-500/10 p-0.5 shadow-sm">
              <div className="w-full h-full rounded-full bg-background overflow-hidden">
                {recipient.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={recipient.image} alt={recipient.name || 'User'} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-secondary text-primary font-bold">
                    {(recipient.name || 'U').charAt(0)}
                  </div>
                )}
              </div>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 ring-2 ring-background rounded-full bg-background">
              <OnlineStatus userId={recipient.id} />
            </div>
          </div>
          
          <div>
            <h2 className="font-bold text-foreground leading-tight tracking-tight">{recipient.name}</h2>
            <div className="flex items-center gap-1.5 opacity-60">
              <OnlineStatus userId={recipient.id} showText />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button 
            onClick={() => startCall(false)}
            className="p-2.5 hover:bg-secondary/80 rounded-xl text-muted-foreground hover:text-primary transition-all active:scale-95"
            title="Start Voice Call"
          >
            <Phone className="w-4 h-4" />
          </button>
          <button 
            onClick={() => startCall(true)}
            className="p-2.5 hover:bg-secondary/80 rounded-xl text-muted-foreground hover:text-primary transition-all active:scale-95"
            title="Start Video Call"
          >
            <Video className="w-4 h-4" />
          </button>
          <div className="w-px h-5 bg-border/40 mx-2" />
          <button className="p-2.5 hover:bg-secondary/80 rounded-xl text-muted-foreground hover:text-primary transition-all active:scale-95">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages - Increased padding and better scrollbar */}
      <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-6 py-8 space-y-8 scroll-smooth scrollbar-thin scrollbar-thumb-secondary hover:scrollbar-thumb-muted-foreground/20">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
            <div className="w-24 h-24 bg-gradient-to-br from-primary/5 to-purple-500/5 rounded-full flex items-center justify-center mb-2">
              <span className="text-5xl animate-bounce duration-[2s]">💬</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold tracking-tight">Your conversation begins here</h3>
              <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
                Connect with <span className="font-semibold text-foreground">{recipient.name}</span>. Professional conversations lead to successful repairs.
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
          <div className="flex items-center gap-3 mt-4 animate-in fade-in slide-in-from-left-2">
            <div className="w-8 h-8 rounded-full bg-secondary overflow-hidden shrink-0 shadow-sm">
               {recipient.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={recipient.image} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-primary/10 flex items-center justify-center text-[10px] font-bold">
                   {recipient.name?.charAt(0)}
                </div>
              )}
            </div>
            <div className="bg-secondary/30 backdrop-blur-sm rounded-2xl rounded-tl-sm px-4 py-3 border border-border/30">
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
