import { StorefrontTheme } from '@/types/storefront';
import { DividerBlockProps } from '@/types/builder';
import { cn } from '@/lib/utils';

interface DividerBlockComponentProps {
  content: Record<string, unknown>;
  theme: StorefrontTheme;
  isEditing?: boolean;
}

const DividerBlock = ({ content, theme }: DividerBlockComponentProps) => {
  const props = content as unknown as DividerBlockProps;
  
  const spacingClasses = {
    compact: 'py-6',
    standard: 'py-10',
    spacious: 'py-16',
  };
  
  const widthClasses = {
    full: 'w-full',
    half: 'w-1/2',
    quarter: 'w-1/4',
    custom: '',
  };
  
  const color = props.color || theme.colors.foreground;
  
  // For gradient style
  if (props.style === 'gradient') {
    const gradientFrom = props.gradientColors?.[0] || '262 83% 58%';
    const gradientTo = props.gradientColors?.[1] || '316 70% 52%';
    
    return (
      <div className={cn('flex justify-center relative', spacingClasses[props.spacing || 'standard'])}>
        <div 
          className={cn(
            'relative',
            widthClasses[props.width || 'full']
          )}
          style={{
            height: `${props.thickness || 2}px`,
            ...(props.width === 'custom' && props.customWidth ? { width: `${props.customWidth}px` } : {}),
          }}
        >
          {/* Animated gradient line */}
          <div 
            className="absolute inset-0 rounded-full"
            style={{
              background: `linear-gradient(90deg, hsl(${gradientFrom}), hsl(${gradientTo}), hsl(${gradientFrom}))`,
              backgroundSize: '200% 100%',
              animation: 'gradient-sweep 3s ease infinite',
            }}
          />
          
          {/* Glow effect */}
          <div 
            className="absolute inset-0 blur-sm opacity-50"
            style={{
              background: `linear-gradient(90deg, hsl(${gradientFrom}), hsl(${gradientTo}))`,
            }}
          />
        </div>
        
        <style>{`
          @keyframes gradient-sweep {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}</style>
      </div>
    );
  }
  
  // For dotted style
  if (props.style === 'dotted') {
    return (
      <div className={cn('flex justify-center items-center gap-2', spacingClasses[props.spacing || 'standard'])}>
        <div 
          className={cn(
            'flex justify-center items-center gap-3',
            widthClasses[props.width || 'full']
          )}
          style={{
            ...(props.width === 'custom' && props.customWidth ? { width: `${props.customWidth}px` } : {}),
          }}
        >
          {[...Array(Math.max(5, Math.floor((props.customWidth || 200) / 20)))].map((_, i) => (
            <div
              key={i}
              className="rounded-full animate-pulse"
              style={{
                width: `${(props.thickness || 1) * 4}px`,
                height: `${(props.thickness || 1) * 4}px`,
                backgroundColor: `hsl(${color} / 0.3)`,
                animationDelay: `${i * 100}ms`,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Default solid/dashed styles
  return (
    <div className={cn('flex justify-center', spacingClasses[props.spacing || 'standard'])}>
      <hr 
        className={cn(
          'transition-all duration-300',
          widthClasses[props.width || 'full']
        )}
        style={{
          height: `${props.thickness || 1}px`,
          borderStyle: props.style || 'solid',
          borderWidth: 0,
          borderTopWidth: `${props.thickness || 1}px`,
          borderColor: `hsl(${color} / 0.2)`,
          ...(props.width === 'custom' && props.customWidth ? { width: `${props.customWidth}px` } : {}),
        }}
      />
    </div>
  );
};

export default DividerBlock;
