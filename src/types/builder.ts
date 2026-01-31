// Builder-specific types for the Page Builder system

export type BlockCategory = 'layout' | 'content' | 'ecommerce' | 'marketing' | 'services' | 'advanced';

export interface BlockSettingDefinition {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'color' | 'select' | 'switch' | 'image' | 'url' | 'range' | 'date' | 'richtext' | 'array';
  options?: { value: string; label: string }[];
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: unknown;
  description?: string;
}

export interface BlockDefinition {
  type: string;
  category: BlockCategory;
  name: string;
  description: string;
  icon: string;
  defaultContent: Record<string, unknown>;
  settings: BlockSettingDefinition[];
  preview?: string;
}

export interface BlockStyles {
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundGradient?: string;
  padding?: { top: number; right: number; bottom: number; left: number };
  margin?: { top: number; right: number; bottom: number; left: number };
  textAlign?: 'left' | 'center' | 'right';
  borderRadius?: string;
  borderWidth?: number;
  borderColor?: string;
  boxShadow?: string;
}

export interface BlockSettings {
  customClass?: string;
  customId?: string;
  animation?: 'none' | 'fade-in' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'zoom-in';
  animationDuration?: number;
  animationDelay?: number;
  visibility?: {
    desktop: boolean;
    tablet: boolean;
    mobile: boolean;
  };
}

// CTA Block Props
export interface CTABlockProps {
  heading: string;
  subheading?: string;
  buttonText: string;
  buttonUrl: string;
  buttonStyle: 'solid' | 'outline' | 'ghost';
  alignment: 'left' | 'center' | 'right';
  backgroundType: 'color' | 'gradient' | 'image';
  backgroundColor?: string;
  backgroundGradient?: string;
  backgroundImage?: string;
  overlayOpacity?: number;
  padding: 'compact' | 'standard' | 'spacious';
  textColor?: string;
  buttonColor?: string;
  buttonTextColor?: string;
}

// Newsletter Block Props
export interface NewsletterBlockProps {
  title: string;
  subtitle?: string;
  placeholder: string;
  buttonText: string;
  successMessage: string;
  layout: 'inline' | 'stacked';
  backgroundColor?: string;
  textColor?: string;
  inputStyle: 'rounded' | 'pill' | 'square';
  buttonColor?: string;
  buttonTextColor?: string;
}

// Countdown Block Props
export interface CountdownBlockProps {
  title?: string;
  endDate: string;
  labels: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  style: 'flip' | 'digital' | 'simple';
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  expiryAction: 'hide' | 'show-message';
  expiryMessage?: string;
}

// Image Block Props
export interface ImageBlockProps {
  url: string;
  alt: string;
  caption?: string;
  link?: string;
  linkTarget?: '_self' | '_blank';
  width: 'auto' | 'full' | 'fixed';
  fixedWidth?: number;
  height?: 'auto' | 'fixed';
  fixedHeight?: number;
  objectFit: 'cover' | 'contain' | 'fill' | 'none';
  borderRadius?: string;
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  overlay?: boolean;
  overlayColor?: string;
  overlayOpacity?: number;
}

// Video Block Props
export interface VideoBlockProps {
  source: 'youtube' | 'vimeo' | 'upload';
  url: string;
  autoplay: boolean;
  controls: boolean;
  loop: boolean;
  muted: boolean;
  coverImage?: string;
  aspectRatio: '16:9' | '4:3' | '1:1' | '9:16';
}

// Two Column Block Props
export interface TwoColumnBlockProps {
  ratio: '50-50' | '60-40' | '70-30' | '40-60' | '30-70';
  gap: 'none' | 'small' | 'medium' | 'large';
  reverseMobile: boolean;
  verticalAlign: 'top' | 'center' | 'bottom';
  backgroundColor?: string;
  padding: 'none' | 'compact' | 'standard' | 'spacious';
  leftContent: {
    type: 'text' | 'image' | 'custom';
    content: string;
  };
  rightContent: {
    type: 'text' | 'image' | 'custom';
    content: string;
  };
}

// Three Column Block Props
export interface ThreeColumnBlockProps {
  gap: 'none' | 'small' | 'medium' | 'large';
  backgroundColor?: string;
  padding: 'none' | 'compact' | 'standard' | 'spacious';
  columns: Array<{
    type: 'text' | 'image' | 'custom';
    content: string;
  }>;
}

