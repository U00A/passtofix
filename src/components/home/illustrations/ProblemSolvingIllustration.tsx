"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * ProblemSolvingIllustration
 * Stacked solution cards with progress bars and checkmarks
 * Represents expert problem-solving process
 */
export default function ProblemSolvingIllustration() {
  // Stable random values for cards
  const cardData = useMemo(() => 
    [
      { blur: 3, opacity: 0.6, delay: 0, progress: 85 },
      { blur: 2, opacity: 0.75, delay: 0.2, progress: 60 },
      { blur: 1, opacity: 0.9, delay: 0.4, progress: 40 },
      { blur: 0, opacity: 1, delay: 0.6, progress: 100 },
    ], []
  );

  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      {/* Stacked Cards */}
      <div className="relative w-full max-w-sm">
        {cardData.map((card, index) => (
          <motion.div
            key={index}
            className="absolute left-0 right-0 bg-[rgb(16,19,28)] border border-[rgba(216,231,242,0.07)] rounded-lg p-4"
            style={{
              filter: `blur(${card.blur}px)`,
              opacity: card.opacity,
              top: `${index * 15}px`,
              boxShadow: "inset 0px 1px 1px 0px rgba(207, 231, 255, 0.15)",
            }}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: card.opacity, y: 0, scale: 1 }}
            transition={{ delay: card.delay, duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-3">
              {/* Checkmark Icon */}
              <motion.div
                className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: card.delay + 0.3, type: "spring", stiffness: 200 }}
              >
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>

              {/* Text Line */}
              <motion.div
                className="h-2 flex-1 bg-[rgba(213,219,230,0.1)] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: card.delay + 0.4, duration: 0.6 }}
              />
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 bg-[rgba(213,219,230,0.05)] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${card.progress}%` }}
                transition={{ delay: card.delay + 0.5, duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
