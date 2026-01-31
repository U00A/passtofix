"use client";

import { motion } from 'framer-motion';
import MotionWrapper, { StaggerWrapper } from '@/components/ui/MotionWrapper';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

function FeatureCard({ icon: Icon, title, description, delay = 0 }: FeatureCardProps) {
  return (
    <MotionWrapper animation="scaleUp" delay={delay}>
      <motion.div
        className="group relative p-8 rounded-2xl glass-frosted border border-primary/10 
          hover:border-primary/30 hover-lift transition-all duration-300 h-full"
        whileHover={{ scale: 1.02 }}
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 
          opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative z-10">
          {/* Icon */}
          <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-primary to-accent 
            flex items-center justify-center text-primary-foreground
            group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
            <Icon className="w-7 h-7" />
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold mb-3">{title}</h3>

          {/* Description */}
          <p className="text-muted-foreground">{description}</p>
        </div>

        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
          -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-2xl" />
      </motion.div>
    </MotionWrapper>
  );
}

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface FeatureGridProps {
  title: string;
  subtitle?: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
}

export default function FeatureGrid({
  title,
  subtitle,
  features,
  columns = 3
}: FeatureGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4'
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-dots-pattern opacity-10" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <MotionWrapper animation="fadeIn">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="text-gradient-primary">{title}</span>
            </h2>
            {subtitle && (
              <p className="text-lg sm:text-xl text-muted-foreground text-balance">
                {subtitle}
              </p>
            )}
          </MotionWrapper>
        </div>

        {/* Feature grid */}
        <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6`}>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Alternative: Staggered animation version
export function FeatureGridStaggered({
  title,
  subtitle,
  features,
  columns = 3
}: FeatureGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4'
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-dots-pattern opacity-10" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <MotionWrapper animation="fadeIn">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="text-gradient-primary">{title}</span>
            </h2>
            {subtitle && (
              <p className="text-lg sm:text-xl text-muted-foreground text-balance">
                {subtitle}
              </p>
            )}
          </MotionWrapper>
        </div>

        <StaggerWrapper staggerDelay={0.1} animation="scaleUp">
          <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6`}>
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="group relative p-8 rounded-2xl glass-frosted border border-primary/10 
                    hover:border-primary/30 hover-lift transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-primary to-accent 
                      flex items-center justify-center text-primary-foreground
                      group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
                    -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-2xl" />
                </motion.div>
              );
            })}
          </div>
        </StaggerWrapper>
      </div>
    </section>
  );
}
