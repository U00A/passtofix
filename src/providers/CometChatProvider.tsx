'use client';

import { useEffect, useState, createContext, useContext } from 'react';
import { useSession } from 'next-auth/react';
import { initCometChat, syncCometChatUser, logoutCometChat } from '@/lib/cometchat-service';

interface CometChatContextProps {
  isInitialized: boolean;
  isLoggedIn: boolean;
  isReady: boolean;
  user: any;
}

const CometChatContext = createContext<CometChatContextProps>({
  isInitialized: false,
  isLoggedIn: false,
  isReady: false,
  user: null,
});

export const useCometChat = () => useContext(CometChatContext);

// Read NEXT_PUBLIC_ vars directly — no server round-trip needed
const COMETCHAT_APP_ID = process.env.NEXT_PUBLIC_COMETCHAT_APP_ID || '';
const COMETCHAT_REGION = process.env.NEXT_PUBLIC_COMETCHAT_REGION || '';
const COMETCHAT_AUTH_KEY = process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY || '';

export function CometChatProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (!COMETCHAT_APP_ID || !COMETCHAT_REGION || !COMETCHAT_AUTH_KEY) {
      console.warn('[CometChat] Missing env config, skipping init');
      return;
    }

    let mounted = true;

    const initializeAndSync = async () => {
      try {
        const initResult = await initCometChat(COMETCHAT_APP_ID, COMETCHAT_REGION);
        if (!mounted) return;
        setIsInitialized(initResult);

        if (status === 'authenticated' && session?.user?.id) {
          const u = session.user;
          const loggedInUser = await syncCometChatUser(
            u.id,
            u.name || 'Anonymous User',
            COMETCHAT_APP_ID,
            COMETCHAT_REGION,
            COMETCHAT_AUTH_KEY,
            u.image || undefined
          );
          if (mounted) {
            setIsLoggedIn(!!loggedInUser);
            setUser(loggedInUser);
          }
        } else if (status === 'unauthenticated') {
          await logoutCometChat();
          if (mounted) {
            setIsLoggedIn(false);
            setUser(null);
          }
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

  const isReady = isInitialized && (status === 'authenticated' ? isLoggedIn : true);

  return (
    <CometChatContext.Provider value={{ isInitialized, isLoggedIn, isReady, user }}>
      {children}
    </CometChatContext.Provider>
  );
}
