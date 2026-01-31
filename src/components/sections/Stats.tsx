"use client";

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';
import MotionWrapper from '@/components/ui/MotionWrapper';

interface StatCounterProps {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

function AnimatedCounter({ value, prefix = '', suffix = '', duration = 2 }: Omit<StatCounterProps, 'label'>) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const displayValue = useMotionValue('0');

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      displayValue.set(Math.round(latest).toLocaleString());
    });
    return () => unsubscribe();
  }, [springValue, displayValue]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      {prefix}
      <motion.span>{displayValue}</motion.span>
      {suffix}
    </motion.span>
  );
}

export function StatCounter({ value, label, prefix, suffix, duration }: StatCounterProps) {
  return (
    <div className="text-center">
      <div className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2 text-gradient-primary">
        <AnimatedCounter value={value} prefix={prefix} suffix={suffix} duration={duration} />
      </div>
      <div className="text-sm sm:text-base text-muted-foreground">{label}</div>
    </div>
  );
}

interface StatsProps {
  stats: Array<{
    value: number;
    label: string;
    prefix?: string;
    suffix?: string;
  }>;
  title?: string;
  subtitle?: string;
}

export default function Stats({ stats, title, subtitle }: StatsProps) {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="max-w-3xl mx-auto text-center mb-16">
            <MotionWrapper animation="fadeIn">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                <span className="text-gradient-primary">{title}</span>
              </h2>
              {subtitle && (
                <p className="text-lg sm:text-xl text-muted-foreground">{subtitle}</p>
              )}
            </MotionWrapper>
          </div>
        )}

        <MotionWrapper animation="slideUp" delay={0.2}>
          <div className={`grid grid-cols-2 ${stats.length > 3 ? 'md:grid-cols-4' : `md:grid-cols-${stats.length}`} gap-8 sm:gap-12`}>
            {stats.map((stat, index) => (
              <StatCounter
                key={index}
                value={stat.value}
                label={stat.label}
                prefix={stat.prefix}
                suffix={stat.suffix}
              />
            ))}
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
