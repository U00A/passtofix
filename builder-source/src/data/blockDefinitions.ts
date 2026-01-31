import { BlockDefinition, BlockCategory } from '@/types/builder';

// Helper to get block definition by type
export const getBlockDefinition = (type: string): BlockDefinition | undefined => {
  return blockDefinitions.find(def => def.type === type);
};

// Helper to get block name by type
export const getBlockName = (type: string): string => {
  const def = getBlockDefinition(type);
  return def?.name || type.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
};

// Default content for each block type
export const defaultCTABlockProps = {
  heading: 'Ready to Get Started?',
  subheading: 'Join thousands of satisfied customers today.',
  buttonText: 'Get Started',
  buttonUrl: '#',
  buttonStyle: 'solid' as const,
  alignment: 'center' as const,
  backgroundType: 'color' as const,
  backgroundColor: '222.2 47.4% 11.2%',
  padding: 'standard' as const,
  textColor: '0 0% 100%',
  buttonColor: '210 40% 96.1%',
  buttonTextColor: '222.2 47.4% 11.2%',
};

export const defaultNewsletterBlockProps = {
  title: 'Subscribe to Our Newsletter',
  subtitle: 'Get the latest updates and exclusive offers.',
  placeholder: 'Enter your email',
  buttonText: 'Subscribe',
  successMessage: 'Thank you for subscribing!',
  layout: 'inline' as const,
  inputStyle: 'rounded' as const,
};

export const defaultCountdownBlockProps = {
  title: 'Sale Ends In',
  endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  labels: {
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
  },
  style: 'digital' as const,
  expiryAction: 'show-message' as const,
  expiryMessage: 'This offer has ended!',
};

export const defaultImageBlockProps = {
  url: '',
  alt: 'Image',
  width: 'full' as const,
  objectFit: 'cover' as const,
  shadow: 'none' as const,
  overlay: false,
};

export const defaultVideoBlockProps = {
  source: 'youtube' as const,
  url: '',
  autoplay: false,
  controls: true,
  loop: false,
  muted: false,
  aspectRatio: '16:9' as const,
};

export const defaultTwoColumnBlockProps = {
  ratio: '50-50' as const,
  gap: 'medium' as const,
  reverseMobile: false,
  verticalAlign: 'center' as const,
  padding: 'standard' as const,
  leftContent: { type: 'text' as const, content: '<p>Left column content</p>' },
  rightContent: { type: 'text' as const, content: '<p>Right column content</p>' },
};

export const defaultThreeColumnBlockProps = {
  gap: 'medium' as const,
  padding: 'standard' as const,
  columns: [
    { type: 'text' as const, content: '<p>Column 1</p>' },
    { type: 'text' as const, content: '<p>Column 2</p>' },
    { type: 'text' as const, content: '<p>Column 3</p>' },
  ],
};

export const defaultSpacerBlockProps = {
  height: 64,
  showDivider: false,
};

export const defaultDividerBlockProps = {
  style: 'solid' as const,
  thickness: 1,
  width: 'full' as const,
  spacing: 'standard' as const,
};

export const defaultButtonBlockProps = {
  text: 'Click Here',
  url: '#',
  target: '_self' as const,
  style: 'solid' as const,
  size: 'md' as const,
  fullWidth: false,
  alignment: 'center' as const,
};

export const defaultGalleryBlockProps = {
  title: 'Gallery',
  images: [],
  layout: 'grid' as const,
  columns: 3 as const,
  gap: 'medium' as const,
  lightbox: true,
};

export const defaultContactFormBlockProps = {
  title: 'Contact Us',
  subtitle: 'We\'d love to hear from you.',
  fields: [
    { id: '1', name: 'name', label: 'Full Name', type: 'text' as const, required: true, placeholder: 'Your name' },
    { id: '2', name: 'email', label: 'Email', type: 'email' as const, required: true, placeholder: 'your@email.com' },
    { id: '3', name: 'message', label: 'Message', type: 'textarea' as const, required: true, placeholder: 'Your message...' },
  ],
  submitText: 'Send Message',
  successMessage: 'Thank you! We\'ll get back to you soon.',
};

