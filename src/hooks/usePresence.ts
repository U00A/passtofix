'use client';

import { useState, useEffect } from 'react';

// Temporarily mocked during CometChat migration
export function usePresence(userId?: string) {
  const [isOnline] = useState(false);

  useEffect(() => {
    if (!userId) return;
    // CometChat presence logic will be added here
  }, [userId]);

  return isOnline;
}
