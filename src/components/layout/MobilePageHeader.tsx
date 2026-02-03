'use client';

import { useRouter, usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobilePageHeaderProps {
  title?: string;
  showOnDesktop?: boolean;
  className?: string;
  fallbackHref?: string;
}

export default function MobilePageHeader({ 
  title,
  showOnDesktop = false,
  className,
  fallbackHref = '/'
}: MobilePageHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Don't show on landing page
  if (pathname === '/') return null;

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <div 
      className={cn(
        "sticky top-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200/50 dark:border-zinc-800/50",
        !showOnDesktop && "md:hidden",
        className
      )}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          onClick={handleBack}
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:text-zinc-900 dark:hover:text-white transition-all active:scale-95"
          aria-label="Go back"
        >
          <ArrowLeft size={20} />
        </button>
        {title && (
          <h1 className="text-lg font-bold text-zinc-900 dark:text-white truncate">
            {title}
          </h1>
        )}
      </div>
    </div>
  );
}
