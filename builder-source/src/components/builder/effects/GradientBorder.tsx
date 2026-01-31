import React from 'react';
import { cn } from '@/lib/utils';

interface GradientBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  borderWidth?: number;
  animated?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  borderRadius?: string;
}

const GradientBorder = ({
  children,
  className,
  borderWidth = 2,
  animated = true,
  gradientFrom = 'hsl(262 83% 58%)',
  gradientVia = 'hsl(316 70% 52%)',
  gradientTo = 'hsl(190 90% 50%)',
  borderRadius = '0.75rem',
  style,
  ...props
}: GradientBorderProps) => {
  return (
    <div
      className={cn('relative p-[var(--border-width)]', className)}
      style={{
        '--border-width': `${borderWidth}px`,
        borderRadius,
        ...style,
      } as React.CSSProperties}
      {...props}
    >
      {/* Gradient border layer */}
      <div
        className={cn(
          'absolute inset-0 rounded-inherit',
          animated && 'animate-gradient-border'
        )}
        style={{
          borderRadius,
          background: `linear-gradient(135deg, ${gradientFrom}, ${gradientVia}, ${gradientTo})`,
          backgroundSize: animated ? '200% 200%' : '100% 100%',
        }}
      />
      
      {/* Content layer */}
      <div
        className="relative bg-background"
        style={{ borderRadius: `calc(${borderRadius} - ${borderWidth}px)` }}
      >
        {children}
      </div>
      
      <style>{`
        @keyframes gradient-border-rotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-gradient-border {
          animation: gradient-border-rotate 3s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default GradientBorder;
