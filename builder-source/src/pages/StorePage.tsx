import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { 
  StorefrontConfig, 
  defaultStorefrontConfig,
  HeroBannerProps,
  ProductGridProps,
  TestimonialsProps,
  FeatureCardsProps,
  ContentBlockProps
} from '@/types/storefront';
import { Loader2, Package, Quote, User, Truck, Shield, RotateCcw, Star, Heart, Zap, Clock, Gift, Award, CheckCircle, ThumbsUp, Headphones, CreditCard, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import { CartDrawer } from '@/components/storefront/CartDrawer';
import { Button } from '@/components/ui/button';

// Icon mapping for feature cards
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Truck, Shield, RotateCcw, Star, Heart, Zap, Clock, Gift, Award, CheckCircle, ThumbsUp, Headphones, CreditCard, Package
};

interface StorefrontData {
  name: string;
  slug: string;
  draft_config: StorefrontConfig;
  published_config: StorefrontConfig | null;
  is_published: boolean;
}

const StorePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const isPreview = searchParams.get('preview') === 'true';
  const { setStorefrontId, addItem, itemCount, setIsOpen } = useCart();

  const [storefront, setStorefront] = useState<StorefrontData | null>(null);
  const [storefrontId, setLocalStorefrontId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStorefront = async () => {
      if (!slug) {
        setError('Store not found');
        setLoading(false);
        return;
      }

      try {
        const { data, error: fetchError } = await supabase
          .from('storefronts')
          .select('id, name, slug, draft_config, published_config, is_published')
          .eq('slug', slug)
          .maybeSingle();

        if (fetchError) throw fetchError;

        if (!data) {
          setError('Store not found');
          setLoading(false);
          return;
        }

        // For public view, require published status
        if (!isPreview && !data.is_published) {
          setError('This store is not yet published');
          setLoading(false);
          return;
        }

        // Set storefront ID for cart context
        setStorefrontId(data.id);
        setLocalStorefrontId(data.id);

        setStorefront({
          ...data,
          draft_config: (data.draft_config as unknown as StorefrontConfig) || defaultStorefrontConfig,
          published_config: data.published_config
            ? (data.published_config as unknown as StorefrontConfig)
            : null,
        });
      } catch (err) {
        console.error('Error fetching storefront:', err);
        setError('Failed to load store');
      } finally {
        setLoading(false);
      }
    };

    fetchStorefront();
  }, [slug, isPreview, setStorefrontId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !storefront) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">😕 {error || 'Store not found'}</h1>
          <p className="text-muted-foreground">
            The store you're looking for doesn't exist or isn't available.
          </p>
        </div>
      </div>
    );
  }

  // Use draft config for preview, published config for live
  const config = isPreview ? storefront.draft_config : (storefront.published_config || storefront.draft_config);
  const { theme, branding, sections } = config;

  const getFontFamily = () => {
    switch (theme.typography.fontFamily) {
      case 'inter':
        return 'font-sans';
      case 'playfair':
        return 'font-serif';
      case 'roboto-mono':
        return 'font-mono';
      default:
        return 'font-sans';
    }
  };

  const getScaleClasses = () => {
    switch (theme.typography.scale) {
      case 'compact':
        return { title: 'text-3xl md:text-4xl', subtitle: 'text-base', section: 'text-2xl md:text-3xl', body: 'text-sm', cta: 'text-sm px-4 py-2' };
      case 'spacious':
        return { title: 'text-5xl md:text-7xl', subtitle: 'text-xl', section: 'text-4xl md:text-5xl', body: 'text-lg', cta: 'text-lg px-8 py-4' };
      default:
        return { title: 'text-4xl md:text-5xl', subtitle: 'text-lg', section: 'text-3xl md:text-4xl', body: 'text-base', cta: 'text-base px-6 py-3' };
    }
  };

  const scale = getScaleClasses();

  const renderSection = (section: typeof sections[0]) => {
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

        return (
          <section
            key={section.id}
            className={cn(
              'relative flex flex-col justify-center px-8 md:px-16',
              heightClasses[props.height],
              alignmentClasses[props.alignment]
            )}
            style={{
              backgroundColor: props.backgroundImage ? undefined : `hsl(${props.backgroundColor})`,
            }}
          >
            {props.backgroundImage && (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${props.backgroundImage})` }}
              />
            )}
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: `hsl(${props.backgroundColor})`,
                opacity: props.overlayOpacity,
              }}
            />
            <div className={cn('relative z-10 max-w-3xl', props.alignment === 'center' && 'mx-auto')}>
              <h1
                className={cn('font-bold mb-4', scale.title)}
                style={{ color: `hsl(${theme.colors.foreground})` }}
              >
                {props.title}
              </h1>
              <p
                className={cn('mb-8 opacity-90', scale.subtitle)}
                style={{ color: `hsl(${theme.colors.foreground})` }}
              >
                {props.subtitle}
              </p>
              {props.ctaText && (
                <a
                  href={props.ctaLink}
                  className={cn('inline-block font-medium transition-transform hover:scale-105', scale.cta)}
                  style={{
                    backgroundColor: `hsl(${theme.colors.primary})`,
                    color: `hsl(${theme.colors.secondary})`,
                    borderRadius: theme.radius,
                  }}
                >
                  {props.ctaText}
                </a>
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

        return (
          <section key={section.id} className="py-16 px-8 md:px-16">
            <div className="text-center mb-12">
              <h2 className={cn('font-bold mb-4', scale.section)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.title}
              </h2>
              <p className={cn('opacity-70', scale.body)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.subtitle}
              </p>
            </div>
            <div className={cn('grid gap-6', gridCols[props.columns])}>
              {props.products.map((product) => (
                <a
                  key={product.id}
                  href={product.link}
                  className="group overflow-hidden block"
                  style={{ borderRadius: theme.radius, backgroundColor: `hsl(${theme.colors.secondary})` }}
                >
                  <div className="aspect-square bg-muted overflow-hidden">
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
                    <p className="font-bold mt-1" style={{ color: `hsl(${theme.colors.primary})` }}>{product.price}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        );
      }

      case 'testimonials': {
        const props = section.props as TestimonialsProps;

        return (
          <section key={section.id} className="py-16 px-8 md:px-16" style={{ backgroundColor: `hsl(${theme.colors.secondary})` }}>
            <div className="text-center mb-12">
              <h2 className={cn('font-bold mb-4', scale.section)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.title}
              </h2>
              <p className={cn('opacity-70', scale.body)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.subtitle}
              </p>
            </div>
            <div className={cn('grid gap-6', props.layout === 'grid' ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1')}>
              {props.testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="p-6"
                  style={{ borderRadius: theme.radius, backgroundColor: `hsl(${theme.colors.background})` }}
                >
                  <Quote className="h-8 w-8 mb-4 opacity-30" style={{ color: `hsl(${theme.colors.primary})` }} />
                  <p className={cn('mb-4 italic', scale.body)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    {testimonial.avatar ? (
                      <img src={testimonial.avatar} alt={testimonial.author} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                      <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `hsl(${theme.colors.accent})` }}>
                        <User className="h-5 w-5" style={{ color: `hsl(${theme.colors.foreground})` }} />
                      </div>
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

        return (
          <section key={section.id} className="py-16 px-8 md:px-16">
            <div className="text-center mb-12">
              <h2 className={cn('font-bold mb-4', scale.section)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.title}
              </h2>
              <p className={cn('opacity-70', scale.body)} style={{ color: `hsl(${theme.colors.foreground})` }}>
                {props.subtitle}
              </p>
            </div>
            <div className={cn('grid gap-6', gridCols[props.columns])}>
              {props.features.map((feature) => {
                const IconComponent = iconMap[feature.icon] || Star;
                return (
                  <div
                    key={feature.id}
                    className="p-6 text-center"
                    style={{ borderRadius: theme.radius, backgroundColor: `hsl(${theme.colors.secondary})` }}
                  >
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{ backgroundColor: `hsl(${theme.colors.primary} / 0.1)` }}
                    >
                      <IconComponent className="h-7 w-7" style={{ color: `hsl(${theme.colors.primary})` }} />
                    </div>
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

        return (
          <section key={section.id} className="py-16 px-8 md:px-16">
            <div className={cn('mx-auto', maxWidthClass[props.maxWidth])}>
              {props.title && (
                <h2
                  className={cn('font-bold mb-8', scale.section)}
                  style={{ color: `hsl(${theme.colors.foreground})` }}
                >
                  {props.title}
                </h2>
              )}
              <div
                className={cn('prose max-w-none', scale.body)}
                style={{ color: `hsl(${theme.colors.foreground})` }}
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
      className={cn('min-h-screen', getFontFamily())}
      style={{ backgroundColor: `hsl(${theme.colors.background})` }}
    >
      {/* Cart Drawer */}
      {slug && <CartDrawer slug={slug} />}

      {/* Preview Banner */}
      {isPreview && (
        <div className="bg-yellow-500 text-yellow-900 text-center py-2 text-sm font-medium">
          Preview Mode - This is how your draft looks. Changes are not live yet.
        </div>
      )}

      {/* Navigation with Logo and Cart */}
      <header
        className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between border-b"
        style={{ 
          backgroundColor: `hsl(${theme.colors.background})`,
          borderColor: `hsl(${theme.colors.foreground} / 0.1)` 
        }}
      >
        <div className="flex items-center gap-3">
          {branding?.logo && (
            <img
              src={branding.logo}
              alt={branding.storeName || 'Store Logo'}
              className="h-10 object-contain"
            />
          )}
          <span className="font-medium" style={{ color: `hsl(${theme.colors.foreground})` }}>
            {branding?.storeName || storefront.name}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          onClick={() => setIsOpen(true)}
          style={{ color: `hsl(${theme.colors.foreground})` }}
        >
          <ShoppingCart className="h-5 w-5" />
          {itemCount > 0 && (
            <span 
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full text-[10px] font-bold flex items-center justify-center"
              style={{ 
                backgroundColor: `hsl(${theme.colors.primary})`,
                color: `hsl(${theme.colors.background})`,
              }}
            >
              {itemCount}
            </span>
          )}
        </Button>
      </header>

      {/* Render Sections */}
      {sections.length === 0 ? (
        <div
          className="flex min-h-screen items-center justify-center"
          style={{ backgroundColor: `hsl(${theme.colors.background})` }}
        >
          <div className="text-center p-8">
            <h1
              className="text-2xl font-bold mb-2"
              style={{ color: `hsl(${theme.colors.foreground})` }}
            >
              {storefront.name}
            </h1>
            <p style={{ color: `hsl(${theme.colors.foreground})`, opacity: 0.7 }}>
              This storefront is being set up. Check back soon!
            </p>
          </div>
        </div>
      ) : (
        sections.map((section) => renderSection(section))
      )}
    </div>
  );
};

export default StorePage;
