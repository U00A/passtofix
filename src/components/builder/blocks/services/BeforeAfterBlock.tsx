"use client";

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface BeforeAfterBlockProps {
  title?: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  orientation?: 'horizontal' | 'vertical';
}

const BeforeAfterBlock = ({ data }: { data: BeforeAfterBlockProps }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    let newPosition;
    
    if (data.orientation === 'vertical') {
      newPosition = ((clientY - rect.top) / rect.height) * 100;
    } else {
      newPosition = ((clientX - rect.left) / rect.width) * 100;
    }
    
    setSliderPosition(Math.max(0, Math.min(100, newPosition)));
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX, e.clientY);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging && e.touches[0]) {
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', () => setIsDragging(false));
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', () => setIsDragging(false));
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', () => setIsDragging(false));
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', () => setIsDragging(false));
      };
    }
  }, [isDragging]);

  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-4">
        {data.title && (
          <h2 className="text-3xl font-bold mb-8 text-center">{data.title}</h2>
        )}
        
        <div 
          ref={containerRef}
          className="relative max-w-4xl mx-auto aspect-[4/3] overflow-hidden rounded-lg cursor-ew-resize select-none"
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
        >
          {/* After Image (Background) */}
          <div className="absolute inset-0">
            <Image
              src={data.afterImage || '/placeholder.jpg'}
              alt={data.afterLabel || 'After'}
              fill
              className="object-cover"
            />
            {data.afterLabel && (
              <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                {data.afterLabel}
              </div>
            )}
          </div>

          {/* Before Image (Clipped) */}
          <div 
            className="absolute inset-0"
            style={{
              clipPath: data.orientation === 'vertical'
                ? `inset(0 0 ${100 - sliderPosition}% 0)`
                : `inset(0 ${100 - sliderPosition}% 0 0)`
            }}
          >
            <Image
              src={data.beforeImage || '/placeholder.jpg'}
              alt={data.beforeLabel || 'Before'}
              fill
              className="object-cover"
            />
            {data.beforeLabel && (
              <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                {data.beforeLabel}
              </div>
            )}
          </div>

          {/* Slider Handle */}
          <div
            className="absolute z-10"
            style={data.orientation === 'vertical' 
              ? { top: `${sliderPosition}%`, left: 0, right: 0, transform: 'translateY(-50%)' }
              : { left: `${sliderPosition}%`, top: 0, bottom: 0, transform: 'translateX(-50%)' }
            }
          >
            <div className={cn(
              "bg-white shadow-lg",
              data.orientation === 'vertical' ? 'h-1 w-full' : 'w-1 h-full'
            )} />
            <div className={cn(
              "absolute bg-white rounded-full shadow-lg flex items-center justify-center",
              data.orientation === 'vertical' 
                ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-8'
                : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-12'
            )}>
              <div className={cn(
                "flex gap-1",
                data.orientation === 'vertical' ? 'flex-col' : 'flex-row'
              )}>
                <div className="w-0.5 h-3 bg-gray-400 rounded" />
                <div className="w-0.5 h-3 bg-gray-400 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterBlock;
