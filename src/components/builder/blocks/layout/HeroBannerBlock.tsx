"use client";

import React from 'react';
import HeroSection from '@/components/shop/sections/HeroSection';
import { HeroBannerProps } from '@/types/storefront';

const HeroBannerBlock = ({ data, mode = 'preview' }: { data: HeroBannerProps; mode?: 'edit' | 'preview' }) => {
  // Pass the props directly to the shop component
  // The theme might be used for global styles, but HeroSection handles its own local styles based on props
  const content = data;
  return (
    <div className="relative">
      <HeroSection 
        {...content} 
        // Ensure defaults if any prop is missing from content
        title={content.title || 'Welcome'}
        subtitle={content.subtitle || ''}
        ctaText={content.ctaText || 'Shop Now'}
        ctaLink={content.ctaLink || '#'}
        backgroundImage={content.backgroundImage || ''}
      />
    </div>
  );
};

export default HeroBannerBlock;
