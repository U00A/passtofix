'use client';

import { useState, useEffect } from 'react';
import { useSocket } from '@/providers/SocketProvider';

export function usePresence(userId: string) {
  const socket = useSocket();
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    if (!socket || !userId) return;

    // Listen for status changes
    socket.on('user_status_change', (data) => {
      if (data.userId === userId) {
        setIsOnline(data.isOnline);
      }
    });

    return () => {
      socket.off('user_status_change');
    };
  }, [socket, userId]);

  return isOnline;
}
