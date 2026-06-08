'use client';

import { format } from 'date-fns';
import { useState } from 'react';
import { Message } from '@/types/chat';
import { Pencil, Trash2 } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  isMe: boolean;
  isContinuous: boolean;
  onEdit?: (messageId: string, newContent: string) => void;
  onDelete?: (messageId: string) => void;
}

export default function MessageBubble({ message, isMe, isContinuous, onEdit, onDelete }: MessageBubbleProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onEdit && editContent.trim() !== message.content) {
      onEdit(message.id, editContent);
    }
    setIsEditing(false);
  };

  if (message.isDeleted) {
     return (
      <div className={`flex gap-3 mb-1 ${isMe ? 'flex-row-reverse' : 'flex-row'} ${isContinuous ? 'mt-0.5' : 'mt-4'}`}>
        {!isContinuous && !isMe && <div className="w-8 h-8 opacity-0" />} 
        <div className={`text-xs text-muted-foreground/60 italic px-4 py-2 border border-border/40 rounded-2xl bg-secondary/10`}>
          This message was deleted
        </div>
      </div>
     );
  }

  return (
    <div 
      className={`flex gap-3 mb-1 group w-full ${isMe ? 'ml-auto flex-row-reverse' : 'flex-row'} ${isContinuous ? 'mt-0.5' : 'mt-4'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!isContinuous && !isMe && (
        <div className="w-8 h-8 rounded-full bg-secondary overflow-hidden shrink-0 mt-auto shadow-sm ring-2 ring-background">
          {message.sender?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={message.sender.image} alt={message.sender.name || 'User'} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary to-muted text-muted-foreground text-xs font-bold">
              {(message.sender?.name || 'U').charAt(0)}
            </div>
          )}
        </div>
      )}
      
      {/* Spacer for continuity */}
      {isContinuous && !isMe && <div className="w-8 shrink-0" />}

      <div className={`relative max-w-[85%] sm:max-w-[75%] flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
        {!isContinuous && !isMe && (
          <div className="text-[10px] uppercase font-bold text-muted-foreground/70 ml-3 mb-1 tracking-wide">
            {message.sender?.name}
          </div>
        )}
        
        <div className="relative group/bubble">
          {isEditing ? (
            <form onSubmit={handleEditSubmit} className="flex flex-col gap-2 min-w-[240px] bg-background/80 backdrop-blur-md p-2 rounded-xl border border-primary/20 shadow-lg">
              <input
                autoFocus
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full p-2 text-sm bg-secondary/50 border border-transparent focus:border-primary/30 rounded-lg outline-none transition-all"
                onBlur={() => setIsEditing(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setIsEditing(false);
                }}
              />
              <div className="flex justify-between items-center text-[10px] text-muted-foreground px-1">
                <span>Esc to cancel</span>
                <span className="font-medium text-primary">Enter to save</span>
              </div>
            </form>
          ) : (
             <div
              className={`px-4 py-2.5 text-sm break-words relative shadow-sm transition-all duration-200 ${
                isMe
                  ? 'bg-gradient-to-br from-primary to-purple-600 text-white rounded-2xl rounded-tr-sm'
                  : 'bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border border-border/50 text-foreground rounded-2xl rounded-tl-sm'
              }`}
            >
              {message.content}

              {message.attachments && message.attachments.length > 0 && (
                <div className="flex flex-col gap-2 mt-2">
                  {message.attachments.map((url, idx) => {
                    const isImage = url.match(/\.(jpeg|jpg|gif|png|webp)/i) || message.type === 'IMAGE';
                    return (
                      <div key={idx} className="rounded-lg overflow-hidden border border-border/30 max-w-xs bg-black/5 dark:bg-white/5">
                        {isImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img 
                            src={url} 
                            alt="Attachment" 
                            className="w-full h-auto max-h-48 object-cover hover:scale-[1.02] transition-transform cursor-pointer" 
                            onClick={() => window.open(url, '_blank')} 
                          />
                        ) : (
                          <a 
                            href={url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex items-center gap-2 p-3 text-xs font-semibold text-primary hover:underline"
                          >
                            <span className="truncate max-w-[180px]">Attachment-{idx + 1}</span>
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className={`flex items-center justify-end gap-1 mt-1 empty:mt-0 ${isMe ? 'text-white/70' : 'text-muted-foreground/70'}`}>
                {message.editedAt && (
                   <span className="text-[9px] uppercase tracking-wider opacity-80">(edited)</span>
                )}
                <span className="text-[10px] opacity-80 min-w-[40px] text-right">
                   {format(new Date(message.createdAt), 'h:mm a')}
                </span>
                 {isMe && (
                  <svg className={`w-3 h-3 ${message.readBy?.length ? 'text-blue-200' : 'opacity-70'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                 )}
              </div>
            </div>
          )}

          {/* Edit/Delete Actions */}
          {isMe && !isEditing && isHovered && (
             <div className="absolute -top-3 right-0 flex gap-1 p-0.5 bg-background/90 backdrop-blur-md border border-border/50 rounded-xl shadow-lg opacity-0 group-hover/bubble:opacity-100 transition-all duration-200 scale-90 group-hover/bubble:scale-100 z-10">
                <button 
                  onClick={() => setIsEditing(true)}
                  className="p-1.5 hover:bg-secondary/80 rounded-lg text-muted-foreground hover:text-primary transition-all hover:scale-110 active:scale-95"
                  title="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => onDelete && onDelete(message.id)}
                  className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-muted-foreground hover:text-red-500 transition-all hover:scale-110 active:scale-95"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