export const defaultFAQBlockProps = {
  title: 'Frequently Asked Questions',
  items: [
    { id: '1', question: 'What is your return policy?', answer: 'We offer a 30-day money-back guarantee on all purchases.' },
    { id: '2', question: 'How long does shipping take?', answer: 'Standard shipping takes 3-5 business days.' },
    { id: '3', question: 'Do you offer international shipping?', answer: 'Yes, we ship to over 50 countries worldwide.' },
  ],
  layout: 'accordion' as const,
  expandFirst: true,
  allowMultiple: false,
};

export const defaultMapBlockProps = {
  address: 'Algiers, Algeria',
  zoom: 15,
  height: 400,
  style: 'standard' as const,
  showMarker: true,
  markerTitle: 'Our Location',
  interactive: true,
};

export const defaultServiceListBlockProps = {
  title: 'Our Services',
  subtitle: 'Professional solutions for your needs',
  services: [
    { id: '1', name: 'Screen Repair', description: 'Quick and reliable screen repairs', price: '5000 DZD', duration: '1 hour' },
    { id: '2', name: 'Battery Replacement', description: 'High-quality battery replacements', price: '3000 DZD', duration: '30 mins' },
    { id: '3', name: 'Software Fix', description: 'System updates and troubleshooting', price: '2000 DZD', duration: '45 mins' },
  ],
  layout: 'grid' as const,
  columns: 3 as const,
  showPrices: true,
  showDuration: true,
  showBookingButton: true,
  bookingButtonText: 'Book Now',
};

export const defaultPricingTableBlockProps = {
  title: 'Pricing Plans',
  subtitle: 'Choose the plan that fits your needs',
  plans: [
    {
      id: '1',
      name: 'Starter',
      price: '9,900 DZD',
      period: '/month',
      features: ['5 Products', 'Basic Analytics', 'Email Support'],
      buttonText: 'Get Started',
      buttonUrl: '#',
      highlighted: false,
    },
    {
      id: '2',
      name: 'Professional',
      price: '29,900 DZD',
      period: '/month',
      features: ['50 Products', 'Advanced Analytics', 'Priority Support', 'Custom Domain'],
      buttonText: 'Get Started',
      buttonUrl: '#',
      highlighted: true,
      badge: 'Popular',
    },
    {
      id: '3',
      name: 'Enterprise',
      price: '99,900 DZD',
      period: '/month',
      features: ['Unlimited Products', 'Full Analytics Suite', '24/7 Support', 'API Access', 'White Label'],
      buttonText: 'Contact Sales',
      buttonUrl: '#',
      highlighted: false,
    },
  ],
  columns: 3 as const,
};

export const defaultTeamBlockProps = {
  title: 'Meet Our Team',
  subtitle: 'The people behind our success',
  members: [
    { id: '1', name: 'Ahmed Ben Ali', role: 'Founder & CEO', bio: 'Tech enthusiast with 10+ years of experience.' },
    { id: '2', name: 'Sara Mansouri', role: 'Lead Designer', bio: 'Creating beautiful experiences since 2015.' },
    { id: '3', name: 'Karim Hadj', role: 'Tech Lead', bio: 'Full-stack developer and problem solver.' },
  ],
  layout: 'grid' as const,
  columns: 3 as const,
  showBio: true,
  showSocial: true,
};

export const defaultBeforeAfterBlockProps = {
  title: 'See the Difference',
  beforeImage: '',
  afterImage: '',
  beforeLabel: 'Before',
  afterLabel: 'After',
  orientation: 'horizontal' as const,
  initialPosition: 50,
};

export const defaultTrustBadgesBlockProps = {
  badges: [
    { id: '1', icon: 'Shield', text: 'Secure Payments' },
    { id: '2', icon: 'Truck', text: 'Free Shipping' },
    { id: '3', icon: 'RotateCcw', text: '30-Day Returns' },
    { id: '4', icon: 'Headphones', text: '24/7 Support' },
  ],
  layout: 'row' as const,
  columns: 4 as const,
  iconSize: 'md' as const,
};

