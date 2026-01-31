"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { type LucideIcon } from 'lucide-react';
import MotionWrapper from '@/components/ui/MotionWrapper';

interface BentoCardProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  image?: string;
  size?: 'default' | 'large';
  className?: string;
}

export function BentoCard({
  title,
  description,
  icon: Icon,
  image,
  size = 'default',
  className = ''
}: BentoCardProps) {
  const sizeClasses = size === 'large' 
    ? 'md:col-span-2 md:row-span-2' 
    : '';

  return (
    <motion.div
      className={`group relative p-8 rounded-3xl glass-frosted border border-primary/10 
        hover:border-primary/30 overflow-hidden h-full min-h-[280px]
        ${sizeClasses} ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 
        opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Image background */}
      {image && (
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          {Icon && (
            <div className="w-12 h-12 mb-6 rounded-xl bg-gradient-to-br from-primary to-accent 
              flex items-center justify-center text-primary-foreground
              group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <Icon className="w-6 h-6" />
            </div>
          )}
          
          <h3 className="text-2xl font-bold mb-3">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>

      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
        -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-3xl" />
    </motion.div>
  );
}

interface BentoItem {
  title: string;
  description: string;
  icon?: LucideIcon;
  image?: string;
  size?: 'default' | 'large';
}

interface BentoGridProps {
  items: BentoItem[];
  title?: string;
  subtitle?: string;
}

export default function BentoGrid({ items, title, subtitle }: BentoGridProps) {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-dots-pattern opacity-10" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="max-w-3xl mx-auto text-center mb-16">
            <MotionWrapper animation="fadeIn">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                <span className="text-gradient-primary">{title}</span>
              </h2>
              {subtitle && (
                <p className="text-lg sm:text-xl text-muted-foreground">{subtitle}</p>
              )}
            </MotionWrapper>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
          {items.map((item, index) => (
            <MotionWrapper
              key={index}
              animation="scaleUp"
              delay={index * 0.1}
            >
              <BentoCard {...item} />
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
