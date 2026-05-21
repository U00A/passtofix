"use client";

import { useTilt } from '@/landing/hooks/useTilt';
import { MessageSquare, MapPin, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { ParallaxSection, ParallaxCard } from '@/landing/components/ParallaxSection';

const features = [
  {
    icon: MessageSquare,
    title: 'Solve Problems Fast',
    description:
      'Post your device issues and get expert solutions from our community of repair professionals and enthusiasts across Algeria.',
    link: 'Learn more',
  },
  {
    icon: MapPin,
    title: 'Find Parts Locally',
    description:
      'Browse thousands of spare parts across all 58 wilayas. Filter by location, condition, and price to find exactly what you need.',
    link: 'Explore parts',
  },
  {
    icon: UserCheck,
    title: 'Connect with Experts',
    description:
      'Book consultations with verified technicians for instant help or scheduled appointments. Video, chat, or in-person.',
    link: 'Find experts',
  },
];

function TiltCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt({
    maxRotation: 15,
    scale: 1.05,
  });
  const Icon = feature.icon;

  return (
    <ParallaxCard delay={index * 0.15}>
      <div
        className="glass-card p-8 lg:p-10 text-center flex flex-col items-center h-full"
        style={{
          transition: 'transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        ref={ref}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.5 }}
          className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center mb-6"
          style={{ transform: 'translateZ(30px)' }}
        >
          <Icon className="w-7 h-7 lg:w-8 lg:h-8 text-[var(--accent)]" strokeWidth={1.5} />
        </motion.div>
        <h3
          className="text-xl lg:text-2xl font-medium text-black dark:text-white mb-4"
          style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            transform: 'translateZ(20px)',
          }}
        >
          {feature.title}
        </h3>
        <p className="text-sm lg:text-base text-[var(--gray-400)] mb-6 leading-relaxed" style={{ transform: 'translateZ(10px)' }}>
          {feature.description}
        </p>
        <motion.a
          href="#"
          className="text-sm font-semibold text-[var(--accent)] hover:underline mt-auto"
          whileHover={{ scale: 1.05, x: 5 }}
          style={{ transform: 'translateZ(25px)' }}
        >
          {feature.link} →
        </motion.a>
      </div>
    </ParallaxCard>
  );
}

export function ValuePropSection() {
  return (
    <ParallaxSection
      id="value"
      className="py-20 lg:py-32 relative"
      parallaxStrength={0.2}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background:
            'linear-gradient(135deg, transparent 60%, rgba(179,224,216,0.15) 100%)',
        }}
      />

      <div className="absolute left-0 top-1/4 w-64 h-64 pointer-events-none opacity-30" style={{
        background: 'radial-gradient(circle, rgba(179,224,216,0.4) 0%, transparent 70%)',
        filter: 'blur(40px)',
      }} />
      <div className="absolute right-0 bottom-1/4 w-80 h-80 pointer-events-none opacity-25" style={{
        background: 'radial-gradient(circle, rgba(179,224,216,0.35) 0%, transparent 70%)',
        filter: 'blur(50px)',
      }} />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="section-eyebrow mb-4">WHY SGMHA</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white max-w-[700px] mx-auto leading-tight"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Everything you need to fix electronics
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <TiltCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </ParallaxSection>
  );
}
