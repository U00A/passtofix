'use client';

import { useState, useEffect } from 'react';
import { useSocket } from '@/providers/SocketProvider';
import { Message } from '@/types/chat';

export function useChat(threadId: string) {
  const socket = useSocket();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState<string | null>(null);

  useEffect(() => {
    if (!socket || !threadId) return;

    // Join thread
    socket.emit('join_thread', threadId);

    // Listen for messages
    socket.on('new_message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    // Listen for message updates (edit/delete)
    socket.on('message_updated', (updatedMessage) => {
      setMessages((prev) => prev.map(msg => 
        msg.id === updatedMessage.id ? { ...msg, ...updatedMessage } : msg
      ));
    });

    // Typing indicators
    socket.on('user_typing', ({ userId }) => {
      setTypingUser(userId);
      setIsTyping(true);
    });

    socket.on('user_stopped_typing', () => {
      setIsTyping(false);
      setTypingUser(null);
    });

    return () => {
      socket.emit('leave_thread', threadId);
      socket.off('new_message');
      socket.off('message_updated'); // Added cleanup
      socket.off('user_typing');
      socket.off('user_stopped_typing');
    };
  }, [socket, threadId]);

  const sendMessage = (content: string, attachments: string[] = []) => {
    if (!socket) return;
    socket.emit('send_message', { threadId, content, attachments });
  };

  const editMessage = async (messageId: string, newContent: string) => {
    try {
      await fetch(`/api/chat/messages/${messageId}/edit`, {
         method: 'PATCH',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ content: newContent })
      });
      // Optimistic update could go here, but we rely on socket 'message_updated'
    } catch (error) {
      console.error('Edit failed', error);
    }
  };

  const deleteMessage = async (messageId: string) => {
     try {
       await fetch(`/api/chat/messages/${messageId}`, {
          method: 'DELETE'
       });
     } catch (error) {
       console.error('Delete failed', error);
     }
  };

  const startTyping = () => {
    if (!socket) return;
    socket.emit('typing_start', threadId);
  };

  const stopTyping = () => {
    if (!socket) return;
    socket.emit('typing_stop', threadId);
  };

  return {
    messages,
    setMessages,
    sendMessage,
    editMessage,
    deleteMessage,
    isTyping,
    typingUser,
    startTyping,
    stopTyping,
  };
}
