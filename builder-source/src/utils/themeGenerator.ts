import { StorefrontTheme } from '@/types/storefront';
import { LayoutConfig, TypographyScheme } from '@/types/theme';

/**
 * Generate CSS custom properties from theme configuration
 */
export function generateThemeCSS(theme: StorefrontTheme, typography?: TypographyScheme, layout?: LayoutConfig): string {
  const { colors, radius, mode } = theme;

  // Get font family string
  const getFontFamily = (font: string): string => {
    const fontMap: Record<string, string> = {
      system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      inter: '"Inter", sans-serif',
      poppins: '"Poppins", sans-serif',
      roboto: '"Roboto", sans-serif',
      'open-sans': '"Open Sans", sans-serif',
      lato: '"Lato", sans-serif',
      montserrat: '"Montserrat", sans-serif',
      raleway: '"Raleway", sans-serif',
      ubuntu: '"Ubuntu", sans-serif',
      playfair: '"Playfair Display", serif',
      merriweather: '"Merriweather", serif',
      'roboto-mono': '"Roboto Mono", monospace',
      'fira-code': '"Fira Code", monospace',
      orbitron: '"Orbitron", sans-serif',
      cairo: '"Cairo", sans-serif',
      tajawal: '"Tajawal", sans-serif',
      almarai: '"Almarai", sans-serif',
      amiri: '"Amiri", serif',
      'noto-sans-arabic': '"Noto Sans Arabic", sans-serif',
    };
    return fontMap[font] || fontMap.system;
  };

  // Get container width value
  const getContainerWidth = (width?: string): string => {
    switch (width) {
      case 'boxed': return '1200px';
      case 'wide': return '1400px';
      case 'full': return '100%';
      default: return '1400px';
    }
  };

  // Get spacing value
  const getSpacing = (spacing?: string): string => {
    switch (spacing) {
      case 'compact': return '0.75rem';
      case 'spacious': return '1.5rem';
      default: return '1rem';
    }
  };

  // Get border radius value
  const getBorderRadius = (borderRadius?: string): string => {
    switch (borderRadius) {
      case 'sharp': return '0';
      case 'pill': return '9999px';
      default: return '0.5rem';
    }
  };

  // Get shadow value
  const getShadow = (shadow?: string): string => {
    switch (shadow) {
      case 'none': return 'none';
      case 'prominent': return '0 10px 25px rgba(0,0,0,0.15)';
      default: return '0 1px 3px rgba(0,0,0,0.1)';
    }
  };

  const headingFont = getFontFamily(typography?.headingFont || theme.typography.fontFamily);
  const bodyFont = getFontFamily(typography?.bodyFont || theme.typography.fontFamily);
  const arabicFont = typography?.arabicFont ? getFontFamily(typography.arabicFont) : bodyFont;

  return `
    :root {
      /* Colors */
      --theme-primary: ${colors.primary};
      --theme-secondary: ${colors.secondary};
      --theme-background: ${colors.background};
      --theme-foreground: ${colors.foreground};
      --theme-accent: ${colors.accent};
      
      /* Typography */
      --font-heading: ${headingFont};
      --font-body: ${bodyFont};
      --font-arabic: ${arabicFont};
      
      /* Font Sizes */
      --text-xs: ${typography?.fontSizes.xs || '0.75rem'};
      --text-sm: ${typography?.fontSizes.sm || '0.875rem'};
      --text-base: ${typography?.fontSizes.base || '1rem'};
      --text-lg: ${typography?.fontSizes.lg || '1.125rem'};
      --text-xl: ${typography?.fontSizes.xl || '1.25rem'};
      --text-2xl: ${typography?.fontSizes['2xl'] || '1.5rem'};
      --text-3xl: ${typography?.fontSizes['3xl'] || '1.875rem'};
      --text-4xl: ${typography?.fontSizes['4xl'] || '2.25rem'};
      
      /* Layout */
      --container-width: ${getContainerWidth(layout?.containerWidth)};
      --spacing-base: ${getSpacing(layout?.spacing)};
      --border-radius-base: ${getBorderRadius(layout?.borderRadius)};
      --shadow-base: ${getShadow(layout?.shadows)};
      --grid-columns: ${layout?.gridColumns || 4};
      
      /* Theme Radius */
      --radius: ${radius};
      
      /* Mode */
      --color-scheme: ${mode};
    }
  `;
}

/**
 * Apply theme to the document by injecting a style element
 */
export function applyTheme(theme: StorefrontTheme, typography?: TypographyScheme, layout?: LayoutConfig): void {
  const css = generateThemeCSS(theme, typography, layout);
  
  let styleElement = document.getElementById('custom-theme-vars');
  if (styleElement) {
    styleElement.innerHTML = css;
  } else {
    styleElement = document.createElement('style');
    styleElement.id = 'custom-theme-vars';
    styleElement.innerHTML = css;
    document.head.appendChild(styleElement);
  }
}

/**
 * Get Google Fonts URL for the selected fonts
 */
export function getGoogleFontsUrl(fonts: string[]): string {
  const googleFontMap: Record<string, string> = {
    inter: 'Inter:wght@400;500;600;700',
    poppins: 'Poppins:wght@400;500;600;700',
    roboto: 'Roboto:wght@400;500;700',
    'open-sans': 'Open+Sans:wght@400;500;600;700',
    lato: 'Lato:wght@400;700',
    montserrat: 'Montserrat:wght@400;500;600;700',
    raleway: 'Raleway:wght@400;500;600;700',
    ubuntu: 'Ubuntu:wght@400;500;700',
    playfair: 'Playfair+Display:wght@400;500;600;700',
    merriweather: 'Merriweather:wght@400;700',
    'roboto-mono': 'Roboto+Mono:wght@400;500;700',
    'fira-code': 'Fira+Code:wght@400;500;700',
    orbitron: 'Orbitron:wght@400;500;700',
    cairo: 'Cairo:wght@400;500;600;700',
    tajawal: 'Tajawal:wght@400;500;700',
    almarai: 'Almarai:wght@400;700',
    amiri: 'Amiri:wght@400;700',
    'noto-sans-arabic': 'Noto+Sans+Arabic:wght@400;500;600;700',
  };

  const validFonts = fonts
    .filter(font => font !== 'system' && googleFontMap[font])
    .map(font => googleFontMap[font]);

  if (validFonts.length === 0) return '';

  return `https://fonts.googleapis.com/css2?family=${validFonts.join('&family=')}&display=swap`;
}

/**
 * Load Google Fonts dynamically
 */
export function loadGoogleFonts(fonts: string[]): void {
  const url = getGoogleFontsUrl(fonts);
  if (!url) return;

  // Check if already loaded
  const existingLink = document.querySelector(`link[href="${url}"]`);
  if (existingLink) return;

  // Remove old font link
  const oldLink = document.getElementById('google-fonts-theme');
  if (oldLink) oldLink.remove();

  // Add new font link
  const link = document.createElement('link');
  link.id = 'google-fonts-theme';
  link.rel = 'stylesheet';
  link.href = url;
  document.head.appendChild(link);
}
