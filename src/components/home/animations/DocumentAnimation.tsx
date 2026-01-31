"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * DocumentAnimation - Step 2: Post Problem
 * Represents creating and posting a problem to the platform
 * Visual metaphor: Document being filled and submitted
 */
export default function DocumentAnimation() {
  // Floating background particles
  const [particles, setParticles] = useState<{ x: number; y: number; delay: number }[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setParticles(
      Array.from({ length: 10 }, () => ({
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 60,
        delay: Math.random() * 2,
      }))
    );
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Floating Particles */}
      {particles.map((particle, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            background: "radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(236, 72, 153, 0.2) 100%)",
          }}
          animate={{
            y: [-30, 30, -30],
            opacity: [0, 0.7, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main Document Card */}
      <motion.div
        className="w-80 h-[420px] bg-white dark:bg-card rounded-3xl shadow-2xl p-8 relative overflow-hidden"
        initial={{ scale: 0.8, rotateY: -90, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
      >
        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
          initial={{ x: "-200%" }}
          animate={{ x: "200%" }}
          transition={{ delay: 0.6, duration: 1.8, ease: "easeInOut" }}
        />

        {/* Decorative Corner Accent */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/10 to-transparent rounded-bl-full" />

        {/* Document Header */}
        <motion.div
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          {/* User Avatar with Rotation */}
          <motion.div
            className="relative w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 shadow-lg flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ delay: 0.7, duration: 1.2, ease: "easeOut" }}
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
            </svg>
          </motion.div>

          {/* Title Bar */}
          <div className="flex-1">
            <motion.div
              className="h-4 bg-gradient-to-r from-muted via-muted to-muted/50 rounded-full mb-2"
              initial={{ width: 0 }}
              animate={{ width: "85%" }}
              transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
            />
            <motion.div
              className="h-2 bg-muted/60 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: "60%" }}
              transition={{ delay: 0.8, duration: 0.8 }}
            />
          </div>
        </motion.div>

        {/* Problem Category Tag */}
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-medium mb-4"
          initial={{ scale: 0, x: -20 }}
          animate={{ scale: 1, x: 0 }}
          transition={{ delay: 1, type: "spring", stiffness: 200 }}
        >
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Electronics Issue
        </motion.div>

        {/* Content Lines with Typing Effect */}
        <div className="space-y-3 mb-6">
          {[0, 1, 2, 3, 4, 5, 6].map((index) => (
            <motion.div
              key={`line-${index}`}
              className="h-2.5 bg-muted rounded-full relative overflow-hidden"
              initial={{ width: 0, opacity: 0 }}
              animate={{
                width: index === 6 ? "45%" : index === 5 ? "70%" : "100%",
                opacity: 1,
              }}
              transition={{
                delay: 0.7 + index * 0.13,
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              {/* Typing cursor effect on last line */}
              {index === 6 && (
                <motion.div
                  className="absolute right-0 top-0 bottom-0 w-0.5 bg-primary"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Image Upload Area */}
        <motion.div
          className="relative h-40 bg-gradient-to-br from-primary/15 via-accent/10 to-primary/5 rounded-2xl overflow-hidden border-2 border-dashed border-primary/30"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          {/* Upload Icon */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 0.6 }}
            transition={{ delay: 1.7 }}
          >
            <motion.svg
              className="w-12 h-12 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </motion.svg>
            <span className="text-xs text-muted-foreground">Add image</span>
          </motion.div>

          {/* Scan line effect */}
          <motion.div
            className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            animate={{ y: [0, 160, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 2 }}
          />
        </motion.div>

        {/* Post Button - Positioned on right side for better visibility */}
        <motion.button
          className="absolute -right-8 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-orange-500 via-red-500 to-orange-600 shadow-2xl flex items-center justify-center group cursor-pointer border-4 border-white/20"
          initial={{ scale: 0, rotate: -180 }}
          animate={{
            scale: 1,
            rotate: 0,
            y: [0, -12, 0],
          }}
          transition={{
            scale: { delay: 1.8, type: "spring", stiffness: 200 },
            rotate: { delay: 1.8, duration: 0.6 },
            y: { delay: 2.5, duration: 2.5, repeat: Infinity, ease: "easeInOut" },
          }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Button Glow */}
          <motion.div
            className="absolute inset-0 rounded-full bg-orange-500/70 blur-2xl"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.6, 0.9, 0.6],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />

          {/* Plus Icon - Larger and more visible */}
          <svg className="w-12 h-12 text-white relative z-10 drop-shadow-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M12 4v16m8-8H4" />
          </svg>

          {/* Click Ripple */}
          <motion.div
            className="absolute inset-0 rounded-full border-3 border-white/60"
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.button>
      </motion.div>
    </div>
  );
}
