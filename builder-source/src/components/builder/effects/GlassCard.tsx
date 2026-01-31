import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  intensity?: 'light' | 'medium' | 'strong';
  glow?: boolean;
  glowColor?: string;
  borderGlow?: boolean;
}

const GlassCard = ({
  children,
  className,
  intensity = 'medium',
  glow = false,
  glowColor = 'hsl(262 83% 58% / 0.3)',
  borderGlow = false,
  style,
  ...props
}: GlassCardProps) => {
  const intensityStyles = {
    light: {
      background: 'hsl(var(--background) / 0.4)',
      backdropBlur: 'blur(8px)',
      border: '1px solid hsl(var(--foreground) / 0.05)',
    },
    medium: {
      background: 'hsl(var(--background) / 0.6)',
      backdropBlur: 'blur(12px)',
      border: '1px solid hsl(var(--foreground) / 0.1)',
    },
    strong: {
      background: 'hsl(var(--background) / 0.8)',
      backdropBlur: 'blur(20px)',
      border: '1px solid hsl(var(--foreground) / 0.15)',
    },
  };

  const intensityStyle = intensityStyles[intensity];

  return (
    <div
      className={cn(
        'relative rounded-xl transition-all duration-300',
        glow && 'shadow-lg',
        className
      )}
      style={{
        background: intensityStyle.background,
        backdropFilter: intensityStyle.backdropBlur,
        WebkitBackdropFilter: intensityStyle.backdropBlur,
        border: intensityStyle.border,
        boxShadow: glow ? `0 8px 32px ${glowColor}` : undefined,
        ...style,
      }}
      {...props}
    >
      {/* Inner glow effect */}
      <div 
        className="pointer-events-none absolute inset-0 rounded-xl"
        style={{
          boxShadow: 'inset 0 1px 0 0 hsl(var(--foreground) / 0.05)',
        }}
      />
      
      {/* Gradient border effect */}
      {borderGlow && (
        <div
          className="pointer-events-none absolute -inset-[1px] rounded-xl opacity-50"
          style={{
            background: 'linear-gradient(135deg, hsl(262 83% 58% / 0.3), transparent 50%, hsl(316 70% 52% / 0.3))',
            zIndex: -1,
          }}
        />
      )}
      
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default GlassCard;
