import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Check, Layout, Search, X, Eye, Sparkles } from 'lucide-react';
import { Template } from '@/types/storefront';
import { templates, getTemplateCategories } from '@/data/templates';
import { cn } from '@/lib/utils';

interface Step1TemplateGalleryProps {
  selectedTemplate: Template | null;
  onSelect: (template: Template) => void;
  onNext: () => void;
}

const categoryLabels: Record<string, string> = {
  modern: 'Modern',
  professional: 'Professional',
  ecommerce: 'E-Commerce',
  mobile: 'Mobile First',
  specialized: 'Specialized',
};

export const Step1TemplateGallery = ({
  selectedTemplate,
  onSelect,
  onNext,
}: Step1TemplateGalleryProps) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);

  const categories = getTemplateCategories();

  const filteredTemplates = useMemo(() => {
    let result = templates;

    // Filter by category
    if (activeCategory !== 'all') {
      result = result.filter(t => t.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.name.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.features.some(f => f.toLowerCase().includes(query))
      );
    }

    return result;
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Choose a Template</h2>
        <p className="text-muted-foreground mt-2">
          Select a template that matches your brand. You can customize it later.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
            onClick={() => setSearchQuery('')}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(cat => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.name}
            <Badge variant="secondary" className="ml-2 text-xs">
              {cat.count}
            </Badge>
          </Button>
        ))}
      </div>

      {/* Template Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="text-center py-12">
          <Layout className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No templates found matching your search.</p>
          <Button variant="link" onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map(template => (
            <TemplateCard
              key={template.id}
              template={template}
              isSelected={selectedTemplate?.id === template.id}
              onSelect={() => onSelect(template)}
              onPreview={() => setPreviewTemplate(template)}
            />
          ))}
        </div>
      )}

      {/* Next Button */}
      <div className="flex justify-end pt-4">
        <Button onClick={onNext} disabled={!selectedTemplate} size="lg">
          Continue
        </Button>
      </div>

      {/* Preview Modal */}
      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onSelect={() => {
          if (previewTemplate) {
            onSelect(previewTemplate);
            setPreviewTemplate(null);
          }
        }}
        isSelected={previewTemplate?.id === selectedTemplate?.id}
      />
    </div>
  );
};

interface TemplateCardProps {
  template: Template;
  isSelected: boolean;
  onSelect: () => void;
  onPreview: () => void;
}

const TemplateCard = ({ template, isSelected, onSelect, onPreview }: TemplateCardProps) => {
  const themeColors = template.defaultConfig?.theme?.colors;
  
  return (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-lg relative overflow-hidden group',
        isSelected
          ? 'ring-2 ring-primary'
          : 'hover:ring-1 hover:ring-muted-foreground/20'
      )}
    >
      {isSelected && (
        <div className="absolute top-2 right-2 z-10">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
            <Check className="h-4 w-4 text-primary-foreground" />
          </div>
        </div>
      )}

      {/* Preview Area with Theme Colors */}
      <div 
        className="aspect-video relative flex items-center justify-center overflow-hidden"
        style={{
          backgroundColor: themeColors?.background ? `hsl(${themeColors.background})` : undefined,
        }}
      >
        {/* Color Preview Squares */}
        <div className="flex gap-2">
          <div 
            className="w-8 h-8 rounded"
            style={{ backgroundColor: themeColors?.primary ? `hsl(${themeColors.primary})` : undefined }}
          />
          <div 
            className="w-8 h-8 rounded"
            style={{ backgroundColor: themeColors?.secondary ? `hsl(${themeColors.secondary})` : undefined }}
          />
          <div 
            className="w-8 h-8 rounded border"
            style={{ 
              backgroundColor: themeColors?.accent ? `hsl(${themeColors.accent})` : undefined,
              borderColor: themeColors?.foreground ? `hsl(${themeColors.foreground})` : undefined,
            }}
          />
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button 
            variant="secondary" 
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onPreview();
            }}
          >
            <Eye className="h-4 w-4 mr-1" />
            Preview
          </Button>
          <Button 
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
          >
            <Sparkles className="h-4 w-4 mr-1" />
            Use
          </Button>
        </div>
      </div>

      <CardHeader className="pb-2" onClick={onSelect}>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{template.name}</CardTitle>
          <Badge variant="secondary" className="text-xs">
            {categoryLabels[template.category]}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2">{template.description}</CardDescription>
      </CardHeader>

      <CardContent onClick={onSelect}>
        <div className="flex flex-wrap gap-1">
          {template.features.slice(0, 3).map((feature, i) => (
            <Badge key={i} variant="outline" className="text-xs">
              {feature}
            </Badge>
          ))}
          {template.features.length > 3 && (
            <Badge variant="outline" className="text-xs text-muted-foreground">
              +{template.features.length - 3} more
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

interface TemplatePreviewModalProps {
  template: Template | null;
  onClose: () => void;
  onSelect: () => void;
  isSelected: boolean;
}

const TemplatePreviewModal = ({ template, onClose, onSelect, isSelected }: TemplatePreviewModalProps) => {
  if (!template) return null;

  const themeColors = template.defaultConfig?.theme?.colors;
  const themeMode = template.defaultConfig?.theme?.mode;

  return (
    <Dialog open={!!template} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {template.name}
            <Badge variant="secondary">{categoryLabels[template.category]}</Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Large Preview */}
          <div 
            className="aspect-video rounded-lg flex items-center justify-center overflow-hidden border"
            style={{
              backgroundColor: themeColors?.background ? `hsl(${themeColors.background})` : undefined,
            }}
          >
            <div className="text-center space-y-4 p-8">
              {/* Simulated Hero */}
              <h3 
                className="text-2xl font-bold"
                style={{ color: themeColors?.foreground ? `hsl(${themeColors.foreground})` : undefined }}
              >
                Welcome to Your Store
              </h3>
              <p 
                className="text-sm opacity-70"
                style={{ color: themeColors?.foreground ? `hsl(${themeColors.foreground})` : undefined }}
              >
                This is how your storefront will look with the {template.name} template
              </p>
              <Button 
                size="sm"
                style={{ 
                  backgroundColor: themeColors?.primary ? `hsl(${themeColors.primary})` : undefined,
                  color: themeMode === 'dark' || (themeColors?.primary && parseFloat(themeColors.primary.split(' ')[2]) < 50) 
                    ? 'white' 
                    : 'black'
                }}
              >
                Shop Now
              </Button>
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground">{template.description}</p>

          {/* Features */}
          <div>
            <h4 className="font-medium mb-2">Features</h4>
            <div className="flex flex-wrap gap-2">
              {template.features.map((feature, i) => (
                <Badge key={i} variant="outline">
                  {feature}
                </Badge>
              ))}
            </div>
          </div>

          {/* Color Palette */}
          <div>
            <h4 className="font-medium mb-2">Color Palette</h4>
            <div className="flex gap-2">
              {themeColors && Object.entries(themeColors).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div 
                    className="w-10 h-10 rounded-lg border shadow-sm"
                    style={{ backgroundColor: `hsl(${value})` }}
                  />
                  <span className="text-xs text-muted-foreground capitalize mt-1 block">{key}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={onSelect} disabled={isSelected}>
            {isSelected ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Selected
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Use This Template
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
