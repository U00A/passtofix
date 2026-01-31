"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * PerformanceIllustration
 * Speed gauge/speedometer
 * Represents fast platform experience
 */
export default function PerformanceIllustration() {
  const segments = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      angle: -120 + (i * 20),
      active: i >= 7, // Last 5 segments are "fast"
      delay: i * 0.05,
    })), []
  );

  return (
    <div className="relative w-full h-full flex items-center justify-center pb-4">
      {/* Gauge Container */}
      <div className="relative w-40 h-32">
        {/* Gauge Segments */}
        <svg className="absolute inset-0" viewBox="0 0 200 150">
          {segments.map((seg, index) => {
            const angleRad = (seg.angle * Math.PI) / 180;
            const innerRadius = 60;
            const outerRadius = 80;
            const startX = 100 + Math.cos(angleRad) * innerRadius;
            const startY = 120 + Math.sin(angleRad) * innerRadius;
            const endX = 100 + Math.cos(angleRad) * outerRadius;
            const endY = 120 + Math.sin(angleRad) * outerRadius;

            return (
              <motion.line
                key={index}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke={seg.active ? "url(#speedGradient)" : "rgba(213,219,230,0.2)"}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: seg.delay }}
              />
            );
          })}
          <defs>
            <linearGradient id="speedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(139, 92, 246)" />
              <stop offset="100%" stopColor="rgb(168, 85, 247)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Needle */}
        <motion.div
          className="absolute bottom-0 left-1/2 origin-bottom"
          style={{
            width: "3px",
            height: "60px",
            marginLeft: "-1.5px",
          }}
          initial={{ rotate: -60 }}
          animate={{ rotate: 40 }}
          transition={{ delay: 0.5, duration: 1, type: "spring", stiffness: 100 }}
        >
          <div className="w-full h-full bg-gradient-to-t from-violet-500 to-purple-400 rounded-full" />
        </motion.div>

        {/* Center Dot */}
        <div className="absolute bottom-0 left-1/2 w-4 h-4 -ml-2 bg-violet-500 rounded-full shadow-lg border-2 border-white/20" />

        {/* Speed Label */}
        <motion.div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-violet-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          FAST
        </motion.div>
      </div>
    </div>
  );
}
