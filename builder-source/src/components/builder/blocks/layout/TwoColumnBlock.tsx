import { StorefrontTheme } from '@/types/storefront';
import { TwoColumnBlockProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import GlassCard from '@/components/builder/effects/GlassCard';

interface TwoColumnBlockComponentProps {
  content: Record<string, unknown>;
  theme: StorefrontTheme;
  isEditing?: boolean;
}

const TwoColumnBlock = ({ content, theme, isEditing }: TwoColumnBlockComponentProps) => {
  const props = content as unknown as TwoColumnBlockProps;
  
  const ratioClasses: Record<string, [string, string]> = {
    '50-50': ['flex-1', 'flex-1'],
    '60-40': ['w-3/5', 'w-2/5'],
    '70-30': ['w-[70%]', 'w-[30%]'],
    '40-60': ['w-2/5', 'w-3/5'],
    '30-70': ['w-[30%]', 'w-[70%]'],
  };
  
  const gapClasses = {
    none: 'gap-0',
    small: 'gap-4',
    medium: 'gap-8',
    large: 'gap-12',
  };
  
  const paddingClasses = {
    none: 'py-0',
    compact: 'py-10 px-6',
    standard: 'py-20 px-10',
    spacious: 'py-28 px-14',
  };
  
  const verticalAlignClasses = {
    top: 'items-start',
    center: 'items-center',
    bottom: 'items-end',
  };
  
  const [leftClass, rightClass] = ratioClasses[props.ratio || '50-50'];

  const renderColumnContent = (columnContent: { type: string; content: string }, columnIndex: number) => {
    if (!columnContent?.content) {
      return (
        <div 
          className={cn(
            'h-40 flex items-center justify-center rounded-xl border-2 border-dashed',
            'bg-gradient-to-br from-muted/50 to-muted/30',
            'border-muted-foreground/20'
          )}
        >
          <p className="text-sm text-muted-foreground">Add content here</p>
        </div>
      );
    }
    
    if (columnContent.type === 'image') {
      return (
        <div 
          className="overflow-hidden group animate-fade-up"
          style={{ 
            borderRadius: theme.radius,
            animationDelay: `${columnIndex * 150}ms`,
          }}
        >
          <img 
            src={columnContent.content} 
            alt="Column content" 
            className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
          />
          {/* Gradient overlay on hover */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, hsl(262 83% 58% / 0.1), transparent)',
            }}
          />
        </div>
      );
    }
    
    return (
      <div 
        className="prose max-w-none animate-fade-up"
        style={{ 
          color: `hsl(${theme.colors.foreground})`,
          animationDelay: `${columnIndex * 150}ms`,
        }}
        dangerouslySetInnerHTML={{ __html: columnContent.content }}
      />
    );
  };

  return (
    <section
      className={cn(
        'relative overflow-hidden',
        paddingClasses[props.padding || 'standard']
      )}
      style={{ 
        backgroundColor: props.backgroundColor ? `hsl(${props.backgroundColor})` : undefined,
        borderRadius: theme.radius,
      }}
    >
      {/* Background decoration */}
      {props.backgroundColor && (
        <div 
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at center, hsl(262 83% 58% / 0.1), transparent 70%)',
          }}
        />
      )}
      
      <div 
        className={cn(
          'flex flex-col md:flex-row relative z-10',
          gapClasses[props.gap || 'medium'],
          verticalAlignClasses[props.verticalAlign || 'center'],
          props.reverseMobile && 'flex-col-reverse'
        )}
      >
        <div className={cn('w-full', `md:${leftClass}`)}>
          {renderColumnContent(props.leftContent || { type: 'text', content: '' }, 0)}
        </div>
        
        {/* Gradient divider between columns */}
        <div 
          className="hidden md:block w-px self-stretch opacity-20"
          style={{
            background: 'linear-gradient(180deg, transparent, hsl(262 83% 58%), transparent)',
          }}
        />
        
        <div className={cn('w-full', `md:${rightClass}`)}>
          {renderColumnContent(props.rightContent || { type: 'text', content: '' }, 1)}
        </div>
      </div>
    </section>
  );
};

export default TwoColumnBlock;
