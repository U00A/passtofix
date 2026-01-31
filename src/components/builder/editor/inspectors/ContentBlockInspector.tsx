import { StorefrontSection, ContentBlockProps } from '@/types/storefront';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown } from 'lucide-react';
import ColorPicker from '../ColorPicker';
import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';

// Simple mocked RichTextEditor for now to avoid circular deps with BlockLibrary
const RichTextEditor = ({ content, onChange }: { content: string, onChange: (val: string) => void }) => {
  return (
    <Textarea
      value={content}
      onChange={(e) => onChange(e.target.value)}
      className="min-h-[200px]"
    />
  );
};

interface ContentBlockInspectorProps {
  section: StorefrontSection;
  onUpdate: (section: StorefrontSection) => void;
}

const ContentBlockInspector = ({ section, onUpdate }: ContentBlockInspectorProps) => {
  const props = section.props as ContentBlockProps;
  const [openSections, setOpenSections] = useState({
    content: true,
    colors: false,
    layout: false,
  });

  const toggleSection = (sectionKey: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [sectionKey]: !prev[sectionKey] }));
  };

  const updateProp = <K extends keyof ContentBlockProps>(key: K, value: ContentBlockProps[K]) => {
    onUpdate({
      ...section,
      props: { ...props, [key]: value },
    });
  };

  return (
    <div className="space-y-4">
      {/* Content Section */}
      <Collapsible open={openSections.content} onOpenChange={() => toggleSection('content')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Content
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.content ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="title">Section Title (optional)</Label>
            <Input
              id="title"
              value={props.title}
              onChange={(e) => updateProp('title', e.target.value)}
              placeholder="About Us"
            />
          </div>

          <div className="space-y-2">
            <Label>Content</Label>
            <RichTextEditor
              content={props.content}
              onChange={(content) => updateProp('content', content)}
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
            value={props.backgroundColor || '0 0% 100%'}
            onChange={(value) => updateProp('backgroundColor', value)}
            label="Section Background"
          />

          <ColorPicker
            value={props.textColor || '222.2 84% 4.9%'}
            onChange={(value) => updateProp('textColor', value)}
            label="Text Color"
          />
        </CollapsibleContent>
      </Collapsible>

      {/* Layout Section */}
      <Collapsible open={openSections.layout} onOpenChange={() => toggleSection('layout')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Layout
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.layout ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label>Container Width</Label>
            <div className="flex gap-2">
              {(['narrow', 'medium', 'full'] as const).map((width) => (
                <button
                  key={width}
                  onClick={() => updateProp('maxWidth', width)}
                  className={`flex-1 py-2 px-3 text-xs rounded-md border transition-colors ${
                    props.maxWidth === width
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background hover:bg-muted'
                  }`}
                >
                  {width.charAt(0).toUpperCase() + width.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Text Alignment</Label>
            <Select
              value={props.textAlignment || 'left'}
              onValueChange={(value) => updateProp('textAlignment', value as 'left' | 'center' | 'right')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="right">Right</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Vertical Padding</Label>
            <Select
              value={props.padding || 'standard'}
              onValueChange={(value) => updateProp('padding', value as 'compact' | 'standard' | 'spacious')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="compact">Compact</SelectItem>
                <SelectItem value="standard">Standard</SelectItem>
                <SelectItem value="spacious">Spacious</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default ContentBlockInspector;
