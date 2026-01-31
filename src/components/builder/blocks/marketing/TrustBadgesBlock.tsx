import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { Shield, Truck, RotateCcw, Headphones, CreditCard, Lock, Award, CheckCircle } from 'lucide-react';
import SpotlightWrapper from '@/components/builder/effects/SpotlightWrapper';

interface TrustBadgeItem {
  id: string;
  icon: string;
  text: string;
}

interface TrustBadgesBlockProps extends BaseBlockProps {
  title?: string;
  backgroundColor?: string;
  iconColor?: string;
  textColor?: string;
  iconSize?: 'sm' | 'md' | 'lg';
  layout?: 'row' | 'grid';
  columns?: 3 | 4 | 5 | 6;
  badges?: TrustBadgeItem[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string, style?: React.CSSProperties }>> = {
  Shield, Truck, RotateCcw, Headphones, CreditCard, Lock, Award, CheckCircle
};

export const TrustBadgesBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: TrustBadgesBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  const backgroundColor = props.backgroundColor || 'hsl(var(--background))';
  const iconColor = props.iconColor || 'hsl(var(--primary))';
  const textColor = props.textColor || 'hsl(var(--foreground))';
  
  const iconSizes = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-10 w-10',
  };
  
  const gridCols = {
    3: 'grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-5',
    6: 'grid-cols-3 sm:grid-cols-6',
  };

  return (
    <section
      className="py-12 px-8 relative overflow-hidden"
      style={{ 
        backgroundColor: backgroundColor,
      }}
    >
      {props.title && (
        <h3 
          className="text-center text-lg font-semibold mb-8 animate-fade-up"
          style={{ color: textColor }}
        >
          {props.title}
        </h3>
      )}
      
      <div className={cn(
        props.layout === 'row' 
          ? 'flex flex-wrap justify-center gap-8 md:gap-14' 
          : `grid gap-8 ${gridCols[props.columns || 4]}`
      )}>
        {props.badges?.map((badge, index) => {
          const IconComponent = iconMap[badge.icon] || Shield;
          return (
            <SpotlightWrapper
              key={badge.id}
              className={cn(
                'flex flex-col items-center text-center gap-3 p-4 rounded-xl transition-all duration-300',
                'hover:-translate-y-1 hover:shadow-lg animate-fade-up'
              )}
              spotlightColor={`${iconColor}26`} // approx /0.15
              spotlightSize={200}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Animated icon container */}
              <div 
                className="relative p-4 rounded-full transition-all duration-300 group-hover:scale-110"
                style={{ 
                  background: `linear-gradient(135deg, ${iconColor}1A, ${iconColor}0D)`, // /0.1, /0.05
                }}
              >
                {/* Glow ring */}
                <div 
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"
                  style={{
                    background: `${iconColor}4D`, // /0.3
                  }}
                />
                
                {/* Icon with gradient */}
                <IconComponent 
                  className={cn(
                    iconSizes[props.iconSize || 'md'],
                    'relative z-10 transition-transform duration-300 hover:scale-110'
                  )}
                  style={{ color: iconColor }}
                />
              </div>
              
              {/* Text with subtle animation */}
              <span 
                className="text-sm font-medium transition-colors duration-300"
                style={{ color: textColor }}
              >
                {badge.text}
              </span>
            </SpotlightWrapper>
          );
        })}
      </div>
    </section>
  );
};
