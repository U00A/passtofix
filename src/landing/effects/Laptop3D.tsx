"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function CircuitTrace({ x, y, delay, flip }: { x: string; y: string; delay: number; flip?: boolean }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y, transform: flip ? "scaleX(-1)" : undefined, opacity: 0.055 }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <svg width="90" height="60" viewBox="0 0 90 60" fill="none">
        <path d="M0 30 H20 V10 H60 V30 H80" stroke="#0a0a0a" strokeWidth="1.5" />
        <circle cx="20" cy="10" r="3" fill="#0a0a0a" />
        <circle cx="60" cy="30" r="3" fill="#0a0a0a" />
        <circle cx="0" cy="30" r="2" fill="#0a0a0a" />
        <circle cx="80" cy="30" r="2" fill="#0a0a0a" />
        <path d="M35 10 V0 M50 10 V0" stroke="#0a0a0a" strokeWidth="1.5" />
        <rect x="30" y="-4" width="25" height="8" rx="2" stroke="#0a0a0a" strokeWidth="1.5" fill="none" />
      </svg>
    </motion.div>
  );
}

export function Laptop3D() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end start"] });

  const lidAngle   = useTransform(scrollYProgress, [0, 0.6], [72, 6]);
  const glow       = useTransform(scrollYProgress, [0.25, 0.65], [0, 1]);
  const uiFade     = useTransform(scrollYProgress, [0.45, 0.75], [0, 1]);
  const floatY     = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <div ref={ref} className="relative flex justify-center items-end">
      <motion.div
        style={{
          position: "absolute",
          bottom: -24,
          left: "50%",
          x: "-50%",
          width: 320,
          height: 80,
          background: "radial-gradient(ellipse, rgba(179,224,216,0.35) 0%, transparent 70%)",
          opacity: glow,
          filter: "blur(20px)",
          pointerEvents: "none",
        }}
      />

      <motion.div style={{ y: floatY }}>
        <div style={{ perspective: "900px", perspectiveOrigin: "50% 65%" }}>

          <motion.div
            style={{
              width: 460,
              height: 290,
              background: "#111118",
              borderRadius: "14px 14px 0 0",
              border: "7px solid #222230",
              borderBottom: "none",
              transformOrigin: "bottom center",
              rotateX: lidAngle,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <motion.div
              style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(160deg,#e8fff7 0%,#fff 55%,#f0fdf8 100%)",
                opacity: glow,
              }}
            />

            <motion.div
              style={{ position: "absolute", inset: 0, padding: 18, opacity: uiFade }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <div style={{ width: 70, height: 10, background: "rgba(0,0,0,0.1)", borderRadius: 6 }} />
                <div style={{ flex: 1 }} />
                {[1,2,3].map(i => (
                  <div key={i} style={{ width: 40, height: 8, background: "rgba(0,0,0,0.07)", borderRadius: 4 }} />
                ))}
                <div style={{ width: 52, height: 20, background: "#b3e0d8", borderRadius: 6 }} />
              </div>
              <div style={{ marginBottom: 10 }}>
                <div style={{ height: 22, width: "68%", background: "rgba(0,0,0,0.11)", borderRadius: 6, marginBottom: 6 }} />
                <div style={{ height: 16, width: "50%", background: "rgba(0,0,0,0.07)", borderRadius: 5, marginBottom: 12 }} />
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ height: 28, width: 100, background: "#0a0a0a", borderRadius: 8 }} />
                  <div style={{ height: 28, width: 80, background: "rgba(0,0,0,0.06)", borderRadius: 8, border: "1px solid rgba(0,0,0,0.1)" }} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                {[1,2,3].map(i => (
                  <div
                    key={i}
                    style={{
                      height: 76,
                      borderRadius: 10,
                      background: i === 1 ? "rgba(179,224,216,0.12)" : "rgba(0,0,0,0.04)",
                      border: i === 1 ? "1px solid rgba(179,224,216,0.3)" : "1px solid rgba(0,0,0,0.06)",
                      padding: 10,
                    }}
                  >
                    <div style={{ width: 16, height: 16, borderRadius: 4, background: i === 1 ? "rgba(179,224,216,0.4)" : "rgba(0,0,0,0.1)", marginBottom: 7 }} />
                    <div style={{ height: 6, width: "80%", background: "rgba(0,0,0,0.1)", borderRadius: 3, marginBottom: 4 }} />
                    <div style={{ height: 5, width: "60%", background: "rgba(0,0,0,0.06)", borderRadius: 3 }} />
                  </div>
                ))}
              </div>
            </motion.div>

            <div style={{
              position: "absolute", top: 7, left: "50%", transform: "translateX(-50%)",
              width: 5, height: 5, borderRadius: "50%", background: "#2a2a3a",
            }} />
          </motion.div>

          <div style={{
            width: 460, height: 20,
            background: "linear-gradient(to bottom,#28283a,#1e1e2c)",
            borderRadius: "0 0 3px 3px",
          }} />

          <div style={{
            width: 460, height: 18, marginTop: 1,
            background: "linear-gradient(to bottom, #e2e2e6, #d8d8dc)",
            borderRadius: "0 0 16px 16px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: 88, height: 5, background: "#cacacf", borderRadius: "0 0 5px 5px" }} />
          </div>

          <div style={{
            width: 460, height: 12, marginTop: 1,
            background: "linear-gradient(to bottom, #d4d4d8, #cacace)",
            borderRadius: "0 0 14px 14px",
            border: "1px solid rgba(0,0,0,0.07)",
            borderTop: "none",
          }} />
        </div>

        <div style={{
          width: 490, height: 8, marginTop: 4,
          background: "radial-gradient(ellipse, rgba(0,0,0,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />
      </motion.div>
    </div>
  );
}
