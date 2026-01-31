import { format } from 'date-fns';
import { useState } from 'react';
import { Message } from '@/types/chat';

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
      <div className={`flex gap-3 mb-1 ${isMe ? 'flex-row-reverse' : 'flex-row'} ${isContinuous ? 'mt-1' : 'mt-4'}`}>
        {!isContinuous && !isMe && <div className="w-8 h-8 opacity-0" />} 
        <div className={`text-sm text-muted-foreground italic px-4 py-2 border border-border rounded-2xl bg-secondary/20`}>
          This message was deleted
        </div>
      </div>
     );
  }

  return (
    <div 
      className={`flex gap-3 mb-1 group ${isMe ? 'flex-row-reverse' : 'flex-row'} ${isContinuous ? 'mt-1' : 'mt-4'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!isContinuous && !isMe && (
        <div className="w-8 h-8 rounded-full bg-secondary overflow-hidden shrink-0 mt-1">
          {message.sender?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={message.sender.image} alt={message.sender.name || 'User'} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary text-xs font-bold">
              {(message.sender?.name || 'U').charAt(0)}
            </div>
          )}
        </div>
      )}
      
      {/* Spacer for continuity */}
      {isContinuous && !isMe && <div className="w-8 shrink-0" />}

      <div className={`max-w-[70%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
        {!isContinuous && !isMe && (
          <div className="text-xs text-muted-foreground ml-1 mb-1">
            {message.sender?.name}
          </div>
        )}
        
        <div className="relative group/bubble">
          {isEditing ? (
            <form onSubmit={handleEditSubmit} className="flex flex-col gap-2 min-w-[200px]">
              <input
                autoFocus
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full p-2 text-sm bg-background border border-primary rounded-md outline-none"
                onBlur={() => setIsEditing(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setIsEditing(false);
                }}
              />
              <div className="text-[10px] text-muted-foreground">Press Enter to save, Esc to cancel</div>
            </form>
          ) : (
            <div
              className={`px-4 py-2 rounded-2xl text-sm break-words relative ${
                isMe
                  ? 'bg-primary text-primary-foreground rounded-tr-sm'
                  : 'bg-secondary text-secondary-foreground rounded-tl-sm'
              }`}
            >
              {message.content}
              {message.editedAt && (
                <span className="text-[10px] opacity-70 ml-1 block text-right leading-none mt-1">
                  (edited)
                </span>
              )}
            </div>
          )}

          {/* Edit/Delete Actions */}
          {isMe && !isEditing && isHovered && (
             <div className={`absolute top-0 ${isMe ? '-left-14' : '-right-14'} flex gap-1 p-1 bg-background border border-border rounded-lg shadow-sm opacity-0 group-hover/bubble:opacity-100 transition-opacity z-10`}>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="p-1 hover:bg-secondary rounded text-muted-foreground hover:text-foreground"
                  title="Edit"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                </button>
                <button 
                  onClick={() => onDelete && onDelete(message.id)}
                  className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-muted-foreground hover:text-red-500"
                  title="Delete"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
             </div>
          )}
        </div>
        
        <div className={`text-[10px] text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity ${isMe ? 'text-right' : 'text-left'}`}>
          {format(new Date(message.createdAt), 'h:mm a')}
        </div>
      </div>
    </div>
  );
}
