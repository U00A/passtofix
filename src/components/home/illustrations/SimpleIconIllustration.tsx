"use client";

import { motion } from "framer-motion";

/**
 * SimpleIcon Illustration
 * Generic animated icon for simpler features
 */
interface SimpleIconProps {
  icon: React.ReactNode;
  gradient: string;
}

export default function SimpleIconIllustration({ icon, gradient }: SimpleIconProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow Effect */}
      <motion.div
        className={`absolute w-32 h-32 rounded-full bg-gradient-to-br ${gradient} opacity-30 blur-3xl`}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Icon Container */}
      <motion.div
        className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center shadow-2xl border-2 border-white/20`}
        initial={{ scale: 0, rotate: -180}}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        {icon}

        {/* Pulse Ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-white/40"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.8, 0, 0.8],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </div>
  );
}
