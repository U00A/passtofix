export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  foreground: string;
  accent: string;
}

export interface ThemeTypography {
  fontFamily: 'system' | 'inter' | 'poppins' | 'playfair' | 'roboto-mono';
  scale: 'compact' | 'default' | 'spacious';
}

export interface StorefrontTheme {
  colors: ThemeColors;
  typography: ThemeTypography;
  radius: '0rem' | '0.5rem' | '1.5rem';
  mode: 'light' | 'dark';
}

export interface StorefrontBranding {
  logo: string;
  storeName: string;
}

export interface HeroBannerProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
  backgroundColor: string;
  overlayOpacity: number;
  alignment: 'left' | 'center' | 'right';
  height: 'compact' | 'standard' | 'fullscreen';
  textColor?: string;
  ctaButtonColor?: string;
  ctaTextColor?: string;
  showCta?: boolean;
  padding?: 'compact' | 'standard' | 'spacious';
}

export interface ProductItem {
  id: string;
  name: string;
  price: string;
  image: string;
  link: string;
}

export interface ProductGridProps {
  title: string;
  subtitle: string;
  columns: 2 | 3 | 4;
  products: ProductItem[];
  backgroundColor?: string;
  cardBackgroundColor?: string;
  priceColor?: string;
  showPrices?: boolean;
  cardStyle?: 'minimal' | 'bordered' | 'shadow';
  imageRatio?: 'square' | 'portrait' | 'landscape';
  gap?: 'tight' | 'normal' | 'spacious';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface TestimonialsProps {
  title: string;
  subtitle: string;
  testimonials: TestimonialItem[];
  layout: 'grid' | 'carousel';
  backgroundColor?: string;
  cardBackgroundColor?: string;
  quoteIconColor?: string;
  showQuoteIcons?: boolean;
  showAvatars?: boolean;
  columns?: 2 | 3 | 4;
  cardStyle?: 'minimal' | 'bordered' | 'shadow';
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FeatureCardsProps {
  title: string;
  subtitle: string;
  features: FeatureItem[];
  columns: 2 | 3 | 4;
  backgroundColor?: string;
  cardBackgroundColor?: string;
  iconColor?: string;
  iconBackgroundColor?: string;
  cardStyle?: 'minimal' | 'bordered' | 'shadow';
  textAlignment?: 'left' | 'center';
  showIcons?: boolean;
}

export interface ContentBlockProps {
  title: string;
  content: string;
  maxWidth: 'narrow' | 'medium' | 'full';
  backgroundColor?: string;
  textColor?: string;
  textAlignment?: 'left' | 'center' | 'right';
  padding?: 'compact' | 'standard' | 'spacious';
}

export type SectionType = 
  // Existing blocks
  | 'hero-banner' 
  | 'product-grid' 
  | 'testimonials' 
  | 'feature-cards' 
  | 'content-block'
  // Layout blocks
  | 'two-column'
  | 'three-column'
  | 'container'
  | 'spacer'
  // Content blocks
  | 'image'
  | 'video'
  | 'button'
  | 'divider'
  | 'gallery'
  // Marketing blocks
  | 'cta'
  | 'newsletter'
  | 'countdown'
  | 'trust-badges'
  | 'social-proof'
  | 'banner'
  // E-commerce blocks
  | 'featured-product'
  | 'product-carousel'
  | 'collection'
  | 'cart-upsell'
  // Services blocks
  | 'service-list'
  | 'pricing-table'
  | 'team'
  | 'before-after'
  | 'booking'
  // Advanced blocks
  | 'map'
  | 'contact-form'
  | 'faq'
  | 'accordion'
  | 'tabs'
  | 'html';

// Base props for legacy blocks - new blocks use Record<string, unknown>
export type SectionProps = HeroBannerProps | ProductGridProps | TestimonialsProps | FeatureCardsProps | ContentBlockProps | Record<string, unknown>;

export interface StorefrontSection {
  id: string;
  type: SectionType;
  props: SectionProps;
}

export interface StorefrontConfig {
  theme: StorefrontTheme;
  branding: StorefrontBranding;
  sections: StorefrontSection[];
}

export interface Storefront {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  draft_config: StorefrontConfig;
  published_config: StorefrontConfig | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  // Extended fields
  business_name?: string | null;
  subdomain?: string | null;
  custom_domain?: string | null;
  tagline?: string | null;
  template_id?: string | null;
  primary_language?: string | null;
  currency?: string | null;
  timezone?: string | null;
  status?: string | null;
  setup_completed?: boolean | null;
  logo_url?: string;
}

// Template System
export interface Template {
  id: string;
  name: string;
  category: 'modern' | 'professional' | 'ecommerce' | 'mobile' | 'specialized';
  preview: string;
  features: string[];
  description: string;
  defaultConfig: Partial<StorefrontConfig>;
}

// Storefront Settings
export interface StorefrontSettings {
  id: string;
  storefront_id: string;
  settings_type: 'general' | 'seo' | 'payment' | 'shipping' | 'notifications';
  settings_data: Record<string, unknown>;
  updated_at: string;
}

// Storefront Pages
export interface StorefrontPage {
  id: string;
  storefront_id: string;
  slug: string;
  title: string;
  page_type: 'homepage' | 'product' | 'about' | 'contact' | 'blog' | 'custom';
  content: Record<string, unknown>;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  is_published: boolean;
  publish_date?: string;
  created_at: string;
  updated_at: string;
}

// Storefront Themes (dedicated table)
export interface StorefrontThemeRecord {
  id: string;
  storefront_id: string;
  template_id?: string;
  customizations: StorefrontTheme;
  created_at: string;
  updated_at: string;
}

// Domain Configuration
export interface DomainConfig {
  type: 'subdomain' | 'custom';
  subdomain?: string;
  customDomain?: string;
}

// Navigation Items
export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  children?: NavigationItem[];
  isExternal?: boolean;
}

// Business Information for Setup
export interface BusinessInfo {
  name: string;
  logo: File | null;
  tagline: string;
}

// Initial Settings for Setup
export interface InitialSettings {
  primaryLanguage: 'ar' | 'fr' | 'en';
  currency: string;
  timezone: string;
}

// Wizard Step Data
export interface WizardData {
  template?: Template;
  businessInfo?: BusinessInfo;
  domainConfig?: DomainConfig;
  settings?: InitialSettings;
}

export const defaultHeroBannerProps: HeroBannerProps = {
  title: 'Welcome to My Store',
  subtitle: 'Discover amazing products and services',
  ctaText: 'Shop Now',
  ctaLink: '#',
  backgroundImage: '',
  backgroundColor: '222.2 47.4% 11.2%',
  overlayOpacity: 0.5,
  alignment: 'center',
  height: 'standard',
};

export const defaultProductGridProps: ProductGridProps = {
  title: 'Featured Products',
  subtitle: 'Check out our best sellers',
  columns: 3,
  products: [
    { id: '1', name: 'Product 1', price: '$29.99', image: '', link: '#' },
    { id: '2', name: 'Product 2', price: '$39.99', image: '', link: '#' },
    { id: '3', name: 'Product 3', price: '$49.99', image: '', link: '#' },
  ],
};

export const defaultTestimonialsProps: TestimonialsProps = {
  title: 'What Our Customers Say',
  subtitle: 'Real feedback from real people',
  layout: 'grid',
  testimonials: [
    { id: '1', quote: 'Amazing product! Exceeded my expectations.', author: 'Jane Doe', role: 'Customer', avatar: '' },
    { id: '2', quote: 'Fast shipping and excellent quality.', author: 'John Smith', role: 'Customer', avatar: '' },
    { id: '3', quote: 'Will definitely buy again. Highly recommend!', author: 'Emily Chen', role: 'Customer', avatar: '' },
  ],
};

export const defaultFeatureCardsProps: FeatureCardsProps = {
  title: 'Why Choose Us',
  subtitle: 'Features that set us apart',
  columns: 3,
  features: [
    { id: '1', icon: 'Truck', title: 'Free Shipping', description: 'On all orders over $50' },
    { id: '2', icon: 'Shield', title: 'Secure Payment', description: '100% secure transactions' },
    { id: '3', icon: 'RotateCcw', title: 'Easy Returns', description: '30-day return policy' },
  ],
};

export const defaultContentBlockProps: ContentBlockProps = {
  title: '',
  content: '<p>Start writing your content here...</p>',
  maxWidth: 'medium',
};

export const defaultBranding: StorefrontBranding = {
  logo: '',
  storeName: 'My Store',
};

export const defaultTheme: StorefrontTheme = {
  colors: {
    primary: '222.2 47.4% 11.2%',
    secondary: '210 40% 96.1%',
    background: '0 0% 100%',
    foreground: '222.2 84% 4.9%',
    accent: '210 40% 96.1%',
  },
  typography: {
    fontFamily: 'system',
    scale: 'default',
  },
  radius: '0.5rem',
  mode: 'light',
};

export const defaultStorefrontConfig: StorefrontConfig = {
  theme: defaultTheme,
  branding: defaultBranding,
  sections: [],
};