// Spacer Block Props
export interface SpacerBlockProps {
  height: number;
  heightMobile?: number;
  heightTablet?: number;
  showDivider: boolean;
  dividerColor?: string;
  dividerWidth?: 'full' | 'half' | 'quarter';
}

// Divider Block Props
export interface DividerBlockProps {
  style: 'solid' | 'dashed' | 'dotted' | 'gradient';
  thickness: number;
  color?: string;
  gradientColors?: [string, string];
  width: 'full' | 'half' | 'quarter' | 'custom';
  customWidth?: number;
  spacing: 'compact' | 'standard' | 'spacious';
}

// Button Block Props
export interface ButtonBlockProps {
  text: string;
  url: string;
  target: '_self' | '_blank';
  style: 'solid' | 'outline' | 'ghost' | 'link';
  size: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth: boolean;
  alignment: 'left' | 'center' | 'right';
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  icon?: string;
  iconPosition?: 'left' | 'right';
}

// Gallery Block Props
export interface GalleryBlockProps {
  title?: string;
  subtitle?: string;
  images: Array<{
    id: string;
    url: string;
    alt: string;
    caption?: string;
  }>;
  layout: 'grid' | 'masonry' | 'carousel';
  columns: 2 | 3 | 4 | 5;
  gap: 'none' | 'small' | 'medium' | 'large';
  lightbox: boolean;
  backgroundColor?: string;
}

// Contact Form Block Props
export interface ContactFormBlockProps {
  title?: string;
  subtitle?: string;
  fields: Array<{
    id: string;
    name: string;
    label: string;
    type: 'text' | 'email' | 'phone' | 'textarea' | 'select' | 'checkbox';
    required: boolean;
    placeholder?: string;
    options?: string[];
  }>;
  submitText: string;
  successMessage: string;
  emailTo?: string;
  backgroundColor?: string;
  buttonColor?: string;
  buttonTextColor?: string;
}

// FAQ Block Props
export interface FAQBlockProps {
  title?: string;
  subtitle?: string;
  items: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
  layout: 'accordion' | 'list';
  backgroundColor?: string;
  questionColor?: string;
  answerColor?: string;
  accentColor?: string;
  expandFirst: boolean;
  allowMultiple: boolean;
}

// Map Block Props
export interface MapBlockProps {
  address: string;
  zoom: number;
  height: number;
  style: 'standard' | 'dark' | 'light' | 'satellite';
  showMarker: boolean;
  markerTitle?: string;
  interactive: boolean;
}

// Service List Block Props
export interface ServiceListBlockProps {
  title?: string;
  subtitle?: string;
  services: Array<{
    id: string;
    name: string;
    description?: string;
    price?: string;
    duration?: string;
    image?: string;
  }>;
  layout: 'grid' | 'list';
  columns: 2 | 3 | 4;
  showPrices: boolean;
  showDuration: boolean;
  showBookingButton: boolean;
  bookingButtonText: string;
  bookingUrl?: string;
  backgroundColor?: string;
  cardBackgroundColor?: string;
}

// Pricing Table Block Props
export interface PricingTableBlockProps {
  title?: string;
  subtitle?: string;
  plans: Array<{
    id: string;
    name: string;
    price: string;
    period?: string;
    description?: string;
    features: string[];
    buttonText: string;
    buttonUrl: string;
    highlighted: boolean;
    badge?: string;
  }>;
  columns: 2 | 3 | 4;
  backgroundColor?: string;
  cardBackgroundColor?: string;
  highlightColor?: string;
}

// Team Block Props
export interface TeamBlockProps {
  title?: string;
  subtitle?: string;
  members: Array<{
    id: string;
    name: string;
    role: string;
    image?: string;
    bio?: string;
    socialLinks?: {
      linkedin?: string;
      twitter?: string;
      email?: string;
    };
  }>;
  layout: 'grid' | 'carousel';
  columns: 2 | 3 | 4;
  showBio: boolean;
  showSocial: boolean;
  backgroundColor?: string;
  cardBackgroundColor?: string;
}

// Before/After Block Props
export interface BeforeAfterBlockProps {
  title?: string;
  subtitle?: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  orientation: 'horizontal' | 'vertical';
  initialPosition: number;
  backgroundColor?: string;
}

