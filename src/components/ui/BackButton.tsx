'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BackButtonProps {
  label?: string;
  className?: string;
  fallbackHref?: string;
}

export default function BackButton({ 
  label = 'Back', 
  className,
  fallbackHref = '/'
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    // Check if there's history to go back to
    if (window.history.length > 1) {
      router.back();
    } else {
      // Fallback to a default route
      router.push(fallbackHref);
    }
  };

  return (
    <button
      onClick={handleBack}
      className={cn(
        "inline-flex items-center gap-2 px-3 py-2 rounded-xl",
        "text-sm font-semibold text-zinc-600 dark:text-zinc-400",
        "hover:bg-zinc-100 dark:hover:bg-zinc-800",
        "hover:text-zinc-900 dark:hover:text-white",
        "transition-all active:scale-95",
        className
      )}
    >
      <ArrowLeft size={18} />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
