"use client";

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import Image from 'next/image';

interface GalleryBlockProps {
  images: Array<{
    url: string;
    alt: string;
    caption?: string;
  }>;
  layout?: 'grid' | 'masonry' | 'carousel' | 'marquee';
  columns?: '2' | '3' | '4';
  lightbox?: boolean;
  gap?: 'none' | 'small' | 'medium' | 'large';
}

const GalleryBlock = ({ data }: { data: GalleryBlockProps }) => {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const columnClasses = {
    '2': 'grid-cols-1 md:grid-cols-2',
    '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  const gapClasses = {
    none: 'gap-0',
    small: 'gap-2',
    medium: 'gap-4',
    large: 'gap-6',
  };

  const handleImageClick = (url: string) => {
    if (data.lightbox) {
      setLightboxImage(url);
    }
  };

  if (data.layout === 'marquee') {
    return (
      <div className="w-full py-12 overflow-hidden bg-black/5">
        <div className="flex gap-4 animate-scroll whitespace-nowrap">
           {/* Duplicate images to create seamless loop effect */}
           {[...data.images, ...data.images].map((image, index) => (
             <div 
               key={index} 
               className={cn(
                 "relative flex-shrink-0 w-64 h-64 overflow-hidden rounded-lg",
                 data.lightbox && "cursor-pointer"
               )}
               onClick={() => handleImageClick(image.url)}
             >
               <Image
                 src={image.url || '/placeholder.jpg'}
                 alt={image.alt}
                 fill
                 className="object-cover"
               />
             </div>
           ))}
        </div>
        {/* Lightbox logic remains same if needed, or excluded for marquee specific */}
        {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300"
            onClick={() => setLightboxImage(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full">
            <Image
              src={lightboxImage}
              alt="Lightbox image"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
      </div>
    );
  }

  return (
    <>
      <div className="w-full py-12">
        <div className="container mx-auto px-4">
          <div className={cn(
            'grid',
            columnClasses[data.columns || '3'],
            gapClasses[data.gap || 'medium']
          )}>
            {data.images.map((image, index) => (
              <div 
                key={index} 
                className={cn(
                  "relative group overflow-hidden rounded-lg",
                  data.lightbox && "cursor-pointer"
                )}
                onClick={() => handleImageClick(image.url)}
              >
                <div className="relative aspect-square">
                  <Image
                    src={image.url || '/placeholder.jpg'}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                {image.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-sm">
                    {image.caption}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300"
            onClick={() => setLightboxImage(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full">
            <Image
              src={lightboxImage}
              alt="Lightbox image"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default GalleryBlock;
