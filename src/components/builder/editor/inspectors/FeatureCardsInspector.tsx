import { FeatureCardsProps, FeatureItem } from '@/types/storefront';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, Plus, Trash2 } from 'lucide-react';
import ColorPicker from '../ColorPicker';
import { useState } from 'react';

const iconOptions = [
  'Truck', 'Shield', 'RotateCcw', 'Star', 'Heart', 'Zap', 'Clock', 'Gift', 
  'Award', 'CheckCircle', 'ThumbsUp', 'Headphones', 'CreditCard', 'Package'
];

interface FeatureCardsInspectorProps {
  props: FeatureCardsProps;
  onUpdate: <K extends keyof FeatureCardsProps>(key: K, value: FeatureCardsProps[K]) => void;
}

const FeatureCardsInspector = ({ props, onUpdate }: FeatureCardsInspectorProps) => {
  const [openSections, setOpenSections] = useState({
    header: true,
    colors: false,
    layout: false,
    features: true,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const updateFeature = (index: number, updates: Partial<FeatureItem>) => {
    const newFeatures = [...props.features];
    newFeatures[index] = { ...newFeatures[index], ...updates };
    onUpdate('features', newFeatures);
  };

  const addFeature = () => {
    const newFeature: FeatureItem = {
      id: `feature-${Date.now()}`,
      icon: 'Star',
      title: 'New Feature',
      description: 'Describe this feature...',
    };
    onUpdate('features', [...props.features, newFeature]);
  };

  const removeFeature = (index: number) => {
    const newFeatures = props.features.filter((_, i) => i !== index);
    onUpdate('features', newFeatures);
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
              placeholder="Why Choose Us"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subtitle">Subtitle</Label>
            <Textarea
              id="subtitle"
              value={props.subtitle}
              onChange={(e) => onUpdate('subtitle', e.target.value)}
              placeholder="Features that set us apart"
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
            value={props.backgroundColor || '0 0% 100%'}
            onChange={(value) => onUpdate('backgroundColor', value)}
            label="Section Background"
          />

          <ColorPicker
            value={props.cardBackgroundColor || '210 40% 96.1%'}
            onChange={(value) => onUpdate('cardBackgroundColor', value)}
            label="Card Background"
          />

          <div className="flex items-center justify-between">
            <Label htmlFor="showIcons">Show Icons</Label>
            <Switch
              id="showIcons"
              checked={props.showIcons !== false}
              onCheckedChange={(checked) => onUpdate('showIcons', checked)}
            />
          </div>

          {props.showIcons !== false && (
            <>
              <ColorPicker
                value={props.iconColor || '222.2 47.4% 11.2%'}
                onChange={(value) => onUpdate('iconColor', value)}
                label="Icon Color"
              />

              <ColorPicker
                value={props.iconBackgroundColor || '222.2 47.4% 11.2%'}
                onChange={(value) => onUpdate('iconBackgroundColor', value)}
                label="Icon Background"
              />
            </>
          )}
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
            <Label>Columns</Label>
            <Select
              value={String(props.columns)}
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

          <div className="space-y-2">
            <Label>Text Alignment</Label>
            <Select
              value={props.textAlignment || 'center'}
              onValueChange={(value) => onUpdate('textAlignment', value as 'left' | 'center')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Left</SelectItem>
                <SelectItem value="center">Center</SelectItem>
              </SelectContent>
            </Select>
          </div>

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

      {/* Features Section */}
      <Collapsible open={openSections.features} onOpenChange={() => toggleSection('features')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Features ({props.features.length})
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.features ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <Button variant="outline" size="sm" onClick={addFeature} className="w-full">
            <Plus className="h-3 w-3 mr-1" />
            Add Feature
          </Button>

          <div className="space-y-4">
            {props.features.map((feature, index) => (
              <div key={feature.id} className="p-3 border rounded-md space-y-3 bg-muted/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">Feature {index + 1}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => removeFeature(index)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label>Icon</Label>
                  <Select
                    value={feature.icon}
                    onValueChange={(value) => updateFeature(index, { icon: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {iconOptions.map((icon) => (
                        <SelectItem key={icon} value={icon}>
                          {icon}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input
                    value={feature.title}
                    onChange={(e) => updateFeature(index, { title: e.target.value })}
                    placeholder="Feature title"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={feature.description}
                    onChange={(e) => updateFeature(index, { description: e.target.value })}
                    placeholder="Feature description..."
                    rows={2}
                  />
                </div>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default FeatureCardsInspector;
