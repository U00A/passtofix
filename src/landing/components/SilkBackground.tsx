'use client';

import { useLenis } from "@/landing/hooks/useLenis";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";

const images = [
  '/images/landing/bg-1.jpeg',
  '/images/landing/bg-2.jpeg',
  '/images/landing/bg-3.jpeg',
  '/images/landing/bg-4.jpeg',
  '/images/landing/bg-5.jpeg',
];

export function SilkBackground() {
  useLenis();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000); // Cross-fade every 5 seconds
    return () => clearInterval(timer);
  }, []);
  
  // Track global scroll progress (0 to 1) for perfect bounded parallax
  const { scrollYProgress } = useScroll();
  // Move the background up slightly (negative Y) over the entire page scroll.
  // Using percentages ensures it never exceeds its own extra height.
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#FAF9F6] dark:bg-[#090D10] transition-colors duration-500">
      
      {/* 
        Container is 120vh tall and starts exactly at the top.
        Moving it up by max -15% leaves 5% buffer, perfectly avoiding gaps!
      */}
      <motion.div 
        style={{ y, willChange: 'transform' }} 
        className="absolute w-[110vw] h-[120vh] top-0 -left-[5vw]"
      >
        {images.map((src, index) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img 
            key={src}
            src={src}
            alt={`Marketplace Scene ${index}`}
            className="absolute inset-0 w-full h-full object-cover transform-gpu transition-opacity duration-1000 ease-in-out"
            style={{ opacity: index === currentIndex ? 1 : 0 }}
          />
        ))}
      </motion.div>

      {/* Transparent overlay to guarantee perfectly readable text */}
      <div className="absolute inset-0 bg-white/60 dark:bg-[#090D10]/60 transition-colors duration-500 pointer-events-none" />
    </div>
  );
}
