"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * SearchIllustration
 * Search bar with appearing result cards
 * Represents smart search functionality
 */
export default function SearchIllustration() {
  const results = useMemo(() => [
    { delay: 0.6, blur: 2 },
    { delay: 0.8, blur: 1 },
    { delay: 1.0, blur: 0 },
  ], []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-6 gap-4">
      {/* Search Bar */}
      <motion.div
        className="w-full max-w-sm bg-[rgb(16,19,28)] border border-[rgba(216,231,242,0.15)] rounded-full px-5 py-3 flex items-center gap-3"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Search Icon */}
        <svg className="w-5 h-5 text-[rgba(213,219,230,0.5)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>

        {/* Typing Text */}
        <motion.div
          className="flex-1 h-2 bg-gradient-to-r from-teal-500/30 to-cyan-500/30 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: "80%" }}
          transition={{ delay: 0.4, duration: 0.8 }}
        />
      </motion.div>

      {/* Result Cards */}
      <div className="w-full max-w-sm space-y-2">
        {results.map((result, index) => (
          <motion.div
            key={index}
            className="bg-[rgb(16,19,28)] border border-[rgba(216,231,242,0.1)] rounded-lg p-3"
            style={{ filter: `blur(${result.blur}px)` }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1 - (result.blur * 0.2), y: 0 }}
            transition={{ delay: result.delay, type: "spring" }}
          >
            <div className="flex items-center gap-3">
              {/* Icon */}
              <div className="w-8 h-8 rounded bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
              </div>

              {/* Text Lines */}
              <div className="flex-1 space-y-1.5">
                <div className="h-2 bg-[rgba(213,219,230,0.15)] rounded-full w-full" />
                <div className="h-2 bg-[rgba(213,219,230,0.1)] rounded-full w-3/4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
