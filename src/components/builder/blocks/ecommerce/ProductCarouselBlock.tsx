"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  compareAtPrice?: number;
}

interface ProductCarouselBlockProps {
  title?: string;
  products: Product[];
  source?: 'all' | 'category' | 'collection';
  categoryId?: string;
  limit?: number;
  autoplay?: boolean;
}

const ProductCarouselBlock = ({ data }: { data: ProductCarouselBlockProps }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-4">
        {data.title && (
          <h2 className="text-3xl font-bold mb-8">{data.title}</h2>
        )}
        
        <div className="relative group">
          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => scroll('left')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => scroll('right')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Product Carousel */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory"
          >
            {data.products.map((product) => {
              const discount = product.compareAtPrice
                ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
                : 0;

              return (
                <div 
                  key={product.id}
                  className="flex-none w-64 snap-start"
                >
                  <div className="bg-card rounded-lg overflow-hidden border hover:shadow-lg transition-shadow">
                    <div className="relative aspect-square">
                      <Image
                        src={product.image || '/placeholder.jpg'}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      {discount > 0 && (
                        <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground px-2 py-1 rounded-full text-xs font-semibold">
                          -{discount}%
                        </div>
                      )}
                    </div>
                    <div className="p-4 space-y-3">
                      <h3 className="font-semibold line-clamp-2">{product.name}</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold">{product.price.toFixed(2)} DZD</span>
                        {product.compareAtPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            {product.compareAtPrice.toFixed(2)} DZD
                          </span>
                        )}
                      </div>
                      <Button size="sm" className="w-full">
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCarouselBlock;
