"use client";

import React from 'react';
import { FeatureCardsProps } from '@/types/storefront';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import * as LucideIcons from 'lucide-react';

const FeatureCards = ({
  title,
  subtitle,
  features = [],
  columns = 3,
  backgroundColor,
  cardBackgroundColor,
  iconColor = 'primary',
  iconBackgroundColor,
  cardStyle = 'minimal',
  textAlignment = 'center',
  showIcons = true,
}: FeatureCardsProps) => {

  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  // Helper to dynamically render Lucide icons
  const renderIcon = (iconName: string) => {
    // @ts-expect-error - Dynamic access to Lucide icons
    const IconComponent = LucideIcons[iconName] || LucideIcons.Star;
    
    return (
      <div 
        className={cn(
           "flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-colors",
           iconBackgroundColor ? `bg-[hsl(${iconBackgroundColor})]` : "bg-primary/10",
        )}
      >
        <IconComponent 
            className={cn("w-6 h-6", `text-${iconColor}`)} 
        />
      </div>
    );
  };

  const sectionStyle: React.CSSProperties = {
     backgroundColor: backgroundColor 
       ? (backgroundColor.includes(' ') ? `hsl(${backgroundColor})` : backgroundColor) 
       : undefined,
  };

  return (
    <section className="py-20 px-4 md:px-6" style={sectionStyle}>
       <div className="container mx-auto space-y-12">
          <div className="text-center space-y-4">
             {title && <h2 className="text-3xl font-bold tracking-tight">{title}</h2>}
             {subtitle && <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{subtitle}</p>}
          </div>

          <div className={cn("grid gap-8", gridCols[columns as 2|3|4] || gridCols[3])}>
             {features.map((feature) => (
               <Card 
                  key={feature.id}
                  className={cn(
                    "flex flex-col h-full transition-all duration-300",
                    cardStyle === 'minimal' && "border-0 shadow-none bg-transparent",
                    cardStyle === 'bordered' && "border bg-card",
                    cardStyle === 'shadow' && "border-0 shadow-lg bg-card hover:shadow-xl",
                    cardBackgroundColor && `bg-[hsl(${cardBackgroundColor})]`,
                    textAlignment === 'center' ? "items-center text-center" : "items-start text-left"
                  )}
               >
                  <CardContent className="p-6 flex flex-col items-center flex-1 w-full">
                     {showIcons && renderIcon(feature.icon)}
                     <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                     <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
               </Card>
             ))}
          </div>
       </div>
    </section>
  );
};

export default FeatureCards;