export const defaultSocialProofBlockProps = {
  title: 'Trusted by Thousands',
  stats: [
    { id: '1', value: '10000', label: 'Happy Customers', suffix: '+' },
    { id: '2', value: '5000', label: 'Products Sold', suffix: '+' },
    { id: '3', value: '99', label: 'Satisfaction Rate', suffix: '%' },
    { id: '4', value: '24', label: 'Support Hours', suffix: '/7' },
  ],
  layout: 'row' as const,
  columns: 4 as const,
  animateNumbers: true,
};

export const defaultBannerBlockProps = {
  text: '🎉 Free shipping on orders over 5000 DZD!',
  backgroundColor: '222.2 47.4% 11.2%',
  textColor: '0 0% 100%',
  dismissible: true,
  position: 'inline' as const,
};

export const defaultHTMLBlockProps = {
  html: '<div style="padding: 20px; text-align: center;"><p>Custom HTML content</p></div>',
  sandbox: true,
};

export const defaultFeaturedProductBlockProps = {
  title: 'Featured Product',
  description: 'This is an amazing product that you\'ll love.',
  price: '29,900 DZD',
  layout: 'left' as const,
  showGallery: false,
  showDescription: true,
  showPrice: true,
  buttonText: 'Add to Cart',
};

export const defaultProductCarouselBlockProps = {
  title: 'Trending Products',
  subtitle: 'Check out what\'s popular',
  source: 'all' as const,
  limit: 8,
  autoplay: true,
  autoplayInterval: 5000,
  showArrows: true,
  showDots: true,
  showPrice: true,
  showAddToCart: true,
};

export const defaultCollectionBlockProps = {
  title: 'Shop by Category',
  subtitle: 'Explore our collections',
  collections: [
    { id: '1', name: 'Electronics', productCount: 24 },
    { id: '2', name: 'Accessories', productCount: 18 },
    { id: '3', name: 'Services', productCount: 12 },
  ],
  layout: 'grid' as const,
  columns: 3 as const,
  showProductCount: true,
  overlayStyle: 'gradient' as const,
};

export const defaultTabsBlockProps = {
  tabs: [
    { id: '1', label: 'Description', content: '<p>Product description goes here.</p>' },
    { id: '2', label: 'Specifications', content: '<p>Technical specifications.</p>' },
    { id: '3', label: 'Reviews', content: '<p>Customer reviews.</p>' },
  ],
  style: 'underline' as const,
  alignment: 'left' as const,
};

export const defaultAccordionBlockProps = {
  items: [
    { id: '1', title: 'Section 1', content: '<p>Content for section 1.</p>' },
    { id: '2', title: 'Section 2', content: '<p>Content for section 2.</p>' },
    { id: '3', title: 'Section 3', content: '<p>Content for section 3.</p>' },
  ],
  style: 'bordered' as const,
  iconPosition: 'right' as const,
  expandFirst: false,
  allowMultiple: false,
};

export const defaultContainerBlockProps = {
  maxWidth: 'lg' as const,
  padding: 'standard' as const,
  shadow: 'none' as const,
};

