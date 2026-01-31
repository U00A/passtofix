"use client";

import { motion } from "framer-motion";
import { useMemo, useState, useEffect } from "react";

/**
 * NetworkAnimation - Step 1: Join Community
 * Represents users connecting to the SGMHA platform
 * Visual metaphor: Central hub with orbiting user nodes
 */
export default function NetworkAnimation() {
  // Generate stable particle positions
  const [particles, setParticles] = useState<{ x: number; y: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setParticles(
      Array.from({ length: 15 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 2 + Math.random() * 2,
      }))
    );
  }, []);

  // User node configuration
  const userNodes = useMemo(() => {
    return Array.from({ length: 6 }, (_, index) => {
      const angle = (index * 60) * (Math.PI / 180);
      const radius = 120;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        delay: index * 0.15,
      };
    });
  }, []);

  return (
    <div className="relative w-full h-full">
      {/* Animated Background Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary/30" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Ambient Particles */}
      <div className="absolute inset-0">
        {particles.map((particle, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1.5 h-1.5 rounded-full bg-gradient-to-br from-primary/60 to-accent/40"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              scale: [0, 1.2, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.8" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {userNodes.map((node, index) => (
          <motion.line
            key={`line-${index}`}
            x1="50%"
            y1="50%"
            x2={`calc(50% + ${node.x}px)`}
            y2={`calc(50% + ${node.y}px)`}
            stroke="url(#lineGradient)"
            className="text-primary"
            strokeWidth="3"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{
              pathLength: { delay: node.delay + 0.3, duration: 0.8, ease: "easeOut" },
              opacity: { delay: node.delay + 0.3, duration: 0.4 },
            }}
          />
        ))}
      </svg>

      {/* Central Hub */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {/* Expanding Rings */}
        {[0, 1, 2].map((ring) => (
          <motion.div
            key={`ring-${ring}`}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary/30"
            animate={{
              width: [0, 200, 200],
              height: [0, 200, 200],
              opacity: [0.6, 0, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: ring * 1,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Hub Core */}
        <motion.div
          className="relative w-28 h-28"
          animate={{ scale: [1, 1.05, 1], rotate: [0, 360] }}
          transition={{
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          }}
        >
          {/* Outer Glow */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent opacity-50 blur-2xl"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          {/* Core Circle */}
          <div className="relative w-full h-full rounded-full bg-gradient-to-br from-primary via-accent to-primary shadow-2xl flex items-center justify-center border-2 border-white/20">
            <div className="text-white text-3xl font-bold drop-shadow-lg">SG</div>
          </div>
        </motion.div>
      </div>

      {/* User Nodes */}
      {userNodes.map((node, index) => (
        <motion.div
          key={`node-${index}`}
          className="absolute top-1/2 left-1/2"
          initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
          animate={{
            opacity: 1,
            scale: [1, 1.15, 1],
            x: node.x,
            y: node.y,
          }}
          transition={{
            opacity: { delay: node.delay, duration: 0.4 },
            scale: {
              delay: node.delay + 0.5,
              duration: 2.5,
              repeat: Infinity,
              repeatDelay: index * 0.2,
            },
            x: { delay: node.delay, duration: 0.6, type: "spring" },
            y: { delay: node.delay, duration: 0.6, type: "spring" },
          }}
        >
          {/* Node Pulse Ring */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-blue-500/30 blur-sm"
            animate={{
              scale: [1, 2, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: node.delay + 0.6 + index * 0.2,
            }}
          />

          {/* User Avatar Node */}
          <div className="relative w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 shadow-xl flex items-center justify-center border-2 border-white/30">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
            </svg>
            
            {/* Connection Indicator */}
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-white shadow-lg"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: node.delay }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
