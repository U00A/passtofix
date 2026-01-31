import { useState, useCallback } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, useSortable, rectSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Upload, X, GripVertical, Star, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export interface ProductImage {
  id: string;
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

interface SortableImageProps {
  image: ProductImage;
  onRemove: (id: string) => void;
  onSetPrimary: (id: string) => void;
}

const SortableImage = ({ image, onRemove, onSetPrimary }: SortableImageProps) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: image.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative group aspect-square rounded-lg overflow-hidden border-2',
        isDragging ? 'opacity-50 border-primary' : 'border-border',
        image.isPrimary && 'ring-2 ring-primary ring-offset-2'
      )}
    >
      <img
        src={image.url}
        alt={image.alt || 'Product image'}
        className="w-full h-full object-cover"
      />
      
      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        className="absolute top-2 left-2 p-1.5 bg-background/80 backdrop-blur-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="h-4 w-4" />
      </div>

      {/* Primary badge */}
      {image.isPrimary && (
        <div className="absolute top-2 right-2 px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-md">
          Primary
        </div>
      )}

      {/* Action buttons */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
        {!image.isPrimary && (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => onSetPrimary(image.id)}
          >
            <Star className="h-4 w-4 mr-1" />
            Set Primary
          </Button>
        )}
        <Button
          type="button"
          size="icon"
          variant="destructive"
          onClick={() => onRemove(image.id)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

interface ProductImageUploaderProps {
  storefrontId: string;
  images: ProductImage[];
  onChange: (images: ProductImage[]) => void;
  maxImages?: number;
}

export const ProductImageUploader = ({
  storefrontId,
  images,
  onChange,
  maxImages = 10,
}: ProductImageUploaderProps) => {
  const [isUploading, setIsUploading] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = images.findIndex((img) => img.id === active.id);
      const newIndex = images.findIndex((img) => img.id === over.id);
      const newImages = arrayMove(images, oldIndex, newIndex);
      
      // First image becomes primary after reorder
      const updatedImages = newImages.map((img, index) => ({
        ...img,
        isPrimary: index === 0,
      }));
      
      onChange(updatedImages);
    }
  };

  const handleUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const remainingSlots = maxImages - images.length;
    if (remainingSlots <= 0) {
      toast.error(`Maximum ${maxImages} images allowed`);
      return;
    }

    const filesToUpload = Array.from(files).slice(0, remainingSlots);
    setIsUploading(true);

    try {
      const newImages: ProductImage[] = [];

      for (const file of filesToUpload) {
        if (!file.type.startsWith('image/')) {
          toast.error(`${file.name} is not an image`);
          continue;
        }

        if (file.size > 5 * 1024 * 1024) {
          toast.error(`${file.name} exceeds 5MB limit`);
          continue;
        }

        const fileExt = file.name.split('.').pop();
        const fileName = `${storefrontId}/products/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('storefront-assets')
          .upload(fileName, file);

        if (uploadError) {
          toast.error(`Failed to upload ${file.name}`);
          continue;
        }

        const { data: { publicUrl } } = supabase.storage
          .from('storefront-assets')
          .getPublicUrl(fileName);

        newImages.push({
          id: crypto.randomUUID(),
          url: publicUrl,
          alt: file.name.replace(/\.[^/.]+$/, ''),
          isPrimary: images.length === 0 && newImages.length === 0,
        });
      }

      if (newImages.length > 0) {
        onChange([...images, ...newImages]);
        toast.success(`${newImages.length} image(s) uploaded`);
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload images');
    } finally {
      setIsUploading(false);
    }
  }, [images, maxImages, onChange, storefrontId]);

  const handleRemove = useCallback((id: string) => {
    const newImages = images.filter((img) => img.id !== id);
    
    // If removing primary, make first remaining image primary
    if (newImages.length > 0 && !newImages.some((img) => img.isPrimary)) {
      newImages[0].isPrimary = true;
    }
    
    onChange(newImages);
  }, [images, onChange]);

  const handleSetPrimary = useCallback((id: string) => {
    const newImages = images.map((img) => ({
      ...img,
      isPrimary: img.id === id,
    }));
    onChange(newImages);
  }, [images, onChange]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label>Product Images</Label>
        <span className="text-sm text-muted-foreground">
          {images.length} / {maxImages}
        </span>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={images.map((img) => img.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((image) => (
              <SortableImage
                key={image.id}
                image={image}
                onRemove={handleRemove}
                onSetPrimary={handleSetPrimary}
              />
            ))}

            {images.length < maxImages && (
              <label className="aspect-square rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-foreground">
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handleUpload(e.target.files)}
                  disabled={isUploading}
                />
                {isUploading ? (
                  <Loader2 className="h-8 w-8 animate-spin" />
                ) : (
                  <>
                    <Upload className="h-8 w-8" />
                    <span className="text-sm font-medium">Add Images</span>
                  </>
                )}
              </label>
            )}
          </div>
        </SortableContext>
      </DndContext>

      <p className="text-xs text-muted-foreground">
        Drag to reorder. First image is the primary/featured image. Max 5MB per image.
      </p>
    </div>
  );
};
