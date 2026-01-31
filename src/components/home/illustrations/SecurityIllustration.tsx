"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * SecurityIllustration
 * Shield with verification checkmarks
 * Represents safe & secure transactions
 */
export default function SecurityIllustration() {
  const checkmarks = useMemo(() => [
    { delay: 0.4, angle: -20, distance: 45 },
    { delay: 0.6, angle: 20, distance: 50 },
    { delay: 0.8, angle: 0, distance: 55 },
  ], []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Central Shield */}
      <motion.div
        className="relative w-28 h-32"
        initial={{ scale: 0, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
      >
        {/* Shield Glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-green-500/40 to-emerald-500/40 blur-2xl rounded-full"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Shield Shape (SVG) */}
        <svg className="relative w-full h-full" viewBox="0 0 100 120" fill="none">
          <motion.path
            d="M50 5 L90 20 L90 50 Q90 90 50 115 Q10 90 10 50 L10 20 Z"
            fill="url(#shieldGradient)"
            stroke="rgba(16,255,16,0.3)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          />
          <defs>
            <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgb(34, 197, 94)" />
              <stop offset="100%" stopColor="rgb(16, 185, 129)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center Lock Icon */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Floating Checkmarks */}
      {checkmarks.map((check, index) => {
        const angleRad = (check.angle * Math.PI) / 180;
        const x = Math.sin(angleRad) * check.distance;
        const y = -Math.cos(angleRad) * check.distance;

        return (
          <motion.div
            key={index}
            className="absolute w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shadow-lg"
            initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
            animate={{
              scale: 1,
              x,
              y,
              opacity: 1,
            }}
            transition={{
              delay: check.delay,
              type: "spring",
              stiffness: 200,
            }}
          >
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>

            {/* Pulse Ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-green-400"
              animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, delay: check.delay }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
