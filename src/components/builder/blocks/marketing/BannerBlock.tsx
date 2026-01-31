"use client";

import { useState } from 'react';
import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { X, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BannerBlockProps extends BaseBlockProps {
  text?: string;
  link?: string;
  linkText?: string;
  dismissible?: boolean;
  backgroundColor?: string;
  textColor?: string;
}

export const BannerBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: BannerBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  const [dismissed, setDismissed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  if (dismissed && mode !== 'edit') {
    return null;
  }
  
  // Default colors
  const backgroundColor = props.backgroundColor || 'hsl(var(--primary))';
  const textColor = props.textColor || 'hsl(var(--primary-foreground))';

  const handleDismiss = () => {
    if (mode === 'edit') return;
    setIsAnimating(true);
    setTimeout(() => setDismissed(true), 300);
  };

  return (
    <section
      className={cn(
        'py-4 px-6 relative overflow-hidden transition-all duration-300',
        isAnimating && 'opacity-0 -translate-y-full'
      )}
      style={{ 
        backgroundColor: backgroundColor,
      }}
    >
      {/* Animated shimmer effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
          animation: 'shimmer-banner 3s ease-in-out infinite',
        }}
      />
      
      {/* Gradient overlay */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
        }}
      />
      
      <div className="flex items-center justify-center gap-4 relative z-10">
        {/* Sparkle icon */}
        <Sparkles 
          className="w-5 h-5 animate-pulse hidden sm:block"
          style={{ color: textColor }}
        />
        
        <p 
          className="text-sm md:text-base font-medium text-center"
          style={{ color: textColor }}
        >
          {props.text || '🎉 Special announcement!'}
          
          {props.link && props.linkText && (
            <a 
              href={mode === 'edit' ? '#' : props.link}
              onClick={(e) => mode === 'edit' && e.preventDefault()}
              className="inline-flex items-center gap-1.5 ml-3 font-semibold underline underline-offset-4 hover:no-underline transition-all duration-200 hover:gap-2"
              style={{ color: textColor }}
            >
              {props.linkText}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </p>
        
        {props.dismissible && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 hover:bg-white/20 transition-all duration-200 hover:scale-110"
            onClick={handleDismiss}
            style={{ color: textColor }}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <style>{`
        @keyframes shimmer-banner {
          0% { transform: translateX(-100%); }
          50%, 100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};
