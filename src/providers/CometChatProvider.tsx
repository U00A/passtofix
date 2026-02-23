'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { initCometChat, syncCometChatUser, logoutCometChat } from '@/lib/cometchat-service';

export function CometChatProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();

  useEffect(() => {
    let mounted = true;

    const initializeAndSync = async () => {
      try {
        await initCometChat();
        
        if (status === 'authenticated' && session?.user?.id && mounted) {
          const user = session.user;
          await syncCometChatUser(
            user.id,
            user.name || 'Anonymous User',
            user.image || undefined
          );
          console.log('[CometChat] User synced successfully for:', user.id);
        } else if (status === 'unauthenticated' && mounted) {
          await logoutCometChat();
        }
      } catch (error) {
        console.error('[CometChat] Failed to sync user or initialize:', error);
      }
    };

    initializeAndSync();

    return () => {
      mounted = false;
    };
  }, [session, status]);

  return <>{children}</>;
}
