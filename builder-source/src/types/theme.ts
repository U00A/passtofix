// Enhanced Theme System Types

export interface ColorScheme {
  primary: string;
  secondary: string;
  background: string;
  foreground: string;
  accent: string;
  muted: string;
  mutedForeground: string;
  border: string;
  success: string;
  warning: string;
  error: string;
}

export interface TypographyScheme {
  headingFont: string;
  bodyFont: string;
  arabicFont?: string;
  fontSizes: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    '4xl': string;
  };
  fontWeights: {
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
  };
  lineHeights: {
    tight: number;
    normal: number;
    relaxed: number;
  };
}

export interface LayoutConfig {
  containerWidth: 'boxed' | 'wide' | 'full';
  spacing: 'compact' | 'normal' | 'spacious';
  borderRadius: 'sharp' | 'rounded' | 'pill';
  shadows: 'none' | 'subtle' | 'prominent';
  gridColumns: 2 | 3 | 4;
}

export interface ThemePreset {
  name: string;
  colors: Partial<ColorScheme>;
  description?: string;
}

export interface FontOption {
  value: string;
  label: string;
  category: 'sans' | 'serif' | 'mono' | 'display';
  googleFont?: boolean;
}

export interface ArabicFontOption {
  value: string;
  label: string;
  googleFont?: boolean;
}

// Font options for the typography customizer
export const FONT_OPTIONS: FontOption[] = [
  { value: 'system', label: 'System Default', category: 'sans' },
  { value: 'inter', label: 'Inter', category: 'sans', googleFont: true },
  { value: 'poppins', label: 'Poppins', category: 'sans', googleFont: true },
  { value: 'roboto', label: 'Roboto', category: 'sans', googleFont: true },
  { value: 'open-sans', label: 'Open Sans', category: 'sans', googleFont: true },
  { value: 'lato', label: 'Lato', category: 'sans', googleFont: true },
  { value: 'montserrat', label: 'Montserrat', category: 'sans', googleFont: true },
  { value: 'raleway', label: 'Raleway', category: 'sans', googleFont: true },
  { value: 'ubuntu', label: 'Ubuntu', category: 'sans', googleFont: true },
  { value: 'playfair', label: 'Playfair Display', category: 'serif', googleFont: true },
  { value: 'merriweather', label: 'Merriweather', category: 'serif', googleFont: true },
  { value: 'roboto-mono', label: 'Roboto Mono', category: 'mono', googleFont: true },
  { value: 'fira-code', label: 'Fira Code', category: 'mono', googleFont: true },
  { value: 'orbitron', label: 'Orbitron', category: 'display', googleFont: true },
];

export const ARABIC_FONT_OPTIONS: ArabicFontOption[] = [
  { value: '', label: 'Same as body font' },
  { value: 'cairo', label: 'Cairo', googleFont: true },
  { value: 'tajawal', label: 'Tajawal', googleFont: true },
  { value: 'almarai', label: 'Almarai', googleFont: true },
  { value: 'amiri', label: 'Amiri', googleFont: true },
  { value: 'noto-sans-arabic', label: 'Noto Sans Arabic', googleFont: true },
];

// Color presets
export const COLOR_PRESETS: ThemePreset[] = [
  {
    name: 'Default',
    description: 'Clean blue accent',
    colors: {
      primary: '221 83% 53%',
      secondary: '210 40% 96%',
      background: '0 0% 100%',
      foreground: '222 47% 11%',
      accent: '210 40% 96%',
      muted: '210 40% 96%',
      mutedForeground: '215 16% 47%',
      border: '214 32% 91%',
    },
  },
  {
    name: 'Dark Mode',
    description: 'Elegant dark theme',
    colors: {
      primary: '217 91% 60%',
      secondary: '215 28% 17%',
      background: '222 47% 11%',
      foreground: '210 40% 98%',
      accent: '215 28% 17%',
      muted: '215 28% 17%',
      mutedForeground: '217 10% 64%',
      border: '215 28% 17%',
    },
  },
  {
    name: 'Elegant Purple',
    description: 'Sophisticated violet tones',
    colors: {
      primary: '262 83% 58%',
      secondary: '262 30% 96%',
      background: '0 0% 100%',
      foreground: '262 47% 11%',
      accent: '262 30% 96%',
      muted: '262 30% 96%',
      mutedForeground: '262 16% 47%',
      border: '262 32% 91%',
    },
  },
  {
    name: 'Emerald',
    description: 'Fresh green palette',
    colors: {
      primary: '142 76% 36%',
      secondary: '142 76% 96%',
      background: '0 0% 100%',
      foreground: '142 47% 11%',
      accent: '142 76% 96%',
      muted: '142 30% 96%',
      mutedForeground: '142 16% 47%',
      border: '142 32% 91%',
    },
  },
  {
    name: 'Sunset',
    description: 'Warm orange vibes',
    colors: {
      primary: '24 95% 53%',
      secondary: '24 30% 96%',
      background: '0 0% 100%',
      foreground: '24 47% 11%',
      accent: '24 30% 96%',
      muted: '24 30% 96%',
      mutedForeground: '24 16% 47%',
      border: '24 32% 91%',
    },
  },
  {
    name: 'Rose',
    description: 'Romantic pink hues',
    colors: {
      primary: '346 77% 50%',
      secondary: '346 30% 96%',
      background: '0 0% 100%',
      foreground: '346 47% 11%',
      accent: '346 30% 96%',
      muted: '346 30% 96%',
      mutedForeground: '346 16% 47%',
      border: '346 32% 91%',
    },
  },
  {
    name: 'Midnight',
    description: 'Deep navy aesthetic',
    colors: {
      primary: '45 93% 47%',
      secondary: '222 28% 17%',
      background: '222 47% 8%',
      foreground: '210 40% 98%',
      accent: '222 28% 17%',
      muted: '222 28% 17%',
      mutedForeground: '217 10% 64%',
      border: '222 28% 17%',
    },
  },
  {
    name: 'Minimal',
    description: 'Pure black and white',
    colors: {
      primary: '0 0% 9%',
      secondary: '0 0% 96%',
      background: '0 0% 100%',
      foreground: '0 0% 9%',
      accent: '0 0% 96%',
      muted: '0 0% 96%',
      mutedForeground: '0 0% 45%',
      border: '0 0% 89%',
    },
  },
];

// Default typography scheme
export const DEFAULT_TYPOGRAPHY: TypographyScheme = {
  headingFont: 'inter',
  bodyFont: 'inter',
  arabicFont: '',
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
  },
  fontWeights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeights: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// Default layout config
export const DEFAULT_LAYOUT: LayoutConfig = {
  containerWidth: 'wide',
  spacing: 'normal',
  borderRadius: 'rounded',
  shadows: 'subtle',
  gridColumns: 4,
};
