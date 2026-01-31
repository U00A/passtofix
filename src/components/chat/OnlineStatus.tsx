'use client';

import { usePresence } from '@/hooks/usePresence';

interface OnlineStatusProps {
  userId: string;
  showText?: boolean;
}

export default function OnlineStatus({ userId, showText = false }: OnlineStatusProps) {
  const isOnline = usePresence(userId);

  return (
    <div className="flex items-center gap-2">
      <div className={`w-2.5 h-2.5 rounded-full ring-2 ring-background ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`} />
      {showText && (
        <span className="text-xs text-muted-foreground">
          {isOnline ? 'Online' : 'Offline'}
        </span>
      )}
    </div>
  );
}
