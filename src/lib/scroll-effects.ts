// Advanced scroll effects and page scroll utilities
// Extracted from Framer template

"use client";

import { useScroll, useTransform, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Hook for parallax scroll effect
 * @param offset - How much to offset the scroll (higher = slower movement)
 * @returns MotionValue for y position
 */
export function useParallax(offset: number = 50) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, offset]);
  return y;
}

/**
 * Hook for smooth spring-based parallax
 */
export function useSmoothParallax(offset: number = 50) {
  const { scrollY } = useScroll();
  const y = useSpring(
    useTransform(scrollY, [0, 1000], [0, offset]),
    {
      damping: 50,
      stiffness: 125,
      mass: 1
    }
  );
  return y;
}

/**
 * Hook to detect scroll direction
 */
export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection('up');
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return scrollDirection;
}

/**
 * Hook to track if user has scrolled past a certain point
 */
export function useScrolled(threshold: number = 10) {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > threshold);
    };

    handleScroll(); // Check on mount
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return hasScrolled;
}

/**
 * Hook for scroll progress (0 to 1)
 */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  return scrollYProgress;
}

/**
 * Hook for smooth scroll progress with spring physics
 */
export function useSmoothScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 60,
    stiffness: 320,
    mass: 1
  });
  return smoothProgress;
}

/**
 * Scroll to element smoothly
 */
export function scrollToElement(
  elementId: string,
  options?: {
    offset?: number;
    behavior?: ScrollBehavior;
  }
) {
  const element = document.getElementById(elementId);
  if (!element) return;

  const offset = options?.offset || 0;
  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = elementPosition - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior: options?.behavior || 'smooth'
  });
}

/**
 * Scroll velocity tracker
 */
export function useScrollVelocity() {
  const { scrollY } = useScroll();
  const [velocity, setVelocity] = useState(0);
  const [lastY, setLastY] = useState(0);
  const [lastTime, setLastTime] = useState(() => Date.now());

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      const now = Date.now();
      const timeDelta = now - lastTime;
      const yDelta = latest - lastY;
      
      if (timeDelta > 0) {
        const newVelocity = yDelta / timeDelta;
        setVelocity(newVelocity);
      }
      
      setLastY(latest);
      setLastTime(now);
    });

    return () => unsubscribe();
  }, [scrollY, lastY, lastTime]);

  return velocity;
}

/**
 * Page scroll animations config
 */
export const pageTransitions = {
  // Fade transition
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.3 }
  },

  // Slide up transition
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: {
      type: "spring",
      damping: 30,
      stiffness: 150
    }
  },

  // Scale transition
  scale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
    transition: {
      duration: 0.4,
      ease: [0.72, 0.21, 0.36, 1.01]
    }
  },

  // Slide from right (for modals/sidebars)
  slideRight: {
    initial: { x: "100%" },
    animate: { x: 0 },
    exit: { x: "100%" },
    transition: {
      type: "spring",
      bounce: 0,
      duration: 0.4
    }
  },

  // Slide from left
  slideLeft: {
    initial: { x: "-100%" },
    animate: { x: 0 },
    exit: { x: "-100%" },
    transition: {
      type: "spring",
      bounce: 0,
      duration: 0.4
    }
  }
} as const;

/**
 * Smooth scroll to top utility
 */
export function scrollToTop(smooth: boolean = true) {
  window.scrollTo({
    top: 0,
    behavior: smooth ? 'smooth' : 'auto'
  });
}

/**
 * Check if element is in viewport
 */
export function isInViewport(element: HTMLElement, offset: number = 0): boolean {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= -offset &&
    rect.left >= -offset &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth) + offset
  );
}

/**
 * Lock body scroll (useful for modals)
 */
export function lockScroll() {
  document.body.style.overflow = 'hidden';
  document.body.style.paddingRight = `${window.innerWidth - document.documentElement.clientWidth}px`;
}

/**
 * Unlock body scroll
 */
export function unlockScroll() {
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
}

/**
 * Scroll snap configuration
 */
export const scrollSnapConfig = {
  container: {
    scrollSnapType: 'y mandatory',
    scrollBehavior: 'smooth' as const,
    overflowY: 'scroll' as const
  },
  item: {
    scrollSnapAlign: 'start' as const,
    scrollSnapStop: 'always' as const
  }
};
