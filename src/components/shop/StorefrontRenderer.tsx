import { 
  StorefrontConfig, 
  StorefrontSection, 
  HeroBannerProps, 
  ProductGridProps, 
  TestimonialsProps, 
  FeatureCardsProps,
  ContentBlockProps
} from '@/types/storefront';
import { cn } from '@/lib/utils';
import { Truck, Shield, RotateCcw, Star, Heart, Zap, Clock, Gift, Award, CheckCircle, ThumbsUp, Headphones, CreditCard, Package, Quote, User } from 'lucide-react';
import BlockRenderer, { hasCustomBlockComponent } from '@/components/builder/BlockRenderer';

// Icon mapping for feature cards
type IconComponent = React.ComponentType<{ className?: string; style?: React.CSSProperties }>;

const iconMap: Record<string, IconComponent> = {
  Truck, Shield, RotateCcw, Star, Heart, Zap, Clock, Gift, Award, CheckCircle, ThumbsUp, Headphones, CreditCard, Package
};

interface StorefrontRendererProps {
  config: StorefrontConfig;
}

const StorefrontRenderer = ({ config }: StorefrontRendererProps) => {
  const { theme, sections } = config;

  if (!sections || sections.length === 0) {
    return null; 
  }

  const getFontFamily = () => {
    switch (theme.typography.fontFamily) {
      case 'inter': return 'font-sans';
      case 'playfair': return 'font-serif';
      case 'roboto-mono': return 'font-mono';
      default: return 'font-sans';
    }
  };

  const getScaleClasses = () => {
    switch (theme.typography.scale) {
      case 'compact':
        return { title: 'text-3xl md:text-4xl', subtitle: 'text-base', section: 'text-2xl md:text-3xl', body: 'text-sm' };
      case 'spacious':
        return { title: 'text-5xl md:text-7xl', subtitle: 'text-xl', section: 'text-4xl md:text-5xl', body: 'text-lg' };
      default:
        return { title: 'text-4xl md:text-5xl', subtitle: 'text-lg', section: 'text-3xl md:text-4xl', body: 'text-base' };
    }
  };

  const getCardStyleClasses = (style?: 'minimal' | 'bordered' | 'shadow') => {
    switch (style) {
      case 'bordered': return 'border border-current/10';
      case 'shadow': return 'shadow-lg';
      default: return '';
    }
  };

  const scale = getScaleClasses();

  const renderSection = (section: StorefrontSection) => {
    // Check if this section type has a custom block component
    if (hasCustomBlockComponent(section.type)) {
      return (
        <BlockRenderer
          key={section.id}
          block={section}
          theme={theme}
          isEditing={false}
        />
      );
    }
    
    // Legacy block rendering for existing section types
    switch (section.type) {
      case 'hero-banner': {
        const props = section.props as HeroBannerProps;
        const heightClasses = {
          compact: 'min-h-[300px]',
          standard: 'min-h-[500px]',
          fullscreen: 'min-h-screen',
        };
        const alignmentClasses = {
          left: 'items-start text-left',
          center: 'items-center text-center',
          right: 'items-end text-right',
        };
        const paddingClasses = {
          compact: 'py-8',
          standard: 'py-16',
          spacious: 'py-24',
        };

        const textColor = props.textColor || theme.colors.foreground;
        const ctaButtonColor = props.ctaButtonColor || theme.colors.primary;
        const ctaTextColor = props.ctaTextColor || theme.colors.secondary;
        const showCta = props.showCta !== false;

        return (
          <section
            key={section.id}
            className={cn(
              'relative flex flex-col justify-center px-8 md:px-16',
              heightClasses[props.height],
              alignmentClasses[props.alignment],
              paddingClasses[props.padding || 'standard'],
              getFontFamily()
            )}
            style={{
              backgroundColor: props.backgroundImage ? undefined : `hsl(${props.backgroundColor})`,
              borderRadius: theme.radius,
            }}
          >
            {props.backgroundImage && (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${props.backgroundImage})`,
                  borderRadius: theme.radius,
                }}
              />
            )}
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: `hsl(${props.backgroundColor})`,
                opacity: props.overlayOpacity,
                borderRadius: theme.radius,
              }}
            />
            <div className={cn('relative z-10 max-w-3xl', props.alignment === 'center' && 'mx-auto')}>
              <h1
                className={cn('font-bold mb-4', scale.title)}
                style={{ color: `hsl(${textColor})` }}
              >
                {props.title || 'Your Headline Here'}
              </h1>
              <p
                className={cn('mb-8 opacity-90', scale.subtitle)}
                style={{ color: `hsl(${textColor})` }}
              >
                {props.subtitle || 'Add a compelling subtitle'}
              </p>
              {showCta && props.ctaText && (
                <button
                  className={cn('font-medium transition-transform hover:scale-105 px-6 py-3')}
                  style={{
                    backgroundColor: `hsl(${ctaButtonColor})`,
                    color: `hsl(${ctaTextColor})`,
                    borderRadius: theme.radius,
                  }}
                >
                  {props.ctaText}
                </button>
              )}
            </div>
          </section>
        );
      }

      case 'product-grid': {
        const props = section.props as ProductGridProps;
        const gridCols = {
          2: 'grid-cols-1 sm:grid-cols-2',
          3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
          4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
        };
        const gapClasses = {
          tight: 'gap-3',
          normal: 'gap-6',
          spacious: 'gap-10',
        };
        const aspectRatioClasses = {
          square: 'aspect-square',
          portrait: 'aspect-[3/4]',
          landscape: 'aspect-[4/3]',
        };

        const backgroundColor = props.backgroundColor || theme.colors.background;
        const cardBackgroundColor = props.cardBackgroundColor || theme.colors.secondary;
        const priceColor = props.priceColor || theme.colors.primary;
        const showPrices = props.showPrices !== false;

        return (
          <section 
            key={section.id}
            className={cn('py-16 px-8 md:px-16', getFontFamily())}
            style={{ backgroundColor: `hsl(${backgroundColor})` }}
          >
            <div className="text-center mb-12">
              <h2 className={cn('font-bold mb-4', scale.section)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.title}
              </h2>
              <p className={cn('opacity-70', scale.body)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.subtitle}
              </p>
            </div>
            <div className={cn('grid', gridCols[props.columns], gapClasses[props.gap || 'normal'])}>
              {props.products?.map((product) => {
                const CardContent = (
                  <div
                    className={cn('group overflow-hidden h-full flex flex-col', getCardStyleClasses(props.cardStyle))}
                    style={{ borderRadius: theme.radius, backgroundColor: `hsl(${cardBackgroundColor})` }}
                  >
                  <div className={cn('bg-muted overflow-hidden', aspectRatioClasses[props.imageRatio || 'square'])}>
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: `hsl(${theme.colors.accent})` }}>
                        <Package className="h-12 w-12 opacity-30" style={{ color: `hsl(${theme.colors.foreground})` }} />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium" style={{ color: `hsl(${theme.colors.foreground})` }}>{product.name}</h3>
                    {showPrices && (
                      <p className="font-bold mt-1" style={{ color: `hsl(${priceColor})` }}>{product.price}</p>
                    )}
                  </div>
                  </div>
                );
                return product.link ? (
                  <a key={product.id} href={product.link} className="block h-full transition-transform hover:-translate-y-1">
                    {CardContent}
                  </a>
                ) : (
                  <div key={product.id} className="h-full">
                    {CardContent}
                  </div>
                );
              })}
            </div>
          </section>
        );
      }

      case 'testimonials': {
        const props = section.props as TestimonialsProps;
        const backgroundColor = props.backgroundColor || theme.colors.secondary;
        const cardBackgroundColor = props.cardBackgroundColor || theme.colors.background;
        const quoteIconColor = props.quoteIconColor || theme.colors.primary;
        const showQuoteIcons = props.showQuoteIcons !== false;
        const showAvatars = props.showAvatars !== false;
        const columns = props.columns || 3;

        const gridCols = {
          2: 'grid-cols-1 md:grid-cols-2',
          3: 'grid-cols-1 md:grid-cols-3',
          4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
        };

        return (
          <section 
            key={section.id}
            className={cn('py-16 px-8 md:px-16', getFontFamily())} 
            style={{ backgroundColor: `hsl(${backgroundColor})` }}
          >
            <div className="text-center mb-12">
              <h2 className={cn('font-bold mb-4', scale.section)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.title}
              </h2>
              <p className={cn('opacity-70', scale.body)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.subtitle}
              </p>
            </div>
            <div className={cn('grid gap-6', props.layout === 'grid' ? gridCols[columns] : 'grid-cols-1')}>
              {props.testimonials?.filter(Boolean).map((testimonial) => (
                <div
                  key={testimonial.id}
                  className={cn('p-6', getCardStyleClasses(props.cardStyle))}
                  style={{ borderRadius: theme.radius, backgroundColor: `hsl(${cardBackgroundColor})` }}
                >
                  {showQuoteIcons && (
                    <Quote className="h-8 w-8 mb-4 opacity-30" style={{ color: `hsl(${quoteIconColor})` }} />
                  )}
                  <p className={cn('mb-4 italic', scale.body)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                    &quot;{testimonial.quote}&quot;
                  </p>
                  <div className="flex items-center gap-3">
                    {showAvatars && (
                      testimonial.avatar ? (
                        <img src={testimonial.avatar} alt={testimonial.author} className="w-10 h-10 rounded-full object-cover" />
                      ) : (
                        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `hsl(${theme.colors.accent})` }}>
                          <User className="h-5 w-5" style={{ color: `hsl(${theme.colors.foreground})` }} />
                        </div>
                      )
                    )}
                    <div>
                      <p className="font-medium text-sm" style={{ color: `hsl(${theme.colors.foreground})` }}>{testimonial.author}</p>
                      <p className="text-xs opacity-70" style={{ color: `hsl(${theme.colors.foreground})` }}>{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      }

      case 'feature-cards': {
        const props = section.props as FeatureCardsProps;
        const gridCols = {
          2: 'grid-cols-1 sm:grid-cols-2',
          3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
          4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
        };

        const backgroundColor = props.backgroundColor || theme.colors.background;
        const cardBackgroundColor = props.cardBackgroundColor || theme.colors.secondary;
        const iconColor = props.iconColor || theme.colors.primary;
        const iconBackgroundColor = props.iconBackgroundColor || theme.colors.primary;
        const showIcons = props.showIcons !== false;
        const textAlignment = props.textAlignment || 'center';

        return (
          <section 
            key={section.id}
            className={cn('py-16 px-8 md:px-16', getFontFamily())}
            style={{ backgroundColor: `hsl(${backgroundColor})` }}
          >
            <div className="text-center mb-12">
              <h2 className={cn('font-bold mb-4', scale.section)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.title}
              </h2>
              <p className={cn('opacity-70', scale.body)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.subtitle}
              </p>
            </div>
            <div className={cn('grid gap-6', gridCols[props.columns])}>
              {props.features?.map((feature) => {
                const IconComponent = iconMap[feature.icon] || Star;
                return (
                  <div
                    key={feature.id}
                    className={cn('p-6', textAlignment === 'center' ? 'text-center' : 'text-left', getCardStyleClasses(props.cardStyle))}
                    style={{ borderRadius: theme.radius, backgroundColor: `hsl(${cardBackgroundColor})` }}
                  >
                    {showIcons && (
                      <div
                        className={cn('w-14 h-14 rounded-full flex items-center justify-center mb-4', textAlignment === 'center' && 'mx-auto')}
                        style={{ backgroundColor: `hsl(${iconBackgroundColor} / 0.1)` }}
                      >
                        <IconComponent className="h-7 w-7" style={{ color: `hsl(${iconColor})` }} />
                      </div>
                    )}
                    <h3 className="font-semibold mb-2" style={{ color: `hsl(${theme.colors.foreground})` }}>{feature.title}</h3>
                    <p className={cn('opacity-70', scale.body)} style={{ color: `hsl(${theme.colors.foreground})` }}>{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </section>
        );
      }

      case 'content-block': {
        const props = section.props as ContentBlockProps;
        const maxWidthClass = {
          narrow: 'max-w-2xl',
          medium: 'max-w-4xl',
          full: 'max-w-full',
        };
        const paddingClasses = {
          compact: 'py-8',
          standard: 'py-16',
          spacious: 'py-24',
        };
        const textAlignmentClasses = {
          left: 'text-left',
          center: 'text-center',
          right: 'text-right',
        };

        const backgroundColor = props.backgroundColor || theme.colors.background;
        const textColor = props.textColor || theme.colors.foreground;

        return (
          <section 
            key={section.id}
            className={cn('px-8 md:px-16', paddingClasses[props.padding || 'standard'], getFontFamily())}
            style={{ backgroundColor: `hsl(${backgroundColor})` }}
          >
            <div className={cn('mx-auto', maxWidthClass[props.maxWidth], textAlignmentClasses[props.textAlignment || 'left'])}>
              {props.title && (
                <h2
                  className={cn('font-bold mb-8', scale.section)}
                  style={{ color: `hsl(${textColor})` }}
                >
                  {props.title}
                </h2>
              )}
              <div
                className={cn('prose max-w-none', scale.body)}
                style={{ color: `hsl(${textColor})` }}
                dangerouslySetInnerHTML={{ __html: props.content }}
              />
            </div>
          </section>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div 
      className={cn('min-h-screen transition-colors duration-300')}
      style={{ backgroundColor: `hsl(${theme.colors.background})` }}
    >
      {/* Store Header */}
      <header 
        className="py-6 px-8 md:px-16 flex items-center justify-between border-b"
        style={{ 
          backgroundColor: `hsl(${theme.colors.background})`,
          borderColor: `hsl(${theme.colors.foreground} / 0.1)`
        }}
      >
        <div className="flex items-center gap-4">
          {config.branding.logo ? (
            <img src={config.branding.logo} alt={config.branding.storeName} className="h-10 w-auto object-contain" />
          ) : (
            <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center">
               <Package className="h-6 w-6 text-primary" />
            </div>
          )}
          <h1 
            className="text-xl font-bold tracking-tight"
            style={{ color: `hsl(${theme.colors.foreground})` }}
          >
            {config.branding.storeName}
          </h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
           <a href="#" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity" style={{ color: `hsl(${theme.colors.foreground})` }}>Home</a>
           <a href="#" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity" style={{ color: `hsl(${theme.colors.foreground})` }}>Products</a>
           <a href="#" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity" style={{ color: `hsl(${theme.colors.foreground})` }}>About</a>
           <a href="#" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity" style={{ color: `hsl(${theme.colors.foreground})` }}>Contact</a>
        </nav>
      </header>

      {sections.map(section => renderSection(section))}
    </div>
  );
};

export default StorefrontRenderer;
