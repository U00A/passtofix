"use client";

import { useState, useEffect, useCallback } from 'react';
import { BaseBlockProps } from "@/types/storefront";
import { cn } from '@/lib/utils';
import FlipCard from '@/components/builder/effects/FlipCard';
import GlassCard from '@/components/builder/effects/GlassCard';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownBlockProps extends BaseBlockProps {
  endDate?: string | number; // Date string or timestamp
  expiryAction?: 'hide' | 'show-message';
  expiryMessage?: string;
  labels?: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  style?: 'flip' | 'digital' | 'simple';
  title?: string;
}

export const CountdownBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: CountdownBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  const calculateTimeLeft = useCallback(() => {
    const endDate = new Date(props.endDate || Date.now() + 7 * 24 * 60 * 60 * 1000);
    const difference = endDate.getTime() - Date.now();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true, isUrgent: false };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isExpired: false,
      isUrgent: difference < 60 * 60 * 1000
    };
  }, [props.endDate]);

  const [timeLeft, setTimeLeft] = useState(() => {
    const initial = calculateTimeLeft();
    return { days: initial.days, hours: initial.hours, minutes: initial.minutes, seconds: initial.seconds };
  });
  const [isExpired, setIsExpired] = useState(() => calculateTimeLeft().isExpired);
  const [isUrgent, setIsUrgent] = useState(() => calculateTimeLeft().isUrgent);

  useEffect(() => {
    const update = () => {
      const result = calculateTimeLeft();
      setTimeLeft({ days: result.days, hours: result.hours, minutes: result.minutes, seconds: result.seconds });
      setIsExpired(result.isExpired);
      setIsUrgent(result.isUrgent);
    };

    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  const backgroundColor = props.backgroundColor || 'hsl(var(--background))';
  const textColor = props.textColor || 'hsl(var(--foreground))';
  const accentColor = props.accentColor || 'hsl(var(--primary))';

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  if (isExpired && props.expiryAction === 'hide' && mode !== 'edit') {
    return null;
  }

  if (isExpired && props.expiryAction === 'show-message' && mode !== 'edit') {
    return (
      <GlassCard
        className="py-12 px-8 text-center"
        intensity="medium"
        glow
        glowColor={accentColor}
      >
        <p
          className="text-xl font-medium"
          style={{ color: textColor }}
        >
          {props.expiryMessage || 'This offer has ended!'}
        </p>
      </GlassCard>
    );
  }

  const renderFlipStyle = () => (
    <div className="flex justify-center gap-4 md:gap-6">
      <FlipCard
        value={formatNumber(timeLeft.days)}
        label={props.labels?.days || 'Days'}
        backgroundColor={accentColor}
        textColor={'hsl(var(--secondary))'}
        accentColor={'hsl(262 83% 58%)'}
        size="lg"
      />
      <FlipCard
        value={formatNumber(timeLeft.hours)}
        label={props.labels?.hours || 'Hours'}
        backgroundColor={accentColor}
        textColor={'hsl(var(--secondary))'}
        accentColor={'hsl(262 83% 58%)'}
        size="lg"
      />
      <FlipCard
        value={formatNumber(timeLeft.minutes)}
        label={props.labels?.minutes || 'Minutes'}
        backgroundColor={accentColor}
        textColor={'hsl(var(--secondary))'}
        accentColor={'hsl(262 83% 58%)'}
        size="lg"
      />
      <FlipCard
        value={formatNumber(timeLeft.seconds)}
        label={props.labels?.seconds || 'Seconds'}
        backgroundColor={accentColor}
        textColor={'hsl(var(--secondary))'}
        accentColor={'hsl(316 70% 52%)'}
        size="lg"
      />
    </div>
  );

  const renderDigitalStyle = () => (
    <div className="flex justify-center gap-4 md:gap-8">
      {[
        { value: timeLeft.days, label: props.labels?.days || 'Days' },
        { value: timeLeft.hours, label: props.labels?.hours || 'Hours' },
        { value: timeLeft.minutes, label: props.labels?.minutes || 'Minutes' },
        { value: timeLeft.seconds, label: props.labels?.seconds || 'Seconds' },
      ].map((item, index) => (
        <div key={index} className="flex flex-col items-center">
          <GlassCard
            className={cn(
              'w-20 h-24 md:w-28 md:h-32 flex items-center justify-center transition-all duration-300',
              isUrgent && index === 3 && 'animate-pulse'
            )}
            intensity="medium"
            glow={isUrgent}
            glowColor="hsl(0 84% 60% / 0.4)"
            borderGlow
          >
            <span
              className="text-4xl md:text-5xl font-bold tabular-nums"
              style={{ 
                color: accentColor,
                textShadow: isUrgent ? `0 0 20px ${accentColor}` : undefined,
              }}
            >
              {formatNumber(item.value)}
            </span>
          </GlassCard>
          <span
            className="mt-3 text-sm md:text-base font-medium opacity-80"
            style={{ color: textColor }}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );

  const renderSimpleStyle = () => (
    <div className="flex justify-center gap-6 md:gap-10 text-center">
      {[
        { value: timeLeft.days, label: props.labels?.days || 'Days' },
        { value: timeLeft.hours, label: props.labels?.hours || 'Hours' },
        { value: timeLeft.minutes, label: props.labels?.minutes || 'Minutes' },
        { value: timeLeft.seconds, label: props.labels?.seconds || 'Seconds' },
      ].map((item, index) => (
        <div key={index} className="flex flex-col items-center">
          <span
            className="text-5xl md:text-6xl font-bold tabular-nums bg-clip-text text-transparent animate-fade-up"
            style={{ 
              backgroundImage: `linear-gradient(135deg, ${accentColor}, hsl(262 83% 58%))`,
              animationDelay: `${index * 100}ms`,
            }}
          >
            {formatNumber(item.value)}
          </span>
          <span
            className="mt-2 text-sm font-medium opacity-70"
            style={{ color: textColor }}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section
      className={cn(
        'py-16 px-8 relative overflow-hidden',
        isUrgent && 'animate-urgent-pulse'
      )}
      style={{
        backgroundColor: backgroundColor,
      }}
    >
      {/* Background glow for urgent mode */}
      {isUrgent && (
        <div 
          className="absolute inset-0 opacity-20 animate-pulse"
          style={{
            background: 'radial-gradient(circle at center, hsl(0 84% 60% / 0.4), transparent 70%)',
          }}
        />
      )}
      
      {props.title && (
        <h3
          className="text-xl md:text-2xl font-bold text-center mb-10"
          style={{ color: textColor }}
        >
          {props.title}
        </h3>
      )}

      <div className="relative z-10">
        {props.style === 'flip' && renderFlipStyle()}
        {props.style === 'digital' && renderDigitalStyle()}
        {(!props.style || props.style === 'simple') && renderSimpleStyle()}
      </div>

      <style>{`
        @keyframes urgent-pulse {
          0%, 100% { box-shadow: inset 0 0 0 2px hsl(0 84% 60% / 0); }
          50% { box-shadow: inset 0 0 0 2px hsl(0 84% 60% / 0.5); }
        }
        
        .animate-urgent-pulse {
          animation: urgent-pulse 1s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};
