import { 
  StorefrontConfig, 
  StorefrontSection, 
  HeroBannerProps, 
  ProductGridProps, 
  TestimonialsProps, 
  FeatureCardsProps,
  ContentBlockProps
} from '@/types/storefront';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '@/lib/utils';
import { GripVertical, Plus, Truck, Shield, RotateCcw, Star, Heart, Zap, Clock, Gift, Award, CheckCircle, ThumbsUp, Headphones, CreditCard, Package, Quote, User, ChevronUp, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import BlockRenderer, { hasCustomBlockComponent } from '@/components/builder/BlockRenderer';

// Icon mapping for feature cards
const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Truck, Shield, RotateCcw, Star, Heart, Zap, Clock, Gift, Award, CheckCircle, ThumbsUp, Headphones, CreditCard, Package
};

interface SortableSectionProps {
  section: StorefrontSection;
  theme: StorefrontConfig['theme'];
  isSelected: boolean;
  onClick: () => void;
  onDuplicate?: (id: string) => void;
  onDelete?: (id: string) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  isFirst?: boolean;
  isLast?: boolean;
}

const SortableSection = ({ section, theme, isSelected, onClick, onDuplicate, onDelete, onMoveUp, onMoveDown, isFirst, isLast }: SortableSectionProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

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

  const renderSection = () => {
    // Check if this section type has a custom block component
    if (hasCustomBlockComponent(section.type)) {
      return (
        <BlockRenderer
          block={section}
          theme={theme}
          isEditing={true}
          isSelected={isSelected}
          onDuplicate={() => onDuplicate?.(section.id)}
          onDelete={() => onDelete?.(section.id)}
        />
      );
    }
    
    // Legacy block rendering for existing section types
    // Note: Once we migrate all blocks to BlockRenderer, we can remove this switch and rely solely on BlockRenderer
    // But for now, we keep this as fallback for the main types we know exist in legacy form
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
              {props.products.map((product) => (
                <div
                  key={product.id}
                  className={cn('group overflow-hidden', getCardStyleClasses(props.cardStyle))}
                  style={{ borderRadius: theme.radius, backgroundColor: `hsl(${cardBackgroundColor})` }}
                >
                  <div className={cn('bg-muted overflow-hidden relative', aspectRatioClasses[props.imageRatio || 'square'])}>
                    {product.image ? (
                      <Image 
                        src={product.image} 
                        alt={product.name} 
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform" 
                      />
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
              ))}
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
                        <Image 
                          src={testimonial.avatar} 
                          alt={testimonial.author} 
                          width={40}
                          height={40}
                          className="rounded-full object-cover" 
                        />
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
              {props.features.map((feature) => {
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
        // Use BlockRenderer as fallback even for unknown types if custom component exists or show placeholder
        return (
          <BlockRenderer
            block={section}
            theme={theme}
            isEditing={true}
            isSelected={isSelected}
            onDuplicate={() => onDuplicate?.(section.id)}
            onDelete={() => onDelete?.(section.id)}
          />
        );
    }
  };

  return (
    <div ref={setNodeRef} style={style} className="relative group">
      {/* Drag Handle + Move Controls */}
      <div
        className="absolute left-2 top-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <div className="bg-background/90 backdrop-blur-sm rounded p-1 shadow-lg flex flex-col items-center gap-0.5">
          {!isFirst && (
            <button
              onClick={(e) => { e.stopPropagation(); onMoveUp?.(); }}
              className="p-0.5 rounded hover:bg-muted transition-colors"
              title="Move up"
            >
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing p-0.5"
          >
            <GripVertical className="h-5 w-5 text-muted-foreground" />
          </div>
          {!isLast && (
            <button
              onClick={(e) => { e.stopPropagation(); onMoveDown?.(); }}
              className="p-0.5 rounded hover:bg-muted transition-colors"
              title="Move down"
            >
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Selection Outline */}
      <div
        className={cn(
          'absolute inset-0 border-2 z-10 pointer-events-none transition-colors',
          isSelected ? 'border-primary' : 'border-transparent group-hover:border-primary/50'
        )}
        style={{ borderRadius: theme.radius }}
      />

      <div onClick={onClick} className="cursor-pointer">
        {renderSection()}
      </div>
    </div>
  );
};

interface PreviewCanvasProps {
  config: StorefrontConfig;
  selectedSectionId: string | null;
  onSelectSection: (id: string | null) => void;
  deviceMode: 'desktop' | 'tablet' | 'mobile';
  onDuplicateSection?: (id: string) => void;
  onDeleteSection?: (id: string) => void;
  onMoveSection?: (id: string, direction: 'up' | 'down') => void;
  totalSections?: number;
}

const PreviewCanvas = ({ config, selectedSectionId, onSelectSection, deviceMode, onDuplicateSection, onDeleteSection, onMoveSection }: PreviewCanvasProps) => {
  const { theme, branding, sections } = config;

  const deviceWidths = {
    desktop: 'w-full',
    tablet: 'w-[768px] mx-auto',
    mobile: 'w-[375px] mx-auto',
  };

  if (sections.length === 0) {
    return (
      <div
        className="h-full flex flex-col items-center justify-center p-8"
        style={{ backgroundColor: `hsl(${theme.colors.background})` }}
      >
        <div
          className="text-center p-12 border-2 border-dashed rounded-lg max-w-md"
          style={{ borderColor: `hsl(${theme.colors.foreground} / 0.2)` }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: `hsl(${theme.colors.secondary})` }}
          >
            <Plus className="h-8 w-8" style={{ color: `hsl(${theme.colors.primary})` }} />
          </div>
          <h3
            className="text-xl font-semibold mb-2"
            style={{ color: `hsl(${theme.colors.foreground})` }}
          >
            Start Building Your Storefront
          </h3>
          <p
            className="text-sm opacity-70"
            style={{ color: `hsl(${theme.colors.foreground})` }}
          >
            Drag sections from the library on the left, or click &quot;Quick Add&quot; to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn('min-h-full transition-all duration-300 shadow-xl border-x', deviceWidths[deviceMode])}
      style={{ backgroundColor: `hsl(${theme.colors.background})` }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onSelectSection(null);
        }
      }}
    >
      {/* Navigation Bar with Logo */}
      {branding?.logo && (
        <header
          className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between shadow-sm"
          style={{ backgroundColor: `hsl(${theme.colors.background})` }}
        >
          <Image
            src={branding.logo}
            alt={branding.storeName || 'Store Logo'}
            width={0}
            height={0}
            sizes="100vw"
            className="h-10 w-auto object-contain"
          />
          <span className="font-medium" style={{ color: `hsl(${theme.colors.foreground})` }}>
            {branding.storeName}
          </span>
        </header>
      )}

      {sections.map((section, index) => (
        <SortableSection
          key={section.id}
          section={section}
          theme={theme}
          isSelected={selectedSectionId === section.id}
          onClick={() => onSelectSection(section.id)}
          onDuplicate={onDuplicateSection}
          onDelete={onDeleteSection}
          onMoveUp={() => onMoveSection?.(section.id, 'up')}
          onMoveDown={() => onMoveSection?.(section.id, 'down')}
          isFirst={index === 0}
          isLast={index === sections.length - 1}
        />
      ))}
    </div>
  );
};

export default PreviewCanvas;
