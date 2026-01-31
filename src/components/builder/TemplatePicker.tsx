"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { templates, StorefrontTemplate } from '@/lib/builder/templates';
import { colorPresets, fontPresets } from '@/lib/builder/themePresets';
import { 
  Sparkles, 
  Check, 
  Eye,
  Palette,
  Type,
  Layers,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TemplatePickerProps {
  onSelectTemplate: (template: StorefrontTemplate) => void;
  onClose?: () => void;
}

export default function TemplatePicker({ onSelectTemplate, onClose }: TemplatePickerProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<StorefrontTemplate | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [category, setCategory] = useState<'all' | StorefrontTemplate['category']>('all');

  const filteredTemplates = category === 'all' 
    ? templates 
    : templates.filter(t => t.category === category);

  const handleApplyTemplate = (template: StorefrontTemplate) => {
    onSelectTemplate(template);
    setPreviewOpen(false);
    onClose?.();
  };

  const getCategoryLabel = (cat: StorefrontTemplate['category']) => {
    const labels = {
      tech: 'Tech & Electronics',
      service: 'Service Business',
      ecommerce: 'E-commerce',
      minimal: 'Minimal',
      onepage: 'One Page',
    };
    return labels[cat];
  };

  const getCategoryColor = (cat: StorefrontTemplate['category']) => {
    const colors = {
      tech: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      service: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
      ecommerce: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
      minimal: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
      onepage: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
    };
    return colors[cat];
  };

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Choose a Template
          </h2>
          <p className="text-muted-foreground mt-1">
            Start with a professionally designed template and customize it to your needs
          </p>
        </div>

        {/* Category Filter */}
        <Tabs value={category} onValueChange={(v) => setCategory(v as any)}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="tech">Tech</TabsTrigger>
            <TabsTrigger value="service">Service</TabsTrigger>
            <TabsTrigger value="ecommerce">E-commerce</TabsTrigger>
            <TabsTrigger value="minimal">Minimal</TabsTrigger>
            <TabsTrigger value="onepage">One Page</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Templates Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((template) => {
            const colorPreset = colorPresets.find(c => c.id === template.colorPresetId);
            const fontPreset = fontPresets.find(f => f.id === template.fontPresetId);

            return (
              <Card key={template.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <CardDescription className="mt-1 text-sm">
                        {template.description}
                      </CardDescription>
                    </div>
                    <Badge className={cn("ml-2", getCategoryColor(template.category))}>
                      {getCategoryLabel(template.category)}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  {/* Preview Thumbnail */}
                  <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                    <div className="relative z-10 text-center">
                      <Layers className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
                      <p className="text-sm font-medium text-muted-foreground">
                        {template.sections.length} Sections
                      </p>
                    </div>
                  </div>

                  {/* Template Info */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Palette className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Color:</span>
                      <span className="font-medium">{colorPreset?.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Type className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Font:</span>
                      <span className="font-medium">{fontPreset?.name}</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex gap-2 pt-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setSelectedTemplate(template);
                      setPreviewOpen(true);
                    }}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => handleApplyTemplate(template)}
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Use Template
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No templates found in this category</p>
          </div>
        )}
      </div>

      {/* Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedTemplate?.name}
              <Badge className={cn(selectedTemplate && getCategoryColor(selectedTemplate.category))}>
                {selectedTemplate && getCategoryLabel(selectedTemplate.category)}
              </Badge>
            </DialogTitle>
            <DialogDescription>
              {selectedTemplate?.description}
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="h-[500px] pr-4">
            {selectedTemplate && (
              <div className="space-y-6">
                {/* Template Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Theme</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <Palette className="h-4 w-4 text-muted-foreground" />
                        <span>{colorPresets.find(c => c.id === selectedTemplate.colorPresetId)?.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Type className="h-4 w-4 text-muted-foreground" />
                        <span>{fontPresets.find(f => f.id === selectedTemplate.fontPresetId)?.name}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Structure</h4>
                    <div className="text-sm">
                      <div className="flex items-center gap-2">
                        <Layers className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedTemplate.sections.length} sections</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section List */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Sections Included</h4>
                  <div className="space-y-2">
                    {selectedTemplate.sections.map((section, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                      >
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium capitalize">
                            {section.type.replace('-', ' ')}
                          </p>
                          {(section.props as any).title && (
                            <p className="text-sm text-muted-foreground">
                              {(section.props as any).title}
                            </p>
                          )}
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </ScrollArea>

          <DialogFooter>
            <Button variant="outline" onClick={() => setPreviewOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => selectedTemplate && handleApplyTemplate(selectedTemplate)}>
              <Check className="h-4 w-4 mr-2" />
              Use This Template
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
