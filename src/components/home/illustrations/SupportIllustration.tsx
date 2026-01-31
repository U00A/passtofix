"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * SupportIllustration  
 * Chat bubbles appearing with messages
 * Represents real-time support
 */
export default function SupportIllustration() {
  const messages = useMemo(() => [
    { delay: 0.3, y: 60, align: "left" },
    { delay: 0.6, y: 30, align: "right" },
    { delay: 0.9, y: 0, align: "left" },
  ], []);

  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="relative w-full max-w-xs space-y-3">
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            className={`flex ${msg.align === 'right' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: 0, x: msg.align === 'right' ? 20 : -20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: msg.delay, type: "spring", stiffness: 200 }}
          >
            <div
              className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                msg.align === 'right'
                  ? 'bg-gradient-to-br from-indigo-500 to-purple-500 rounded-br-sm'
                  : 'bg-[rgb(16,19,28)] border border-[rgba(216,231,242,0.15)] rounded-bl-sm'
              }`}
            >
              {/* Message lines */}
              <div className="space-y-1.5">
                <motion.div
                  className="h-2 bg-[rgba(213,219,230,0.3)] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: msg.delay + 0.2, duration: 0.4 }}
                  style={{ maxWidth: msg.align === 'right' ? '80px' : '100px' }}
                />
                <motion.div
                  className="h-2 bg-[rgba(213,219,230,0.2)] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "70%" }}
                  transition={{ delay: msg.delay + 0.3, duration: 0.3 }}
                />
              </div>
            </div>
          </motion.div>
        ))}

        {/* Typing indicator */}
        <motion.div
          className="flex justify-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="bg-[rgb(16,19,28)] border border-[rgba(216,231,242,0.15)] px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-[rgba(213,219,230,0.4)]"
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
