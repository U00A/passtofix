import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { ImageIcon } from 'lucide-react';
import TiltCard from '@/components/builder/effects/TiltCard';

interface ImageBlockProps extends BaseBlockProps {
    url?: string;
    alt?: string;
    caption?: string;
    width?: 'auto' | 'full' | 'fixed';
    height?: 'auto' | 'fixed';
    fixedWidth?: number;
    fixedHeight?: number;
    objectFit?: 'cover' | 'contain' | 'fill';
    shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    borderRadius?: string;
    overlay?: boolean;
    overlayColor?: string;
    overlayOpacity?: number;
    link?: string;
    linkTarget?: '_self' | '_blank';
}

// Wrapper component for TiltCard effect
const TiltWrapper = ({ children, disabled }: { children: React.ReactNode; disabled?: boolean }) => (
  <TiltCard
    maxTilt={5}
    scale={1.01}
    glare
    disabled={disabled}
  >
    {children}
  </TiltCard>
);

// Component for rendering the image content
const ImageContent = ({ 
  props, 
  widthClasses, 
  shadowClasses, 
  containerStyle 
}: { 
  props: ImageBlockProps; 
  widthClasses: Record<string, string>; 
  shadowClasses: Record<string, string>; 
  containerStyle: React.CSSProperties; 
}) => (
  <figure
    className={cn(
      'relative overflow-hidden mx-auto group',
      widthClasses[props.width || 'full'],
      shadowClasses[props.shadow || 'none']
    )}
    style={{
      borderRadius: props.borderRadius || '0.5rem',
      ...containerStyle,
    }}
  >
    {/* Image with Ken Burns effect */}
    <div className="overflow-hidden" style={{ borderRadius: props.borderRadius || '0.5rem' }}>
      <img
        src={props.url}
        alt={props.alt || 'Image'}
        className={cn(
          'w-full transition-transform duration-700 ease-out',
          'group-hover:scale-105',
          props.objectFit === 'cover' && 'object-cover',
          props.objectFit === 'contain' && 'object-contain',
          props.objectFit === 'fill' && 'object-fill',
        )}
        style={props.height === 'fixed' && props.fixedHeight ? { height: `${props.fixedHeight}px` } : {}}
      />
    </div>

    {/* Overlay */}
    {props.overlay && (
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundColor: props.overlayColor || 'rgba(0,0,0,0.3)',
          opacity: props.overlayOpacity || 0.5,
        }}
      />
    )}

    {/* Hover border glow */}
    <div
      className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      style={{
        boxShadow: 'inset 0 0 0 2px hsl(262 83% 58% / 0.3)',
        borderRadius: props.borderRadius || '0.5rem',
      }}
    />

    {/* Caption */}
    {props.caption && (
      <figcaption
        className="mt-3 text-sm text-center text-muted-foreground"
      >
        {props.caption}
      </figcaption>
    )}
  </figure>
);

export const ImageBlock = ({
  data,
  mode = 'preview'
}: {
  data: ImageBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;

  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
  };

  const widthClasses = {
    auto: 'w-auto',
    full: 'w-full',
    fixed: '',
  };

  const containerStyle = props.width === 'fixed' && props.fixedWidth
    ? { width: `${props.fixedWidth}px` }
    : {};

  if (!props.url) {
    if (mode === 'preview') return null;
    return (
      <div
        className="py-16 px-8 flex flex-col items-center justify-center bg-muted/50 relative overflow-hidden rounded-lg border border-dashed"
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--foreground) / 0.05) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--foreground) / 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
          }}
        />

        <div
          className="p-4 rounded-full mb-4"
          style={{
            background: 'linear-gradient(135deg, hsl(262 83% 58% / 0.1), hsl(316 70% 52% / 0.1))',
          }}
        >
          <ImageIcon className="h-12 w-12 text-muted-foreground/50" />
        </div>
        <p className="text-muted-foreground font-medium">No image selected</p>
        <p className="text-xs text-muted-foreground/70 mt-1">Click to add an image</p>
      </div>
    );
  }

  if (props.link && mode !== 'edit') {
    return (
      <TiltWrapper disabled={false}>
        <a
          href={props.link}
          target={props.linkTarget || '_self'}
          className="block"
        >
          <ImageContent props={props} widthClasses={widthClasses} shadowClasses={shadowClasses} containerStyle={containerStyle} />
        </a>
      </TiltWrapper>
    );
  }

  return (
    <TiltWrapper disabled={mode === 'edit'}>
      <ImageContent props={props} widthClasses={widthClasses} shadowClasses={shadowClasses} containerStyle={containerStyle} />
    </TiltWrapper>
  );
};
