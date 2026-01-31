import { useState } from 'react';
import { StorefrontTheme } from '@/types/storefront';
import { BannerBlockProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { X, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BannerBlockComponentProps {
  content: Record<string, unknown>;
  theme: StorefrontTheme;
  isEditing?: boolean;
}

const BannerBlock = ({ content, theme, isEditing }: BannerBlockComponentProps) => {
  const props = content as unknown as BannerBlockProps;
  const [dismissed, setDismissed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  if (dismissed && !isEditing) {
    return null;
  }
  
  const backgroundColor = props.backgroundColor || theme.colors.primary;
  const textColor = props.textColor || theme.colors.secondary;

  const handleDismiss = () => {
    if (isEditing) return;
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
        backgroundColor: `hsl(${backgroundColor})`,
        borderRadius: theme.radius,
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
          style={{ color: `hsl(${textColor})` }}
        />
        
        <p 
          className="text-sm md:text-base font-medium text-center"
          style={{ color: `hsl(${textColor})` }}
        >
          {props.text || '🎉 Special announcement!'}
          
          {props.link && props.linkText && (
            <a 
              href={isEditing ? '#' : props.link}
              onClick={(e) => isEditing && e.preventDefault()}
              className="inline-flex items-center gap-1.5 ml-3 font-semibold underline underline-offset-4 hover:no-underline transition-all duration-200 hover:gap-2"
              style={{ color: `hsl(${textColor})` }}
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
            style={{ color: `hsl(${textColor})` }}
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

export default BannerBlock;
