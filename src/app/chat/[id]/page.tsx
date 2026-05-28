"use client";

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { Search, Edit, Send, Info, Phone, Video, MoreVertical, ArrowLeft, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Thread } from '../page';

// Mock messages for a specific thread
const MOCK_MESSAGES = [
  { id: '1', content: 'Hi there! Is the bicycle still available?', senderId: 'other', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
  { id: '2', content: 'Yes, it is! Are you interested?', senderId: 'me', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 23).toISOString() },
  { id: '3', content: 'Definitely. Does it have any scratches?', senderId: 'other', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString() },
  { id: '4', content: 'Just a few minor ones on the frame, nothing major. I can send some close-up photos if you want.', senderId: 'me', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 21).toISOString() },
  { id: '5', content: 'That would be great, thanks!', senderId: 'other', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString() },
  { id: '6', content: 'Sure, here you go.', senderId: 'me', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 19).toISOString() },
  { id: '7', content: 'Looks good. Would you take $150?', senderId: 'other', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString() },
  { id: '8', content: 'I can do $160. It\'s in really good condition.', senderId: 'me', createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { id: '9', content: 'Deal! When can I pick it up?', senderId: 'other', createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString() },
];

export default function ChatThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchThreads() {
      try {
        const response = await fetch('/api/chat');
        if (response.ok) {
          const data = await response.json();
          setThreads(data);
        }
      } catch (error) {
        console.error('Failed to fetch threads:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchThreads();
  }, []);

  const activeThread = threads.find((t) => t.id === resolvedParams.id) || threads[0];

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] w-full items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!activeThread) {
    return (
      <div className="flex h-[calc(100vh-4rem)] w-full items-center justify-center bg-background">
        <div className="text-muted-foreground">Thread not found</div>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] w-full overflow-hidden bg-background">
      {/* Sidebar - Hidden on mobile when a chat is open */}
      <div className="hidden md:flex w-[380px] flex-shrink-0 flex-col border-r border-border/40 bg-card/50 backdrop-blur-xl">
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
            {threads.map((thread) => (
              <Link 
                key={thread.id} 
                href={`/chat/${thread.id}`}
                className={`flex items-center gap-4 p-3 rounded-2xl transition-all duration-200 ${thread.id === activeThread.id ? 'bg-primary/10 hover:bg-primary/15' : 'hover:bg-secondary/60'}`}
              >
                <Avatar className="w-12 h-12 border-2 border-background shadow-sm">
                  <AvatarImage src={thread.participant.image} alt={thread.participant.name} />
                  <AvatarFallback className="bg-primary/10 text-primary">{thread.participant.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className={`font-semibold text-sm truncate ${thread.id === activeThread.id ? 'text-primary' : ''}`}>{thread.participant.name}</h3>
                    <span className={`text-xs whitespace-nowrap ml-2 ${thread.id === activeThread.id ? 'text-primary/70' : 'text-muted-foreground'}`}>
                      {new Date(thread.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className={`text-sm truncate pr-6 ${thread.id === activeThread.id ? 'text-primary/80 font-medium' : 'text-muted-foreground'}`}>
                    {thread.lastMessage.content}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Active Chat Area */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-background to-secondary/5 relative min-w-0">
        {/* Chat Header */}
        <div className="h-16 px-4 md:px-6 border-b border-border/40 bg-background/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-3 md:gap-4">
            <Link href="/chat" className="md:hidden">
              <Button variant="ghost" size="icon" className="-ml-2">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="relative">
              <Avatar className="w-10 h-10 border-2 border-background shadow-sm">
                <AvatarImage src={activeThread.participant.image} alt={activeThread.participant.name} />
                <AvatarFallback>{activeThread.participant.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></div>
            </div>
            <div>
              <h2 className="font-semibold text-foreground tracking-tight leading-none mb-1">{activeThread.participant.name}</h2>
              <p className="text-xs text-muted-foreground font-medium">Online now</p>
            </div>
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <Button variant="ghost" size="icon" className="hidden sm:inline-flex text-muted-foreground hover:text-foreground">
              <Phone className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden sm:inline-flex text-muted-foreground hover:text-foreground">
              <Video className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Info className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Chat Messages */}
        <ScrollArea className="flex-1 p-4 md:p-6">
          <div className="space-y-6 pb-4">
            {/* Date Separator */}
            <div className="flex items-center justify-center my-6">
              <div className="bg-secondary/60 text-muted-foreground text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm">
                Today
              </div>
            </div>

            {MOCK_MESSAGES.map((message) => {
              const isMe = message.senderId === 'me';
              return (
                <div key={message.id} className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex max-w-[85%] md:max-w-[70%] ${isMe ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
                    {!isMe && (
                      <Avatar className="w-8 h-8 flex-shrink-0 mb-1">
                        <AvatarImage src={activeThread.participant.image} />
                        <AvatarFallback>{activeThread.participant.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    )}
                    <div className="flex flex-col gap-1">
                      <div 
                        className={`px-4 py-2.5 rounded-2xl shadow-sm ${
                          isMe 
                            ? 'bg-blue-600 text-white rounded-br-sm' 
                            : 'bg-muted/80 backdrop-blur-sm text-foreground rounded-bl-sm border border-border/50'
                        }`}
                      >
                        <p className="text-[15px] leading-relaxed">{message.content}</p>
                      </div>
                      <span className={`text-[11px] text-muted-foreground font-medium ${isMe ? 'text-right mr-1' : 'ml-1'}`}>
                        {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>

        {/* Chat Input */}
        <div className="p-4 bg-background/80 backdrop-blur-xl border-t border-border/40 sticky bottom-0">
          <div className="max-w-4xl mx-auto flex items-end gap-2">
            <div className="flex-1 bg-secondary/40 border border-border/50 rounded-2xl focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/30 transition-all duration-200">
              <textarea 
                placeholder="Type your message..." 
                className="w-full max-h-32 min-h-[44px] bg-transparent border-none focus:ring-0 resize-none px-4 py-3 text-[15px] block rounded-2xl"
                rows={1}
              />
            </div>
            <Button 
              size="icon" 
              className="h-[44px] w-[44px] rounded-2xl bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 shrink-0 transition-transform active:scale-95"
            >
              <Send className="w-5 h-5 ml-0.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
