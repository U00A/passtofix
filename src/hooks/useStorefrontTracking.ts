"use client";

import { useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';

interface TrackingOptions {
  storefrontId: string;
  enabled?: boolean;
}

export function useStorefrontTracking({ storefrontId, enabled = true }: TrackingOptions) {
  const sessionIdRef = useRef<string | undefined>(undefined);
  const viewTrackedRef = useRef(false);

  useEffect(() => {
    if (!enabled || !storefrontId) return;

    // Get or create session ID
    const getSessionId = () => {
      if (sessionIdRef.current) return sessionIdRef.current;
      
      const stored = sessionStorage.getItem('analytics_session_id');
      if (stored) {
        sessionIdRef.current = stored;
        return stored;
      }
      
      const newSessionId = uuidv4();
      sessionStorage.setItem('analytics_session_id', newSessionId);
      sessionIdRef.current = newSessionId;
      return newSessionId;
    };

    const sessionId = getSessionId();

    // Track storefront view (once per session)
    const trackView = async () => {
      if (viewTrackedRef.current) return;
      
      try {
        await fetch('/api/analytics/track-view', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            storefrontId,
            sessionId,
            referrer: document.referrer,
            userAgent: navigator.userAgent,
          })
        });
        
        viewTrackedRef.current = true;
      } catch (error) {
        console.error('Failed to track view:', error);
      }
    };

    trackView();

    // Track session end on page unload
    const handleUnload = () => {
      navigator.sendBeacon('/api/analytics/end-session', JSON.stringify({
        sessionId,
        storefrontId
      }));
    };

    window.addEventListener('beforeunload', handleUnload);

    return () => {
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, [storefrontId, enabled]);

  // Track block interaction
  const trackInteraction = async (
    blockType: string,
    blockId: string,
    action: 'view' | 'click' | 'conversion',
    metadata?: Record<string, any>
  ) => {
    if (!enabled || !storefrontId) return;

    try {
      await fetch('/api/analytics/track-interaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storefrontId,
          sessionId: sessionIdRef.current,
          blockType,
          blockId,
          action,
          metadata
        })
      });
    } catch (error) {
      console.error('Failed to track interaction:', error);
    }
  };

  return { trackInteraction };
}
