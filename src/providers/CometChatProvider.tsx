'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { initCometChat, syncCometChatUser, logoutCometChat } from '@/lib/cometchat-service';

// Read NEXT_PUBLIC_ vars directly — no server round-trip needed
const COMETCHAT_APP_ID = process.env.NEXT_PUBLIC_COMETCHAT_APP_ID || '';
const COMETCHAT_REGION = process.env.NEXT_PUBLIC_COMETCHAT_REGION || '';
const COMETCHAT_AUTH_KEY = process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY || '';

export function CometChatProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (!COMETCHAT_APP_ID || !COMETCHAT_REGION || !COMETCHAT_AUTH_KEY) {
      console.warn('[CometChat] Missing env config, skipping init');
      return;
    }

    let mounted = true;

    const initializeAndSync = async () => {
      try {
        await initCometChat(COMETCHAT_APP_ID, COMETCHAT_REGION);

        if (!mounted) return;

        if (status === 'authenticated' && session?.user?.id) {
          const user = session.user;
          await syncCometChatUser(
            user.id,
            user.name || 'Anonymous User',
            COMETCHAT_APP_ID,
            COMETCHAT_REGION,
            COMETCHAT_AUTH_KEY,
            user.image || undefined
          );
        } else if (status === 'unauthenticated') {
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
