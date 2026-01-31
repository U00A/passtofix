import { StorefrontTheme } from '@/types/storefront';
import { SpacerBlockProps } from '@/types/builder';
import { cn } from '@/lib/utils';

interface SpacerBlockComponentProps {
  content: Record<string, unknown>;
  theme: StorefrontTheme;
  isEditing?: boolean;
}

const SpacerBlock = ({ content, theme, isEditing }: SpacerBlockComponentProps) => {
  const props = content as unknown as SpacerBlockProps;
  
  const height = props.height || 64;

  return (
    <div 
      className={cn(
        'relative',
        isEditing && 'bg-gradient-to-r from-violet-500/5 via-muted/30 to-fuchsia-500/5 border border-dashed border-muted-foreground/20'
      )}
      style={{ 
        height: `${height}px`,
        borderRadius: theme.radius,
      }}
    >
      {props.showDivider && (
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center">
          <hr 
            className={cn(
              props.dividerWidth === 'full' && 'w-full',
              props.dividerWidth === 'half' && 'w-1/2',
              props.dividerWidth === 'quarter' && 'w-1/4',
              !props.dividerWidth && 'w-full'
            )}
            style={{ 
              borderColor: props.dividerColor 
                ? `hsl(${props.dividerColor})` 
                : `hsl(${theme.colors.foreground} / 0.1)`,
              borderWidth: '1px',
              borderStyle: 'solid',
            }}
          />
        </div>
      )}
      
      {isEditing && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: 'linear-gradient(135deg, hsl(262 83% 58% / 0.1), hsl(316 70% 52% / 0.1))',
              color: 'hsl(var(--muted-foreground))',
            }}
          >
            {height}px
          </div>
        </div>
      )}
    </div>
  );
};

export default SpacerBlock;
