import { StorefrontSection, StorefrontTheme } from '@/types/storefront';
import { getBlockDefinition } from '@/data/blockDefinitions';
import { cn } from '@/lib/utils';
import { GripVertical, Settings, Copy, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import block components (we'll add more as we build them)
import CTABlock from './blocks/marketing/CTABlock';
import NewsletterBlock from './blocks/marketing/NewsletterBlock';
import CountdownBlock from './blocks/marketing/CountdownBlock';
import TrustBadgesBlock from './blocks/marketing/TrustBadgesBlock';
import SocialProofBlock from './blocks/marketing/SocialProofBlock';
import BannerBlock from './blocks/marketing/BannerBlock';
import ImageBlock from './blocks/content/ImageBlock';
import VideoBlock from './blocks/content/VideoBlock';
import ButtonBlock from './blocks/content/ButtonBlock';
import DividerBlock from './blocks/content/DividerBlock';
import SpacerBlock from './blocks/layout/SpacerBlock';
import TwoColumnBlock from './blocks/layout/TwoColumnBlock';
import FAQBlock from './blocks/advanced/FAQBlock';
import MapBlock from './blocks/advanced/MapBlock';
import ContactFormBlock from './blocks/advanced/ContactFormBlock';
import ServiceListBlock from './blocks/services/ServiceListBlock';
import PricingTableBlock from './blocks/services/PricingTableBlock';
import TeamBlock from './blocks/services/TeamBlock';

// Block component registry
const blockComponents: Record<string, React.ComponentType<{ content: Record<string, unknown>; theme: StorefrontTheme; isEditing?: boolean }>> = {
  'cta': CTABlock,
  'newsletter': NewsletterBlock,
  'countdown': CountdownBlock,
  'trust-badges': TrustBadgesBlock,
  'social-proof': SocialProofBlock,
  'banner': BannerBlock,
  'image': ImageBlock,
  'video': VideoBlock,
  'button': ButtonBlock,
  'divider': DividerBlock,
  'spacer': SpacerBlock,
  'two-column': TwoColumnBlock,
  'faq': FAQBlock,
  'map': MapBlock,
  'contact-form': ContactFormBlock,
  'service-list': ServiceListBlock,
  'pricing-table': PricingTableBlock,
  'team': TeamBlock,
};

interface BlockControlsProps {
  blockType: string;
  onEdit?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
}

const BlockControls = ({ blockType, onEdit, onDuplicate, onDelete }: BlockControlsProps) => {
  const definition = getBlockDefinition(blockType);
  
  return (
    <div className="absolute top-2 right-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
      <div className="flex items-center gap-1 bg-background/95 backdrop-blur-sm rounded-md shadow-lg border p-1">
        <span className="text-xs font-medium px-2 text-muted-foreground">
          {definition?.name || blockType}
        </span>
        <div className="w-px h-4 bg-border" />
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onEdit}>
          <Settings className="h-3.5 w-3.5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onDuplicate}>
          <Copy className="h-3.5 w-3.5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={onDelete}>
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
};

interface BlockRendererProps {
  block: StorefrontSection;
  theme: StorefrontTheme;
  isEditing?: boolean;
  isSelected?: boolean;
  onClick?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
}

const BlockRenderer = ({ 
  block, 
  theme, 
  isEditing = false, 
  isSelected = false,
  onClick,
  onDuplicate,
  onDelete 
}: BlockRendererProps) => {
  const Component = blockComponents[block.type];
  
  // If no custom component exists for this block type, show a placeholder
  if (!Component) {
    return (
      <div className="p-8 bg-muted/30 border border-dashed border-muted-foreground/30 rounded-lg text-center">
        <p className="text-muted-foreground text-sm">
          Block type "{block.type}" is not yet implemented
        </p>
      </div>
    );
  }
  
  return (
    <div 
      className={cn(
        "relative group",
        isEditing && "cursor-pointer",
        isSelected && "ring-2 ring-primary ring-offset-2"
      )}
      onClick={onClick}
    >
      {isEditing && (
        <>
          {/* Drag Handle */}
          <div className="absolute left-2 top-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing">
            <div className="bg-background/90 backdrop-blur-sm rounded p-1 shadow-lg">
              <GripVertical className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>
          
          {/* Block Controls */}
          <BlockControls 
            blockType={block.type}
            onEdit={onClick}
            onDuplicate={onDuplicate}
            onDelete={onDelete}
          />
        </>
      )}
      
      {/* Block Content */}
      <Component 
        content={block.props as unknown as Record<string, unknown>} 
        theme={theme} 
        isEditing={isEditing} 
      />
    </div>
  );
};

export default BlockRenderer;

// Export the registry for checking if a block type has a custom component
export const hasCustomBlockComponent = (type: string): boolean => {
  return type in blockComponents;
};
