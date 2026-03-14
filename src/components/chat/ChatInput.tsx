'use client';

import { useState } from 'react';
import { Send, Paperclip } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (content: string, attachments: string[]) => void;
  onTypingStart: () => void;
  onTypingStop: () => void;
  disabled?: boolean;
}

export default function ChatInput({ onSendMessage, onTypingStart, onTypingStop, disabled }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/chat/upload', {
        method: 'POST',
        body: formData,
      });
      
      const data = await res.json();
      
      if (res.ok) {
        onSendMessage('', [data.url]);
      } else {
        alert('Upload failed: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    } finally {
      setIsUploading(false);
      if (e.target) e.target.value = '';
    }
  };

  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    // Handle typing indicators
    onTypingStart();
    
    if (typingTimeout) clearTimeout(typingTimeout);
    
    const timeout = setTimeout(() => {
      onTypingStop();
    }, 1000);
    
    setTypingTimeout(timeout);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || disabled) return;

    onSendMessage(message, []);
    setMessage('');
    onTypingStop();
    if (typingTimeout) clearTimeout(typingTimeout);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (

    <div className="mt-auto p-3 md:px-8 md:pb-6 md:pt-4 bg-gradient-to-t from-background via-background/95 to-transparent sticky bottom-0 z-10 antialiased">
      <form 
        onSubmit={handleSubmit} 
        className="flex gap-2 md:gap-3 items-end w-full max-w-4xl mx-auto bg-card border border-border/50 shadow-sm md:shadow-lg md:shadow-primary/5 rounded-[2rem] p-1.5 pl-3 transition-all focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50"
      >
        <label className={`p-2.5 mb-0.5 rounded-full bg-secondary/30 hover:bg-secondary text-muted-foreground hover:text-primary transition-all cursor-pointer shrink-0 ${isUploading ? 'opacity-50 cursor-wait' : ''}`}>
          <input 
            type="file" 
            className="hidden" 
            onChange={handleFileSelect}
            disabled={isUploading || disabled}
            accept="image/*,.pdf,.doc,.docx"
          />
          {isUploading ? (
            <span className="animate-spin block w-5 h-5 border-2 border-primary border-t-transparent rounded-full" />
          ) : (
             <Paperclip className="w-5 h-5" />
          )}
        </label>
        
        <textarea
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 bg-transparent border-none py-3 px-2 text-foreground placeholder:text-muted-foreground outline-none resize-none max-h-32 min-h-[44px] overflow-hidden leading-relaxed custom-scrollbar"
          rows={1}
          disabled={disabled}
          style={{ height: 'auto', minHeight: '44px' }}
        />
        
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          className="p-3 mb-0.5 mr-0.5 bg-gradient-to-r from-primary to-purple-600 text-white rounded-full hover:scale-105 active:scale-95 transition-all shadow-md shrink-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:scale-100"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
