"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollReveal } from '@/landing/components/ScrollReveal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    number: '01',
    title: 'Post Your Problem',
    description:
      'Describe your device issue, add photos, and select the category. Our AI suggests relevant tags to help experts find you faster.',
    image: '/images/landing/step1-mockup.png',
  },
  {
    number: '02',
    title: 'Get Expert Answers',
    description:
      'Receive detailed solutions from verified technicians and experienced community members. Upvote the best answers.',
    image: '/images/landing/step2-mockup.png',
  },
  {
    number: '03',
    title: 'Find the Part',
    description:
      'Browse the marketplace for the exact spare part you need. Filter by wilaya, condition, price, and seller rating.',
    image: '/images/landing/step3-mockup.png',
  },
  {
    number: '04',
    title: 'Fix or Book',
    description:
      'Order the part for delivery or book a consultation with a repair expert. Track everything in your dashboard.',
    image: '/images/landing/step4-mockup.png',
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isHorizontal = useRef(false);

  useEffect(() => {
    isHorizontal.current = window.innerWidth >= 1024;
    if (!isHorizontal.current || !sectionRef.current || !trackRef.current) return;

    const section = sectionRef.current;
    const track = trackRef.current;

    const scrollWidth = track.scrollWidth - window.innerWidth;
    section.style.height = `${scrollWidth + window.innerHeight}px`;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          pin: track.parentElement as HTMLElement,
          anticipatePin: 1,
        },
      });
    }, section);

    const handleResize = () => {
      const newScrollWidth = track.scrollWidth - window.innerWidth;
      section.style.height = `${newScrollWidth + window.innerHeight}px`;
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="relative">
      {/* Desktop: horizontal scroll */}
      <div className="hidden lg:block">
        <div className="h-screen overflow-hidden flex flex-col justify-center relative">
          {/* Header */}
          <div className="absolute top-12 left-0 right-0 z-10 px-20">
            <p className="section-eyebrow mb-3">HOW IT WORKS</p>
            <h2
              className="text-4xl lg:text-5xl font-bold text-black dark:text-white"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Four steps to fix anything
            </h2>
          </div>

          {/* Track */}
          <div
            ref={trackRef}
            className="flex items-center gap-0 pt-24"
            style={{ width: 'fit-content' }}
          >
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[80vw] h-screen flex items-center px-20"
              >
                <div className="flex items-center gap-16 w-full">
                  {/* Left: content */}
                  <div className="w-1/2 relative">
                    <span
                      className="absolute -top-20 -left-4 text-[120px] font-bold leading-none opacity-[0.08]"
                      style={{
                        fontFamily: "'Space Grotesk', system-ui, sans-serif",
                        color: 'var(--accent)',
                      }}
                    >
                      {step.number}
                    </span>
                    <div className="relative z-10">
                      <h3
                        className="text-3xl xl:text-4xl font-bold text-black dark:text-white mb-4"
                        style={{
                          fontFamily: "'Space Grotesk', system-ui, sans-serif",
                        }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-lg text-[var(--gray-400)] max-w-[400px] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Right: mockup */}
                  <div className="w-1/2 flex justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={step.image}
                      alt={step.title}
                      className="max-h-[55vh] w-auto rounded-2xl shadow-2xl"
                    />
                  </div>
                </div>

                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-32 bg-[var(--gray-200)]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: vertical stack */}
      <div className="lg:hidden py-20">
        <div className="section-container">
          <ScrollReveal className="text-center mb-12">
            <p className="section-eyebrow mb-4">HOW IT WORKS</p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-black dark:text-white"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Four steps to fix anything
            </h2>
          </ScrollReveal>

          <div className="flex flex-col gap-12">
            {steps.map((step, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="flex flex-col items-center text-center">
                  <span
                    className="text-6xl font-bold mb-2"
                    style={{
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      color: 'var(--accent)',
                      opacity: 0.3,
                    }}
                  >
                    {step.number}
                  </span>
                  <h3
                    className="text-2xl font-bold text-black dark:text-white mb-3"
                    style={{
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[var(--gray-400)] mb-6 max-w-[400px]">
                    {step.description}
                  </p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={step.image}
                    alt={step.title}
                    className="max-w-[280px] rounded-2xl shadow-lg"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
