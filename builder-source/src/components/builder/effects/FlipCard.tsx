import React, { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface FlipCardProps {
  value: string;
  label: string;
  className?: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

const FlipCard = ({
  value,
  label,
  className,
  backgroundColor = 'hsl(var(--primary))',
  textColor = 'hsl(var(--primary-foreground))',
  accentColor = 'hsl(262 83% 58%)',
  size = 'md',
}: FlipCardProps) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isFlipping, setIsFlipping] = useState(false);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setIsFlipping(true);
      
      const timer = setTimeout(() => {
        setDisplayValue(value);
        setIsFlipping(false);
      }, 300);

      prevValueRef.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  const sizeClasses = {
    sm: 'w-14 h-16 text-2xl',
    md: 'w-20 h-24 text-4xl',
    lg: 'w-28 h-32 text-5xl',
  };

  const labelSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <div
        className={cn(
          'relative rounded-lg overflow-hidden',
          sizeClasses[size]
        )}
        style={{
          perspective: '400px',
        }}
      >
        {/* Card container */}
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center font-bold transition-transform duration-300',
            isFlipping && 'animate-flip-out'
          )}
          style={{
            backgroundColor,
            color: textColor,
            backfaceVisibility: 'hidden',
            transformStyle: 'preserve-3d',
          }}
        >
          {displayValue}
          
          {/* Center divider line */}
          <div
            className="absolute left-0 right-0 h-[1px] top-1/2"
            style={{
              background: `linear-gradient(90deg, transparent, ${accentColor}40, transparent)`,
            }}
          />
          
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.3) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)',
            }}
          />
        </div>

        {/* Glow ring */}
        <div
          className="absolute -inset-1 rounded-xl opacity-50 blur-sm"
          style={{
            background: `linear-gradient(135deg, ${accentColor}, transparent)`,
            zIndex: -1,
          }}
        />
      </div>

      <span
        className={cn('font-medium opacity-80', labelSizes[size])}
        style={{ color: textColor }}
      >
        {label}
      </span>

      <style>{`
        @keyframes flip-out {
          0% { transform: rotateX(0deg); }
          50% { transform: rotateX(-90deg); }
          100% { transform: rotateX(0deg); }
        }
        
        .animate-flip-out {
          animation: flip-out 0.6s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default FlipCard;
