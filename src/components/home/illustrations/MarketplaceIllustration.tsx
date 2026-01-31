"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { Package, Zap, Wrench } from "lucide-react";

/**
 * MarketplaceIllustration  
 * Central product with orbiting category icons
 * Represents quality marketplace offering
 */
export default function MarketplaceIllustration() {
  // Stable rotation angles for orbiting icons with SVG components
  const orbitingIcons = useMemo(() => [
    { angle: 0, Icon: Package, size: 40, distance: 80 },
    { angle: 120, Icon: Zap, size: 35, distance: 90 },
    { angle: 240, Icon: Wrench, size: 38, distance: 85 },
  ], []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Central Product Circle */}
      <motion.div
        className="relative w-32 h-32"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/40 blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Main Circle */}
        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center border-2 border-white/20 shadow-2xl">
          <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
      </motion.div>

      {/* Orbiting Icons */}
      {orbitingIcons.map((item, index) => {
        const angleRad = (item.angle * Math.PI) / 180;
        const x = Math.cos(angleRad) * item.distance;
        const y = Math.sin(angleRad) * item.distance;
        const ItemIcon = item.Icon;

        return (
          <motion.div
            key={index}
            className="absolute"
            style={{
              width: item.size,
              height: item.size,
            }}
            animate={{
              x: [x, x * 1.1, x],
              y: [y, y * 1.1, y],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: index * 0.4,
              ease: "easeInOut",
            }}
          >
            <div className="w-full h-full rounded-full bg-[rgb(16,19,28)] border border-[rgba(216,231,242,0.15)] flex items-center justify-center shadow-lg">
              <ItemIcon className="w-5 h-5 text-[rgb(213,219,230)]" strokeWidth={2} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
