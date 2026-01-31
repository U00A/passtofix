import { Template, defaultTheme, defaultStorefrontConfig } from '@/types/storefront';

export const templates: Template[] = [
  // Modern & Minimalist Templates
  {
    id: 'tech-vault',
    name: 'Tech Vault',
    category: 'modern',
    preview: '/placeholder.svg',
    description: 'Clean, white space design with bold typography. Perfect for phone shops and premium electronics.',
    features: ['Large hero slider', 'Grid product layout', 'Sticky navigation', 'Quick view modals', 'Fast loading'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '0 0% 9%',
          secondary: '221 83% 53%',
          background: '0 0% 100%',
          foreground: '222 47% 11%',
          accent: '210 40% 96%',
        },
        typography: { fontFamily: 'inter', scale: 'default' },
        radius: '0rem',
        mode: 'light',
      },
    },
  },
  {
    id: 'circuit',
    name: 'Circuit',
    category: 'modern',
    preview: '/placeholder.svg',
    description: 'Tech-inspired design with geometric patterns. Perfect for computer parts and accessories.',
    features: ['Animated backgrounds', 'Category mega menu', 'Specs comparison', 'Live stock indicators', 'Dark theme'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '199 89% 48%',
          secondary: '187 96% 42%',
          background: '222 47% 8%',
          foreground: '210 40% 96%',
          accent: '199 89% 48%',
        },
        typography: { fontFamily: 'roboto-mono', scale: 'default' },
        radius: '0.5rem',
        mode: 'dark',
      },
    },
  },
  {
    id: 'minimal-white',
    name: 'Minimal White',
    category: 'modern',
    preview: '/placeholder.svg',
    description: 'Ultra-clean, Apple-inspired design. Perfect for premium brands and flagship stores.',
    features: ['Large product images', 'Minimal text', 'Smooth animations', 'Video backgrounds', 'Lookbook galleries'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '45 93% 47%',
          secondary: '0 0% 96%',
          background: '0 0% 100%',
          foreground: '222 47% 11%',
          accent: '0 0% 96%',
        },
        typography: { fontFamily: 'system', scale: 'spacious' },
        radius: '0.5rem',
        mode: 'light',
      },
    },
  },

  // Professional Services Templates
  {
    id: 'repair-pro',
    name: 'Repair Pro',
    category: 'professional',
    preview: '/placeholder.svg',
    description: 'Professional, trust-building design. Perfect for repair shops and service centers.',
    features: ['Service booking widget', 'Before/after galleries', 'Technician profiles', 'Customer testimonials', 'Live chat ready'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '221 83% 53%',
          secondary: '24 95% 53%',
          background: '0 0% 100%',
          foreground: '222 47% 11%',
          accent: '24 95% 53%',
        },
        typography: { fontFamily: 'poppins', scale: 'default' },
        radius: '0.5rem',
        mode: 'light',
      },
    },
  },
  {
    id: 'consultant-pro',
    name: 'Consultant Pro',
    category: 'professional',
    preview: '/placeholder.svg',
    description: 'Elegant design for consulting and business services. Build trust and credibility.',
    features: ['Case studies section', 'Team profiles', 'Contact forms', 'Blog integration', 'Appointment booking'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '215 28% 17%',
          secondary: '45 93% 47%',
          background: '0 0% 100%',
          foreground: '222 47% 11%',
          accent: '45 93% 47%',
        },
        typography: { fontFamily: 'playfair', scale: 'spacious' },
        radius: '0rem',
        mode: 'light',
      },
    },
  },
  {
    id: 'agency-bold',
    name: 'Agency Bold',
    category: 'professional',
    preview: '/placeholder.svg',
    description: 'Bold, creative agency design. Showcase your portfolio with impact.',
    features: ['Portfolio grid', 'Client logos', 'Case study layouts', 'Team showcase', 'Project filters'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '346 77% 50%',
          secondary: '0 0% 9%',
          background: '0 0% 100%',
          foreground: '0 0% 9%',
          accent: '346 77% 50%',
        },
        typography: { fontFamily: 'poppins', scale: 'default' },
        radius: '0rem',
        mode: 'light',
      },
    },
  },

  // E-Commerce Templates
  {
    id: 'quick-cart',
    name: 'Quick Cart',
    category: 'ecommerce',
    preview: '/placeholder.svg',
    description: 'Conversion-optimized design with fast checkout. Perfect for high-volume sellers.',
    features: ['One-click checkout', 'Sticky add-to-cart', 'Ajax cart drawer', 'Recommended products', 'Trust badges'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '0 84% 60%',
          secondary: '45 93% 47%',
          background: '0 0% 100%',
          foreground: '222 47% 11%',
          accent: '45 93% 47%',
        },
        typography: { fontFamily: 'poppins', scale: 'compact' },
        radius: '0.5rem',
        mode: 'light',
      },
    },
  },
  {
    id: 'fashion-house',
    name: 'Fashion House',
    category: 'ecommerce',
    preview: '/placeholder.svg',
    description: 'Elegant fashion-focused layout with lookbook galleries and size guides.',
    features: ['Lookbook galleries', 'Size guides', 'Quick view', 'Wishlist', 'Instagram integration'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '0 0% 9%',
          secondary: '30 10% 90%',
          background: '30 10% 98%',
          foreground: '0 0% 9%',
          accent: '30 10% 90%',
        },
        typography: { fontFamily: 'playfair', scale: 'spacious' },
        radius: '0rem',
        mode: 'light',
      },
    },
  },
  {
    id: 'marketplace',
    name: 'Marketplace',
    category: 'ecommerce',
    preview: '/placeholder.svg',
    description: 'Multi-category marketplace design with advanced filtering and search.',
    features: ['Advanced filters', 'Category mega menu', 'Seller profiles', 'Reviews system', 'Comparison tool'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '142 76% 36%',
          secondary: '142 76% 96%',
          background: '0 0% 100%',
          foreground: '222 47% 11%',
          accent: '142 76% 36%',
        },
        typography: { fontFamily: 'inter', scale: 'default' },
        radius: '0.5rem',
        mode: 'light',
      },
    },
  },

  // Mobile-First Templates
  {
    id: 'mobile-shop',
    name: 'Mobile Shop',
    category: 'mobile',
    preview: '/placeholder.svg',
    description: 'Touch-optimized design for mobile-first shopping experiences.',
    features: ['Touch optimized', 'Fast mobile load', 'Thumb-friendly', 'PWA ready', 'Swipe navigation'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '262 83% 58%',
          secondary: '262 30% 96%',
          background: '0 0% 100%',
          foreground: '0 0% 9%',
          accent: '262 83% 58%',
        },
        typography: { fontFamily: 'system', scale: 'compact' },
        radius: '1.5rem',
        mode: 'light',
      },
    },
  },
  {
    id: 'instant-store',
    name: 'Instant Store',
    category: 'mobile',
    preview: '/placeholder.svg',
    description: 'Lightning-fast mobile experience with instant page loads.',
    features: ['Instant loading', 'Minimal design', 'Bottom navigation', 'Pull to refresh', 'Offline support'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '221 83% 53%',
          secondary: '210 40% 96%',
          background: '0 0% 100%',
          foreground: '222 47% 11%',
          accent: '210 40% 96%',
        },
        typography: { fontFamily: 'inter', scale: 'compact' },
        radius: '0.5rem',
        mode: 'light',
      },
    },
  },

  // Specialized Templates
  {
    id: 'elegant-luxury',
    name: 'Elegant Luxury',
    category: 'specialized',
    preview: '/placeholder.svg',
    description: 'Sophisticated design for premium brands and luxury products.',
    features: ['Luxury feel', 'Elegant typography', 'Rich imagery', 'Premium vibe', 'Exclusive branding'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '45 93% 47%',
          secondary: '30 20% 96%',
          background: '30 10% 5%',
          foreground: '30 10% 95%',
          accent: '45 93% 47%',
        },
        typography: { fontFamily: 'playfair', scale: 'spacious' },
        radius: '0rem',
        mode: 'dark',
      },
    },
  },
  {
    id: 'tech-startup',
    name: 'Tech Startup',
    category: 'specialized',
    preview: '/placeholder.svg',
    description: 'Modern tech aesthetic with gradients and bold statements.',
    features: ['Gradient accents', 'Tech forward', 'Bold headlines', 'Modern icons', 'Animation effects'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '271 91% 65%',
          secondary: '221 83% 53%',
          background: '222 47% 11%',
          foreground: '0 0% 98%',
          accent: '271 91% 65%',
        },
        typography: { fontFamily: 'roboto-mono', scale: 'default' },
        radius: '0.5rem',
        mode: 'dark',
      },
    },
  },
  {
    id: 'artisan-craft',
    name: 'Artisan Craft',
    category: 'specialized',
    preview: '/placeholder.svg',
    description: 'Handcrafted aesthetic for artisan and craft businesses.',
    features: ['Artisan feel', 'Handcrafted look', 'Story sections', 'Process showcase', 'Warm colors'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '24 68% 40%',
          secondary: '36 100% 95%',
          background: '36 100% 98%',
          foreground: '24 47% 11%',
          accent: '24 68% 40%',
        },
        typography: { fontFamily: 'playfair', scale: 'spacious' },
        radius: '0rem',
        mode: 'light',
      },
    },
  },
  {
    id: 'restaurant-cafe',
    name: 'Restaurant & Cafe',
    category: 'specialized',
    preview: '/placeholder.svg',
    description: 'Appetizing design for restaurants, cafes, and food businesses.',
    features: ['Menu displays', 'Reservation system', 'Photo galleries', 'Location info', 'Order online'],
    defaultConfig: {
      ...defaultStorefrontConfig,
      theme: {
        ...defaultTheme,
        colors: {
          primary: '0 84% 40%',
          secondary: '45 100% 95%',
          background: '0 0% 100%',
          foreground: '0 0% 15%',
          accent: '45 93% 47%',
        },
        typography: { fontFamily: 'poppins', scale: 'default' },
        radius: '0.5rem',
        mode: 'light',
      },
    },
  },
];

export const getTemplateById = (id: string): Template | undefined => {
  return templates.find(t => t.id === id);
};

export const getTemplatesByCategory = (category: Template['category']): Template[] => {
  return templates.filter(t => t.category === category);
};

export const getTemplateCategories = () => {
  const counts = templates.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return [
    { id: 'all', name: 'All Templates', count: templates.length },
    { id: 'modern', name: 'Modern & Minimalist', count: counts.modern || 0 },
    { id: 'professional', name: 'Professional Services', count: counts.professional || 0 },
    { id: 'ecommerce', name: 'E-Commerce', count: counts.ecommerce || 0 },
    { id: 'mobile', name: 'Mobile-First', count: counts.mobile || 0 },
    { id: 'specialized', name: 'Specialized', count: counts.specialized || 0 },
  ];
};
