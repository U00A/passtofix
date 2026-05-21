'use client';

import { useLenis } from "@/landing/hooks/useLenis";

export function SilkBackground() {
  useLenis();
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#FAF9F6] dark:bg-[#090D10] transition-colors duration-500">
      {/* Light Mode Background Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src="/images/landing/bg-light.jpg" 
        alt="Background Light" 
        className="absolute inset-0 w-full h-full object-cover opacity-100 dark:opacity-0 transition-opacity duration-700 ease-in-out transform-gpu"
        style={{ transform: 'translate3d(0, 0, 0)', willChange: 'opacity' }}
      />
      
      {/* Dark Mode Background Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src="/images/landing/bg-dark.jpg" 
        alt="Background Dark" 
        className="absolute inset-0 w-full h-full object-cover opacity-0 dark:opacity-100 transition-opacity duration-700 ease-in-out transform-gpu"
        style={{ transform: 'translate3d(0, 0, 0)', willChange: 'opacity' }}
      />

      {/* Optional: Subtle grid overlay over your images for a technical feel (you can remove this if you prefer the raw image) */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" 
      />
    </div>
  );
}
