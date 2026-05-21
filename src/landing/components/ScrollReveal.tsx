"use client";

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
  stagger?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.7,
  y = 40,
  x = 0,
  scale,
  stagger = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const elements = stagger > 0 ? ref.current.children : [ref.current];

    gsap.set(elements, {
      opacity: 0,
      y: y,
      x: x,
      scale: scale ?? 1,
    });

    const tween = gsap.to(elements, {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      duration,
      delay,
      stagger: stagger > 0 ? stagger : 0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.kill();
    };
  }, [delay, duration, y, x, scale, stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
