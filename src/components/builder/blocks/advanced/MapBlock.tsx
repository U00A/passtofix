import { BaseBlockProps } from "@/types/storefront";
import { cn } from "@/lib/utils";
import { MapPin, Navigation } from 'lucide-react';

interface MapBlockProps extends BaseBlockProps {
  address?: string;
  zoom?: number;
  height?: number;
  markerTitle?: string;
}

export const MapBlock = ({ 
  data,
  mode = 'preview'
}: { 
  data: MapBlockProps;
  mode?: 'edit' | 'preview';
}) => {
  const props = data;
  
  // Create Google Maps embed URL
  const getMapUrl = () => {
    const address = encodeURIComponent(props.address || 'Algiers, Algeria');
    const zoom = props.zoom || 15;
    return `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${address}&zoom=${zoom}`;
  };
  
  // For editing mode or when no API key, show placeholder
  const showPlaceholder = mode === 'edit' || !props.address;

  if (showPlaceholder) {
    return (
      <div 
        className="relative overflow-hidden"
        style={{ 
          height: `${props.height || 400}px`,
        }}
      >
        {/* Gradient background */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--muted)), hsl(var(--muted) / 0.5))',
          }}
        />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--foreground) / 0.1) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--foreground) / 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div 
            className="p-4 rounded-full mb-4 animate-pulse"
            style={{
              background: 'linear-gradient(135deg, hsl(262 83% 58% / 0.2), hsl(316 70% 52% / 0.2))',
            }}
          >
            <MapPin className="h-10 w-10 text-muted-foreground" />
          </div>
          
          <p className="text-lg font-medium text-muted-foreground mb-1">
            {props.address || 'No address set'}
          </p>
          
          {props.markerTitle && (
            <p className="text-sm text-muted-foreground/70">
              {props.markerTitle}
            </p>
          )}
          
          <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground/50">
            <Navigation className="w-4 h-4" />
            Map preview (configure address in settings)
          </div>
        </div>
        
        {/* Glow border */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 60px hsl(262 83% 58% / 0.05)',
          }}
        />
      </div>
    );
  }

  return (
    <div 
      className="relative overflow-hidden group"
      style={{ 
        height: `${props.height || 400}px`,
      }}
    >
      <iframe
        src={getMapUrl()}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={props.markerTitle || 'Location Map'}
        className="transition-all duration-500"
      />
      
      {/* Hover overlay with gradient */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(135deg, hsl(262 83% 58% / 0.05), transparent)',
        }}
      />
      
      {/* Glowing border */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: `inset 0 0 0 2px hsl(262 83% 58% / 0.2)`,
        }}
      />
    </div>
  );
};
