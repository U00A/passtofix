"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

/**
 * SolutionAnimation - Step 3: Get Solutions
 * Represents receiving verified solutions from experts
 * Visual metaphor: Success celebration with verification badges
 */
export default function SolutionAnimation() {
  // Celebration particles in radial pattern
  const [celebrationParticles, setCelebrationParticles] = useState<{ angle: number; radius: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setCelebrationParticles(
      Array.from({ length: 20 }, (_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 90 + Math.random() * 70;
        return {
          angle,
          radius,
          delay: 0.9 + i * 0.04,
          duration: 1.5 + Math.random() * 0.5,
        };
      })
    );
  }, []);

  // Solution steps
  const solutions = [
    { text: "Check power supply connection", color: "from-green-500 to-emerald-500" },
    { text: "Test with multimeter voltage", color: "from-blue-500 to-cyan-500" },
    { text: "Replace faulty capacitor", color: "from-purple-500 to-pink-500" },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Celebration Particles */}
      {celebrationParticles.map((particle, i) => (
        <motion.div
          key={`confetti-${i}`}
          className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full"
          style={{
            background: `linear-gradient(135deg, ${
              i % 3 === 0
                ? "rgb(34, 197, 94)"
                : i % 3 === 1
                ? "rgb(59, 130, 246)"
                : "rgb(168, 85, 247)"
            }, ${
              i % 3 === 0
                ? "rgb(16, 185, 129)"
                : i % 3 === 1
                ? "rgb(37, 99, 235)"
                : "rgb(147, 51, 234)"
            })`,
          }}
          initial={{ scale: 0, x: 0, y: 0, opacity: 0, rotate: 0 }}
          animate={{
            scale: [0, 1, 0.5, 0],
            x: Math.cos(particle.angle) * particle.radius,
            y: Math.sin(particle.angle) * particle.radius,
            opacity: [0, 1, 0.8, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Success Rays */}
      {[0, 1, 2, 3, 4, 5].map((ray) => (
        <motion.div
          key={`ray-${ray}`}
          className="absolute top-1/2 left-1/2 w-1 bg-gradient-to-t from-green-500/0 via-green-400/30 to-green-500/0"
          style={{
            height: "200px",
            transformOrigin: "center top",
            transform: `rotate(${ray * 60}deg)`,
          }}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: [0, 0.6, 0], scaleY: [0, 1, 0] }}
          transition={{
            duration: 2,
            delay: 1.2,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Main Solution Card */}
      <motion.div
        className="relative w-[340px] h-80 bg-gradient-to-br from-green-500/10 via-emerald-500/10 to-green-500/5 rounded-3xl border-2 border-green-500/30 p-8 overflow-hidden shadow-2xl"
        initial={{ scale: 0, rotate: -180, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 140 }}
      >
        {/* Shimmer Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-green-400/20 to-transparent -skew-x-12"
          animate={{ x: ["-200%", "200%"] }}
          transition={{ duration: 2.5, delay: 0.6, ease: "easeInOut" }}
        />

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="currentColor" className="text-green-500" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        {/* Solutions List */}
        <div className="relative space-y-5">
          {solutions.map((solution, index) => (
            <motion.div
              key={`solution-${index}`}
              className="flex items-start gap-4"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.5 + index * 0.3,
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
            >
              {/* Checkmark Circle */}
              <motion.div
                className={`relative flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br ${solution.color} flex items-center justify-center shadow-lg`}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  delay: 0.6 + index * 0.3,
                  type: "spring",
                  stiffness: 300,
                }}
              >
                {/* Pulse Ring */}
                <motion.div
                  className={`absolute inset-0 rounded-full bg-gradient-to-br ${solution.color} opacity-50`}
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: 0.7 + index * 0.3,
                  }}
                />

                {/* Checkmark Icon */}
                <svg className="w-5 h-5 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>

              {/* Solution Text */}
              <div className="flex-1 pt-1">
                <motion.div
                  className="h-3 bg-gradient-to-r from-muted to-muted/50 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{
                    delay: 0.7 + index * 0.3,
                    duration: 0.6,
                    ease: "easeOut",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Verified Badge */}
        <motion.div
          className="absolute bottom-6 left-8 right-8 flex items-center justify-center gap-3 bg-gradient-to-r from-green-500/20 via-emerald-500/25 to-green-500/20 rounded-2xl p-4 border border-green-500/40 backdrop-blur-sm"
          initial={{ opacity: 0, y: 40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 1.6,
            type: "spring",
            stiffness: 200,
          }}
        >
          {/* Badge Icon */}
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{
              duration: 0.6,
              delay: 1.8,
              repeat: 3,
              repeatDelay: 0.2,
            }}
          >
            <svg className="w-7 h-7 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </motion.div>

          <div className="text-base font-bold bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent">
            Verified Solution
          </div>

          {/* Sparkles */}
          {[0, 1].map((sparkle) => (
            <motion.div
              key={`sparkle-${sparkle}`}
              className="absolute w-1.5 h-1.5 bg-green-400 rounded-full"
              style={{
                left: sparkle === 0 ? "20%" : "80%",
                top: "20%",
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1,
                delay: 2 + sparkle * 0.2,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Floating Tool Icons */}
      {[
        { icon: "gear", pos: { top: "20%", right: "20%" }, color: "from-blue-500 to-cyan-500", delay: 0 },
        { icon: "lightbulb", pos: { bottom: "25%", left: "18%" }, color: "from-orange-500 to-yellow-500", delay: 0.5 },
      ].map((tool, i) => (
        <motion.div
          key={`tool-${i}`}
          className={`absolute w-24 h-24 rounded-full bg-gradient-to-br ${tool.color} shadow-2xl flex items-center justify-center`}
          style={tool.pos}
          initial={{ scale: 0, rotate: -90 }}
          animate={{
            scale: 1,
            rotate: 0,
            y: tool.icon === "gear" ? [0, -25, 0] : [0, 25, 0],
          }}
          transition={{
            scale: { delay: 1.2 + tool.delay, type: "spring", stiffness: 200 },
            rotate: { delay: 1.2 + tool.delay, duration: 0.6 },
            y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 },
          }}
        >
          {/* Glow */}
          <motion.div
            className={`absolute inset-0 rounded-full bg-gradient-to-br ${tool.color} opacity-60 blur-2xl`}
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Icon */}
          <svg className="w-12 h-12 text-white relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {tool.icon === "gear" ? (
              <>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </>
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            )}
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
