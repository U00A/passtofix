/**
 * Theme Presets for Storefront Builder
 * Provides pre-configured color schemes, fonts, and complete themes
 */

// ===== COLOR PRESETS =====
export interface ColorPreset {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    card: string;
  };
}

export const colorPresets: ColorPreset[] = [
  {
    id: 'tech-blue',
    name: 'Tech Blue',
    description: 'Modern and professional blue theme',
    colors: {
      primary: '217 91% 60%',      // Bright blue
      secondary: '210 40% 96%',    // Light blue-gray
      accent: '199 89% 48%',       // Cyan
      background: '0 0% 100%',     // White
      foreground: '222 47% 11%',   // Dark blue-gray
      muted: '210 40% 96%',        // Light gray
      card: '0 0% 100%',           // White
    },
  },
  {
    id: 'algerian-green',
    name: 'Algerian Green',
    description: 'Inspired by the Algerian flag',
    colors: {
      primary: '142 76% 36%',      // Green
      secondary: '0 0% 95%',       // Light gray
      accent: '0 84% 60%',         // Red accent
      background: '0 0% 100%',     // White
      foreground: '0 0% 9%',       // Almost black
      muted: '0 0% 96%',           // Very light gray
      card: '0 0% 100%',           // White
    },
  },
  {
    id: 'sunset-orange',
    name: 'Sunset Orange',
    description: 'Warm and energetic orange theme',
    colors: {
      primary: '25 95% 53%',       // Orange
      secondary: '45 100% 96%',    // Light yellow
      accent: '340 82% 52%',       // Pink-red
      background: '0 0% 100%',     // White
      foreground: '20 14% 4%',     // Dark brown
      muted: '60 5% 96%',          // Warm gray
      card: '0 0% 100%',           // White
    },
  },
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    description: 'Elegant and luxurious purple theme',
    colors: {
      primary: '271 81% 56%',      // Purple
      secondary: '270 60% 98%',    // Very light purple
      accent: '291 64% 42%',       // Deep purple
      background: '0 0% 100%',     // White
      foreground: '224 71% 4%',    // Dark blue-black
      muted: '220 13% 91%',        // Light gray
      card: '0 0% 100%',           // White
    },
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    description: 'Natural and calming green theme',
    colors: {
      primary: '142 71% 45%',      // Forest green
      secondary: '138 76% 97%',    // Very light green
      accent: '173 58% 39%',       // Teal
      background: '0 0% 100%',     // White
      foreground: '240 10% 4%',    // Dark gray
      muted: '220 13% 91%',        // Light gray
      card: '0 0% 100%',           // White
    },
  },
  {
    id: 'midnight-dark',
    name: 'Midnight Dark',
    description: 'Sleek dark mode theme',
    colors: {
      primary: '210 100% 60%',     // Bright blue
      secondary: '217 33% 17%',    // Dark blue-gray
      accent: '199 89% 48%',       // Cyan
      background: '222 47% 11%',   // Dark blue-gray
      foreground: '210 40% 98%',   // Almost white
      muted: '217 33% 17%',        // Dark muted
      card: '222 47% 11%',         // Dark card
    },
  },
  {
    id: 'sahara-sand',
    name: 'Sahara Sand',
    description: 'Warm desert-inspired theme',
    colors: {
      primary: '36 100% 50%',      // Golden
      secondary: '48 100% 96%',    // Light cream
      accent: '14 100% 57%',       // Terracotta
      background: '60 9% 98%',     // Off-white
      foreground: '20 14% 4%',     // Dark brown
      muted: '60 5% 96%',          // Warm gray
      card: '0 0% 100%',           // White
    },
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    description: 'Cool and refreshing blue theme',
    colors: {
      primary: '199 89% 48%',      // Ocean blue
      secondary: '204 94% 94%',    // Light blue
      accent: '187 85% 43%',       // Turquoise
      background: '0 0% 100%',     // White
      foreground: '200 18% 10%',   // Dark blue-gray
      muted: '210 40% 96%',        // Light gray
      card: '0 0% 100%',           // White
    },
  },
  {
    id: 'cherry-red',
    name: 'Cherry Red',
    description: 'Bold and attention-grabbing red theme',
    colors: {
      primary: '0 84% 60%',        // Red
      secondary: '0 100% 97%',     // Light pink
      accent: '346 84% 61%',       // Pink
      background: '0 0% 100%',     // White
      foreground: '0 0% 9%',       // Almost black
      muted: '0 0% 96%',           // Light gray
      card: '0 0% 100%',           // White
    },
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    description: 'Classic black and white theme',
    colors: {
      primary: '0 0% 9%',          // Black
      secondary: '0 0% 96%',       // Light gray
      accent: '0 0% 45%',          // Medium gray
      background: '0 0% 100%',     // White
      foreground: '0 0% 9%',       // Black
      muted: '0 0% 96%',           // Light gray
      card: '0 0% 100%',           // White
    },
  },
];

// ===== FONT PRESETS =====
export interface FontPreset {
  id: string;
  name: string;
  category: 'sans-serif' | 'serif' | 'display' | 'arabic';
  googleFont: string;
  fallback: string;
  weights: number[];
}

