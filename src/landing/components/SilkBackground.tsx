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
  '/images/landing/bg-6.jpeg',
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
  
  // Track global scroll position for parallax effect
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 5000], [0, 800]);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#FAF9F6] dark:bg-[#090D10] transition-colors duration-500">
      
      {/* Container slightly larger to allow parallax scrolling */}
      <motion.div 
        style={{ y, willChange: 'transform' }} 
        className="absolute w-[110vw] h-[120vh] -top-[10vh] -left-[5vw]"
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
      <div className="absolute inset-0 bg-white/70 dark:bg-[#090D10]/80 transition-colors duration-500 pointer-events-none" />

      {/* Optional: Subtle grid overlay for technical feel */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" 
      />
    </div>
  );
}
