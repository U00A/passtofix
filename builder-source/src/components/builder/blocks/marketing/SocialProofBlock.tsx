import { StorefrontTheme } from '@/types/storefront';
import { SocialProofBlockProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import AnimatedCounter from '@/components/builder/effects/AnimatedCounter';
import GlassCard from '@/components/builder/effects/GlassCard';

interface SocialProofBlockComponentProps {
  content: Record<string, unknown>;
  theme: StorefrontTheme;
  isEditing?: boolean;
}

const SocialProofBlock = ({ content, theme }: SocialProofBlockComponentProps) => {
  const props = content as unknown as SocialProofBlockProps;
  
  const backgroundColor = props.backgroundColor || theme.colors.background;
  const valueColor = props.valueColor || theme.colors.primary;
  const labelColor = props.labelColor || theme.colors.foreground;
  
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4',
  };

  const parseValue = (value: string): number => {
    const cleaned = value.replace(/[^0-9.]/g, '');
    return parseFloat(cleaned) || 0;
  };

  return (
    <section
      className="py-16 px-8 relative overflow-hidden"
      style={{ 
        backgroundColor: `hsl(${backgroundColor})`,
        borderRadius: theme.radius,
      }}
    >
      {/* Subtle gradient background */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(262 83% 58% / 0.2), transparent 70%)',
        }}
      />

      {props.title && (
        <h3 
          className="text-center text-2xl font-bold mb-12 animate-fade-up"
          style={{ color: `hsl(${labelColor})` }}
        >
          {props.title}
        </h3>
      )}
      
      <div className={cn(
        props.layout === 'row' 
          ? 'flex flex-wrap justify-center gap-12 md:gap-20' 
          : `grid gap-10 ${gridCols[props.columns || 4]}`
      )}>
        {props.stats?.map((stat, index) => (
          <GlassCard
            key={stat.id}
            className="text-center p-6 animate-fade-up hover:-translate-y-1 transition-transform duration-300"
            intensity="light"
            glow
            glowColor={`hsl(${valueColor} / 0.1)`}
            style={{
              animationDelay: `${index * 150}ms`,
            }}
          >
            <div className="flex items-baseline justify-center gap-1">
              {stat.prefix && (
                <span 
                  className="text-3xl md:text-4xl font-bold"
                  style={{ color: `hsl(${valueColor})` }}
                >
                  {stat.prefix}
                </span>
              )}
              
              <AnimatedCounter
                value={parseValue(stat.value)}
                duration={2000}
                className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, hsl(${valueColor}), hsl(262 83% 58%))`,
                }}
                animate={props.animateNumbers !== false}
              />
              
              {stat.suffix && (
                <span 
                  className="text-3xl md:text-4xl font-bold"
                  style={{ color: `hsl(${valueColor})` }}
                >
                  {stat.suffix}
                </span>
              )}
            </div>
            
            <p 
              className="mt-3 text-base font-medium opacity-80"
              style={{ color: `hsl(${labelColor})` }}
            >
              {stat.label}
            </p>
            
            {/* Animated underline */}
            <div 
              className="mt-4 h-1 w-16 mx-auto rounded-full"
              style={{
                background: `linear-gradient(90deg, transparent, hsl(${valueColor}), transparent)`,
              }}
            />
          </GlassCard>
        ))}
      </div>
    </section>
  );
};

export default SocialProofBlock;
