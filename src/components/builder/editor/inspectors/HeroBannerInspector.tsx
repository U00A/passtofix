import { HeroBannerProps } from '@/types/storefront';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown } from 'lucide-react';
import ImageUploader from '../ImageUploader';
import ColorPicker from '../ColorPicker';
import { useState } from 'react';

interface HeroBannerInspectorProps {
  props: HeroBannerProps;
  onUpdate: <K extends keyof HeroBannerProps>(key: K, value: HeroBannerProps[K]) => void;
}

const HeroBannerInspector = ({ props, onUpdate }: HeroBannerInspectorProps) => {
  const [openSections, setOpenSections] = useState({
    content: true,
    colors: true,
    layout: true,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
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
            <Label htmlFor="title">Headline</Label>
            <Input
              id="title"
              value={props.title}
              onChange={(e) => onUpdate('title', e.target.value)}
              placeholder="Enter headline..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subtitle">Subtitle</Label>
            <Textarea
              id="subtitle"
              value={props.subtitle}
              onChange={(e) => onUpdate('subtitle', e.target.value)}
              placeholder="Enter subtitle..."
              rows={2}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="showCta">Show CTA Button</Label>
            <Switch
              id="showCta"
              checked={props.showCta !== false}
              onCheckedChange={(checked) => onUpdate('showCta', checked)}
            />
          </div>

          {props.showCta !== false && (
            <>
              <div className="space-y-2">
                <Label htmlFor="ctaText">Button Text</Label>
                <Input
                  id="ctaText"
                  value={props.ctaText}
                  onChange={(e) => onUpdate('ctaText', e.target.value)}
                  placeholder="Shop Now"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ctaLink">Button Link</Label>
                <Input
                  id="ctaLink"
                  value={props.ctaLink}
                  onChange={(e) => onUpdate('ctaLink', e.target.value)}
                  placeholder="https://..."
                />
              </div>
            </>
          )}
        </CollapsibleContent>
      </Collapsible>

      {/* Colors Section */}
      <Collapsible open={openSections.colors} onOpenChange={() => toggleSection('colors')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Colors & Background
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.colors ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <ImageUploader
            value={props.backgroundImage}
            onChange={(url) => onUpdate('backgroundImage', url)}
            label="Background Image"
          />

          <ColorPicker
            value={props.backgroundColor}
            onChange={(value) => onUpdate('backgroundColor', value)}
            label="Background Color"
          />

          <div className="space-y-2">
            <Label>Overlay Opacity: {Math.round(props.overlayOpacity * 100)}%</Label>
            <Slider
              value={[(props.overlayOpacity || 0) * 100]}
              onValueChange={(vals) => onUpdate('overlayOpacity', vals[0] / 100)}
              max={100}
              step={5}
            />
          </div>

          <ColorPicker
            value={props.textColor || '0 0% 100%'}
            onChange={(value) => onUpdate('textColor', value)}
            label="Text Color"
          />

          {props.showCta !== false && (
            <>
              <ColorPicker
                value={props.ctaButtonColor || '222.2 47.4% 11.2%'}
                onChange={(value) => onUpdate('ctaButtonColor', value)}
                label="CTA Button Color"
              />

              <ColorPicker
                value={props.ctaTextColor || '0 0% 100%'}
                onChange={(value) => onUpdate('ctaTextColor', value)}
                label="CTA Text Color"
              />
            </>
          )}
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
            <Label>Alignment</Label>
            <Select
              value={props.alignment}
              onValueChange={(value) => onUpdate('alignment', value as 'left' | 'center' | 'right')}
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
            <Label>Height</Label>
            <Select
              value={props.height}
              onValueChange={(value) => onUpdate('height', value as 'compact' | 'standard' | 'fullscreen')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="compact">Compact (300px)</SelectItem>
                <SelectItem value="standard">Standard (500px)</SelectItem>
                <SelectItem value="fullscreen">Full Screen</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Vertical Padding</Label>
            <Select
              value={props.padding || 'standard'}
              onValueChange={(value) => onUpdate('padding', value as 'compact' | 'standard' | 'spacious')}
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

export default HeroBannerInspector;
