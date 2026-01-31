import { useState, useEffect } from 'react';
import { StorefrontTheme } from '@/types/storefront';
import { CountdownBlockProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import FlipCard from '@/components/builder/effects/FlipCard';
import GlassCard from '@/components/builder/effects/GlassCard';

interface CountdownBlockComponentProps {
  content: Record<string, unknown>;
  theme: StorefrontTheme;
  isEditing?: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownBlock = ({ content, theme, isEditing }: CountdownBlockComponentProps) => {
  const props = content as unknown as CountdownBlockProps;
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const endDate = new Date(props.endDate || Date.now() + 7 * 24 * 60 * 60 * 1000);
      const difference = endDate.getTime() - Date.now();

      if (difference <= 0) {
        setIsExpired(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      // Set urgent mode if less than 1 hour
      setIsUrgent(difference < 60 * 60 * 1000);

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [props.endDate]);

  const backgroundColor = props.backgroundColor || theme.colors.background;
  const textColor = props.textColor || theme.colors.foreground;
  const accentColor = props.accentColor || theme.colors.primary;

  const formatNumber = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  if (isExpired && props.expiryAction === 'hide') {
    return null;
  }

  if (isExpired && props.expiryAction === 'show-message') {
    return (
      <GlassCard
        className="py-12 px-8 text-center"
        intensity="medium"
        glow
        glowColor={`hsl(${accentColor} / 0.3)`}
      >
        <p
          className="text-xl font-medium"
          style={{ color: `hsl(${textColor})` }}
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
        backgroundColor={`hsl(${accentColor})`}
        textColor={`hsl(${theme.colors.secondary})`}
        accentColor={`hsl(262 83% 58%)`}
        size="lg"
      />
      <FlipCard
        value={formatNumber(timeLeft.hours)}
        label={props.labels?.hours || 'Hours'}
        backgroundColor={`hsl(${accentColor})`}
        textColor={`hsl(${theme.colors.secondary})`}
        accentColor={`hsl(262 83% 58%)`}
        size="lg"
      />
      <FlipCard
        value={formatNumber(timeLeft.minutes)}
        label={props.labels?.minutes || 'Minutes'}
        backgroundColor={`hsl(${accentColor})`}
        textColor={`hsl(${theme.colors.secondary})`}
        accentColor={`hsl(262 83% 58%)`}
        size="lg"
      />
      <FlipCard
        value={formatNumber(timeLeft.seconds)}
        label={props.labels?.seconds || 'Seconds'}
        backgroundColor={`hsl(${accentColor})`}
        textColor={`hsl(${theme.colors.secondary})`}
        accentColor={`hsl(316 70% 52%)`}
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
                color: `hsl(${accentColor})`,
                textShadow: isUrgent ? `0 0 20px hsl(${accentColor})` : undefined,
              }}
            >
              {formatNumber(item.value)}
            </span>
          </GlassCard>
          <span
            className="mt-3 text-sm md:text-base font-medium opacity-80"
            style={{ color: `hsl(${textColor})` }}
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
              backgroundImage: `linear-gradient(135deg, hsl(${accentColor}), hsl(262 83% 58%))`,
              animationDelay: `${index * 100}ms`,
            }}
          >
            {formatNumber(item.value)}
          </span>
          <span
            className="mt-2 text-sm font-medium opacity-70"
            style={{ color: `hsl(${textColor})` }}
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
        backgroundColor: `hsl(${backgroundColor})`,
        borderRadius: theme.radius,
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
          style={{ color: `hsl(${textColor})` }}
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

export default CountdownBlock;
