import { TestimonialsProps, TestimonialItem } from '@/types/storefront';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, Plus, Trash2 } from 'lucide-react';
import ImageUploader from '../ImageUploader';
import ColorPicker from '../ColorPicker';
import { useState } from 'react';

interface TestimonialsInspectorProps {
  props: TestimonialsProps;
  onUpdate: <K extends keyof TestimonialsProps>(key: K, value: TestimonialsProps[K]) => void;
}

const TestimonialsInspector = ({ props, onUpdate }: TestimonialsInspectorProps) => {
  const [openSections, setOpenSections] = useState({
    header: true,
    colors: false,
    layout: false,
    testimonials: true,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const updateTestimonial = (index: number, updates: Partial<TestimonialItem>) => {
    const newTestimonials = [...props.testimonials];
    newTestimonials[index] = { ...newTestimonials[index], ...updates };
    onUpdate('testimonials', newTestimonials);
  };

  const addTestimonial = () => {
    const newTestimonial: TestimonialItem = {
      id: `testimonial-${Date.now()}`,
      quote: 'Add your customer quote here...',
      author: 'Customer Name',
      role: 'Customer',
      avatar: '',
    };
    onUpdate('testimonials', [...props.testimonials, newTestimonial]);
  };

  const removeTestimonial = (index: number) => {
    const newTestimonials = props.testimonials.filter((_, i) => i !== index);
    onUpdate('testimonials', newTestimonials);
  };

  return (
    <div className="space-y-4">
      {/* Header Section */}
      <Collapsible open={openSections.header} onOpenChange={() => toggleSection('header')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Header
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.header ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={props.title}
              onChange={(e) => onUpdate('title', e.target.value)}
              placeholder="What Our Customers Say"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subtitle">Subtitle</Label>
            <Textarea
              id="subtitle"
              value={props.subtitle}
              onChange={(e) => onUpdate('subtitle', e.target.value)}
              placeholder="Real feedback from real people"
              rows={2}
            />
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Colors Section */}
      <Collapsible open={openSections.colors} onOpenChange={() => toggleSection('colors')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Colors
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.colors ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <ColorPicker
            value={props.backgroundColor || '210 40% 96.1%'}
            onChange={(value) => onUpdate('backgroundColor', value)}
            label="Section Background"
          />

          <ColorPicker
            value={props.cardBackgroundColor || '0 0% 100%'}
            onChange={(value) => onUpdate('cardBackgroundColor', value)}
            label="Card Background"
          />

          <ColorPicker
            value={props.quoteIconColor || '222.2 47.4% 11.2%'}
            onChange={(value) => onUpdate('quoteIconColor', value)}
            label="Quote Icon Color"
          />

          <div className="flex items-center justify-between">
            <Label htmlFor="showQuoteIcons">Show Quote Icons</Label>
            <Switch
              id="showQuoteIcons"
              checked={props.showQuoteIcons !== false}
              onCheckedChange={(checked) => onUpdate('showQuoteIcons', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="showAvatars">Show Avatars</Label>
            <Switch
              id="showAvatars"
              checked={props.showAvatars !== false}
              onCheckedChange={(checked) => onUpdate('showAvatars', checked)}
            />
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Layout Section */}
      <Collapsible open={openSections.layout} onOpenChange={() => toggleSection('layout')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Layout & Style
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.layout ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label>Display Style</Label>
            <Select
              value={props.layout}
              onValueChange={(value) => onUpdate('layout', value as 'grid' | 'carousel')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="grid">Grid</SelectItem>
                <SelectItem value="carousel">Carousel</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {props.layout === 'grid' && (
            <div className="space-y-2">
              <Label>Columns</Label>
              <Select
                value={String(props.columns || 3)}
                onValueChange={(value) => onUpdate('columns', parseInt(value) as 2 | 3 | 4)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Columns</SelectItem>
                  <SelectItem value="3">3 Columns</SelectItem>
                  <SelectItem value="4">4 Columns</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label>Card Style</Label>
            <Select
              value={props.cardStyle || 'minimal'}
              onValueChange={(value) => onUpdate('cardStyle', value as 'minimal' | 'bordered' | 'shadow')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="minimal">Minimal</SelectItem>
                <SelectItem value="bordered">Bordered</SelectItem>
                <SelectItem value="shadow">Shadow</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Testimonials Section */}
      <Collapsible open={openSections.testimonials} onOpenChange={() => toggleSection('testimonials')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Testimonials ({props.testimonials.length})
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.testimonials ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <Button variant="outline" size="sm" onClick={addTestimonial} className="w-full">
            <Plus className="h-3 w-3 mr-1" />
            Add Testimonial
          </Button>

          <div className="space-y-4">
            {props.testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="p-3 border rounded-md space-y-3 bg-muted/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">Testimonial {index + 1}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => removeTestimonial(index)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label>Quote</Label>
                  <Textarea
                    value={testimonial.quote}
                    onChange={(e) => updateTestimonial(index, { quote: e.target.value })}
                    placeholder="Customer quote..."
                    rows={3}
                  />
                </div>

                <ImageUploader
                  value={testimonial.avatar}
                  onChange={(url) => updateTestimonial(index, { avatar: url })}
                  label="Avatar"
                />

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label>Name</Label>
                    <Input
                      value={testimonial.author}
                      onChange={(e) => updateTestimonial(index, { author: e.target.value })}
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Input
                      value={testimonial.role}
                      onChange={(e) => updateTestimonial(index, { role: e.target.value })}
                      placeholder="Customer"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default TestimonialsInspector;
