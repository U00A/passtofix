import { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { blockDefinitions, categoryLabels, getBlocksByCategory } from '@/data/blockDefinitions';
import { BlockCategory, BlockDefinition } from '@/types/builder';
import {
  Image, Plus, Grid3X3, MessageSquareQuote, LayoutGrid, FileText,
  Columns2, Columns3, Square, SeparatorHorizontal, ImageIcon, Video,
  MousePointerClick, Minus, Star, GalleryHorizontalEnd, FolderKanban,
  MousePointer, Mail, Clock, ShieldCheck, TrendingUp, Megaphone,
  Wrench, CreditCard, Users, SlidersHorizontal, MapPin, Send,
  HelpCircle, ChevronDown, PanelTop, Code, Search, Layout,
  ShoppingBag
} from 'lucide-react';

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Image, Grid3X3, MessageSquareQuote, LayoutGrid, FileText,
  Columns2, Columns3, Square, SeparatorHorizontal, ImageIcon, Video,
  MousePointerClick, Minus, Star, GalleryHorizontalEnd, FolderKanban,
  MousePointer, Mail, Clock, ShieldCheck, TrendingUp, Megaphone,
  Wrench, CreditCard, Users, SlidersHorizontal, MapPin, Send,
  HelpCircle, ChevronDown, PanelTop, Code, Layout, ShoppingBag
};

interface DraggableBlockCardProps {
  block: BlockDefinition;
  onAdd: (type: string) => void;
}

const DraggableBlockCard = ({ block, onAdd }: DraggableBlockCardProps) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `new-${block.type}`,
    data: {
      type: 'new-section',
      sectionType: block.type,
    },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 1000 : undefined,
      }
    : undefined;

  const IconComponent = iconMap[block.icon] || FileText;

  return (
    <div className="space-y-1">
      <Card
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className={cn(
          "cursor-grab active:cursor-grabbing hover:border-primary transition-all duration-200",
          "hover:shadow-md hover:scale-[1.02]",
          isDragging && "shadow-lg ring-2 ring-primary"
        )}
      >
        <CardHeader className="p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 shrink-0">
              <IconComponent className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0">
              <CardTitle className="text-sm truncate">{block.name}</CardTitle>
              <CardDescription className="text-xs line-clamp-1">{block.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onAdd(block.type)}
        className="w-full h-7 text-xs text-muted-foreground hover:text-primary"
      >
        <Plus className="h-3 w-3 mr-1" />
        Quick Add
      </Button>
    </div>
  );
};

interface BlockLibraryProps {
  onAddSection: (type: string) => void;
}

const BlockLibrary = ({ onAddSection }: BlockLibraryProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BlockCategory | 'all'>('all');

  const categories: (BlockCategory | 'all')[] = ['all', 'layout', 'content', 'ecommerce', 'marketing', 'services', 'advanced'];

  const filteredBlocks = blockDefinitions.filter(block => {
    const matchesSearch = searchQuery === '' || 
      block.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      block.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory === 'all' || block.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: BlockCategory | 'all') => {
    switch (category) {
      case 'all': return <LayoutGrid className="h-3 w-3" />;
      case 'layout': return <Layout className="h-3 w-3" />;
      case 'content': return <FileText className="h-3 w-3" />;
      case 'ecommerce': return <ShoppingBag className="h-3 w-3" />;
      case 'marketing': return <Megaphone className="h-3 w-3" />;
      case 'services': return <Wrench className="h-3 w-3" />;
      case 'advanced': return <Code className="h-3 w-3" />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b space-y-3">
        <div>
          <h2 className="font-semibold">Block Library</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Drag blocks to your page or click to add
          </p>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search blocks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 h-9"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="border-b px-2 py-2">
        <div className="flex flex-wrap gap-1">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "h-7 text-xs gap-1.5 px-2",
                activeCategory === category && "bg-primary/10 text-primary"
              )}
            >
              {getCategoryIcon(category)}
              {category === 'all' ? 'All' : categoryLabels[category]}
            </Button>
          ))}
        </div>
      </div>

      {/* Blocks List */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-3">
          {filteredBlocks.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No blocks found</p>
              <p className="text-xs">Try a different search term</p>
            </div>
          ) : (
            filteredBlocks.map((block) => (
              <DraggableBlockCard
                key={block.type}
                block={block}
                onAdd={onAddSection}
              />
            ))
          )}
        </div>
      </ScrollArea>

      {/* Stats Footer */}
      <div className="p-3 border-t bg-muted/30">
        <p className="text-xs text-muted-foreground text-center">
          {filteredBlocks.length} of {blockDefinitions.length} blocks
        </p>
      </div>
    </div>
  );
};

export default BlockLibrary;
