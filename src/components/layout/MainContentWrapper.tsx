'use client';

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

export default function MainContentWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isChat = pathname.startsWith('/chat');

  if (isChat) {
    return (
      <main className="fixed inset-0 flex flex-col overflow-hidden bg-background z-50">
        {children}
      </main>
    );
  }

  return (
    <main 
      className={cn(
        "flex-1 transition-all duration-300",
        // Padding bottom for mobile nav (visible on non-home mobile)
        !isHome ? "pb-24 md:pb-0" : "pb-0",
        // Padding top for header (visible on home mobile, and on all desktops)
        isHome ? "pt-[var(--header-height)]" : "pt-0 md:pt-[var(--header-height)]"
      )}
    >
      {children}
    </main>
  );
}
