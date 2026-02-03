"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

export interface TestimonialItem {
  id: string | number;
  title: string;
  description: string;
  image: string;
}

interface TestimonialsCardProps {
  items: TestimonialItem[];
  className?: string;
  width?: number;
  showNavigation?: boolean;
  showCounter?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export function TestimonialsCard({
  items,
  className,
  width = 400,
  showNavigation = true,
  showCounter = true,
  autoPlay = false,
  autoPlayInterval = 3000,
}: TestimonialsCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const activeItem = items[activeIndex];

  React.useEffect(() => {
    if (!autoPlay || items.length <= 1) return;
    const interval = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, items.length]);

  const handleNext = () => {
    if (activeIndex < items.length - 1) {
      setDirection(1);
      setActiveIndex(activeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setDirection(-1);
      setActiveIndex(activeIndex - 1);
    }
  };

  const rotations = useMemo(() => [4, -2, -9, 7], []);

  if (!items || !activeItem || items.length === 0) return null;

  return (
    <div className={cn("flex items-center justify-center p-8", className)}>
      <div
        className="relative grid grid-cols-1 md:grid-cols-[1fr_1fr] grid-rows-[auto_auto_auto] gap-x-8 gap-y-2 w-full"
        style={{ perspective: "1400px", maxWidth: `${width}px` }}
      >
        {showCounter && (
          <div className="md:col-start-2 md:row-start-1 text-right font-mono text-sm text-neutral-500 mb-2 md:mb-0">
            {activeIndex + 1} / {items.length}
          </div>
        )}

        <div className="md:col-start-1 md:row-start-1 md:row-span-3 relative w-full aspect-square mb-6 md:mb-0">
          <AnimatePresence custom={direction}>
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              const offset = index - activeIndex;
              
              // Only render visible items or items near active to save DOM size if needed
              // But for small sets like testimonials, mapping all is fine for the stack effect
              return (
                <motion.div
                  key={item.id}
                  className="absolute inset-0 w-full h-full overflow-hidden border-[6px] bg-neutral-200 dark:bg-neutral-800 border-white dark:border-neutral-700 shadow-2xl rounded-lg"
                  initial={{
                    x: offset * 15, y: Math.abs(offset) * 6,
                    z: -150 * Math.abs(offset),
                    scale: 0.85 - Math.abs(offset) * 0.04,
                    rotateZ: rotations[index % 4],
                    opacity: isActive ? 1 : 0.5,
                    zIndex: 10 - Math.abs(offset),
                  }}
                  animate={isActive ? {
                    x: [offset * 15, direction === 1 ? -200 : 200, 0],
                    y: [Math.abs(offset) * 6, 0, 0],
                    z: [-200, 150, 250],
                    scale: [0.85, 1.05, 1],
                    rotateZ: [rotations[index % 4], -5, 0],
                    opacity: 1, zIndex: 100,
                  } : {
                    x: offset * 15, y: Math.abs(offset) * 6,
                    z: -150 * Math.abs(offset),
                    rotateZ: rotations[index % 4],
                    scale: 0.85 - Math.abs(offset) * 0.04,
                    opacity: 0.55, zIndex: 10 - Math.abs(offset),
                  }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill 
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 500px"
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="md:col-start-2 md:row-start-2 flex flex-col justify-center min-h-[120px]">
          <AnimatePresence mode="wait">
            <motion.div key={activeItem.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white">{activeItem.title}</h3>
              <p className="text-base text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">{activeItem.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {showNavigation && items.length > 1 && (
          <div className="md:col-start-2 md:row-start-3 flex gap-3 mt-4">
            <button disabled={activeIndex === 0} onClick={handlePrev}
              className={cn("flex items-center justify-center w-12 h-12 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 transition-all",
                activeIndex === 0 ? "opacity-30 cursor-not-allowed" : "hover:bg-neutral-100 dark:hover:bg-neutral-700 hover:scale-105 active:scale-95"
              )}>
              <ArrowLeft className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
            </button>
            <button disabled={activeIndex === items.length - 1} onClick={handleNext}
              className={cn("flex items-center justify-center w-12 h-12 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 transition-all",
                activeIndex === items.length - 1 ? "opacity-30 cursor-not-allowed" : "hover:bg-neutral-100 dark:hover:bg-neutral-700 hover:scale-105 active:scale-95"
              )}>
              <ArrowRight className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TestimonialsCard;