// Trust Badges Block Props
export interface TrustBadgesBlockProps {
  title?: string;
  badges: Array<{
    id: string;
    icon: string;
    text: string;
  }>;
  layout: 'row' | 'grid';
  columns: 3 | 4 | 5 | 6;
  iconSize: 'sm' | 'md' | 'lg';
  backgroundColor?: string;
  iconColor?: string;
  textColor?: string;
}

// Social Proof Block Props
export interface SocialProofBlockProps {
  title?: string;
  stats: Array<{
    id: string;
    value: string;
    label: string;
    prefix?: string;
    suffix?: string;
  }>;
  layout: 'row' | 'grid';
  columns: 2 | 3 | 4;
  backgroundColor?: string;
  valueColor?: string;
  labelColor?: string;
  animateNumbers: boolean;
}

// Banner Block Props
export interface BannerBlockProps {
  text: string;
  link?: string;
  linkText?: string;
  backgroundColor?: string;
  textColor?: string;
  dismissible: boolean;
  position: 'top' | 'inline';
  icon?: string;
}

// HTML Block Props
export interface HTMLBlockProps {
  html: string;
  css?: string;
  sandbox: boolean;
}

// Featured Product Block Props
export interface FeaturedProductBlockProps {
  productId?: string;
  title?: string;
  description?: string;
  price?: string;
  originalPrice?: string;
  image?: string;
  images?: string[];
  layout: 'left' | 'right';
  showGallery: boolean;
  showDescription: boolean;
  showPrice: boolean;
  buttonText: string;
  buttonUrl?: string;
  backgroundColor?: string;
  badge?: string;
}

// Product Carousel Block Props
export interface ProductCarouselBlockProps {
  title?: string;
  subtitle?: string;
  source: 'all' | 'category' | 'collection' | 'manual';
  categoryId?: string;
  collectionId?: string;
  productIds?: string[];
  limit: number;
  autoplay: boolean;
  autoplayInterval: number;
  showArrows: boolean;
  showDots: boolean;
  showPrice: boolean;
  showAddToCart: boolean;
  backgroundColor?: string;
}

// Collection Block Props
export interface CollectionBlockProps {
  title?: string;
  subtitle?: string;
  collections: Array<{
    id: string;
    name: string;
    image?: string;
    link?: string;
    productCount?: number;
  }>;
  layout: 'grid' | 'list' | 'featured';
  columns: 2 | 3 | 4;
  showProductCount: boolean;
  backgroundColor?: string;
  cardBackgroundColor?: string;
  overlayStyle: 'none' | 'gradient' | 'solid';
}

// Tabs Block Props
export interface TabsBlockProps {
  tabs: Array<{
    id: string;
    label: string;
    content: string;
  }>;
  style: 'underline' | 'pills' | 'boxed';
  alignment: 'left' | 'center' | 'right' | 'stretch';
  backgroundColor?: string;
  activeColor?: string;
  inactiveColor?: string;
}

// Accordion Block Props
export interface AccordionBlockProps {
  items: Array<{
    id: string;
    title: string;
    content: string;
  }>;
  style: 'simple' | 'bordered' | 'separated';
  iconPosition: 'left' | 'right';
  expandFirst: boolean;
  allowMultiple: boolean;
  backgroundColor?: string;
  headerColor?: string;
  contentColor?: string;
}

// Container Block Props
export interface ContainerBlockProps {
  maxWidth: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding: 'none' | 'compact' | 'standard' | 'spacious';
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundOverlay?: string;
  backgroundOverlayOpacity?: number;
  borderRadius?: string;
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  innerContent?: string;
}

// Type union for all block props
export type BlockProps =
  | CTABlockProps
  | NewsletterBlockProps
  | CountdownBlockProps
  | ImageBlockProps
  | VideoBlockProps
  | TwoColumnBlockProps
  | ThreeColumnBlockProps
  | SpacerBlockProps
  | DividerBlockProps
  | ButtonBlockProps
  | GalleryBlockProps
  | ContactFormBlockProps
  | FAQBlockProps
  | MapBlockProps
  | ServiceListBlockProps
  | PricingTableBlockProps
  | TeamBlockProps
  | BeforeAfterBlockProps
  | TrustBadgesBlockProps
  | SocialProofBlockProps
  | BannerBlockProps
  | HTMLBlockProps
  | FeaturedProductBlockProps
  | ProductCarouselBlockProps
  | CollectionBlockProps
  | TabsBlockProps
  | AccordionBlockProps
  | ContainerBlockProps;
