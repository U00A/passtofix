"use client";

import { useState } from 'react';
import { BaseBlockProps } from "@/types/storefront";
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Mail, CheckCircle, Sparkles } from 'lucide-react';
import GlassCard from '@/components/builder/effects/GlassCard';
import ShimmerButton from '@/components/builder/effects/ShimmerButton';

interface NewsletterBlockProps extends BaseBlockProps {
  title?: string;
  subtitle?: string;
  placeholder?: string;
  buttonText?: string;
  successMessage?: string;
  backgroundColor?: string;
  textColor?: string;
  buttonColor?: string;
  buttonTextColor?: string;
  inputStyle?: 'rounded' | 'pill' | 'square';
  layout?: 'stacked' | 'inline';
}

export const NewsletterBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: NewsletterBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  const backgroundColor = props.backgroundColor || 'hsl(var(--secondary))';
  const textColor = props.textColor || 'hsl(var(--foreground))';
  const buttonColor = props.buttonColor || 'hsl(var(--primary))';
  const buttonTextColor = props.buttonTextColor || 'hsl(var(--secondary))';
  
  const inputStyles = {
    rounded: 'rounded-lg',
    pill: 'rounded-full',
    square: 'rounded-none',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'edit') return;
    
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <section
      className="py-20 px-8 relative overflow-hidden"
      style={{ 
        backgroundColor: backgroundColor,
      }}
    >
      {/* Animated background mesh */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: 'var(--gradient-mesh)',
        }}
      />
      
      {/* Floating orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div 
          className="absolute top-10 left-10 w-32 h-32 rounded-full blur-3xl animate-float"
          style={{
            background: 'hsl(262 83% 58% / 0.2)',
          }}
        />
        <div 
          className="absolute bottom-10 right-10 w-40 h-40 rounded-full blur-3xl animate-float"
          style={{
            background: 'hsl(316 70% 52% / 0.15)',
            animationDelay: '1s',
          }}
        />
      </div>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        {/* Icon */}
        <div className="mb-6 flex justify-center animate-fade-up">
          <div 
            className="p-4 rounded-full"
            style={{ 
              background: `linear-gradient(135deg, hsl(262 83% 58% / 0.2), hsl(316 70% 52% / 0.2))`,
            }}
          >
            <Mail className="w-8 h-8" style={{ color: buttonColor }} />
          </div>
        </div>

        {props.title && (
          <h2 
            className="text-3xl md:text-4xl font-bold mb-4 animate-fade-up"
            style={{ 
              color: textColor,
              animationDelay: '100ms',
            }}
          >
            {props.title}
          </h2>
        )}
        
        {props.subtitle && (
          <p 
            className="text-lg md:text-xl mb-10 opacity-80 animate-fade-up"
            style={{ 
              color: textColor,
              animationDelay: '200ms',
            }}
          >
            {props.subtitle}
          </p>
        )}
        
        <GlassCard 
          className="p-6 animate-fade-up"
          intensity="medium"
          glow={isFocused}
          glowColor="hsl(262 83% 58% / 0.2)"
          style={{ animationDelay: '300ms' }}
        >
          {isSuccess ? (
            <div className="flex flex-col items-center gap-4 py-4 animate-scale-in">
              <div className="p-3 rounded-full bg-green-500/20">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <p 
                className="text-lg font-medium"
                style={{ color: textColor }}
              >
                {props.successMessage || 'Thank you for subscribing!'}
              </p>
              <Sparkles className="w-5 h-5 text-green-500 animate-pulse" />
            </div>
          ) : (
            <form 
              className={cn(
                'flex gap-4',
                props.layout === 'stacked' ? 'flex-col' : 'flex-col sm:flex-row'
              )}
              onSubmit={handleSubmit}
            >
              <div className={cn('relative flex-1', props.layout === 'inline' && 'max-w-sm mx-auto sm:mx-0')}>
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
                <Input
                  type="email"
                  placeholder={props.placeholder || 'Enter your email'}
                  className={cn(
                    'pl-12 h-14 text-base transition-all duration-300 border-2 bg-background/50',
                    inputStyles[props.inputStyle || 'rounded'],
                    isFocused && 'ring-2 ring-offset-2'
                  )}
                  style={{
                    borderColor: isFocused ? buttonColor : undefined,
                    boxShadow: isFocused ? `0 0 20px ${buttonColor}33` : undefined, // hex alpha approx for /0.2
                  }}
                  disabled={mode === 'edit'}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                />
              </div>
              
              <ShimmerButton
                type="submit"
                variant="glow"
                size="lg"
                backgroundColor={buttonColor}
                textColor={buttonTextColor}
                className={cn(
                  'h-14 px-10 font-semibold shrink-0',
                  inputStyles[props.inputStyle || 'rounded']
                )}
                disabled={mode === 'edit'}
              >
                {props.buttonText || 'Subscribe'}
              </ShimmerButton>
            </form>
          )}
        </GlassCard>
        
        {/* Trust indicator */}
        <p 
          className="mt-6 text-sm opacity-60 flex items-center justify-center gap-2 animate-fade-up"
          style={{ 
            color: textColor,
            animationDelay: '400ms',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-green-500" />
          No spam, unsubscribe anytime
        </p>
      </div>
    </section>
  );
};