export const fontPresets: FontPreset[] = [
  // Sans-Serif Fonts
  { id: 'inter', name: 'Inter', category: 'sans-serif', googleFont: 'Inter', fallback: 'sans-serif', weights: [400, 500, 600, 700] },
  { id: 'roboto', name: 'Roboto', category: 'sans-serif', googleFont: 'Roboto', fallback: 'sans-serif', weights: [400, 500, 700] },
  { id: 'open-sans', name: 'Open Sans', category: 'sans-serif', googleFont: 'Open+Sans', fallback: 'sans-serif', weights: [400, 600, 700] },
  { id: 'lato', name: 'Lato', category: 'sans-serif', googleFont: 'Lato', fallback: 'sans-serif', weights: [400, 700] },
  { id: 'montserrat', name: 'Montserrat', category: 'sans-serif', googleFont: 'Montserrat', fallback: 'sans-serif', weights: [400, 500, 600, 700] },
  { id: 'poppins', name: 'Poppins', category: 'sans-serif', googleFont: 'Poppins', fallback: 'sans-serif', weights: [400, 500, 600, 700] },
  { id: 'nunito', name: 'Nunito', category: 'sans-serif', googleFont: 'Nunito', fallback: 'sans-serif', weights: [400, 600, 700] },
  
  // Serif Fonts
  { id: 'playfair', name: 'Playfair Display', category: 'serif', googleFont: 'Playfair+Display', fallback: 'serif', weights: [400, 600, 700] },
  { id: 'merriweather', name: 'Merriweather', category: 'serif', googleFont: 'Merriweather', fallback: 'serif', weights: [400, 700] },
  { id: 'lora', name: 'Lora', category: 'serif', googleFont: 'Lora', fallback: 'serif', weights: [400, 600, 700] },
  
  // Display Fonts
  { id: 'bebas-neue', name: 'Bebas Neue', category: 'display', googleFont: 'Bebas+Neue', fallback: 'sans-serif', weights: [400] },
  { id: 'oswald', name: 'Oswald', category: 'display', googleFont: 'Oswald', fallback: 'sans-serif', weights: [400, 600, 700] },
  { id: 'raleway', name: 'Raleway', category: 'display', googleFont: 'Raleway', fallback: 'sans-serif', weights: [400, 600, 700] },
  
  // Arabic Fonts
  { id: 'cairo', name: 'Cairo', category: 'arabic', googleFont: 'Cairo', fallback: 'sans-serif', weights: [400, 600, 700] },
  { id: 'tajawal', name: 'Tajawal', category: 'arabic', googleFont: 'Tajawal', fallback: 'sans-serif', weights: [400, 500, 700] },
  { id: 'amiri', name: 'Amiri', category: 'arabic', googleFont: 'Amiri', fallback: 'serif', weights: [400, 700] },
  { id: 'almarai', name: 'Almarai', category: 'arabic', googleFont: 'Almarai', fallback: 'sans-serif', weights: [400, 700] },
  { id: 'noto-sans-arabic', name: 'Noto Sans Arabic', category: 'arabic', googleFont: 'Noto+Sans+Arabic', fallback: 'sans-serif', weights: [400, 600, 700] },
];

// ===== SPACING PRESETS =====
export interface SpacingPreset {
  id: string;
  name: string;
  scale: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

export const spacingPresets: SpacingPreset[] = [
  {
    id: 'compact',
    name: 'Compact',
    scale: { xs: '0.25rem', sm: '0.5rem', md: '1rem', lg: '1.5rem', xl: '2rem' },
  },
  {
    id: 'normal',
    name: 'Normal',
    scale: { xs: '0.5rem', sm: '1rem', md: '1.5rem', lg: '2rem', xl: '3rem' },
  },
  {
    id: 'spacious',
    name: 'Spacious',
    scale: { xs: '0.75rem', sm: '1.5rem', md: '2rem', lg: '3rem', xl: '4rem' },
  },
];

// ===== BORDER RADIUS PRESETS =====
export interface RadiusPreset {
  id: string;
  name: string;
  values: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

export const radiusPresets: RadiusPreset[] = [
  {
    id: 'sharp',
    name: 'Sharp',
    values: { sm: '0px', md: '0px', lg: '0px', xl: '0px' },
  },
  {
    id: 'subtle',
    name: 'Subtle',
    values: { sm: '2px', md: '4px', lg: '6px', xl: '8px' },
  },
  {
    id: 'rounded',
    name: 'Rounded',
    values: { sm: '0.375rem', md: '0.5rem', lg: '0.75rem', xl: '1rem' },
  },
  {
    id: 'pill',
    name: 'Pill',
    values: { sm: '9999px', md: '9999px', lg: '9999px', xl: '9999px' },
  },
];

// ===== SHADOW PRESETS =====
export interface ShadowPreset {
  id: string;
  name: string;
  values: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

export const shadowPresets: ShadowPreset[] = [
  {
    id: 'none',
    name: 'None',
    values: { sm: 'none', md: 'none', lg: 'none', xl: 'none' },
  },
  {
    id: 'subtle',
    name: 'Subtle',
    values: {
      sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
      xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
    },
  },
  {
    id: 'prominent',
    name: 'Prominent',
    values: {
      sm: '0 2px 4px 0 rgb(0 0 0 / 0.1)',
      md: '0 8px 16px -2px rgb(0 0 0 / 0.15)',
      lg: '0 20px 30px -6px rgb(0 0 0 / 0.2)',
      xl: '0 40px 50px -10px rgb(0 0 0 / 0.25)',
    },
  },
];

// ===== HELPER FUNCTIONS =====
export const getColorPreset = (id: string): ColorPreset | undefined => {
  return colorPresets.find(preset => preset.id === id);
};

export const getFontPreset = (id: string): FontPreset | undefined => {
  return fontPresets.find(preset => preset.id === id);
};

export const getGoogleFontsUrl = (fontIds: string[]): string => {
  const fonts = fontIds
    .map(id => getFontPreset(id))
    .filter((font): font is FontPreset => font !== undefined);
  
  if (fonts.length === 0) return '';
  
  const fontParams = fonts.map(font => {
    const weights = font.weights.join(';');
    return `family=${font.googleFont}:wght@${weights}`;
  }).join('&');
  
  return `https://fonts.googleapis.com/css2?${fontParams}&display=swap`;
};
