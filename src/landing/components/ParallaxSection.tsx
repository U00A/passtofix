"use client";

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  parallaxStrength?: number;
  background?: string;
  id?: string;
}

export function ParallaxSection({
  children,
  className = '',
  style,
  parallaxStrength = 0.3,
  background,
  id,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [parallaxStrength * 100, -parallaxStrength * 100]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 30 });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const smoothOpacity = useSpring(opacity, { stiffness: 100, damping: 30 });

  return (
    <section
      ref={ref}
      id={id}
      className={className}
      style={{
        ...style,
        background,
      }}
    >
      <motion.div
        style={{
          y: smoothY,
          scale: smoothScale,
          opacity: smoothOpacity,
        }}
      >
        {children}
      </motion.div>
    </section>
  );
}

interface ParallaxCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ParallaxCard({ children, className = '', delay = 0 }: ParallaxCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: [0.23, 1, 0.32, 1] }}
      style={{
        y,
        rotateX,
        opacity,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </motion.div>
  );
}
