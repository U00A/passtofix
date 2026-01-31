"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import MotionWrapper from '@/components/ui/MotionWrapper';
import { ArrowRight, Sparkles } from 'lucide-react';

interface AnimatedHeroProps {
  title: string;
  subtitle: string;
  description: string;
  primaryCTA: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
}

export default function AnimatedHero({
  title,
  subtitle,
  description,
  primaryCTA,
  secondaryCTA
}: AnimatedHeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-background/50">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      {/* Gradient blobs */}
      <motion.div
        className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <MotionWrapper animation="fadeInDelayed" delay={0}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-frosted border border-primary/20 mb-8">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">{subtitle}</span>
            </div>
          </MotionWrapper>

          {/* Main title with gradient */}
          <MotionWrapper animation="scaleUp" delay={0.2}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="text-gradient-primary block">
                {title}
              </span>
            </h1>
          </MotionWrapper>

          {/* Description */}
          <MotionWrapper animation="slideUp" delay={0.4}>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto text-balance">
              {description}
            </p>
          </MotionWrapper>

          {/* CTA Buttons */}
          <MotionWrapper animation="fadeInDelayed" delay={0.6}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Primary CTA */}
              <Link
                href={primaryCTA.href}
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold
                  bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl
                  hover:shadow-glow-lg hover:scale-105 transition-all duration-300
                  overflow-hidden"
              >
                <span className="relative z-10">{primaryCTA.text}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                  translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </Link>

              {/* Secondary CTA */}
              {secondaryCTA && (
                <Link
                  href={secondaryCTA.href}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold
                    glass-light border border-primary/20 rounded-xl
                    hover:bg-primary/10 hover:border-primary/40 hover:scale-105
                    transition-all duration-300"
                >
                  {secondaryCTA.text}
                </Link>
              )}
            </div>
          </MotionWrapper>

          {/* Trust indicators */}
          <MotionWrapper animation="fadeIn" delay={0.8}>
            <div className="mt-16 flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background"
                    />
                  ))}
                </div>
                <span>Trusted by 1000+ users</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 fill-yellow-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
                <span className="ml-2">4.9/5 rating</span>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
