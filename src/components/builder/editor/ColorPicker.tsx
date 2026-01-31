import { useState, useEffect, useCallback } from 'react';
import { ColorPicker as ReactColorPicker, useColor, IColor } from 'react-color-palette';
import 'react-color-palette/css';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Label } from '@/components/ui/label';

interface ColorPickerProps {
  value: string; // HSL string like "222.2 47.4% 11.2%"
  onChange: (value: string) => void;
  label: string;
}

// Convert HSL string to hex
const hslStringToHex = (hslString: string): string => {
  try {
    const parts = hslString.split(' ');
    if (parts.length < 3) return '#000000';
    
    const h = parseFloat(parts[0]) || 0;
    const s = parseFloat(parts[1]) / 100 || 0;
    const l = parseFloat(parts[2]) / 100 || 0;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c / 2;

    let r = 0, g = 0, b = 0;
    if (h >= 0 && h < 60) { r = c; g = x; b = 0; }
    else if (h >= 60 && h < 120) { r = x; g = c; b = 0; }
    else if (h >= 120 && h < 180) { r = 0; g = c; b = x; }
    else if (h >= 180 && h < 240) { r = 0; g = x; b = c; }
    else if (h >= 240 && h < 300) { r = x; g = 0; b = c; }
    else { r = c; g = 0; b = x; }

    const toHex = (n: number) => {
      const hex = Math.round((n + m) * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  } catch {
    return '#000000';
  }
};

// Convert hex to HSL string
const hexToHslString = (hex: string): string => {
  try {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return '0 0% 0%';

    const r = parseInt(result[1], 16) / 255;
    const g = parseInt(result[2], 16) / 255;
    const b = parseInt(result[3], 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }

    return `${(h * 360).toFixed(1)} ${(s * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%`;
  } catch {
    return '0 0% 0%';
  }
};

const ColorPicker = ({ value, onChange, label }: ColorPickerProps) => {
  const [color, setColor] = useColor(hslStringToHex(value));
  const [isOpen, setIsOpen] = useState(false);

  // Update internal color when value prop changes
  useEffect(() => {
    const newHex = hslStringToHex(value);
    if (newHex.toLowerCase() !== color.hex.toLowerCase()) {
      setColor({ ...color, hex: newHex });
    }
  }, [value, color]);

  const handleColorChange = useCallback((newColor: IColor) => {
    setColor(newColor);
    const hslString = hexToHslString(newColor.hex);
    onChange(hslString);
  }, [onChange, setColor]);

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-md border bg-background p-2 hover:bg-accent transition-colors"
          >
            <div
              className="h-8 w-8 rounded-md border shadow-sm shrink-0"
              style={{ backgroundColor: `hsl(${value})` }}
            />
            <div className="flex-1 text-left">
              <div className="text-xs text-muted-foreground">HSL</div>
              <div className="text-sm font-mono truncate">{value}</div>
            </div>
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-3" align="start">
          <ReactColorPicker
            color={color}
            onChange={handleColorChange}
            height={150}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default ColorPicker;
