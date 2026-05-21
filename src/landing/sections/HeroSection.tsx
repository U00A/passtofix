"use client";

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Laptop3D, CircuitTrace } from '@/landing/effects/Laptop3D';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >


      <CircuitTrace x="2%" y="20%" delay={0} />
      <CircuitTrace x="5%" y="65%" delay={1.2} flip />
      <CircuitTrace x="88%" y="12%" delay={0.6} flip />
      <CircuitTrace x="85%" y="70%" delay={1.8} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-6 items-center min-h-[calc(100vh-6rem)]">

          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2.5 mb-8"
            >
              <span
                className="text-zinc-500 dark:text-zinc-400"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 7,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.72rem", fontWeight: 500,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#b3e0d8", display: "inline-block", boxShadow: "0 0 0 3px rgba(179,224,216,0.25)" }} />
                Algeria's First Electronics Marketplace
              </span>
            </motion.div>

            <div style={{ marginBottom: 4 }}>
              {["Fix.", "Trade.", "Connect."].map((word, i) => (
                <div key={word} style={{ overflow: "hidden" }}>
                  <motion.h1
                    initial={{ y: 90 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.72, delay: 0.18 + i * 0.11, ease: [0.16, 1, 0.3, 1] }}
                    className="text-zinc-900 dark:text-white"
                    style={{
                      display: "block",
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      fontWeight: 900,
                      fontSize: "clamp(2.6rem, 4vw, 4rem)",
                      lineHeight: 1.06,
                      letterSpacing: "-0.045em",
                      color: i === 2 ? "var(--accent)" : undefined,
                      margin: 0,
                    }}
                  >
                    {word}
                  </motion.h1>
                </div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.42 }}
              className="mt-5 mb-7 max-w-md leading-relaxed text-zinc-600 dark:text-zinc-300"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 400 }}
            >
              Post your device issues, find spare parts across all{" "}
              <span className="text-zinc-900 dark:text-white font-semibold">58 wilayas</span>, and connect with certified repair technicians — all in one place.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.55 }}
              className="flex flex-wrap gap-3"
            >
              <Link href="/register" className="btn-primary">
                Get Started Free
              </Link>
              <a
                href="#how-it-works"
                onClick={(e) => handleScrollTo(e, '#how-it-works')}
                className="btn-secondary"
              >
                See How It Works
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center items-end"
          >
            <Laptop3D />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-9 bg-gradient-to-b from-zinc-800/50 to-transparent dark:from-white/50"
        />
      </motion.div>
    </section>
  );
}
