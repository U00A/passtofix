"use client";

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { ParallaxSection } from '@/landing/components/ParallaxSection';

const experts = [
  {
    name: 'Karim B.',
    specialization: 'Mobile Repair Expert',
    rating: 4.9,
    price: '1,500',
    image: '/images/landing/expert-1.jpg',
  },
  {
    name: 'Amina D.',
    specialization: 'Laptop & Computer Tech',
    rating: 4.8,
    price: '2,000',
    image: '/images/landing/expert-2.jpg',
  },
  {
    name: 'Youssef T.',
    specialization: 'Appliance Technician',
    rating: 4.7,
    price: '1,800',
    image: '/images/landing/expert-3.jpg',
  },
  {
    name: 'Leila M.',
    specialization: 'Apple Certified Repair',
    rating: 5.0,
    price: '2,500',
    image: '/images/landing/expert-4.jpg',
  },
  {
    name: 'Omar H.',
    specialization: 'Gaming Console Specialist',
    rating: 4.9,
    price: '1,600',
    image: '/images/landing/expert-5.jpg',
  },
];

export function ExpertSpotlightSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [dragX, setDragX] = useState(0);

  const goNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev + 1) % experts.length);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  const goPrev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev - 1 + experts.length) % experts.length);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  const handleDragEnd = (_event: any, info: any) => {
    const threshold = 50;
    if (info.offset.x < -threshold) {
      goNext();
    } else if (info.offset.x > threshold) {
      goPrev();
    }
    setDragX(0);
  };

  useEffect(() => {
    const timer = setInterval(goNext, 6000);
    return () => clearInterval(timer);
  }, [goNext]);

  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    const normalizedDiff =
      diff > experts.length / 2
        ? diff - experts.length
        : diff < -experts.length / 2
        ? diff + experts.length
        : diff;

    const dragOffset = normalizedDiff === 0 ? dragX * 0.4 : dragX * 0.2;

    if (normalizedDiff === 0) {
      return {
        transform: `translateX(${dragOffset}px) translateZ(0) scale(1) rotateY(0deg)`,
        opacity: 1,
        zIndex: 3,
      };
    } else if (normalizedDiff === -1 || (normalizedDiff === experts.length - 1)) {
      return {
        transform: `translateX(${-120 + dragOffset}%) translateZ(-80px) scale(0.85) rotateY(15deg)`,
        opacity: 0.7,
        zIndex: 2,
      };
    } else if (normalizedDiff === 1 || (normalizedDiff === -(experts.length - 1))) {
      return {
        transform: `translateX(${120 + dragOffset}%) translateZ(-80px) scale(0.85) rotateY(-15deg)`,
        opacity: 0.7,
        zIndex: 2,
      };
    } else {
      return {
        transform: `translateX(${dragOffset}px) translateZ(-160px) scale(0.7)`,
        opacity: 0,
        zIndex: 1,
      };
    }
  };

  return (
    <ParallaxSection
      id="experts"
      className="py-20 lg:py-32"
      parallaxStrength={0.2}
      background="var(--gray-100)"
    >
      <div className="absolute left-10 top-1/3 w-64 h-64 pointer-events-none opacity-20" style={{
        background: 'radial-gradient(circle, rgba(179,224,216,0.3) 0%, transparent 70%)',
        filter: 'blur(50px)',
      }} />
      <div className="absolute right-10 bottom-1/3 w-72 h-72 pointer-events-none opacity-15" style={{
        background: 'radial-gradient(circle, rgba(179,224,216,0.25) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="section-eyebrow mb-4">EXPERTS</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Verified repair professionals
          </h2>
          <p className="text-lg text-[var(--gray-400)] max-w-[600px] mx-auto">
            Book consultations with trusted technicians across Algeria
          </p>
          <p className="text-sm text-[var(--gray-400)] mt-3 opacity-80">
            Swipe left or right to browse
          </p>
        </motion.div>

        <div
          className="relative h-[480px] lg:h-[500px] flex items-center justify-center"
          style={{ perspective: '1200px', touchAction: 'pan-y pinch-zoom' }}
        >
          {experts.map((expert, index) => {
            const isFront = index === activeIndex;
            const style = getCardStyle(index);
            return (
              <motion.div
                key={index}
                className="absolute w-[320px] lg:w-[360px] glass-card p-8 text-center cursor-grab active:cursor-grabbing"
                style={{
                  ...style,
                  transition: isFront ? 'none' : 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ ...style }}
                drag={isFront ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDrag={(_, info) => {
                  if (isFront) {
                    setDragX(info.offset.x);
                  }
                }}
                onDragEnd={handleDragEnd}
                whileDrag={{ cursor: 'grabbing' }}
              >
                <motion.div
                  className="w-24 h-24 lg:w-[120px] lg:h-[120px] rounded-full mx-auto mb-6 overflow-hidden border-[3px] border-[var(--accent)] shadow-[0_4px_16px_rgba(0,0,0,0.1)]"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  style={{ transformStyle: 'preserve-3d', transform: 'translateZ(30px)' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={expert.image}
                    alt={expert.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <h3
                  className="text-xl lg:text-2xl font-medium text-black dark:text-white mb-2"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", transform: 'translateZ(25px)' }}
                >
                  {expert.name}
                </h3>

                <span className="inline-flex items-center gap-1 bg-[var(--accent)] text-black text-xs font-medium px-3 py-1 rounded-full mb-3" style={{ transform: 'translateZ(20px)' }}>
                  <Star className="w-3 h-3 fill-black" />
                  Verified Expert
                </span>

                <p className="text-sm text-[var(--gray-400)] mb-4" style={{ transform: 'translateZ(15px)' }}>
                  {expert.specialization}
                </p>

                <div className="flex items-center justify-center gap-1 mb-2" style={{ transform: 'translateZ(25px)' }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div key={i} initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: i * 0.08 }}>
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(expert.rating)
                            ? 'fill-[var(--accent)] text-[var(--accent)]'
                            : 'text-[var(--gray-300)]'
                        }`}
                      />
                    </motion.div>
                  ))}
                  <span className="text-sm text-[var(--gray-500)] ml-1">
                    {expert.rating}
                  </span>
                </div>

                <p
                  className="text-2xl lg:text-[32px] font-medium mb-6"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: 'var(--accent)',
                    transform: 'translateZ(30px)',
                  }}
                >
                  {expert.price}{' '}
                  <span className="text-sm text-[var(--gray-400)] font-normal">
                    DA/consultation
                  </span>
                </p>

                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full rounded-full"
                  style={{ transform: 'translateZ(35px)' }}
                >
                  Book Consultation
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={goPrev}
            className="group w-12 h-12 rounded-full bg-white/80 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center hover:bg-[var(--accent)] dark:hover:bg-[var(--accent)] hover:border-[var(--accent)] dark:hover:border-[var(--accent)] transition-all duration-300"
            aria-label="Previous expert"
          >
            <ChevronLeft className="w-5 h-5 text-black dark:text-white group-hover:text-black transition-colors" />
          </motion.button>
          
          <div className="flex gap-2">
            {experts.map((_, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setActiveIndex(idx);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-8 bg-[var(--accent)]' : 'bg-[var(--gray-300)] dark:bg-zinc-700 hover:bg-[var(--gray-400)] dark:hover:bg-zinc-600'
                }`}
              />
            ))}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={goNext}
            className="group w-12 h-12 rounded-full bg-white/80 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center hover:bg-[var(--accent)] dark:hover:bg-[var(--accent)] hover:border-[var(--accent)] dark:hover:border-[var(--accent)] transition-all duration-300"
            aria-label="Next expert"
          >
            <ChevronRight className="w-5 h-5 text-black dark:text-white group-hover:text-black transition-colors" />
          </motion.button>
        </motion.div>
      </div>
    </ParallaxSection>
  );
}
