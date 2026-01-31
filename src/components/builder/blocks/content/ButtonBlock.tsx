import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { ExternalLink, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import ShimmerButton from '@/components/builder/effects/ShimmerButton';
import { StorefrontTheme } from "@/types/storefront";

interface ButtonBlockProps extends BaseBlockProps {
  text?: string;
  url?: string;
  style?: 'solid' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  align?: 'left' | 'center' | 'right';
  fullWidth?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  target?: '_self' | '_blank';
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  Sparkles,
};

export const ButtonBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: ButtonBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  // Default fallbacks
  const backgroundColor = props.backgroundColor || 'hsl(var(--primary))';
  const textColor = props.textColor || 'hsl(var(--primary-foreground))';
  const borderColor = props.borderColor || 'hsl(var(--primary))';
  
  const sizeClasses = {
    sm: 'h-9 px-5 text-sm',
    md: 'h-11 px-7',
    lg: 'h-13 px-9 text-lg',
    xl: 'h-15 px-11 text-xl',
  };
  
  const alignmentClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
  };
  
  const IconComponent = props.icon ? iconMap[props.icon] : null;

  const getVariant = (): 'default' | 'glow' | 'neon' | 'gradient' => {
    if (props.style === 'solid') return 'glow';
    if (props.style === 'outline') return 'default';
    return 'default';
  };

  const buttonContent = (
    <>
      {IconComponent && props.iconPosition === 'left' && (
        <IconComponent className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
      )}
      {props.text || 'Button'}
      {IconComponent && props.iconPosition !== 'left' && (
        <IconComponent className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (props.style === 'link') {
    return (
      <div className={cn('flex py-4', alignmentClasses[props.align || 'center'])}>
        <a
          href={mode === 'edit' ? '#' : (props.url || '#')}
          target={props.target || '_self'}
          onClick={(e) => mode === 'edit' && e.preventDefault()}
          className={cn(
            'inline-flex items-center gap-2 font-medium underline-offset-4 transition-all duration-300',
            'hover:underline group',
            sizeClasses[props.size || 'md']
          )}
          style={{ color: backgroundColor }} // Using bg color as text color for link
        >
          {buttonContent}
        </a>
      </div>
    );
  }

  if (props.style === 'outline' || props.style === 'ghost') {
    return (
      <div className={cn('flex py-4', alignmentClasses[props.align || 'center'])}>
        <button
          className={cn(
            'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-300',
            'hover:scale-105 active:scale-[0.98] group',
            sizeClasses[props.size || 'md'],
            props.fullWidth && 'w-full',
            props.style === 'outline' && 'border-2',
            props.style === 'ghost' && 'hover:bg-primary/10'
          )}
          style={{
            backgroundColor: 'transparent',
            color: backgroundColor,
            borderColor: props.style === 'outline' ? borderColor : undefined,
          }}
          onClick={(e) => {
            if (mode === 'edit') {
              e.preventDefault();
              return;
            }
            if (props.url && props.target === '_blank') {
              window.open(props.url, '_blank');
            } else if (props.url) {
              window.location.href = props.url;
            }
          }}
        >
          {buttonContent}
        </button>
      </div>
    );
  }

  return (
    <div className={cn('flex py-4', alignmentClasses[props.align || 'center'])}>
      <ShimmerButton
        variant={getVariant()}
        size={props.size || 'md'}
        className={cn(
          'font-medium group',
          props.fullWidth && 'w-full'
        )}
        backgroundColor={backgroundColor}
        textColor={textColor}
        onClick={(e) => {
          if (mode === 'edit') {
            e.preventDefault();
            return;
          }
          if (props.url && props.target === '_blank') {
            window.open(props.url, '_blank');
          } else if (props.url) {
            window.location.href = props.url;
          }
        }}
      >
        {buttonContent}
      </ShimmerButton>
    </div>
  );
};
