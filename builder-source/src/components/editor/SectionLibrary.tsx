import { useDraggable } from '@dnd-kit/core';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Image, Plus, Grid3X3, MessageSquareQuote, LayoutGrid, FileText } from 'lucide-react';

interface SectionCardProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const DraggableSectionCard = ({ id, title, description, icon }: SectionCardProps) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `new-${id}`,
    data: {
      type: 'new-section',
      sectionType: id,
    },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : undefined;

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="cursor-grab active:cursor-grabbing hover:border-primary transition-colors"
    >
      <CardHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            {icon}
          </div>
          <div>
            <CardTitle className="text-sm">{title}</CardTitle>
            <CardDescription className="text-xs">{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};

interface SectionLibraryProps {
  onAddSection: (type: string) => void;
}

const SectionLibrary = ({ onAddSection }: SectionLibraryProps) => {
  const sections = [
    {
      id: 'hero-banner',
      title: 'Hero Banner',
      description: 'Large banner with text & CTA',
      icon: <Image className="h-5 w-5 text-primary" />,
    },
    {
      id: 'product-grid',
      title: 'Product Grid',
      description: 'Display products in a grid',
      icon: <Grid3X3 className="h-5 w-5 text-primary" />,
    },
    {
      id: 'testimonials',
      title: 'Testimonials',
      description: 'Customer reviews & quotes',
      icon: <MessageSquareQuote className="h-5 w-5 text-primary" />,
    },
    {
      id: 'feature-cards',
      title: 'Feature Cards',
      description: 'Highlight key features',
      icon: <LayoutGrid className="h-5 w-5 text-primary" />,
    },
    {
      id: 'content-block',
      title: 'Content Block',
      description: 'Rich text for blogs & pages',
      icon: <FileText className="h-5 w-5 text-primary" />,
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold">Section Library</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Drag sections to your storefront or click to add
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {sections.map((section) => (
          <div key={section.id} className="space-y-2">
            <DraggableSectionCard
              id={section.id}
              title={section.title}
              description={section.description}
              icon={section.icon}
            />
            <button
              onClick={() => onAddSection(section.id)}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs text-muted-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
            >
              <Plus className="h-3 w-3" />
              Quick Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionLibrary;