// Block definitions registry
export const blockDefinitions: BlockDefinition[] = [
  // ===== LAYOUT BLOCKS =====
  {
    type: 'hero-banner',
    category: 'layout',
    name: 'Hero Banner',
    description: 'Large banner with text & CTA',
    icon: 'Image',
    defaultContent: {},
    settings: [],
  },
  {
    type: 'two-column',
    category: 'layout',
    name: 'Two Columns',
    description: 'Split content into two columns',
    icon: 'Columns2',
    defaultContent: defaultTwoColumnBlockProps,
    settings: [
      { key: 'ratio', label: 'Column Ratio', type: 'select', options: [
        { value: '50-50', label: '50/50' },
        { value: '60-40', label: '60/40' },
        { value: '70-30', label: '70/30' },
        { value: '40-60', label: '40/60' },
        { value: '30-70', label: '30/70' },
      ]},
      { key: 'gap', label: 'Gap', type: 'select', options: [
        { value: 'none', label: 'None' },
        { value: 'small', label: 'Small' },
        { value: 'medium', label: 'Medium' },
        { value: 'large', label: 'Large' },
      ]},
      { key: 'reverseMobile', label: 'Reverse on Mobile', type: 'switch' },
      { key: 'verticalAlign', label: 'Vertical Align', type: 'select', options: [
        { value: 'top', label: 'Top' },
        { value: 'center', label: 'Center' },
        { value: 'bottom', label: 'Bottom' },
      ]},
    ],
  },
  {
    type: 'three-column',
    category: 'layout',
    name: 'Three Columns',
    description: 'Split content into three columns',
    icon: 'Columns3',
    defaultContent: defaultThreeColumnBlockProps,
    settings: [
      { key: 'gap', label: 'Gap', type: 'select', options: [
        { value: 'none', label: 'None' },
        { value: 'small', label: 'Small' },
        { value: 'medium', label: 'Medium' },
        { value: 'large', label: 'Large' },
      ]},
    ],
  },
  {
    type: 'container',
    category: 'layout',
    name: 'Container',
    description: 'Wrapper with max-width and padding',
    icon: 'Square',
    defaultContent: defaultContainerBlockProps,
    settings: [
      { key: 'maxWidth', label: 'Max Width', type: 'select', options: [
        { value: 'sm', label: 'Small (640px)' },
        { value: 'md', label: 'Medium (768px)' },
        { value: 'lg', label: 'Large (1024px)' },
        { value: 'xl', label: 'Extra Large (1280px)' },
        { value: 'full', label: 'Full Width' },
      ]},
    ],
  },
  {
    type: 'spacer',
    category: 'layout',
    name: 'Spacer',
    description: 'Add vertical space',
    icon: 'SeparatorHorizontal',
    defaultContent: defaultSpacerBlockProps,
    settings: [
      { key: 'height', label: 'Height (px)', type: 'number', min: 8, max: 256 },
      { key: 'showDivider', label: 'Show Divider', type: 'switch' },
    ],
  },

  // ===== CONTENT BLOCKS =====
  {
    type: 'content-block',
    category: 'content',
    name: 'Rich Text',
    description: 'Rich text for blogs & pages',
    icon: 'FileText',
    defaultContent: {},
    settings: [],
  },
  {
    type: 'image',
    category: 'content',
    name: 'Image',
    description: 'Single image with options',
    icon: 'ImageIcon',
    defaultContent: defaultImageBlockProps,
    settings: [
      { key: 'url', label: 'Image URL', type: 'image' },
      { key: 'alt', label: 'Alt Text', type: 'text' },
      { key: 'caption', label: 'Caption', type: 'text' },
      { key: 'width', label: 'Width', type: 'select', options: [
        { value: 'auto', label: 'Auto' },
        { value: 'full', label: 'Full Width' },
        { value: 'fixed', label: 'Fixed' },
      ]},
      { key: 'shadow', label: 'Shadow', type: 'select', options: [
        { value: 'none', label: 'None' },
        { value: 'sm', label: 'Small' },
        { value: 'md', label: 'Medium' },
        { value: 'lg', label: 'Large' },
      ]},
    ],
  },
  {
    type: 'video',
    category: 'content',
    name: 'Video',
    description: 'YouTube/Vimeo embed',
    icon: 'Video',
    defaultContent: defaultVideoBlockProps,
    settings: [
      { key: 'source', label: 'Source', type: 'select', options: [
        { value: 'youtube', label: 'YouTube' },
        { value: 'vimeo', label: 'Vimeo' },
      ]},
      { key: 'url', label: 'Video URL', type: 'url' },
      { key: 'autoplay', label: 'Autoplay', type: 'switch' },
      { key: 'controls', label: 'Show Controls', type: 'switch' },
      { key: 'loop', label: 'Loop', type: 'switch' },
    ],
  },
  {
    type: 'button',
    category: 'content',
    name: 'Button',
    description: 'Call-to-action button',
    icon: 'MousePointerClick',
    defaultContent: defaultButtonBlockProps,
    settings: [
      { key: 'text', label: 'Button Text', type: 'text' },
      { key: 'url', label: 'Link URL', type: 'url' },
      { key: 'style', label: 'Style', type: 'select', options: [
        { value: 'solid', label: 'Solid' },
        { value: 'outline', label: 'Outline' },
        { value: 'ghost', label: 'Ghost' },
      ]},
      { key: 'size', label: 'Size', type: 'select', options: [
        { value: 'sm', label: 'Small' },
        { value: 'md', label: 'Medium' },
        { value: 'lg', label: 'Large' },
      ]},
    ],
  },
  {
    type: 'divider',
    category: 'content',
    name: 'Divider',
    description: 'Horizontal line separator',
    icon: 'Minus',
    defaultContent: defaultDividerBlockProps,
    settings: [
      { key: 'style', label: 'Style', type: 'select', options: [
        { value: 'solid', label: 'Solid' },
        { value: 'dashed', label: 'Dashed' },
        { value: 'dotted', label: 'Dotted' },
      ]},
      { key: 'width', label: 'Width', type: 'select', options: [
        { value: 'full', label: 'Full' },
        { value: 'half', label: 'Half' },
        { value: 'quarter', label: 'Quarter' },
      ]},
    ],
  },
  {
    type: 'gallery',
    category: 'content',
    name: 'Gallery',
    description: 'Image gallery grid',
    icon: 'LayoutGrid',
    defaultContent: defaultGalleryBlockProps,
    settings: [
      { key: 'layout', label: 'Layout', type: 'select', options: [
        { value: 'grid', label: 'Grid' },
        { value: 'masonry', label: 'Masonry' },
        { value: 'carousel', label: 'Carousel' },
      ]},
      { key: 'columns', label: 'Columns', type: 'select', options: [
        { value: '2', label: '2' },
        { value: '3', label: '3' },
        { value: '4', label: '4' },
      ]},
      { key: 'lightbox', label: 'Enable Lightbox', type: 'switch' },
    ],
  },

  // ===== E-COMMERCE BLOCKS =====
  {
    type: 'product-grid',
    category: 'ecommerce',
    name: 'Product Grid',
    description: 'Display products in a grid',
    icon: 'Grid3X3',
    defaultContent: {},
    settings: [],
  },
  {
    type: 'featured-product',
    category: 'ecommerce',
    name: 'Featured Product',
    description: 'Highlight a single product',
    icon: 'Star',
    defaultContent: defaultFeaturedProductBlockProps,
    settings: [
      { key: 'layout', label: 'Layout', type: 'select', options: [
        { value: 'left', label: 'Image Left' },
        { value: 'right', label: 'Image Right' },
      ]},
      { key: 'showGallery', label: 'Show Gallery', type: 'switch' },
      { key: 'showDescription', label: 'Show Description', type: 'switch' },
      { key: 'showPrice', label: 'Show Price', type: 'switch' },
    ],
  },
  {
    type: 'product-carousel',
    category: 'ecommerce',
    name: 'Product Carousel',
    description: 'Scrolling product showcase',
    icon: 'GalleryHorizontalEnd',
    defaultContent: defaultProductCarouselBlockProps,
    settings: [
      { key: 'source', label: 'Product Source', type: 'select', options: [
        { value: 'all', label: 'All Products' },
        { value: 'category', label: 'Category' },
        { value: 'collection', label: 'Collection' },
      ]},
      { key: 'limit', label: 'Products to Show', type: 'number', min: 4, max: 20 },
      { key: 'autoplay', label: 'Autoplay', type: 'switch' },
    ],
  },
  {
    type: 'collection',
    category: 'ecommerce',
    name: 'Collections',
    description: 'Shop by category cards',
    icon: 'FolderKanban',
    defaultContent: defaultCollectionBlockProps,
    settings: [
      { key: 'layout', label: 'Layout', type: 'select', options: [
        { value: 'grid', label: 'Grid' },
        { value: 'list', label: 'List' },
        { value: 'featured', label: 'Featured' },
      ]},
      { key: 'columns', label: 'Columns', type: 'select', options: [
        { value: '2', label: '2' },
        { value: '3', label: '3' },
        { value: '4', label: '4' },
      ]},
      { key: 'showProductCount', label: 'Show Product Count', type: 'switch' },
    ],
  },

  // ===== MARKETING BLOCKS =====
  {
    type: 'cta',
    category: 'marketing',
    name: 'Call to Action',
    description: 'Prominent CTA section',
    icon: 'MousePointer',
    defaultContent: defaultCTABlockProps,
    settings: [
      { key: 'heading', label: 'Heading', type: 'text' },
      { key: 'subheading', label: 'Subheading', type: 'text' },
      { key: 'buttonText', label: 'Button Text', type: 'text' },
      { key: 'buttonUrl', label: 'Button URL', type: 'url' },
      { key: 'alignment', label: 'Alignment', type: 'select', options: [
        { value: 'left', label: 'Left' },
        { value: 'center', label: 'Center' },
        { value: 'right', label: 'Right' },
      ]},
      { key: 'backgroundType', label: 'Background', type: 'select', options: [
        { value: 'color', label: 'Color' },
        { value: 'gradient', label: 'Gradient' },
        { value: 'image', label: 'Image' },
      ]},
    ],
  },
  {
    type: 'newsletter',
    category: 'marketing',
    name: 'Newsletter',
    description: 'Email signup form',
    icon: 'Mail',
    defaultContent: defaultNewsletterBlockProps,
    settings: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'buttonText', label: 'Button Text', type: 'text' },
      { key: 'layout', label: 'Layout', type: 'select', options: [
        { value: 'inline', label: 'Inline' },
        { value: 'stacked', label: 'Stacked' },
      ]},
    ],
  },
  {
    type: 'countdown',
    category: 'marketing',
    name: 'Countdown',
    description: 'Timer for sales/launches',
    icon: 'Clock',
    defaultContent: defaultCountdownBlockProps,
    settings: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'endDate', label: 'End Date', type: 'date' },
      { key: 'style', label: 'Style', type: 'select', options: [
        { value: 'digital', label: 'Digital' },
        { value: 'flip', label: 'Flip' },
        { value: 'simple', label: 'Simple' },
      ]},
      { key: 'expiryAction', label: 'On Expiry', type: 'select', options: [
        { value: 'hide', label: 'Hide' },
        { value: 'show-message', label: 'Show Message' },
      ]},
    ],
  },
  {
    type: 'testimonials',
    category: 'marketing',
    name: 'Testimonials',
    description: 'Customer reviews & quotes',
    icon: 'MessageSquareQuote',
    defaultContent: {},
    settings: [],
  },
  {
    type: 'trust-badges',
    category: 'marketing',
    name: 'Trust Badges',
    description: 'Security & trust icons',
    icon: 'ShieldCheck',
    defaultContent: defaultTrustBadgesBlockProps,
    settings: [
      { key: 'layout', label: 'Layout', type: 'select', options: [
        { value: 'row', label: 'Row' },
        { value: 'grid', label: 'Grid' },
      ]},
      { key: 'iconSize', label: 'Icon Size', type: 'select', options: [
        { value: 'sm', label: 'Small' },
        { value: 'md', label: 'Medium' },
        { value: 'lg', label: 'Large' },
      ]},
    ],
  },
  {
    type: 'social-proof',
    category: 'marketing',
    name: 'Social Proof',
    description: 'Stats and numbers',
    icon: 'TrendingUp',
    defaultContent: defaultSocialProofBlockProps,
    settings: [
      { key: 'layout', label: 'Layout', type: 'select', options: [
        { value: 'row', label: 'Row' },
        { value: 'grid', label: 'Grid' },
      ]},
      { key: 'animateNumbers', label: 'Animate Numbers', type: 'switch' },
    ],
  },
  {
    type: 'banner',
    category: 'marketing',
    name: 'Banner',
    description: 'Announcement banner',
    icon: 'Megaphone',
    defaultContent: defaultBannerBlockProps,
    settings: [
      { key: 'text', label: 'Banner Text', type: 'text' },
      { key: 'link', label: 'Link URL', type: 'url' },
      { key: 'linkText', label: 'Link Text', type: 'text' },
      { key: 'dismissible', label: 'Dismissible', type: 'switch' },
    ],
  },
  {
    type: 'feature-cards',
    category: 'marketing',
    name: 'Feature Cards',
    description: 'Highlight key features',
    icon: 'LayoutGrid',
    defaultContent: {},
    settings: [],
  },

  // ===== SERVICES BLOCKS =====
  {
    type: 'service-list',
    category: 'services',
    name: 'Service List',
    description: 'List of services with pricing',
    icon: 'Wrench',
    defaultContent: defaultServiceListBlockProps,
    settings: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'layout', label: 'Layout', type: 'select', options: [
        { value: 'grid', label: 'Grid' },
        { value: 'list', label: 'List' },
      ]},
      { key: 'columns', label: 'Columns', type: 'select', options: [
        { value: '2', label: '2' },
        { value: '3', label: '3' },
        { value: '4', label: '4' },
      ]},
      { key: 'showPrices', label: 'Show Prices', type: 'switch' },
      { key: 'showDuration', label: 'Show Duration', type: 'switch' },
      { key: 'showBookingButton', label: 'Show Booking Button', type: 'switch' },
    ],
  },
  {
    type: 'pricing-table',
    category: 'services',
    name: 'Pricing Table',
    description: 'Tiered pricing cards',
    icon: 'CreditCard',
    defaultContent: defaultPricingTableBlockProps,
    settings: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'columns', label: 'Columns', type: 'select', options: [
        { value: '2', label: '2' },
        { value: '3', label: '3' },
        { value: '4', label: '4' },
      ]},
    ],
  },
  {
    type: 'team',
    category: 'services',
    name: 'Team',
    description: 'Team member profiles',
    icon: 'Users',
    defaultContent: defaultTeamBlockProps,
    settings: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'layout', label: 'Layout', type: 'select', options: [
        { value: 'grid', label: 'Grid' },
        { value: 'carousel', label: 'Carousel' },
      ]},
      { key: 'columns', label: 'Columns', type: 'select', options: [
        { value: '2', label: '2' },
        { value: '3', label: '3' },
        { value: '4', label: '4' },
      ]},
      { key: 'showBio', label: 'Show Bio', type: 'switch' },
      { key: 'showSocial', label: 'Show Social', type: 'switch' },
    ],
  },
  {
    type: 'before-after',
    category: 'services',
    name: 'Before/After',
    description: 'Comparison slider',
    icon: 'SlidersHorizontal',
    defaultContent: defaultBeforeAfterBlockProps,
    settings: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'beforeImage', label: 'Before Image', type: 'image' },
      { key: 'afterImage', label: 'After Image', type: 'image' },
      { key: 'orientation', label: 'Orientation', type: 'select', options: [
        { value: 'horizontal', label: 'Horizontal' },
        { value: 'vertical', label: 'Vertical' },
      ]},
    ],
  },

  // ===== ADVANCED BLOCKS =====
  {
    type: 'map',
    category: 'advanced',
    name: 'Map',
    description: 'Google Maps embed',
    icon: 'MapPin',
    defaultContent: defaultMapBlockProps,
    settings: [
      { key: 'address', label: 'Address', type: 'text' },
      { key: 'zoom', label: 'Zoom Level', type: 'range', min: 1, max: 20 },
      { key: 'height', label: 'Height (px)', type: 'number', min: 200, max: 800 },
      { key: 'style', label: 'Map Style', type: 'select', options: [
        { value: 'standard', label: 'Standard' },
        { value: 'dark', label: 'Dark' },
        { value: 'light', label: 'Light' },
      ]},
    ],
  },
  {
    type: 'contact-form',
    category: 'advanced',
    name: 'Contact Form',
    description: 'Configurable contact form',
    icon: 'Send',
    defaultContent: defaultContactFormBlockProps,
    settings: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'submitText', label: 'Submit Button Text', type: 'text' },
      { key: 'successMessage', label: 'Success Message', type: 'text' },
    ],
  },
  {
    type: 'faq',
    category: 'advanced',
    name: 'FAQ',
    description: 'Expandable Q&A section',
    icon: 'HelpCircle',
    defaultContent: defaultFAQBlockProps,
    settings: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'layout', label: 'Layout', type: 'select', options: [
        { value: 'accordion', label: 'Accordion' },
        { value: 'list', label: 'List' },
      ]},
      { key: 'expandFirst', label: 'Expand First Item', type: 'switch' },
      { key: 'allowMultiple', label: 'Allow Multiple Open', type: 'switch' },
    ],
  },
  {
    type: 'accordion',
    category: 'advanced',
    name: 'Accordion',
    description: 'Collapsible content sections',
    icon: 'ChevronDown',
    defaultContent: defaultAccordionBlockProps,
    settings: [
      { key: 'style', label: 'Style', type: 'select', options: [
        { value: 'simple', label: 'Simple' },
        { value: 'bordered', label: 'Bordered' },
        { value: 'separated', label: 'Separated' },
      ]},
      { key: 'iconPosition', label: 'Icon Position', type: 'select', options: [
        { value: 'left', label: 'Left' },
        { value: 'right', label: 'Right' },
      ]},
      { key: 'allowMultiple', label: 'Allow Multiple Open', type: 'switch' },
    ],
  },
  {
    type: 'tabs',
    category: 'advanced',
    name: 'Tabs',
    description: 'Tabbed content sections',
    icon: 'PanelTop',
    defaultContent: defaultTabsBlockProps,
    settings: [
      { key: 'style', label: 'Style', type: 'select', options: [
        { value: 'underline', label: 'Underline' },
        { value: 'pills', label: 'Pills' },
        { value: 'boxed', label: 'Boxed' },
      ]},
      { key: 'alignment', label: 'Alignment', type: 'select', options: [
        { value: 'left', label: 'Left' },
        { value: 'center', label: 'Center' },
        { value: 'right', label: 'Right' },
        { value: 'stretch', label: 'Stretch' },
      ]},
    ],
  },
  {
    type: 'html',
    category: 'advanced',
    name: 'Custom HTML',
    description: 'Raw HTML content',
    icon: 'Code',
    defaultContent: defaultHTMLBlockProps,
    settings: [
      { key: 'html', label: 'HTML Code', type: 'textarea' },
      { key: 'sandbox', label: 'Sandbox Mode', type: 'switch' },
    ],
  },
];

// Helper to get blocks by category
export const getBlocksByCategory = (category: BlockCategory): BlockDefinition[] => {
  return blockDefinitions.filter(block => block.category === category);
};


// Helper to get default content for a block type
export const getDefaultBlockContent = (type: string): Record<string, unknown> => {
  const definition = getBlockDefinition(type);
  return definition?.defaultContent || {};
};

// Category labels for UI
export const categoryLabels: Record<BlockCategory, string> = {
  layout: 'Layout',
  content: 'Content',
  ecommerce: 'E-Commerce',
  marketing: 'Marketing',
  services: 'Services',
  advanced: 'Advanced',
};

// Category icons for UI
export const categoryIcons: Record<BlockCategory, string> = {
  layout: 'Layout',
  content: 'FileText',
  ecommerce: 'ShoppingBag',
  marketing: 'Megaphone',
  services: 'Wrench',
  advanced: 'Code',
};
