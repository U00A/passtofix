'use client';

import { useLenis } from "@/landing/hooks/useLenis";

export function SilkBackground() {
  useLenis();
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#FAF9F6] dark:bg-[#090D10] transition-colors duration-500">
      {/* Premium ambient floating blobs */}
      <div 
        className="absolute top-[-20%] left-[-15%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-br from-teal-200/40 to-teal-300/0 dark:from-teal-950/20 dark:to-teal-950/0 blur-[130px] animate-pulse transform-gpu" 
        style={{ animationDuration: '10s', transform: 'translate3d(0, 0, 0)', willChange: 'transform, opacity' }} 
      />
      <div 
        className="absolute bottom-[-15%] right-[-15%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-indigo-200/30 to-purple-300/0 dark:from-indigo-950/15 dark:to-purple-950/0 blur-[120px] animate-pulse transform-gpu" 
        style={{ animationDuration: '15s', animationDelay: '2s', transform: 'translate3d(0, 0, 0)', willChange: 'transform, opacity' }} 
      />
      <div 
        className="absolute top-[30%] right-[10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-br from-amber-100/25 to-amber-200/0 dark:from-amber-950/10 dark:to-amber-950/0 blur-[100px] animate-pulse transform-gpu" 
        style={{ animationDuration: '12s', animationDelay: '4s', transform: 'translate3d(0, 0, 0)', willChange: 'transform, opacity' }} 
      />

      {/* Grid overlay for technical precision aesthetic */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" 
      />
    </div>
  );
}
