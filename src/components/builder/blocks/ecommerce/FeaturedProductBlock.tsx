"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

interface FeaturedProductBlockProps {
  productId?: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  layout?: 'left' | 'right';
  showGallery?: boolean;
  showDescription?: boolean;
  showPrice?: boolean;
}

const FeaturedProductBlock = ({ data }: { data: FeaturedProductBlockProps }) => {
  const [currentImage, setCurrentImage] = React.useState(0);
  
  const discount = data.compareAtPrice 
    ? Math.round(((data.compareAtPrice - data.price) / data.compareAtPrice) * 100)
    : 0;

  return (
    <div className="w-full py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className={cn(
          "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
          data.layout === 'right' && "lg:grid-flow-dense"
        )}>
          {/* Image Section */}
          <div className={cn(
            "space-y-4",
            data.layout === 'right' && "lg:col-start-2"
          )}>
            <div className="relative aspect-square rounded-lg overflow-hidden bg-background">
              <Image
                src={data.images[currentImage] || '/placeholder.jpg'}
                alt={data.name}
                fill
                className="object-cover"
              />
              {discount > 0 && (
                <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  -{discount}%
                </div>
              )}
            </div>
            
            {data.showGallery && data.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {data.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImage(idx)}
                    className={cn(
                      "relative aspect-square rounded-md overflow-hidden border-2 transition-all",
                      currentImage === idx ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                    )}
                  >
                    <Image src={img} alt={`${data.name} ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Content Section */}
          <div className={cn(
            "space-y-6",
            data.layout === 'right' && "lg:col-start-1 lg:row-start-1"
          )}>
            <div>
              <h2 className="text-4xl font-bold mb-2">{data.name}</h2>
              {data.showPrice && (
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold">{data.price.toFixed(2)} DZD</span>
                  {data.compareAtPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      {data.compareAtPrice.toFixed(2)} DZD
                    </span>
                  )}
                </div>
              )}
            </div>

            {data.showDescription && (
              <p className="text-lg text-muted-foreground leading-relaxed">
                {data.description}
              </p>
            )}

            <div className="flex gap-4">
              <Button size="lg" className="flex-1">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline">
                View Details
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProductBlock;
