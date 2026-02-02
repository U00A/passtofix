import { StorefrontTheme, StorefrontBranding } from '@/types/storefront';
import { LayoutConfig, TypographyScheme } from '@/types/theme';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sun, Moon, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import ImageUploader from './ImageUploader';
import ColorCustomizer from './ColorCustomizer';
import TypographyCustomizer from './TypographyCustomizer';
import LayoutCustomizer from './LayoutCustomizer';
import { defaultTheme } from '@/types/storefront';

interface ThemePanelProps {
  theme: StorefrontTheme;
  branding: StorefrontBranding;
  layout?: LayoutConfig;
  extendedTypography?: TypographyScheme;
  onUpdateTheme: (theme: StorefrontTheme) => void;
  onUpdateBranding: (branding: StorefrontBranding) => void;
  onUpdateLayout?: (layout: LayoutConfig) => void;
  onUpdateExtendedTypography?: (typography: TypographyScheme) => void;
}

const ThemePanel = ({ 
  theme, 
  branding, 
  layout,
  extendedTypography,
  onUpdateTheme, 
  onUpdateBranding,
  onUpdateLayout,
  onUpdateExtendedTypography,
}: ThemePanelProps) => {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleReset = () => {
    onUpdateTheme(defaultTheme);
    setShowResetConfirm(false);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b flex items-center justify-between">
        <div>
          <h2 className="font-semibold">Theme Settings</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Customize your storefront&apos;s look and feel
          </p>
        </div>
        <Button 
          variant="ghost" 
          size="icon"
          className="h-8 w-8"
          onClick={() => setShowResetConfirm(!showResetConfirm)}
          title="Reset to defaults"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      {showResetConfirm && (
        <div className="p-3 bg-muted/50 border-b flex items-center justify-between">
          <span className="text-sm">Reset theme to defaults?</span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => setShowResetConfirm(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="destructive" onClick={handleReset}>
              Reset
            </Button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {/* Branding Section */}
        <div className="p-4 border-b space-y-4">
          <h3 className="text-sm font-medium text-muted-foreground">Branding</h3>
          
          <ImageUploader
            value={branding.logo}
            onChange={(url) => onUpdateBranding({ ...branding, logo: url })}
            label="Store Logo"
          />

          <div className="space-y-2">
            <Label htmlFor="storeName">Store Name</Label>
            <Input
              id="storeName"
              value={branding.storeName}
              onChange={(e) => onUpdateBranding({ ...branding, storeName: e.target.value })}
              placeholder="My Store"
            />
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="p-4 border-b space-y-3">
          <Label>Display Mode</Label>
          <div className="flex gap-2">
            <Button
              variant={theme.mode === 'light' ? 'default' : 'outline'}
              size="sm"
              className="flex-1"
              onClick={() => onUpdateTheme({ ...theme, mode: 'light' })}
            >
              <Sun className="h-4 w-4 mr-2" />
              Light
            </Button>
            <Button
              variant={theme.mode === 'dark' ? 'default' : 'outline'}
              size="sm"
              className="flex-1"
              onClick={() => onUpdateTheme({ ...theme, mode: 'dark' })}
            >
              <Moon className="h-4 w-4 mr-2" />
              Dark
            </Button>
          </div>
        </div>

        {/* Color Customizer */}
        <div className="border-b">
          <ColorCustomizer
            colors={theme.colors}
            onUpdateColors={(colors) => onUpdateTheme({ ...theme, colors })}
          />
        </div>

        {/* Typography Customizer */}
        <div className="border-b">
          <TypographyCustomizer
            typography={theme.typography}
            extendedTypography={extendedTypography}
            onUpdateTypography={(typography) => onUpdateTheme({ ...theme, typography })}
            onUpdateExtendedTypography={onUpdateExtendedTypography}
          />
        </div>

        {/* Layout Customizer */}
        <div className="border-b">
          <LayoutCustomizer
            theme={theme}
            layout={layout}
            onUpdateTheme={onUpdateTheme}
            onUpdateLayout={onUpdateLayout}
          />
        </div>
      </div>
    </div>
  );
};

export default ThemePanel;
