import { useState } from 'react';
import { 
  StorefrontSection, 
  HeroBannerProps, 
  ProductGridProps, 
  TestimonialsProps, 
  FeatureCardsProps,
  ContentBlockProps
} from '@/types/storefront';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import HeroBannerInspector from './inspectors/HeroBannerInspector';
import ProductGridInspector from './inspectors/ProductGridInspector';
import TestimonialsInspector from './inspectors/TestimonialsInspector';
import FeatureCardsInspector from './inspectors/FeatureCardsInspector';
import ContentBlockInspector from './inspectors/ContentBlockInspector';
import GenericBlockInspector from './inspectors/GenericBlockInspector';
import { getBlockName } from '@/lib/builder/blockDefinitions';
import { Copy, Trash2, X } from 'lucide-react';

interface PropertyInspectorProps {
  section: StorefrontSection | null;
  onUpdate: (section: StorefrontSection) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onClose: () => void;
}

// Legacy section labels - now using getBlockName() for dynamic lookup
const legacySectionLabels: Record<string, string> = {
  'hero-banner': 'Hero Banner',
  'product-grid': 'Product Grid',
  'testimonials': 'Testimonials',
  'feature-cards': 'Feature Cards',
  'content-block': 'Content Block',
};

const getSectionLabel = (type: string): string => {
  return legacySectionLabels[type] || getBlockName(type);
};

const PropertyInspector = ({ section, onUpdate, onDelete, onDuplicate, onClose }: PropertyInspectorProps) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!section) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-4 border-b">
          <h2 className="font-semibold">Properties</h2>
        </div>
        <div className="flex-1 flex items-center justify-center p-4">
          <p className="text-sm text-muted-foreground text-center">
            Select a section to edit its properties
          </p>
        </div>
      </div>
    );
  }

  const handleUpdate = (key: string, value: unknown) => {
    onUpdate({
      ...section,
      props: {
        ...section.props,
        [key]: value,
      },
    });
  };

  const renderInspector = () => {
    switch (section.type) {
      case 'hero-banner':
        return (
          <HeroBannerInspector
            props={section.props as HeroBannerProps}
            onUpdate={(key, value) => handleUpdate(key as string, value)}
          />
        );
      case 'product-grid':
        return (
          <ProductGridInspector
            props={section.props as ProductGridProps}
            onUpdate={(key, value) => handleUpdate(key as string, value)}
          />
        );
      case 'testimonials':
        return (
          <TestimonialsInspector
            props={section.props as TestimonialsProps}
            onUpdate={(key, value) => handleUpdate(key as string, value)}
          />
        );
      case 'feature-cards':
        return (
          <FeatureCardsInspector
            props={section.props as FeatureCardsProps}
            onUpdate={(key, value) => handleUpdate(key as string, value)}
          />
        );
      case 'content-block':
        return (
          <ContentBlockInspector
            section={section}
            onUpdate={(updatedSection) => onUpdate(updatedSection)}
          />
        );
      default:
        // Use generic inspector for all new block types
        return (
          <GenericBlockInspector
            section={section}
            onUpdate={onUpdate}
          />
        );
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b flex items-center justify-between">
        <div>
          <h2 className="font-semibold">{getSectionLabel(section.type)}</h2>
          <p className="text-xs text-muted-foreground">Edit section properties</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {renderInspector()}
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t space-y-2">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => onDuplicate(section.id)}
        >
          <Copy className="h-4 w-4 mr-2" />
          Duplicate Section
        </Button>
        <Button
          variant="destructive"
          className="w-full"
          onClick={() => setShowDeleteConfirm(true)}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete Section
        </Button>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {getSectionLabel(section.type)}?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. The section and all its content will be permanently removed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setShowDeleteConfirm(false);
                onDelete(section.id);
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PropertyInspector;
