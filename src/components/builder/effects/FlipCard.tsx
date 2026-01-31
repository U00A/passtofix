"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface FlipCardProps {
  value: string;
  label?: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const FlipCard = ({
  value,
  label,
  backgroundColor = 'hsl(var(--card))',
  textColor = 'hsl(var(--foreground))',
  accentColor = 'hsl(var(--primary))',
  size = 'md',
  className,
}: FlipCardProps) => {
  const sizeClasses = {
    sm: 'w-10 h-12 text-xl',
    md: 'w-14 h-16 text-3xl',
    lg: 'w-20 h-24 text-4xl md:text-5xl',
  };

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <div className="relative perspective-1000">
        <div
          className={cn(
            'relative flex items-center justify-center rounded-lg shadow-lg overflow-hidden border-b-2 border-black/20',
            sizeClasses[size]
          )}
          style={{
            backgroundColor,
            color: textColor,
          }}
        >
          {/* Top half shine */}
          <div 
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" 
            style={{ borderBottom: `1px solid ${textColor}10` }}
          />
          
          <span className="font-bold tabular-nums relative z-10">{value}</span>
          
          {/* Bottom sheen */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/5 to-transparent" />
        </div>
        
        {/* Glow effect back */}
        <div 
          className="absolute inset-0 -z-10 blur-xl opacity-30"
          style={{ backgroundColor: accentColor }}
        />
      </div>
      
      {label && (
        <span 
          className="text-xs md:text-sm font-medium uppercase tracking-wider opacity-80"
          style={{ color: textColor }}
        >
          {label}
        </span>
      )}
    </div>
  );
};

export default FlipCard;
