import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import AnimatedCounter from '@/components/builder/effects/AnimatedCounter';
import GlassCard from '@/components/builder/effects/GlassCard';

interface SocialProofItem {
  id: string;
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
}

interface SocialProofBlockProps extends BaseBlockProps {
  title?: string;
  backgroundColor?: string;
  valueColor?: string;
  labelColor?: string;
  layout?: 'row' | 'grid';
  columns?: 2 | 3 | 4;
  stats?: SocialProofItem[];
  animateNumbers?: boolean;
}

export const SocialProofBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: SocialProofBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  const backgroundColor = props.backgroundColor || 'hsl(var(--background))';
  const valueColor = props.valueColor || 'hsl(var(--primary))';
  const labelColor = props.labelColor || 'hsl(var(--foreground))';
  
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
        backgroundColor: backgroundColor,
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
          style={{ color: labelColor }}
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
            glowColor={`${valueColor}1A`} // approx /0.1
            style={{
              animationDelay: `${index * 150}ms`,
            }}
          >
            <div className="flex items-baseline justify-center gap-1">
              {stat.prefix && (
                <span 
                  className="text-3xl md:text-4xl font-bold"
                  style={{ color: valueColor }}
                >
                  {stat.prefix}
                </span>
              )}
              
              <AnimatedCounter
                value={parseValue(stat.value)}
                duration={2000}
                className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${valueColor}, hsl(262 83% 58%))`,
                }}
                animate={props.animateNumbers !== false}
              />
              
              {stat.suffix && (
                <span 
                  className="text-3xl md:text-4xl font-bold"
                  style={{ color: valueColor }}
                >
                  {stat.suffix}
                </span>
              )}
            </div>
            
            <p 
              className="mt-3 text-base font-medium opacity-80"
              style={{ color: labelColor }}
            >
              {stat.label}
            </p>
            
            {/* Animated underline */}
            <div 
              className="mt-4 h-1 w-16 mx-auto rounded-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${valueColor}, transparent)`,
              }}
            />
          </GlassCard>
        ))}
      </div>
    </section>
  );
};
