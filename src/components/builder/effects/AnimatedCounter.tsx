"use client";

import React, { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedCounterProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  onComplete?: () => void;
  decimals?: number;
  animate?: boolean;
}

const AnimatedCounter = ({
  value,
  duration = 2000,
  prefix = '',
  suffix = '',
  className,
  onComplete,
  decimals = 0,
  animate = true,
  ...props
}: AnimatedCounterProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  // Derive the actual value to display
  const actualDisplayValue = (!animate || hasAnimated) ? value : displayValue;

  const animateValue = () => {
    const startTime = performance.now();
    const startValue = 0;
    const endValue = value;

    const easeOutQuart = (t: number): number => {
      return 1 - Math.pow(1 - t, 4);
    };

    const updateValue = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      
      const currentValue = startValue + (endValue - startValue) * easedProgress;
      setDisplayValue(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateValue);
      } else {
        setDisplayValue(endValue);
        onComplete?.();
      }
    };

    requestAnimationFrame(updateValue);
  };

  useEffect(() => {
    if (!animate || hasAnimated) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateValue();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value, animate, hasAnimated]); // removed animateValue from deps or wrapped in useCallback if needed, but simple move is enough for access

  const formatValue = (val: number) => {
    if (decimals > 0) {
      return val.toFixed(decimals);
    }
    return Math.round(val).toLocaleString();
  };

  return (
    <span ref={elementRef} className={cn('tabular-nums', className)} {...props}>
      {prefix}
      {formatValue(actualDisplayValue)}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
