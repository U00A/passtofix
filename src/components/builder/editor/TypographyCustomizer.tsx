import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, Type } from 'lucide-react';
import { useState } from 'react';
import { ThemeTypography } from '@/types/storefront';
import { cn } from '@/lib/utils';
import { TypographyScheme } from '@/types/theme';

const FONT_OPTIONS = [
  { value: 'system', label: 'System Default' },
  { value: 'inter', label: 'Inter' },
  { value: 'poppins', label: 'Poppins' },
  { value: 'playfair', label: 'Playfair Display' },
  { value: 'roboto-mono', label: 'Roboto Mono' },
];

const ARABIC_FONT_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'cairo', label: 'Cairo' },
  { value: 'amiri', label: 'Amiri' },
];

interface TypographyCustomizerProps {
  typography: ThemeTypography;
  extendedTypography?: TypographyScheme;
  onUpdateTypography: (typography: ThemeTypography) => void;
  onUpdateExtendedTypography?: (typography: TypographyScheme) => void;
}

const scaleOptions = [
  { value: 'compact', label: 'Compact', description: 'Tighter spacing, smaller sizes' },
  { value: 'default', label: 'Default', description: 'Balanced sizing' },
  { value: 'spacious', label: 'Spacious', description: 'Larger sizes, more breathing room' },
];

const TypographyCustomizer = ({ 
  typography, 
  extendedTypography,
  onUpdateTypography,
  onUpdateExtendedTypography,
}: TypographyCustomizerProps) => {
  const [isOpen, setIsOpen] = useState(true);

  const updateFont = (key: 'fontFamily' | 'headingFont' | 'bodyFont', value: string) => {
    if (key === 'fontFamily') {
      onUpdateTypography({
        ...typography,
        fontFamily: value as ThemeTypography['fontFamily'],
      });
    }
    
    if (extendedTypography && onUpdateExtendedTypography) {
      onUpdateExtendedTypography({
        ...extendedTypography,
        [key === 'fontFamily' ? 'bodyFont' : key]: value,
      });
    }
  };

  const updateArabicFont = (value: string) => {
    if (extendedTypography && onUpdateExtendedTypography) {
      onUpdateExtendedTypography({
        ...extendedTypography,
        arabicFont: value,
      });
    }
  };

  // Get font family string for preview
  const getFontPreviewStyle = (font: string): React.CSSProperties => {
    const fontMap: Record<string, string> = {
      system: 'system-ui, sans-serif',
      inter: 'Inter, sans-serif',
      poppins: 'Poppins, sans-serif',
      roboto: 'Roboto, sans-serif',
      'open-sans': 'Open Sans, sans-serif',
      lato: 'Lato, sans-serif',
      montserrat: 'Montserrat, sans-serif',
      raleway: 'Raleway, sans-serif',
      ubuntu: 'Ubuntu, sans-serif',
      playfair: 'Playfair Display, serif',
      merriweather: 'Merriweather, serif',
      'roboto-mono': 'Roboto Mono, monospace',
      'fira-code': 'Fira Code, monospace',
      orbitron: 'Orbitron, sans-serif',
    };
    return { fontFamily: fontMap[font] || fontMap.system };
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="w-full justify-between p-3 h-auto">
          <div className="flex items-center gap-2">
            <Type className="h-4 w-4" />
            <span className="font-medium">Typography</span>
          </div>
          <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-4 px-3 pb-3">
        {/* Font Family */}
        <div className="space-y-2">
          <Label>Font Family</Label>
          <Select
            value={typography.fontFamily}
            onValueChange={(value) => updateFont('fontFamily', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FONT_OPTIONS.map((font) => (
                <SelectItem key={font.value} value={font.value}>
                  <span style={getFontPreviewStyle(font.value)}>{font.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {/* Font Preview */}
          <div 
            className="p-3 border rounded-md bg-muted/30"
            style={getFontPreviewStyle(typography.fontFamily)}
          >
            <p className="text-lg font-bold">Heading Preview</p>
            <p className="text-sm">Body text: The quick brown fox jumps over the lazy dog.</p>
          </div>
        </div>

        {/* Extended Typography: Separate Heading/Body Fonts */}
        {extendedTypography && onUpdateExtendedTypography && (
          <>
            <div className="space-y-2">
              <Label>Heading Font</Label>
              <Select
                value={extendedTypography.headingFont || typography.fontFamily}
                onValueChange={(value) => updateFont('headingFont', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONT_OPTIONS.map((font) => (
                    <SelectItem key={font.value} value={font.value}>
                      <span style={getFontPreviewStyle(font.value)}>{font.label}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Body Font</Label>
              <Select
                value={extendedTypography.bodyFont || typography.fontFamily}
                onValueChange={(value) => updateFont('bodyFont', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONT_OPTIONS.map((font) => (
                    <SelectItem key={font.value} value={font.value}>
                      <span style={getFontPreviewStyle(font.value)}>{font.label}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Arabic Font */}
            <div className="space-y-2">
              <Label>Arabic Font (RTL)</Label>
              <Select
                value={extendedTypography.arabicFont || ''}
                onValueChange={updateArabicFont}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Same as body font" />
                </SelectTrigger>
                <SelectContent>
                  {ARABIC_FONT_OPTIONS.map((font) => (
                    <SelectItem key={font.value || 'default'} value={font.value}>
                      {font.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {/* Text Scale */}
        <div className="space-y-2">
          <Label>Text Scale</Label>
          <div className="grid grid-cols-3 gap-2">
            {scaleOptions.map((option) => (
              <Button
                key={option.value}
                variant={typography.scale === option.value ? 'default' : 'outline'}
                size="sm"
                className="flex-col h-auto py-2"
                onClick={() => onUpdateTypography({ ...typography, scale: option.value as ThemeTypography['scale'] })}
              >
                <span className="font-medium">{option.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default TypographyCustomizer;
