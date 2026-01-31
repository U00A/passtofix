import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { Button } from '@/components/ui/button';
import { Clock, ExternalLink, Wrench } from 'lucide-react';
import SpotlightWrapper from '@/components/builder/effects/SpotlightWrapper';
import GlassCard from '@/components/builder/effects/GlassCard';

interface ServiceItem {
  id: string;
  name: string;
  description?: string;
  price?: string;
  duration?: string;
  image?: string;
}

interface ServiceListBlockProps extends BaseBlockProps {
  title?: string;
  subtitle?: string;
  layout?: 'grid' | 'list';
  columns?: 2 | 3 | 4;
  showPrices?: boolean;
  showDuration?: boolean;
  showBookingButton?: boolean;
  bookingButtonText?: string;
  bookingUrl?: string;
  services?: ServiceItem[];
  backgroundColor?: string;
  cardBackgroundColor?: string;
}

export const ServiceListBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: ServiceListBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  const backgroundColor = props.backgroundColor || 'hsl(var(--background))';
  
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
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
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          background: 'var(--gradient-mesh)',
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
      
      <div className={cn(
        'relative z-10',
        props.layout === 'grid' 
          ? `grid gap-6 ${gridCols[props.columns || 3]}`
          : 'flex flex-col gap-4 max-w-3xl mx-auto'
      )}>
        {props.services?.map((service, index) => (
          <SpotlightWrapper
            key={service.id}
            className="animate-fade-up"
            spotlightColor={'hsl(var(--primary) / 0.15)'}
            spotlightSize={props.layout === 'list' ? 400 : 250}
            style={{ animationDelay: `${index * 100 + 200}ms` }}
          >
            <GlassCard
              className={cn(
                'p-6 transition-all duration-300 hover:-translate-y-1',
                props.layout === 'list' && 'flex items-center gap-6'
              )}
              intensity="medium"
              glow
              glowColor={'hsl(var(--primary) / 0.1)'}
            >
              {/* Service Image */}
              {service.image ? (
                <div 
                  className={cn(
                    'relative overflow-hidden rounded-lg',
                    props.layout === 'list' ? 'w-24 h-24 shrink-0' : 'h-40 mb-4'
                  )}
                >
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  {/* Gradient overlay */}
                  <div 
                    className="absolute inset-0 opacity-30"
                    style={{
                      background: 'linear-gradient(135deg, hsl(262 83% 58% / 0.2), transparent)',
                    }}
                  />
                </div>
              ) : (
                <div 
                  className={cn(
                    'flex items-center justify-center bg-primary/10',
                    props.layout === 'grid' ? 'w-full h-40 mb-4 rounded-lg' : 'w-24 h-24 rounded-lg shrink-0'
                  )}
                >
                  <Wrench className="h-8 w-8" style={{ color: 'hsl(var(--primary))' }} />
                </div>
              )}
              
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 
                    className="font-semibold text-lg"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    {service.name}
                  </h3>
                  
                  {props.showPrices && service.price && (
                    <span 
                      className="font-bold text-lg shrink-0 bg-clip-text text-transparent"
                      style={{
                        backgroundImage: 'linear-gradient(135deg, hsl(var(--primary)), hsl(262 83% 58%))',
                      }}
                    >
                      {service.price}
                    </span>
                  )}
                </div>
                
                {service.description && (
                  <p 
                    className="text-sm opacity-70 mb-3"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    {service.description}
                  </p>
                )}
                
                <div className="flex items-center justify-between gap-4">
                  {props.showDuration && service.duration && (
                    <div 
                      className="flex items-center gap-2 text-sm opacity-60"
                      style={{ color: 'hsl(var(--foreground))' }}
                    >
                      <Clock className="w-4 h-4" />
                      {service.duration}
                    </div>
                  )}
                  
                  {props.showBookingButton && (
                    <Button
                      size="sm"
                      className="ml-auto group transition-all duration-300 hover:scale-105"
                      style={{
                        background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(262 83% 58%))',
                        color: 'hsl(var(--secondary))',
                      }}
                      onClick={(e) => mode === 'edit' && e.preventDefault()}
                      asChild={mode !== 'edit'}
                    >
                      {mode === 'edit' ? (
                        <span className="flex items-center gap-2">
                          {props.bookingButtonText || 'Book Now'}
                          <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      ) : (
                        <a 
                          href={props.bookingUrl || '#'} 
                          className="flex items-center gap-2"
                        >
                          {props.bookingButtonText || 'Book Now'}
                          <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                        </a>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </GlassCard>
          </SpotlightWrapper>
        ))}
      </div>
    </section>
  );
};
