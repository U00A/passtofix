import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, LayoutGrid, Square, Columns, Layers } from 'lucide-react';
import { useState } from 'react';
import { StorefrontTheme } from '@/types/storefront';
import { LayoutConfig, DEFAULT_LAYOUT } from '@/types/theme';
import { cn } from '@/lib/utils';

interface LayoutCustomizerProps {
  theme: StorefrontTheme;
  layout?: LayoutConfig;
  onUpdateTheme: (theme: StorefrontTheme) => void;
  onUpdateLayout?: (layout: LayoutConfig) => void;
}

const containerOptions = [
  { value: 'boxed', label: 'Boxed', description: '1200px max' },
  { value: 'wide', label: 'Wide', description: '1400px max' },
  { value: 'full', label: 'Full', description: '100% width' },
];

const spacingOptions = [
  { value: 'compact', label: 'Compact' },
  { value: 'normal', label: 'Normal' },
  { value: 'spacious', label: 'Spacious' },
];

const radiusOptions = [
  { value: '0rem', layoutValue: 'sharp', label: 'Sharp', preview: 'rounded-none' },
  { value: '0.5rem', layoutValue: 'rounded', label: 'Rounded', preview: 'rounded' },
  { value: '1.5rem', layoutValue: 'pill', label: 'Pill', preview: 'rounded-full' },
];

const shadowOptions = [
  { value: 'none', label: 'None' },
  { value: 'subtle', label: 'Subtle' },
  { value: 'prominent', label: 'Prominent' },
];

const gridOptions = [2, 3, 4];

const LayoutCustomizer = ({ 
  theme, 
  layout = DEFAULT_LAYOUT,
  onUpdateTheme,
  onUpdateLayout,
}: LayoutCustomizerProps) => {
  const [isOpen, setIsOpen] = useState(true);

  const updateLayout = (key: keyof LayoutConfig, value: LayoutConfig[keyof LayoutConfig]) => {
    if (onUpdateLayout) {
      onUpdateLayout({
        ...layout,
        [key]: value,
      });
    }

    // Also update theme radius if border radius changed
    if (key === 'borderRadius') {
      const radiusMap: Record<string, '0rem' | '0.5rem' | '1.5rem'> = {
        sharp: '0rem',
        rounded: '0.5rem',
        pill: '1.5rem',
      };
      onUpdateTheme({
        ...theme,
        radius: radiusMap[value as string] || '0.5rem',
      });
    }
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="w-full justify-between p-3 h-auto">
          <div className="flex items-center gap-2">
            <LayoutGrid className="h-4 w-4" />
            <span className="font-medium">Layout & Shape</span>
          </div>
          <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-4 px-3 pb-3">
        {/* Border Radius */}
        <div className="space-y-2">
          <Label>Border Radius</Label>
          <div className="grid grid-cols-3 gap-2">
            {radiusOptions.map((option) => (
              <Button
                key={option.value}
                variant={theme.radius === option.value ? 'default' : 'outline'}
                size="sm"
                className="flex flex-col h-auto py-3 gap-2"
                onClick={() => {
                  onUpdateTheme({ ...theme, radius: option.value as StorefrontTheme['radius'] });
                  if (onUpdateLayout) {
                    onUpdateLayout({ ...layout, borderRadius: option.layoutValue as LayoutConfig['borderRadius'] });
                  }
                }}
              >
                <div 
                  className={cn(
                    "w-8 h-8 border-2 border-current",
                    option.preview
                  )} 
                />
                <span className="text-xs">{option.label}</span>
              </Button>
            ))}
          </div>
          
          {/* Preview */}
          <div className="flex gap-2 pt-2">
            <div 
              className="w-12 h-12 bg-primary"
              style={{ borderRadius: theme.radius }}
            />
            <div 
              className="flex-1 h-10 bg-secondary flex items-center justify-center text-xs"
              style={{ borderRadius: theme.radius }}
            >
              Button Preview
            </div>
          </div>
        </div>

        {/* Container Width */}
        {onUpdateLayout && (
          <>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Square className="h-3 w-3" />
                Container Width
              </Label>
              <div className="grid grid-cols-3 gap-2">
                {containerOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={layout.containerWidth === option.value ? 'default' : 'outline'}
                    size="sm"
                    className="flex-col h-auto py-2"
                    onClick={() => updateLayout('containerWidth', option.value as LayoutConfig['containerWidth'])}
                  >
                    <span className="font-medium">{option.label}</span>
                    <span className="text-xs text-muted-foreground">{option.description}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Spacing */}
            <div className="space-y-2">
              <Label>Spacing</Label>
              <div className="grid grid-cols-3 gap-2">
                {spacingOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={layout.spacing === option.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => updateLayout('spacing', option.value as LayoutConfig['spacing'])}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Shadows */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Layers className="h-3 w-3" />
                Shadow Style
              </Label>
              <div className="grid grid-cols-3 gap-2">
                {shadowOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={layout.shadows === option.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => updateLayout('shadows', option.value as LayoutConfig['shadows'])}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Grid Columns */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Columns className="h-3 w-3" />
                Product Grid Columns
              </Label>
              <div className="grid grid-cols-3 gap-2">
                {gridOptions.map((cols) => (
                  <Button
                    key={cols}
                    variant={layout.gridColumns === cols ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => updateLayout('gridColumns', cols as LayoutConfig['gridColumns'])}
                  >
                    {cols} Columns
                  </Button>
                ))}
              </div>
            </div>
          </>
        )}
      </CollapsibleContent>
    </Collapsible>
  );
};

export default LayoutCustomizer;
