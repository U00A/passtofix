"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * CommunityIllustration
 * Central hub with orbiting user avatars
 * Represents community-driven platform
 */
export default function CommunityIllustration() {
  // Stable user positions
  const users = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => {
      const angle = (i * 60) * (Math.PI / 180);
      return {
        angle,
        x: Math.cos(angle) * 90,
        y: Math.sin(angle) * 90,
        delay: i * 0.15,
      };
    }), []
  );

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full" style={{ overflow: "visible" }}>
        {users.map((user, index) => (
          <motion.line
            key={index}
            x1="50%"
            y1="50%"
            x2={`calc(50% + ${user.x}px)`}
            y2={`calc(50% + ${user.y}px)`}
            stroke="rgba(59, 130, 246, 0.3)"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{ delay: user.delay + 0.3, duration: 0.6 }}
          />
        ))}
      </svg>

      {/* Central Hub */}
      <motion.div
        className="relative w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center border-2 border-white/30 shadow-2xl z-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <span className="text-white text-2xl font-bold">SG</span>
        
        {/* Pulse Ring */}
        <motion.div
          className="absolute inset-0 rounded-full bg-orange-500/30"
          animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* User Avatars */}
      {users.map((user, index) => (
        <motion.div
          key={index}
          className="absolute w-12 h-12"
          initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
          animate={{ scale: 1, x: user.x, y: user.y, opacity: 1 }}
          transition={{
            delay: user.delay,
            type: "spring",
            stiffness: 200,
          }}
        >
          <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center border-2 border-white/20 shadow-lg">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
            </svg>
          </div>

          {/* Online Indicator */}
          <motion.div
            className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-[rgb(16,19,28)]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: user.delay }}
          />
        </motion.div>
      ))}
    </div>
  );
}
