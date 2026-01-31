"use client";

import React from 'react';
import { ProductGridProps } from '@/types/storefront';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ShoppingBag } from 'lucide-react';

const ProductGrid = ({
  title,
  subtitle,
  columns = 3,
  products = [],
  backgroundColor,
  cardBackgroundColor,
  priceColor,
  showPrices = true,
  cardStyle = 'minimal',
  imageRatio = 'square',
  gap = 'normal',
}: ProductGridProps) => {
  
  // Columns Mapping
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  // Gap Mapping
  const gapClasses = {
    tight: 'gap-4',
    normal: 'gap-8',
    spacious: 'gap-12',
  };

  // Image Ratio
  const ratioClasses = {
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
  };

  const sectionStyle: React.CSSProperties = {
    backgroundColor: backgroundColor 
      ? (backgroundColor.includes(' ') ? `hsl(${backgroundColor})` : backgroundColor) 
      : undefined,
  };

  return (
    <section className={cn("py-16 px-4 md:px-6", gapClasses[gap])} style={sectionStyle}>
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
           {title && <h2 className="text-3xl font-bold tracking-tight">{title}</h2>}
           {subtitle && <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{subtitle}</p>}
        </div>

        <div className={cn("grid", gridCols[columns] || gridCols[3], gapClasses[gap])}>
           {products.map((product) => (
             <Card 
                key={product.id} 
                className={cn(
                  "overflow-hidden transition-all duration-300 group",
                  cardStyle === 'minimal' && "border-0 shadow-none bg-transparent",
                  cardStyle === 'bordered' && "border bg-card",
                  cardStyle === 'shadow' && "border-0 shadow-lg bg-card hover:shadow-xl",
                  cardBackgroundColor && `bg-[hsl(${cardBackgroundColor})]`
                )}
             >
                <CardHeader className="p-0">
                   <div className={cn("relative overflow-hidden bg-muted", ratioClasses[imageRatio])}>
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-muted-foreground">
                           <ShoppingBag className="w-12 h-12 opacity-20" />
                        </div>
                      )}
                      
                      {/* Add to Cart Overlay */}
                      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white/80 dark:bg-black/80 backdrop-blur-sm flex justify-center">
                         <Button size="sm" className="w-full font-semibold rounded-full">
                           Add to Cart
                         </Button>
                      </div>
                   </div>
                </CardHeader>
                <CardContent className={cn("pt-4 space-y-1", cardStyle === 'minimal' ? "px-0" : "px-4")}>
                   <h3 className="font-semibold text-lg">{product.name}</h3>
                   {showPrices && (
                     <p className="font-medium text-primary" style={{ color: priceColor }}>
                       {product.price}
                     </p>
                   )}
                </CardContent>
             </Card>
           ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
