/**
 * Template Application Utilities
 * Helper functions to apply templates to storefront configurations
 */

import { StorefrontTemplate } from './templates';
import { StorefrontConfig, StorefrontSection } from '@/types/storefront';
import { colorPresets, fontPresets } from './themePresets';

/**
 * Apply a template to create a new storefront configuration
 */
export function applyTemplate(template: StorefrontTemplate, existingConfig?: StorefrontConfig): StorefrontConfig {
  const colorPreset = colorPresets.find(c => c.id === template.colorPresetId);
  const fontPreset = fontPresets.find(f => f.id === template.fontPresetId);

  // Generate sections with unique IDs
  const sections: StorefrontSection[] = template.sections.map((section, index) => ({
    id: `section-${Date.now()}-${index}`,
    type: section.type,
    props: section.props,
  }));

  // Build theme configuration
  const theme = existingConfig?.theme || {
    mode: 'light' as const,
    colors: {
      primary: colorPreset?.colors.primary || '217 91% 60%',
      secondary: colorPreset?.colors.secondary || '210 40% 96%',
      background: colorPreset?.colors.background || '0 0% 100%',
      foreground: colorPreset?.colors.foreground || '222 47% 11%',
      accent: colorPreset?.colors.accent || '199 89% 48%',
    },
    typography: {
      fontFamily: (fontPreset?.googleFont as any) || 'inter',
      scale: 'default' as const,
    },
    radius: '0.5rem' as const,
  };

  // Build branding configuration
  const branding = existingConfig?.branding || {
    storeName: 'My Store',
    logo: '',
    favicon: '',
    tagline: '',
  };

  return {
    sections,
    theme,
    branding,
  };
}

/**
 * Merge template sections into existing configuration
 * Useful for adding template sections to an existing storefront
 */
export function mergeTemplateSections(
  existingConfig: StorefrontConfig,
  template: StorefrontTemplate,
  position: 'start' | 'end' = 'end'
): StorefrontConfig {
  const newSections: StorefrontSection[] = template.sections.map((section, index) => ({
    id: `section-${Date.now()}-${index}`,
    type: section.type,
    props: section.props,
  }));

  const sections = position === 'start'
    ? [...newSections, ...existingConfig.sections]
    : [...existingConfig.sections, ...newSections];

  return {
    ...existingConfig,
    sections,
  };
}

/**
 * Apply only the theme from a template
 */
export function applyTemplateTheme(
  existingConfig: StorefrontConfig,
  template: StorefrontTemplate
): StorefrontConfig {
  const colorPreset = colorPresets.find(c => c.id === template.colorPresetId);
  const fontPreset = fontPresets.find(f => f.id === template.fontPresetId);

  if (!colorPreset || !fontPreset) {
    return existingConfig;
  }

  return {
    ...existingConfig,
    theme: {
      ...existingConfig.theme,
      colors: {
        ...existingConfig.theme.colors,
        primary: colorPreset.colors.primary,
        secondary: colorPreset.colors.secondary,
        accent: colorPreset.colors.accent,
        background: colorPreset.colors.background,
        foreground: colorPreset.colors.foreground,
      },
      typography: {
        ...existingConfig.theme.typography,
        fontFamily: (fontPreset.googleFont as any),
      },
    },
  };
}

/**
 * Get template statistics
 */
export function getTemplateStats(template: StorefrontTemplate) {
  const sectionTypes = template.sections.reduce((acc, section) => {
    acc[section.type] = (acc[section.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalSections: template.sections.length,
    sectionTypes,
    hasHero: template.sections.some(s => s.type === 'hero-banner'),
    hasProducts: template.sections.some(s => s.type.includes('product')),
    hasCTA: template.sections.some(s => s.type === 'cta'),
    hasTestimonials: template.sections.some(s => s.type === 'testimonials'),
  };
}
