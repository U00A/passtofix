/**
 * Starter Templates for Storefront Builder
 * Pre-configured storefront layouts ready to use
 */

import { StorefrontSection } from '@/types/storefront';

export interface StorefrontTemplate {
  id: string;
  name: string;
  description: string;
  category: 'tech' | 'service' | 'ecommerce' | 'minimal' | 'onepage';
  thumbnail?: string;
  sections: Omit<StorefrontSection, 'id'>[];
  colorPresetId: string;
  fontPresetId: string;
}

export const templates: StorefrontTemplate[] = [
  // ===== TECH VAULT - Modern Minimalist =====
  {
    id: 'tech-vault',
    name: 'Tech Vault',
    description: 'Modern minimalist design perfect for electronics and tech stores',
    category: 'tech',
    colorPresetId: 'tech-blue',
    fontPresetId: 'inter',
    sections: [
      {
        type: 'hero-banner',
        props: {
          title: 'Premium Electronics & Accessories',
          subtitle: 'Discover the latest tech at unbeatable prices',
          ctaText: 'Shop Now',
          ctaLink: '/products',
          backgroundImage: '',
          overlay: true,
          alignment: 'center',
        },
      },
      {
        type: 'feature-cards',
        props: {
          title: 'Why Choose Us',
          features: [
            { icon: 'ShieldCheck', title: 'Warranty Guaranteed', description: '1-year warranty on all products' },
            { icon: 'Truck', title: 'Fast Delivery', description: 'Free shipping on orders over 5000 DZD' },
            { icon: 'Headphones', title: '24/7 Support', description: 'Expert support whenever you need' },
          ],
          columns: 3,
          style: 'cards',
        },
      },
      {
        type: 'product-grid',
        props: {
          title: 'Featured Products',
          products: [],
          columns: 4,
          showFilters: true,
        },
      },
      {
        type: 'testimonials',
        props: {
          title: 'What Our Customers Say',
          testimonials: [
            { name: 'Ahmed K.', rating: 5, text: 'Excellent service and quality products!', avatar: '' },
            { name: 'Fatima M.', rating: 5, text: 'Fast delivery and great prices.', avatar: '' },
          ],
          layout: 'grid',
          columns: 2,
        },
      },
      {
        type: 'cta',
        props: {
          heading: 'Ready to Upgrade Your Tech?',
          subheading: 'Browse our collection of premium electronics',
          buttonText: 'Start Shopping',
          buttonUrl: '/products',
          alignment: 'center',
          backgroundType: 'color',
        },
      },
    ],
  },

  // ===== REPAIR PRO - Service-Focused =====
  {
    id: 'repair-pro',
    name: 'Repair Pro',
    description: 'Service-focused design for repair shops and technicians',
    category: 'service',
    colorPresetId: 'algerian-green',
    fontPresetId: 'poppins',
    sections: [
      {
        type: 'hero-banner',
        props: {
          title: 'Expert Electronics Repair',
          subtitle: 'Fast, reliable, and affordable repair services',
          ctaText: 'Book Repair',
          ctaLink: '/services',
          backgroundImage: '',
          overlay: true,
          alignment: 'left',
        },
      },
      {
        type: 'service-list',
        props: {
          title: 'Our Services',
          services: [
            { name: 'Phone Repair', price: 2000, duration: '1 hour', description: 'Screen, battery, and component replacement' },
            { name: 'Laptop Repair', price: 5000, duration: '2-3 days', description: 'Hardware and software diagnostics' },
            { name: 'Console Repair', price: 3000, duration: '1-2 days', description: 'Gaming console repairs' },
          ],
          layout: 'grid',
          columns: 3,
          showPrices: true,
          showDuration: true,
        },
      },
      {
        type: 'before-after',
        props: {
          title: 'See Our Work',
          beforeImage: '',
          afterImage: '',
          beforeLabel: 'Before',
          afterLabel: 'After',
          orientation: 'horizontal',
        },
      },
      {
        type: 'trust-badges',
        props: {
          badges: [
            { icon: 'Award', text: 'Certified Technicians' },
            { icon: 'Clock', text: 'Same-Day Service' },
            { icon: 'Shield', text: '90-Day Warranty' },
          ],
          layout: 'row',
          iconSize: 'md',
        },
      },
      {
        type: 'contact-form',
        props: {
          title: 'Get a Free Quote',
          subtitle: 'Tell us about your device and we\'ll get back to you',
          submitText: 'Send Message',
          successMessage: 'Thank you! We\'ll contact you soon.',
        },
      },
    ],
  },

  // ===== MEGA STORE - E-commerce Heavy =====
  {
    id: 'mega-store',
    name: 'Mega Store',
    description: 'Full-featured e-commerce layout with all the bells and whistles',
    category: 'ecommerce',
    colorPresetId: 'sunset-orange',
    fontPresetId: 'montserrat',
    sections: [
      {
        type: 'banner',
        props: {
          text: '🎉 Grand Opening Sale - Up to 50% Off!',
          link: '/sale',
          linkText: 'Shop Now',
          dismissible: true,
        },
      },
      {
        type: 'hero-banner',
        props: {
          title: 'Your One-Stop Electronics Shop',
          subtitle: 'Thousands of products, unbeatable prices',
          ctaText: 'Explore Catalog',
          ctaLink: '/products',
          backgroundImage: '',
          overlay: true,
          alignment: 'center',
        },
      },
      {
        type: 'collection',
        props: {
          title: 'Shop by Category',
          collections: [
            { id: '1', name: 'Smartphones', image: '', productCount: 150 },
            { id: '2', name: 'Laptops', image: '', productCount: 80 },
            { id: '3', name: 'Accessories', image: '', productCount: 300 },
          ],
          layout: 'grid',
          columns: 3,
          showProductCount: true,
        },
      },
      {
        type: 'product-carousel',
        props: {
          title: 'Hot Deals',
          products: [],
          source: 'all',
          limit: 10,
          autoplay: true,
        },
      },
      {
        type: 'featured-product',
        props: {
          name: 'iPhone 15 Pro Max',
          description: 'The most powerful iPhone ever',
          price: 250000,
          compareAtPrice: 280000,
          images: [],
          layout: 'left',
          showGallery: true,
          showDescription: true,
          showPrice: true,
        },
      },
      {
        type: 'social-proof',
        props: {
          stats: [
            { label: 'Happy Customers', value: '10,000+' },
            { label: 'Products Sold', value: '50,000+' },
            { label: 'Years in Business', value: '5+' },
          ],
          layout: 'row',
          animateNumbers: true,
        },
      },
      {
        type: 'newsletter',
        props: {
          title: 'Get Exclusive Deals',
          subtitle: 'Subscribe to our newsletter for special offers',
          placeholder: 'Enter your email',
          buttonText: 'Subscribe',
          successMessage: 'Thanks for subscribing!',
          layout: 'inline',
        },
      },
    ],
  },

  // ===== MOBILE PRO - Mobile-First =====
  {
    id: 'mobile-pro',
    name: 'Mobile Pro',
    description: 'Optimized for mobile shopping with clean, simple layout',
    category: 'minimal',
    colorPresetId: 'monochrome',
    fontPresetId: 'roboto',
    sections: [
      {
        type: 'hero-banner',
        props: {
          title: 'Shop Smart',
          subtitle: 'Quality products, great prices',
          ctaText: 'Browse',
          ctaLink: '/products',
          backgroundImage: '',
          overlay: false,
          alignment: 'center',
        },
      },
      {
        type: 'product-grid',
        props: {
          title: 'All Products',
          products: [],
          columns: 2,
          showFilters: false,
        },
      },
      {
        type: 'trust-badges',
        props: {
          badges: [
            { icon: 'ShieldCheck', text: 'Secure Payment' },
            { icon: 'Truck', text: 'Fast Shipping' },
          ],
          layout: 'row',
          iconSize: 'sm',
        },
      },
    ],
  },

  // ===== ONE PAGE - Single Scroll =====
  {
    id: 'one-page',
    name: 'One Page',
    description: 'Everything on one scrollable page - perfect for small catalogs',
    category: 'onepage',
    colorPresetId: 'ocean-blue',
    fontPresetId: 'lato',
    sections: [
      {
        type: 'hero-banner',
        props: {
          title: 'Welcome to Our Store',
          subtitle: 'Everything you need in one place',
          ctaText: 'Scroll Down',
          ctaLink: '#products',
          backgroundImage: '',
          overlay: true,
          alignment: 'center',
        },
      },
      {
        type: 'content-block',
        props: {
          content: '<h2>About Us</h2><p>We are a trusted electronics retailer serving Algeria since 2020.</p>',
          alignment: 'center',
          padding: 'standard',
        },
      },
      {
        type: 'product-grid',
        props: {
          title: 'Our Products',
          products: [],
          columns: 3,
          showFilters: false,
        },
      },
      {
        type: 'pricing-table',
        props: {
          title: 'Membership Plans',
          plans: [
            { name: 'Basic', price: 0, features: ['Browse products', 'Standard support'], highlighted: false },
            { name: 'VIP', price: 5000, features: ['Exclusive discounts', 'Priority support', 'Free shipping'], highlighted: true },
          ],
          columns: 2,
        },
      },
      {
        type: 'faq',
        props: {
          title: 'Frequently Asked Questions',
          faqs: [
            { question: 'Do you offer warranty?', answer: 'Yes, all products come with manufacturer warranty.' },
            { question: 'What payment methods do you accept?', answer: 'We accept cash on delivery and bank transfer.' },
          ],
          layout: 'accordion',
          expandFirst: true,
          allowMultiple: false,
        },
      },
      {
        type: 'contact-form',
        props: {
          title: 'Contact Us',
          subtitle: 'Have questions? Get in touch!',
          submitText: 'Send',
          successMessage: 'Message sent successfully!',
        },
      },
    ],
  },
];

// ===== HELPER FUNCTIONS =====
export const getTemplate = (id: string): StorefrontTemplate | undefined => {
  return templates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category: StorefrontTemplate['category']): StorefrontTemplate[] => {
  return templates.filter(template => template.category === category);
};

