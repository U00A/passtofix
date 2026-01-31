"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * LearnIllustration
 * Stacked tutorial/guide cards flipping
 * Represents learning and growth resources
 */
export default function LearnIllustration() {
  const cards = useMemo(() => [
    { delay: 0.3, rotation: -5, color: "from-yellow-500 to-orange-500" },
    { delay: 0.5, rotation: 0, color: "from-orange-500 to-red-500" },
    { delay: 0.7, rotation: 5, color: "from-red-500 to-pink-500" },
  ], []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Book/Tutorial Cards Stack */}
      <div className="relative w-48">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className={`absolute inset-x-0 bg-gradient-to-br ${card.color} rounded-lg p-4 shadow-xl`}
            style={{
              top: `${index * 12}px`,
              transformOrigin: "center bottom",
            }}
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{
              delay: card.delay,
              duration: 0.6,
              type: "spring",
              stiffness: 120,
            }}
          >
            {/* Tutorial Icon */}
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
              </svg>
              <div className="h-1.5 flex-1 bg-white/30 rounded-full" />
            </div>

            {/* Content Lines */}
            <div className="space-y-1.5">
              {[100, 80, 60].map((width, i) => (
                <motion.div
                  key={i}
                  className="h-1.5 bg-white/40 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${width}%` }}
                  transition={{ delay: card.delay + 0.3 + (i * 0.1), duration: 0.4 }}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Knowledge Icons */}
      {[
        { icon: "💡", x: -60, y: -20, delay: 0.9 },
        { icon: "📚", x: 60, y: -30, delay: 1.1 },
        { icon: "🎓", x: 0, y: -50, delay: 1.3 },
      ].map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-2xl"
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
            y: [0, -8, 0],
          }}
          transition={{
            scale: { delay: item.delay, type: "spring" },
            opacity: { delay: item.delay },
            y: { delay: item.delay + 0.5, duration: 2, repeat: Infinity },
          }}
          style={{ left: `calc(50% + ${item.x}px)`, top: `calc(50% + ${item.y}px)` }}
        >
          {item.icon}
        </motion.div>
      ))}
    </div>
  );
}
