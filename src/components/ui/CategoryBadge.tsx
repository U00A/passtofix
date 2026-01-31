import React from 'react';
import { cn } from '@/lib/utils';

interface CategoryBadgeProps {
  name: string;
  icon?: string | React.ReactNode | null;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'pill' | 'menu';
  isActive?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function CategoryBadge({
  name,
  icon,
  count,
  size = 'md',
  variant = 'default',
  isActive = false,
  className = '',
  onClick,
}: CategoryBadgeProps) {
  // Determine if icon is a valid image path or a React component
  const isImagePath = typeof icon === 'string' && (icon.startsWith('/') || icon.endsWith('.svg'));
  const isIconNode = React.isValidElement(icon) || typeof icon === 'function';

  const sizeClasses = {
    sm: { wrapper: 'w-6 h-6', text: 'text-[10px]' },
    md: { wrapper: 'w-8 h-8', text: 'text-sm' },
    lg: { wrapper: 'w-10 h-10', text: 'text-base' },
  };

  const variantClasses = {
    default: 'text-sm',
    pill: 'px-3 py-1 bg-secondary rounded-full text-xs font-medium hover:bg-primary hover:text-primary-foreground',
    menu: `w-full px-3 py-2 rounded-md justify-between cursor-pointer hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-foreground transition-all duration-200 ${isActive ? 'bg-neutral-100 dark:bg-white/10 text-foreground ring-1 ring-neutral-200 dark:ring-white/10' : ''}`,
  };

  return (
    <div
      className={`inline-flex items-center gap-2 transition-all duration-200 text-muted-foreground ${variantClasses[variant]} ${className}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        {isImagePath ? (
          <div className={`flex items-center justify-center rounded-lg overflow-hidden bg-black/5 dark:bg-white/5 ${sizeClasses[size].wrapper}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={icon as string} alt="" className="w-[60%] h-[60%] object-contain opacity-70 group-hover/sidebar:opacity-100 transition-opacity" />
          </div>
        ) : isIconNode ? (
          <div className={`flex items-center justify-center rounded-lg overflow-hidden bg-neutral-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-400 group-hover/sidebar:text-black dark:group-hover/sidebar:text-white ${sizeClasses[size].wrapper} ${isActive ? 'bg-white dark:bg-white/10 text-black dark:text-white' : ''}`}>
            <span className={cn("transition-colors", isActive ? "text-black dark:text-white" : "text-zinc-700 dark:text-zinc-400")}>
              {React.isValidElement(icon) ? icon : React.createElement(icon as React.ComponentType)}
            </span>
          </div>
        ) : (
          <div className={`flex items-center justify-center rounded-lg overflow-hidden bg-secondary ${sizeClasses[size].wrapper}`}>
            <span className={sizeClasses[size].text}>
              {name.slice(0, 1)}
            </span>
          </div>
        )}
        <span className={cn("font-medium text-sm transition-colors", isActive ? "text-black dark:text-white" : "text-zinc-700 dark:text-zinc-400 group-hover/sidebar:text-black dark:group-hover/sidebar:text-white")}>{name}</span>
      </div>
      
      {count !== undefined && (
        <span className={`text-xs text-zinc-600 dark:text-zinc-400 bg-background px-2 py-[2px] rounded-full ${isActive ? 'bg-background text-primary' : ''}`}>
          {count}
        </span>
      )}
    </div>
  );
}
