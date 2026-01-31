"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { HeroBannerProps } from '@/types/storefront';

// Helper to convert hex to rgb for opacity handling (simple version)
const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}` : null;
};

const HeroSection = ({
  title,
  subtitle,
  ctaText,
  ctaLink,
  backgroundImage,
  backgroundColor = '222.2 47.4% 11.2%', // Default to dark background
  overlayOpacity = 0.5,
  alignment = 'center',
  height = 'standard',
  textColor,
  ctaButtonColor,
  ctaTextColor,
  showCta = true,
  padding = 'standard',
}: HeroBannerProps) => {

  // Height mapping
  const heightClasses = {
    compact: 'min-h-[300px]',
    standard: 'min-h-[500px]',
    fullscreen: 'min-h-screen',
  };

  // Alignment mapping
  const alignClasses = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
  };
  
  // Padding mapping
  const paddingClasses = {
    compact: 'py-12',
    standard: 'py-20',
    spacious: 'py-32',
  };

  // Determine styles inline for dynamic colors from props
  // Note: For production, we'd ideally map these to Tailwind vars or refined classes
  const sectionStyle: React.CSSProperties = {
    backgroundColor: backgroundColor 
      ? (backgroundColor.includes(' ') ? `hsl(${backgroundColor})` : backgroundColor) 
      : undefined,
    color: textColor || undefined,
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: ctaButtonColor 
      ? (ctaButtonColor.includes(' ') ? `hsl(${ctaButtonColor})` : ctaButtonColor)
      : undefined,
    color: ctaTextColor || undefined,
  };

  return (
    <section 
      className={cn(
        "relative flex flex-col justify-center w-full overflow-hidden",
        heightClasses[height],
        alignClasses[alignment],
        paddingClasses[padding]
      )}
      style={sectionStyle}
    >
      {/* Background Image & Overlay */}
      {backgroundImage && (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div 
            className="absolute inset-0 bg-black z-10"
            style={{ opacity: overlayOpacity }}
          />
        </>
      )}

      {/* Content */}
      <div className="container relative z-20 px-4 md:px-6">
        <div className={cn(
          "max-w-3xl space-y-6 mx-auto",
          alignment === 'left' && "mx-0",
          alignment === 'right' && "ml-auto mr-0"
        )}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            {title}
          </h1>
          
          {subtitle && (
            <p className="text-lg md:text-xl text-muted-foreground/90 max-w-[600px] leading-relaxed">
              {subtitle}
            </p>
          )}

          {showCta && ctaText && (
            <div className="pt-4">
              <Button 
                size="lg" 
                className="text-base font-semibold px-8 h-12 rounded-full shadow-lg hover:shadow-xl transition-all"
                style={buttonStyle}
                asChild
              >
                <a href={ctaLink}>{ctaText}</a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
