import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { Button } from '@/components/ui/button';
import SpotlightWrapper from '@/components/builder/effects/SpotlightWrapper';
import ShimmerButton from '@/components/builder/effects/ShimmerButton';
import { Sparkles } from 'lucide-react';
import { User } from 'lucide-react';

interface CTABlockProps extends BaseBlockProps {
  heading?: string;
  subheading?: string;
  buttonText?: string;
  buttonLink?: string;
  alignment?: 'left' | 'center' | 'right';
  padding?: 'compact' | 'standard' | 'spacious';
  backgroundColor?: string;
  textColor?: string;
  buttonColor?: string;
  buttonTextColor?: string;
  backgroundType?: 'color' | 'gradient' | 'image';
  backgroundGradient?: string;
  backgroundImage?: string;
  overlayOpacity?: number;
  buttonStyle?: 'solid' | 'outline' | 'ghost';
}

export const CTABlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: CTABlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  const alignmentClasses = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
  };
  
  const paddingClasses = {
    compact: 'py-12 px-6',
    standard: 'py-20 px-10',
    spacious: 'py-32 px-16',
  };
  
  const backgroundColor = props.backgroundColor || 'hsl(var(--primary))';
  const textColor = props.textColor || 'hsl(var(--secondary))';
  const buttonColor = props.buttonColor || 'hsl(var(--secondary))';
  const buttonTextColor = props.buttonTextColor || 'hsl(var(--primary))';
  
  const getBackground = () => {
    if (props.backgroundType === 'gradient' && props.backgroundGradient) {
      return { background: props.backgroundGradient };
    }
    if (props.backgroundType === 'image' && props.backgroundImage) {
      return {
        backgroundImage: `url(${props.backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      };
    }
    return { backgroundColor: backgroundColor };
  };

  return (
    <SpotlightWrapper
      className={cn(
        'relative overflow-hidden',
        paddingClasses[props.padding || 'standard']
      )}
      spotlightColor={`hsl(262 83% 58% / 0.2)`}
      spotlightSize={600}
    >
      <section
        className={cn(
          'relative flex flex-col',
          alignmentClasses[props.alignment || 'center']
        )}
        style={{
          ...getBackground(),
        }}
      >
        {/* Animated mesh background */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background: 'var(--gradient-mesh)',
          }}
        />
        
        {/* Animated gradient orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div 
            className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full blur-3xl animate-pulse"
            style={{
              background: 'radial-gradient(circle, hsl(262 83% 58% / 0.3) 0%, transparent 70%)',
              animationDuration: '4s',
            }}
          />
          <div 
            className="absolute -bottom-1/2 -right-1/2 w-full h-full rounded-full blur-3xl animate-pulse"
            style={{
              background: 'radial-gradient(circle, hsl(316 70% 52% / 0.2) 0%, transparent 70%)',
              animationDuration: '5s',
              animationDelay: '1s',
            }}
          />
        </div>
        
        {/* Overlay for images */}
        {props.backgroundType === 'image' && props.backgroundImage && (
          <div 
            className="absolute inset-0"
            style={{ 
              backgroundColor: backgroundColor,
              opacity: props.overlayOpacity || 0.7,
            }} 
          />
        )}
        
        <div className={cn('relative z-10 max-w-3xl', props.alignment === 'center' && 'mx-auto')}>
          {/* Sparkle icon */}
          <div className="mb-6 flex justify-center">
            <div 
              className="p-3 rounded-full animate-pulse"
              style={{ 
                background: `linear-gradient(135deg, hsl(262 83% 58% / 0.3), hsl(316 70% 52% / 0.3))`,
              }}
            >
              <Sparkles className="w-6 h-6" style={{ color: textColor }} />
            </div>
          </div>
          
          {/* Gradient heading */}
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-up"
            style={{ 
              color: textColor,
              textShadow: '0 2px 20px rgba(0,0,0,0.1)',
            }}
          >
            {props.heading || 'Ready to Get Started?'}
          </h2>
          
          {props.subheading && (
            <p 
              className="text-lg md:text-xl lg:text-2xl mb-10 opacity-90 animate-fade-up"
              style={{ 
                color: textColor,
                animationDelay: '100ms',
              }}
            >
              {props.subheading}
            </p>
          )}
          
          {props.buttonText && (
            <div className="animate-fade-up" style={{ animationDelay: '200ms' }}>
              <ShimmerButton
                variant={props.buttonStyle === 'solid' ? 'glow' : 'default'}
                size="lg"
                backgroundColor={props.buttonStyle === 'solid' ? buttonColor : 'transparent'}
                textColor={buttonTextColor}
                className={cn(
                  'font-semibold',
                  props.buttonStyle === 'outline' && 'border-2',
                  props.buttonStyle === 'ghost' && 'hover:bg-white/10'
                )}
                style={{
                  borderColor: props.buttonStyle === 'outline' ? buttonColor : undefined,
                }}
                onClick={(e) => mode === 'edit' && e.preventDefault()}
              >
                {props.buttonText}
              </ShimmerButton>
            </div>
          )}
        </div>

        {/* Floating particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-float"
              style={{
                background: backgroundColor,
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + i * 0.5}s`,
                opacity: 0.3
              }}
            />
          ))}
        </div>
      </section>
    </SpotlightWrapper>
  );
};
