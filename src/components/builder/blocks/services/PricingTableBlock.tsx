import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { Check, Star, Sparkles } from 'lucide-react';
import GlassCard from '@/components/builder/effects/GlassCard';
import GradientBorder from '@/components/builder/effects/GradientBorder';
import ShimmerButton from '@/components/builder/effects/ShimmerButton';
import SpotlightWrapper from '@/components/builder/effects/SpotlightWrapper';

interface PricingPlan {
  id: string;
  name: string;
  description?: string;
  price: string;
  period?: string;
  features: string[];
  buttonText: string;
  highlighted?: boolean;
  badge?: string;
}

interface PricingTableBlockProps extends BaseBlockProps {
  title?: string;
  subtitle?: string;
  columns?: 2 | 3 | 4;
  plans?: PricingPlan[];
  backgroundColor?: string;
  cardBackgroundColor?: string;
  highlightColor?: string;
}

interface PlanContentProps {
  plan: PricingPlan;
  highlightColor: string;
  isHighlighted: boolean;
  mode?: 'edit' | 'preview';
}

const PlanContent = ({ plan, highlightColor, isHighlighted, mode }: PlanContentProps) => (
  <>
    <div className="text-center mb-8">
      <h3 
        className="font-bold text-xl mb-2"
        style={{ color: 'hsl(var(--foreground))' }}
      >
        {plan.name}
      </h3>
      
      {plan.description && (
        <p 
          className="text-sm opacity-70"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          {plan.description}
        </p>
      )}
    </div>
    
    <div className="text-center mb-8">
      <div className="flex items-baseline justify-center gap-1">
        <span 
          className={cn(
            'font-bold',
            isHighlighted ? 'text-5xl bg-clip-text text-transparent' : 'text-4xl'
          )}
          style={{ 
            color: isHighlighted ? undefined : 'hsl(var(--foreground))',
            backgroundImage: isHighlighted ? `linear-gradient(135deg, hsl(262 83% 58%), hsl(316 70% 52%))` : undefined,
          }}
        >
          {plan.price}
        </span>
        {plan.period && (
          <span 
            className="text-sm opacity-60 ml-1"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            {plan.period}
          </span>
        )}
      </div>
    </div>
    
    <ul className="space-y-4 mb-8 flex-1">
      {plan.features.map((feature, featureIndex) => (
        <li 
          key={featureIndex}
          className="flex items-start gap-3 text-sm"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          <div 
            className="p-1 rounded-full shrink-0"
            style={{
              background: `${highlightColor}1A`, // /0.1
            }}
          >
            <Check 
              className="h-3 w-3"
              style={{ color: highlightColor }}
            />
          </div>
          {feature}
        </li>
      ))}
    </ul>
    
    <ShimmerButton
      variant={isHighlighted ? 'glow' : 'default'}
      size="lg"
      className="w-full"
      backgroundColor={
        isHighlighted 
          ? undefined
          : 'hsl(var(--primary))'
      }
      textColor={'hsl(var(--secondary))'}
      style={{
        background: isHighlighted 
          ? `linear-gradient(135deg, hsl(262 83% 58%), hsl(316 70% 52%))` 
          : undefined,
      }}
      onClick={(e) => mode === 'edit' && e.preventDefault()}
    >
      {plan.buttonText}
    </ShimmerButton>
  </>
);

export const PricingTableBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: PricingTableBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  const backgroundColor = props.backgroundColor || 'hsl(var(--background))';
  const highlightColor = props.highlightColor || 'hsl(var(--primary))';
  
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <section
      className="py-20 px-8 relative overflow-hidden"
      style={{ 
        backgroundColor: backgroundColor,
      }}
    >
      {/* Background gradient */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background: 'radial-gradient(ellipse at top, hsl(262 83% 58% / 0.2), transparent 60%)',
        }}
      />

      {props.title && (
        <h2 
          className="text-3xl md:text-4xl font-bold text-center mb-4 animate-fade-up"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          {props.title}
        </h2>
      )}
      
      {props.subtitle && (
        <p 
          className="text-center text-lg mb-14 opacity-80 animate-fade-up"
          style={{ 
            color: 'hsl(var(--foreground))',
            animationDelay: '100ms',
          }}
        >
          {props.subtitle}
        </p>
      )}
      
      <div className={cn('grid gap-8 max-w-6xl mx-auto relative z-10', gridCols[props.columns || 3])}>
        {props.plans?.map((plan, index) => {
          const PlanCard = plan.highlighted ? (
            <GradientBorder
              key={plan.id}
              borderWidth={2}
              animated
              borderRadius="1rem"
              className="animate-fade-up h-full"
              style={{ animationDelay: `${index * 100 + 200}ms` }}
            >
              <GlassCard
                className="p-8 flex flex-col h-full"
                intensity="medium"
                glow
                glowColor={`hsl(262 83% 58% / 0.2)`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div
                      className="px-4 py-1.5 text-xs font-bold rounded-full flex items-center gap-1.5 animate-pulse"
                      style={{
                        background: `linear-gradient(135deg, hsl(262 83% 58%), hsl(316 70% 52%))`,
                        color: 'white',
                      }}
                    >
                      <Sparkles className="w-3 h-3" />
                      {plan.badge}
                    </div>
                  </div>
                )}
                
                <PlanContent plan={plan} highlightColor={highlightColor} isHighlighted={true} mode={mode} />
              </GlassCard>
            </GradientBorder>
          ) : (
            <SpotlightWrapper
              key={plan.id}
              className="animate-fade-up h-full"
              spotlightColor={`${highlightColor}1A`} // /0.1
              spotlightSize={300}
              style={{ animationDelay: `${index * 100 + 200}ms` }}
            >
              <GlassCard
                className="p-8 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300"
                intensity="light"
              >
                <PlanContent plan={plan} highlightColor={highlightColor} isHighlighted={false} mode={mode} />
              </GlassCard>
            </SpotlightWrapper>
          );

          return PlanCard;
        })}
      </div>
    </section>
  );
};
