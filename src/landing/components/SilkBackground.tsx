'use client';

import { useLenis } from "@/landing/hooks/useLenis";
import { motion, useScroll, useTransform } from "framer-motion";

export function SilkBackground() {
  useLenis();
  
  // Track global scroll position for parallax effect
  const { scrollY } = useScroll();
  
  // Move the background down 800px for every 5000px scrolled.
  // This makes the background scroll slower than the page, creating depth.
  const y = useTransform(scrollY, [0, 5000], [0, 800]);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#FAF9F6] dark:bg-[#090D10] transition-colors duration-500">
      
      {/* 
        Make the container slightly taller and wider than the screen 
        so we don't see the edges of the image as it moves via parallax 
      */}
      <motion.div 
        style={{ y, willChange: 'transform' }} 
        className="absolute w-[110vw] h-[120vh] -top-[10vh] -left-[5vw]"
      >
        {/* Light Mode Background Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src="/images/landing/Bustling_indoor_electronics_market_202605212059.jpeg" 
          alt="Background Light" 
          className="absolute inset-0 w-full h-full object-cover opacity-100 dark:opacity-0 transition-opacity duration-700 ease-in-out transform-gpu"
        />
        
        {/* Dark Mode Background Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src="/images/landing/Electronics_repair_hub_at_night_202605212059.jpeg" 
          alt="Background Dark" 
          className="absolute inset-0 w-full h-full object-cover opacity-0 dark:opacity-100 transition-opacity duration-700 ease-in-out transform-gpu"
        />
      </motion.div>

      {/* Optional: Subtle grid overlay over your images for a technical feel */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" 
      />
    </div>
  );
}
