"use client";

import { AnimatedCounter } from '@/landing/components/AnimatedCounter';
import { motion } from 'framer-motion';
import { ParallaxSection } from '@/landing/components/ParallaxSection';

interface StatsBarProps {
  stats?: {
    userCount: number;
    solvedCount: number;
    itemsCount: number;
  };
}

const defaultStats = [
  { value: 12000, suffix: '+', label: 'Active Users' },
  { value: 5000, suffix: '+', label: 'Problems Solved' },
  { value: 58, suffix: '', label: 'Wilayas Covered' },
  { value: 2000, suffix: '+', label: 'Parts Listed' },
];

export function StatsBarSection({ stats }: StatsBarProps) {
  // Merge live data with defaults — wilayas is always static at 58
  const displayStats = [
    { value: stats?.userCount ?? defaultStats[0].value, suffix: '+', label: 'Active Users' },
    { value: stats?.solvedCount ?? defaultStats[1].value, suffix: '+', label: 'Problems Solved' },
    { value: defaultStats[2].value, suffix: '', label: 'Wilayas Covered' },
    { value: stats?.itemsCount ?? defaultStats[3].value, suffix: '+', label: 'Parts Listed' },
  ];

  return (
    <ParallaxSection
      className="py-10 lg:py-12"
      parallaxStrength={0.15}
    >
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {displayStats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 30, scale: 0.8, rotateX: -20 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100,
                damping: 15,
              }}
              whileHover={{
                scale: 1.1,
                y: -10,
                rotateX: 5,
                transition: { duration: 0.3 },
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.div
                className="inline-block"
                style={{ transform: 'translateZ(30px)' }}
              >
                <div
                  className="text-3xl sm:text-4xl lg:text-5xl font-medium text-black dark:text-white mb-1"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: '-0.02em',
                  }}
                >
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    duration={2000}
                  />
                </div>
                <motion.p
                  className="text-sm text-[var(--gray-400)]"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {stat.label}
                </motion.p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </ParallaxSection>
  );
}
