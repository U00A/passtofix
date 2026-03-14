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

    <form onSubmit={handleSubmit} className="p-3 md:p-4 pb-4 md:pb-6 border-t border-border/40 bg-background/80 backdrop-blur-md sticky bottom-0 z-10">
      <div className="flex gap-3 items-end w-full">
        <label className={`p-3.5 rounded-full bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-primary transition-all cursor-pointer ${isUploading ? 'opacity-50 cursor-wait' : ''}`}>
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
        
        <div className="flex-1 relative shadow-sm">
          <textarea
            value={message}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="w-full p-3 pr-14 bg-background/50 border border-border/50 rounded-2xl text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:bg-background focus:ring-4 focus:ring-primary/5 outline-none transition-all resize-none max-h-32 min-h-[52px] scrollbar-thin scrollbar-thumb-secondary"
            rows={1}
            disabled={disabled}
            style={{ height: 'auto', minHeight: '52px' }}
          />
          <div className="absolute right-1.5 bottom-1.5">
            <button
              type="submit"
              disabled={!message.trim() || disabled}
              className="p-2.5 bg-gradient-to-r from-primary to-purple-600 text-white rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:scale-100"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
