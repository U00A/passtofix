"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * ReputationIllustration
 * Badge with orbiting stars and rank levels
 * Represents reputation and achievement system
 */
export default function ReputationIllustration() {
  const stars = useMemo(() =>
    Array.from({ length: 5 }, (_, i) => ({
      angle: (i * 72) - 90,
      delay: 0.3 + (i * 0.1),
      distance: 70,
    })), []
  );

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Central Badge */}
      <motion.div
        className="relative w-28 h-28"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        {/* Badge Glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-rose-500/40 to-pink-500/40 blur-2xl rounded-full"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Badge Shape */}
        <svg className="relative w-full h-full" viewBox="0 0 100 100" fill="none">
          {/* Hexagonal Badge */}
          <motion.path
            d="M50 5 L85 25 L85 75 L50 95 L15 75 L15 25 Z"
            fill="url(#badgeGradient)"
            stroke="rgba(244,114,182,0.4)"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          />
          <defs>
            <linearGradient id="badgeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgb(244, 63, 94)" />
              <stop offset="100%" stopColor="rgb(236, 72, 153)" />
            </linearGradient>
          </defs>

          {/* Rank Number */}
          <motion.text
            x="50"
            y="58"
            textAnchor="middle"
            fontSize="32"
            fontWeight="bold"
            fill="white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            1
          </motion.text>
        </svg>

        {/* Inner Ring */}
        <motion.div
          className="absolute inset-4 border-2 border-white/20 rounded-full"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
        />
      </motion.div>

      {/* Orbiting Stars */}
      {stars.map((star, index) => {
        const angleRad = (star.angle * Math.PI) / 180;
        const x = Math.cos(angleRad) * star.distance;
        const y = Math.sin(angleRad) * star.distance;

        return (
          <motion.div
            key={index}
            className="absolute"
            initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
            animate={{
              scale: 1,
              x,
              y,
              opacity: 1,
              rotate: 360,
            }}
            transition={{
              scale: { delay: star.delay, type: "spring" },
              x: { delay: star.delay, type: "spring" },
              y: { delay: star.delay, type: "spring" },
              opacity: { delay: star.delay },
              rotate: { delay: star.delay + 0.5, duration: 3, repeat: Infinity, ease: "linear" },
            }}
          >
            <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </motion.div>
        );
      })}

      {/* Rank Levels Below */}
      <div className="absolute -bottom-4 flex gap-2">
        {[1, 2, 3].map((level) => (
          <motion.div
            key={level}
            className="w-8 h-1.5 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1 + (level * 0.1), duration: 0.4 }}
          />
        ))}
      </div>
    </div>
  );
}
