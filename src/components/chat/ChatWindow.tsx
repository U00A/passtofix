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
  
  const { 
    callStatus, localStream, remoteStream, isVideoCall, isMuted, isVideoOff, 
    startCall, acceptIncomingCall, rejectIncomingCall, endCall, toggleAudio, toggleVideo 
  } = useWebRTC(session?.user?.id || '', recipient.id);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialMessages.length > 0) {
      setMessages(initialMessages);
    }
  }, [initialMessages, setMessages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (!session?.user) return null;

  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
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

      {/* ─── Header ─── */}
      <div style={{ flexShrink: 0 }} className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border/40 bg-background/80 backdrop-blur-xl z-20">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.push('/chat')}
            className="md:hidden p-2 -ml-2 hover:bg-secondary rounded-full transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/10 to-purple-500/10 p-0.5 shadow-sm">
              <div className="w-full h-full rounded-full bg-background overflow-hidden">
                {recipient.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={recipient.image} alt={recipient.name || 'User'} className="w-full h-full object-cover" />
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
            <h2 className="font-bold text-foreground leading-tight tracking-tight text-sm">{recipient.name}</h2>
            <div className="flex items-center gap-1.5 opacity-60">
              <OnlineStatus userId={recipient.id} showText />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button onClick={() => startCall(false)} className="p-2 hover:bg-secondary/80 rounded-xl text-muted-foreground hover:text-primary transition-all active:scale-95">
            <Phone className="w-4 h-4" />
          </button>
          <button onClick={() => startCall(true)} className="p-2 hover:bg-secondary/80 rounded-xl text-muted-foreground hover:text-primary transition-all active:scale-95">
            <Video className="w-4 h-4" />
          </button>
          <div className="w-px h-5 bg-border/40 mx-1" />
          <button className="p-2 hover:bg-secondary/80 rounded-xl text-muted-foreground hover:text-primary transition-all active:scale-95">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ─── Messages ─── */}
      <div 
        ref={scrollRef} 
        style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}
        className="px-4 md:px-6 py-6 space-y-6 scroll-smooth"
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary/5 to-purple-500/5 rounded-full flex items-center justify-center">
              <span className="text-4xl">💬</span>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold tracking-tight">Start the conversation</h3>
              <p className="text-muted-foreground text-sm max-w-xs mx-auto leading-relaxed">
                Say hello to <span className="font-semibold text-foreground">{recipient.name}</span>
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
          <div className="flex items-center gap-3 animate-in fade-in slide-in-from-left-2">
            <div className="w-8 h-8 rounded-full bg-secondary overflow-hidden shrink-0">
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

      {/* ─── Input ─── */}
      <div style={{ flexShrink: 0 }} className="p-3 md:px-6 md:pb-5 md:pt-3 border-t border-border/30 bg-background">
        <ChatInput
          onSendMessage={sendMessage}
          onTypingStart={startTyping}
          onTypingStop={stopTyping}
        />
      </div>
    </div>
  );
}
