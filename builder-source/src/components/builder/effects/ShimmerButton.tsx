import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  shimmerColor?: string;
  backgroundColor?: string;
  textColor?: string;
  variant?: 'default' | 'glow' | 'neon' | 'gradient';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  pulse?: boolean;
}

const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      children,
      className,
      shimmerColor = 'rgba(255,255,255,0.3)',
      backgroundColor,
      textColor,
      variant = 'default',
      size = 'md',
      pulse = false,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'h-8 px-4 text-sm',
      md: 'h-10 px-6',
      lg: 'h-12 px-8 text-lg',
      xl: 'h-14 px-10 text-xl',
    };

    const variantStyles = {
      default: {},
      glow: {
        boxShadow: `0 0 20px ${backgroundColor || 'hsl(var(--primary))'}, 0 0 40px ${backgroundColor || 'hsl(var(--primary))'}40`,
      },
      neon: {
        textShadow: `0 0 10px ${textColor || 'currentColor'}, 0 0 20px ${textColor || 'currentColor'}`,
        boxShadow: `inset 0 0 20px rgba(255,255,255,0.1), 0 0 20px ${backgroundColor || 'hsl(var(--primary))'}60`,
      },
      gradient: {},
    };

    return (
      <button
        ref={ref}
        className={cn(
          'relative overflow-hidden font-medium transition-all duration-300',
          'hover:scale-105 active:scale-[0.98]',
          'rounded-lg',
          sizeClasses[size],
          pulse && 'animate-pulse-ring',
          className
        )}
        style={{
          backgroundColor: backgroundColor || 'hsl(var(--primary))',
          color: textColor || 'hsl(var(--primary-foreground))',
          ...variantStyles[variant],
        }}
        {...props}
      >
        {/* Shimmer effect */}
        <div
          className="absolute inset-0 -translate-x-full animate-shimmer-slide"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${shimmerColor} 50%, transparent 100%)`,
          }}
        />
        
        {/* Gradient overlay for gradient variant */}
        {variant === 'gradient' && (
          <div
            className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
            style={{
              background: 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)',
            }}
          />
        )}
        
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>

        <style>{`
          @keyframes shimmer-slide {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          
          .animate-shimmer-slide {
            animation: shimmer-slide 2s ease-in-out infinite;
          }
          
          @keyframes pulse-ring-effect {
            0%, 100% { box-shadow: 0 0 0 0 currentColor; }
            50% { box-shadow: 0 0 0 8px transparent; }
          }
          
          .animate-pulse-ring {
            animation: pulse-ring-effect 2s ease-in-out infinite;
          }
        `}</style>
      </button>
    );
  }
);

ShimmerButton.displayName = 'ShimmerButton';

export default ShimmerButton;
