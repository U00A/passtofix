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

export interface BaseBlockProps {
  [key: string]: unknown;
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

export interface HeroBannerProps extends BaseBlockProps {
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

export interface ProductGridProps extends BaseBlockProps {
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

export interface TestimonialsProps extends BaseBlockProps {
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

export interface FeatureCardsProps extends BaseBlockProps {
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

export interface ContentBlockProps extends BaseBlockProps {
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
  layout?: import('@/types/theme').LayoutConfig;
  extendedTypography?: import('@/types/theme').TypographyScheme;
}

export interface Storefront {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  username?: string; // Added for easy linking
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
  // Missing extended properties that might be needed by customizers
  // Extended theme interface properties would go here if needed
};

export const defaultStorefrontConfig: StorefrontConfig = {
  theme: defaultTheme,
  branding: defaultBranding,
  sections: [],
};

// =========================================================================
// MISSING DEFAULTS (Added to fix build errors)
// =========================================================================

export const defaultContainerBlockProps = {
  maxWidth: 'xl',
  padding: 'standard',
};

export const defaultSpacerBlockProps = {
  height: 64,
  showDivider: false,
};

export const defaultDividerBlockProps = {
  style: 'solid',
  width: 'full',
  color: 'border',
};

export const defaultButtonBlockProps = {
  text: 'Click Me',
  url: '#',
  style: 'solid',
  size: 'md',
  alignment: 'center',
};

export const defaultGalleryBlockProps = {
  images: [],
  columns: 3,
  layout: 'grid',
  lightbox: true,
};

export const defaultContactFormBlockProps = {
  title: 'Contact Us',
  subtitle: 'We would love to hear from you',
  submitText: 'Send Message',
  successMessage: 'Thanks for contacting us!',
  fields: [
    { type: 'text', label: 'Name', required: true },
    { type: 'email', label: 'Email', required: true },
    { type: 'textarea', label: 'Message', required: true },
  ],
};

export const defaultFAQBlockProps = {
  title: 'Frequently Asked Questions',
  items: [
    { question: 'Question 1', answer: 'Answer 1' },
    { question: 'Question 2', answer: 'Answer 2' },
    { question: 'Question 3', answer: 'Answer 3' },
  ],
  layout: 'accordion',
};

export const defaultMapBlockProps = {
  address: '123 Main St, City, Country',
  zoom: 14,
  height: 400,
  style: 'standard',
};

export const defaultServiceListBlockProps = {
  title: 'Our Services',
  services: [
    { title: 'Service 1', description: 'Description 1', price: '$99' },
    { title: 'Service 2', description: 'Description 2', price: '$149' },
    { title: 'Service 3', description: 'Description 3', price: '$199' },
  ],
  layout: 'grid',
  columns: 3,
  showPrices: true,
};

export const defaultPricingTableBlockProps = {
  title: 'Pricing Plans',
  plans: [
    { title: 'Basic', price: '$19', features: ['Feature 1', 'Feature 2'] },
    { title: 'Pro', price: '$49', features: ['Feature 1', 'Feature 2', 'Feature 3'] },
    { title: 'Enterprise', price: '$99', features: ['All Features', 'Priority Support'] },
  ],
  columns: 3,
};

export const defaultTeamBlockProps = {
  title: 'Meet Our Team',
  members: [
    { name: 'Member 1', role: 'Role 1', image: '' },
    { name: 'Member 2', role: 'Role 2', image: '' },
    { name: 'Member 3', role: 'Role 3', image: '' },
  ],
  layout: 'grid',
  columns: 3,
};

export const defaultBeforeAfterBlockProps = {
  title: 'Before & After',
  beforeImage: '',
  afterImage: '',
  orientation: 'horizontal',
};

export const defaultTrustBadgesBlockProps = {
  badges: [
    { icon: 'Shield', label: 'Secure' },
    { icon: 'Star', label: 'Top Rated' },
    { icon: 'Award', label: 'Certified' },
  ],
  layout: 'row',
  iconSize: 'md',
};

export const defaultSocialProofBlockProps = {
  stats: [
    { label: 'Happy Customers', value: '1000+' },
    { label: 'Years Experience', value: '10+' },
    { label: 'Projects Done', value: '500+' },
  ],
  layout: 'row',
  animateNumbers: true,
};

export const defaultBannerBlockProps = {
  text: 'Special Offer: 50% Off!',
  link: '#',
  linkText: 'Learn More',
  backgroundColor: 'primary',
  textColor: 'primary-foreground',
  dismissible: true,
};

export const defaultHTMLBlockProps = {
  html: '<div>Your Custom HTML Here</div>',
  sandbox: true,
};

export const defaultFeaturedProductBlockProps = {
  productId: '',
  layout: 'left',
  showGallery: true,
  showDescription: true,
  showPrice: true,
};

export const defaultProductCarouselBlockProps = {
  source: 'all',
  limit: 8,
  autoplay: true,
  showArrows: true,
  showDots: true,
};

export const defaultCollectionBlockProps = {
  collections: [],
  layout: 'grid',
  columns: 3,
  showProductCount: true,
};

export const defaultTabsBlockProps = {
  tabs: [
    { title: 'Tab 1', content: '<p>Content 1</p>' },
    { title: 'Tab 2', content: '<p>Content 2</p>' },
    { title: 'Tab 3', content: '<p>Content 3</p>' },
  ],
  style: 'underline',
  alignment: 'left',
};

export const defaultAccordionBlockProps = {
  items: [
    { title: 'Item 1', content: '<p>Content 1</p>' },
    { title: 'Item 2', content: '<p>Content 2</p>' },
    { title: 'Item 3', content: '<p>Content 3</p>' },
  ],
  style: 'simple',
  allowMultiple: false,
};
