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
  // We ignore custom color props to enforce site theme consistency as requested
  // backgroundColor,
  // cardBackgroundColor,
  // iconColor = 'primary',
  // iconBackgroundColor,
  // cardStyle = 'minimal',
  showIcons = true,
}: FeatureCardsProps) => {

  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  // Helper to dynamically render Lucide icons
  const renderIcon = (iconName: string) => {
    // @ts-expect-error - Dynamic access to Lucide icons
    const IconComponent = LucideIcons[iconName] || LucideIcons.Star;
    
    return (
      <div className="flex-shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/5 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
        <IconComponent className="w-7 h-7" />
      </div>
    );
  };

  return (
    <section className="py-24 px-4 relative overflow-hidden">
       {/* Background Decoration */}
       <div className="absolute inset-0 bg-grid-slate-50/[0.05] -z-10" />
       
       <div className="container mx-auto max-w-7xl">
          <div className="text-center space-y-4 mb-16">
             {title && <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">{title}</h2>}
             {subtitle && <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
          </div>

          <div className={cn("grid gap-6 md:gap-8", gridCols[columns as 2|3|4] || gridCols[3])}>
             {features.map((feature) => (
               <div 
                  key={feature.id}
                  className="group relative p-8 bg-card rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
               >
                  <div className="flex flex-col items-center text-center">
                     {showIcons && renderIcon(feature.icon)}
                     <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                     <p className="text-muted-foreground leading-relaxed text-base">{feature.description}</p>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </section>
  );
};

export default FeatureCards;
