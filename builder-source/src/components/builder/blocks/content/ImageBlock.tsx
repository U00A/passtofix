import { StorefrontTheme } from '@/types/storefront';
import { ImageBlockProps } from '@/types/builder';
import { cn } from '@/lib/utils';
import { ImageIcon } from 'lucide-react';
import TiltCard from '@/components/builder/effects/TiltCard';

interface ImageBlockComponentProps {
  content: Record<string, unknown>;
  theme: StorefrontTheme;
  isEditing?: boolean;
}

const ImageBlock = ({ content, theme, isEditing }: ImageBlockComponentProps) => {
  const props = content as unknown as ImageBlockProps;
  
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
    return (
      <div 
        className="py-16 px-8 flex flex-col items-center justify-center bg-muted/50 relative overflow-hidden"
        style={{ borderRadius: theme.radius }}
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

  const ImageContent = () => (
    <figure 
      className={cn(
        'relative overflow-hidden mx-auto group',
        widthClasses[props.width || 'full'],
        shadowClasses[props.shadow || 'none']
      )}
      style={{ 
        borderRadius: props.borderRadius || theme.radius,
        ...containerStyle,
      }}
    >
      {/* Image with Ken Burns effect */}
      <div className="overflow-hidden" style={{ borderRadius: props.borderRadius || theme.radius }}>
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
          borderRadius: props.borderRadius || theme.radius,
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

  // Wrap with TiltCard for interactive effect
  const TiltWrapper = ({ children }: { children: React.ReactNode }) => (
    <TiltCard
      maxTilt={5}
      scale={1.01}
      glare
      disabled={isEditing}
    >
      {children}
    </TiltCard>
  );

  if (props.link && !isEditing) {
    return (
      <TiltWrapper>
        <a 
          href={props.link} 
          target={props.linkTarget || '_self'}
          className="block"
        >
          <ImageContent />
        </a>
      </TiltWrapper>
    );
  }

  return (
    <TiltWrapper>
      <ImageContent />
    </TiltWrapper>
  );
};

export default ImageBlock;
