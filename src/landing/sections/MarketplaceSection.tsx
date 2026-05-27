"use client";

import { ScrollReveal } from '@/landing/components/ScrollReveal';
import Link from 'next/link';
import { Star } from 'lucide-react';

interface MarketplaceProps {
  featuredItems?: {
    id: string;
    title: string;
    price: number | null;
    images: { url: string }[];
    seller: { name: string | null; image: string | null } | null;
  }[];
}

const defaultProducts = [
  {
    name: 'iPhone 13 Pro OLED Screen',
    price: '12,500 DA',
    condition: 'New',
    location: 'Algiers',
    rating: 4.9,
    image: '/images/landing/product-iphone-screen.jpg',
    gridClass: 'col-span-2 row-span-2',
  },
  {
    name: 'MacBook Pro 96W Charger',
    price: '4,200 DA',
    condition: 'Used',
    location: 'Oran',
    rating: 4.7,
    image: '/images/landing/product-charger.jpg',
    gridClass: 'col-span-1 row-span-1',
  },
  {
    name: 'Samsung S21 Battery',
    price: '2,800 DA',
    condition: 'New',
    location: 'Constantine',
    rating: 4.8,
    image: '/images/landing/product-samsung-battery.jpg',
    gridClass: 'col-span-1 row-span-1',
  },
  {
    name: 'Dell XPS 15 Motherboard',
    price: '18,000 DA',
    condition: 'Used',
    location: 'Annaba',
    rating: 4.5,
    image: '/images/landing/product-dell-motherboard.jpg',
    gridClass: 'col-span-1 row-span-1',
  },
  {
    name: 'iPad Air 5 LCD Display',
    price: '9,500 DA',
    condition: 'New',
    location: 'Setif',
    rating: 4.9,
    image: '/images/landing/product-ipad-display.jpg',
    gridClass: 'col-span-1 row-span-2',
  },
  {
    name: 'PS5 DualSense Controller',
    price: '6,500 DA',
    condition: 'Used',
    location: 'Blida',
    rating: 4.6,
    image: '/images/landing/product-ps5-controller.jpg',
    gridClass: 'col-span-1 row-span-1',
  },
];

// Grid class assignments for live items by position
const gridClasses = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
];

export function MarketplaceSection({ featuredItems }: MarketplaceProps) {
  // Map live data into the 6 available slots. If there are fewer than 6 live items, backfill with defaults.
  const products = defaultProducts.map((defaultProduct, i) => {
    const item = featuredItems?.[i];
    if (item) {
      // Smart fallback: if no image is provided, guess based on title, or use a generic charger as a placeholder
      const fallback = item.title.toLowerCase().includes('iphone') ? '/images/landing/product-iphone-screen.jpg' : 
                       item.title.toLowerCase().includes('samsung') ? '/images/landing/product-samsung-battery.jpg' :
                       '/images/landing/product-charger.jpg';

      return {
        name: item.title,
        price: item.price != null ? `${item.price.toLocaleString()} DA` : 'Contact',
        condition: 'Listed' as const,
        location: item.seller?.name ?? 'Algeria',
        rating: 0,
        image: item.images?.[0]?.url ?? fallback,
        gridClass: gridClasses[i] ?? 'col-span-1 row-span-1',
      };
    }
    // Return default item if no live item exists for this slot
    return defaultProduct;
  });

  return (
    <section id="marketplace" className="py-20 lg:py-32">
      <div className="section-container">
        <ScrollReveal className="text-center mb-12 lg:mb-16">
          <p className="section-eyebrow mb-4">MARKETPLACE</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Find the right part, right now
          </h2>
          <p className="text-lg text-[var(--gray-400)] max-w-[600px] mx-auto">
            Thousands of spare parts listed by sellers across all 58 wilayas
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 auto-rows-[180px] lg:auto-rows-[220px]">
          {products.map((product, index) => (
            <ScrollReveal
              key={index}
              delay={index * 0.1}
              className={product.gridClass}
            >
              <div className="group relative w-full h-full rounded-2xl overflow-hidden cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] transition-all duration-400 hover:scale-[1.03]">
                {/* Background image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Product info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5">
                  <h3 className="text-white font-medium text-sm lg:text-base mb-1">
                    {product.name}
                  </h3>
                  <p className="text-[var(--accent)] font-bold text-lg lg:text-xl mb-2">
                    {product.price}
                  </p>
                  <div className="flex items-center gap-3 text-xs lg:text-sm text-white/80">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        product.condition === 'New'
                          ? 'bg-[var(--accent)] text-black'
                          : 'bg-white/20 text-white'
                      }`}
                    >
                      {product.condition}
                    </span>
                    <span>{product.location}</span>
                    {product.rating > 0 && (
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-[var(--accent)] text-[var(--accent)]" />
                        {product.rating}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-12" delay={0.3}>
          <Link href="/marketplace" className="btn-primary rounded-full">
            Explore Marketplace
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
