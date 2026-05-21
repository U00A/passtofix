"use client";

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ParallaxSection } from '@/landing/components/ParallaxSection';

interface TestimonialsProps {
  testimonials?: {
    id: string;
    content: string;
    reviewer: {
      name: string;
      role: string;
      image: string | null;
    };
  }[];
}

const defaultTestimonials = [
  {
    quote:
      "SGMHA saved my MacBook Pro. A technician identified the issue in 10 minutes and I found the replacement part the same day in Algiers.",
    name: 'Nadia K.',
    role: 'Designer',
    location: 'Algiers',
    avatar: '/images/landing/avatar-1.jpg',
    rating: 5,
  },
  {
    quote:
      "As a repair shop owner, the Business plan pays for itself. I get 3-4 new clients every week through consultations.",
    name: 'Rachid M.',
    role: 'Shop Owner',
    location: 'Oran',
    avatar: '/images/landing/avatar-2.jpg',
    rating: 5,
  },
  {
    quote:
      "The community solved a problem I'd been struggling with for weeks. The step-by-step guide was incredibly detailed.",
    name: 'Sara L.',
    role: 'Student',
    location: 'Constantine',
    avatar: '/images/landing/avatar-3.jpg',
    rating: 5,
  },
  {
    quote:
      "I sold 15 phone screens in my first month on the marketplace. The verification process made buyers trust me immediately.",
    name: 'Amine F.',
    role: 'Parts Seller',
    location: 'Annaba',
    avatar: '/images/landing/avatar-4.jpg',
    rating: 5,
  },
  {
    quote:
      "Being a verified expert on SGMHA has transformed my repair business. The booking system is seamless.",
    name: 'Dr. Kader T.',
    role: 'Electronics Engineer',
    location: 'Setif',
    avatar: '/images/landing/avatar-5.jpg',
    rating: 5,
  },
];

export function TestimonialsSection({ testimonials: liveTestimonials }: TestimonialsProps) {
  // Map live data into the display format, or fall back to defaults
  const testimonials = liveTestimonials && liveTestimonials.length > 0
    ? liveTestimonials.map((t) => ({
        quote: t.content,
        name: t.reviewer.name,
        role: t.reviewer.role,
        location: '',
        avatar: t.reviewer.image ?? '/images/landing/avatar-placeholder.jpg',
        rating: 5,
      }))
    : defaultTestimonials;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [dragX, setDragX] = useState(0);

  const goNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating, testimonials.length]);

  const goPrev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating, testimonials.length]);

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
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [goNext]);

  const getVisibleCards = () => {
    const cards = [];
    for (let i = 0; i < 3; i++) {
      cards.push((activeIndex + i) % testimonials.length);
    }
    return cards;
  };

  const visibleCards = getVisibleCards();

  const getCardStyle = (position: number) => {
    const dragOffset = position === 0 ? dragX * 0.5 : dragX * 0.3;
    
    if (position === 0) {
      return {
        transform: `translateY(0) translateX(${dragOffset}px) translateZ(50px) scale(1) rotateY(0deg)`,
        opacity: 1,
        zIndex: 3,
      };
    } else if (position === 1) {
      return {
        transform: `translateY(16px) translateX(${30 + dragOffset}px) translateZ(20px) scale(0.94) rotateY(-8deg)`,
        opacity: 0.55,
        zIndex: 2,
      };
    } else {
      return {
        transform: `translateY(32px) translateX(${60 + dragOffset}px) translateZ(-10px) scale(0.88) rotateY(-16deg)`,
        opacity: 0.25,
        zIndex: 1,
      };
    }
  };

  return (
    <ParallaxSection
      id="testimonials"
      className="py-20 lg:py-32"
      parallaxStrength={0.25}
    >
      <div className="absolute left-10 top-1/4 w-72 h-72 pointer-events-none opacity-20" style={{
        background: 'radial-gradient(circle, rgba(179,224,216,0.3) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />
      <div className="absolute right-10 bottom-1/4 w-80 h-80 pointer-events-none opacity-15" style={{
        background: 'radial-gradient(circle, rgba(179,224,216,0.25) 0%, transparent 70%)',
        filter: 'blur(70px)',
      }} />

      <div className="section-container max-w-[800px] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="section-eyebrow mb-4">
            TESTIMONIALS
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            What our community says
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3 opacity-80">
            Swipe left or right to navigate
          </p>
        </motion.div>

        <div
          className="relative h-[420px] lg:h-[360px]"
          style={{ perspective: '1500px', touchAction: 'pan-y pinch-zoom' }}
        >
          <AnimatePresence>
            {visibleCards.map((testimonialIdx, position) => {
              const t = testimonials[testimonialIdx];
              const isFront = position === 0;
              const style = getCardStyle(position);

              return (
                <motion.div
                  key={`${testimonialIdx}-${position}`}
                  className="absolute inset-0 rounded-3xl p-8 lg:p-12 cursor-grab active:cursor-grabbing bg-white/30 dark:bg-black/30 backdrop-blur-xl border border-zinc-200/50 dark:border-white/10"
                  style={{
                    ...style,
                    transition: isFront ? 'none' : 'all 0.7s cubic-bezier(0.23, 1, 0.32, 1)',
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
                  <span
                    className="absolute top-4 left-6 text-[90px] leading-none font-serif opacity-25"
                    style={{ color: 'var(--accent)', transform: 'translateZ(40px)' }}
                  >
                    &ldquo;
                  </span>

                  <p
                    className="text-base lg:text-lg text-zinc-900 dark:text-white italic leading-relaxed mb-8 relative z-10 pt-6"
                    style={{ transform: 'translateZ(25px)' }}
                  >
                    {t.quote}
                  </p>

                  <div className="flex items-center gap-4" style={{ transform: 'translateZ(30px)' }}>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-12 h-12 lg:w-14 lg:h-14 rounded-full object-cover border-2 border-zinc-200 dark:border-white/20"
                      />
                    </motion.div>
                    <div>
                      <p className="text-zinc-900 dark:text-white font-semibold text-base">
                        {t.name}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                        {t.role}{t.location ? ` · ${t.location}` : ''}
                      </p>
                    </div>
                    <div className="ml-auto flex gap-0.5" style={{ transform: 'translateZ(35px)' }}>
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star
                            className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]"
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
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
            className="w-14 h-14 rounded-full bg-zinc-900/10 dark:bg-white/10 border border-zinc-200 dark:border-white/10 flex items-center justify-center hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300 group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-zinc-900 dark:text-white group-hover:text-black" />
          </motion.button>
          
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setActiveIndex(idx);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-8 bg-[var(--accent)]' : 'bg-zinc-300 dark:bg-white/30 hover:bg-zinc-400 dark:hover:bg-white/50'
                }`}
              />
            ))}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={goNext}
            className="w-14 h-14 rounded-full bg-zinc-900/10 dark:bg-white/10 border border-zinc-200 dark:border-white/10 flex items-center justify-center hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-all duration-300 group"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-zinc-900 dark:text-white group-hover:text-black" />
          </motion.button>
        </motion.div>
      </div>
    </ParallaxSection>
  );
}
