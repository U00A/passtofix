"use client";

import React from 'react';
import { FeatureCardsProps } from '@/types/storefront';
import { cn } from '@/lib/utils';
import * as LucideIcons from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCards = ({
  title,
  subtitle,
  features = [],
  columns = 3,
  showIcons = true,
}: FeatureCardsProps) => {

  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  // Staggered animation configuration
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15
      } as const
    }
  };

  const renderIcon = (iconName: string) => {
    // @ts-expect-error - Dynamic access
    const IconComponent = LucideIcons[iconName] || LucideIcons.Star;
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg ring-2 ring-primary/20">
        <IconComponent className="h-6 w-6" />
      </div>
    );
  };

  return (
    <section className="py-28 relative overflow-hidden bg-background">
      {/* Decorative gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="mb-20 text-center">
            {/* Animated Title */}
            {title && (
              <motion.h2 
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6"
              >
                {title}
              </motion.h2>
            )}
            
            {/* Subtitle */}
            {subtitle && (
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              >
                {subtitle}
              </motion.p>
            )}
        </div>

        {/* Animated Grid */}
        <motion.div 
          className={cn("grid gap-x-8 gap-y-12", gridCols[columns as 2|3|4] || gridCols[3])}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={feature.id}
              variants={cardVariants}
              className="group relative flex flex-col items-start gap-4"
            >
              <div className="flex flex-row items-center gap-4 w-full">
                  {showIcons && renderIcon(feature.icon)}
                  <h3 className="text-xl font-bold leading-tight text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
              </div>
              
              <div className="pl-[4rem]"> {/* Align text under title, right of icon */}
                 <p className="text-muted-foreground leading-relaxed">
                   {feature.description}
                 </p>
              </div>
              
              {/* Hover Line Effect */}
              <div className="absolute -bottom-4 left-0 w-12 h-0.5 bg-primary/30 group-hover:w-full group-hover:bg-primary transition-all duration-500 ease-out" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureCards;
