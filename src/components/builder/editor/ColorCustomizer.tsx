import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, Palette, Check } from 'lucide-react';
import { useState } from 'react';
import { ThemeColors } from '@/types/storefront';
import { cn } from '@/lib/utils';
import ColorPicker from './ColorPicker';
import { colorPresets } from '@/lib/builder/themePresets';

export interface ThemePreset {
  name: string;
  description: string;
  colors: Partial<ThemeColors>;
}

export const COLOR_PRESETS: ThemePreset[] = colorPresets.map(preset => ({
  name: preset.name,
  description: preset.description,
  colors: {
    primary: preset.colors.primary,
    secondary: preset.colors.secondary,
    background: preset.colors.background,
    foreground: preset.colors.foreground,
    accent: preset.colors.accent
  }
}));

interface ColorCustomizerProps {
  colors: ThemeColors;
  onUpdateColors: (colors: ThemeColors) => void;
}

const colorOptions: { key: keyof ThemeColors; label: string; description: string }[] = [
  { key: 'primary', label: 'Primary Color', description: 'Main brand color' },
  { key: 'secondary', label: 'Secondary Color', description: 'Accent color' },
  { key: 'background', label: 'Background', description: 'Page background' },
  { key: 'foreground', label: 'Text Color', description: 'Main text' },
  { key: 'accent', label: 'Accent Color', description: 'Highlights and accents' },
];

const ColorCustomizer = ({ colors, onUpdateColors }: ColorCustomizerProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const [showPresets, setShowPresets] = useState(true);

  const updateColor = (key: keyof ThemeColors, value: string) => {
    onUpdateColors({
      ...colors,
      [key]: value,
    });
  };

  const applyPreset = (preset: ThemePreset) => {
    onUpdateColors({
      ...colors,
      ...preset.colors,
    } as ThemeColors);
  };

  const isPresetActive = (preset: ThemePreset): boolean => {
    return Object.entries(preset.colors).every(
      ([key, value]) => colors[key as keyof ThemeColors] === value
    );
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="w-full justify-between p-3 h-auto">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            <span className="font-medium">Colors</span>
          </div>
          <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-4 px-3 pb-3">
        {/* Color Presets */}
        <Collapsible open={showPresets} onOpenChange={setShowPresets}>
          <CollapsibleTrigger asChild>
            <Button variant="outline" size="sm" className="w-full justify-between">
              <span>Color Presets</span>
              <ChevronDown className={cn("h-3 w-3 transition-transform", showPresets && "rotate-180")} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-2">
            <div className="grid grid-cols-4 gap-2">
              {COLOR_PRESETS.map((preset) => {
                const isActive = isPresetActive(preset);
                return (
                  <button
                    key={preset.name}
                    onClick={() => applyPreset(preset)}
                    className={cn(
                      "relative flex flex-col items-center p-2 rounded-lg border transition-all hover:border-primary",
                      isActive && "border-primary ring-1 ring-primary"
                    )}
                    title={preset.description}
                  >
                    {isActive && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                        <Check className="h-2.5 w-2.5 text-primary-foreground" />
                      </div>
                    )}
                    <div className="flex gap-0.5 mb-1">
                      <div 
                        className="w-4 h-4 rounded-sm"
                        style={{ backgroundColor: preset.colors.primary ? `hsl(${preset.colors.primary})` : undefined }}
                      />
                      <div 
                        className="w-4 h-4 rounded-sm"
                        style={{ backgroundColor: preset.colors.secondary ? `hsl(${preset.colors.secondary})` : undefined }}
                      />
                      <div 
                        className="w-4 h-4 rounded-sm border"
                        style={{ backgroundColor: preset.colors.background ? `hsl(${preset.colors.background})` : undefined }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground truncate w-full text-center">
                      {preset.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Individual Color Pickers */}
        <div className="space-y-3">
          {colorOptions.map((option) => (
            <ColorPicker
              key={option.key}
              label={option.label}
              value={colors[option.key]}
              onChange={(value) => updateColor(option.key, value)}
            />
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default ColorCustomizer;
