"use client";

import { motion, useInView, type Variants } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { appearAnimations, type AnimationType } from '@/lib/framer-animations';

interface MotionWrapperProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  className?: string;
  /**
   * Whether to animate only once when element enters view.
   * @default true
   */
  once?: boolean;
}

/**
 * Wrapper component that applies scroll-triggered animations from Framer template.
 * Built on Framer Motion's useInView hook.
 * 
 * @example
 * ```tsx
 * <MotionWrapper animation="scaleUp" delay={0.2}>
 *   <h1>Animated heading</h1>
 * </MotionWrapper>
 * ```
 */
export default function MotionWrapper({
  children,
  animation = "fadeIn",
  delay = 0,
  className,
  once = true
}: MotionWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once,
    amount: 0.3 // Trigger when 30% of element is visible
  });

  const variants: Variants = {
    initial: appearAnimations[animation].initial,
    animate: {
      ...appearAnimations[animation].animate,
      transition: {
        ...appearAnimations[animation].animate.transition,
        delay: delay + (appearAnimations[animation].animate.transition?.delay || 0)
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Stagger children animations (for lists/grids)
 */
interface StaggerWrapperProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  animation?: AnimationType;
}

export function StaggerWrapper({
  children,
  className,
  staggerDelay = 0.1,
  animation = "fadeIn"
}: StaggerWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.3
  });

  const containerVariants: Variants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay
      }
    }
  };

  const itemVariants: Variants = {
    initial: appearAnimations[animation].initial,
    animate: appearAnimations[animation].animate
  };

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      variants={containerVariants}
      className={className}
    >
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.div key={index} variants={itemVariants}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}
