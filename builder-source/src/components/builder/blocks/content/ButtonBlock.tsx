import { StorefrontTheme } from '@/types/storefront';
import { ButtonBlockProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { ExternalLink, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import ShimmerButton from '@/components/builder/effects/ShimmerButton';

interface ButtonBlockComponentProps {
  content: Record<string, unknown>;
  theme: StorefrontTheme;
  isEditing?: boolean;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  Sparkles,
};

const ButtonBlock = ({ content, theme, isEditing }: ButtonBlockComponentProps) => {
  const props = content as unknown as ButtonBlockProps;
  
  const backgroundColor = props.backgroundColor || theme.colors.primary;
  const textColor = props.textColor || theme.colors.secondary;
  const borderColor = props.borderColor || theme.colors.primary;
  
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
      <div className={cn('flex py-4', alignmentClasses[props.alignment || 'center'])}>
        <a
          href={isEditing ? '#' : (props.url || '#')}
          target={props.target || '_self'}
          onClick={(e) => isEditing && e.preventDefault()}
          className={cn(
            'inline-flex items-center gap-2 font-medium underline-offset-4 transition-all duration-300',
            'hover:underline group',
            sizeClasses[props.size || 'md']
          )}
          style={{ color: `hsl(${backgroundColor})` }}
        >
          {buttonContent}
        </a>
      </div>
    );
  }

  if (props.style === 'outline' || props.style === 'ghost') {
    return (
      <div className={cn('flex py-4', alignmentClasses[props.alignment || 'center'])}>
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
            color: `hsl(${backgroundColor})`,
            borderColor: props.style === 'outline' ? `hsl(${borderColor})` : undefined,
            borderRadius: theme.radius,
          }}
          onClick={(e) => {
            if (isEditing) {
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
    <div className={cn('flex py-4', alignmentClasses[props.alignment || 'center'])}>
      <ShimmerButton
        variant={getVariant()}
        size={props.size || 'md'}
        className={cn(
          'font-medium group',
          props.fullWidth && 'w-full'
        )}
        backgroundColor={`hsl(${backgroundColor})`}
        textColor={`hsl(${textColor})`}
        style={{
          borderRadius: theme.radius,
        }}
        onClick={(e) => {
          if (isEditing) {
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

export default ButtonBlock;
