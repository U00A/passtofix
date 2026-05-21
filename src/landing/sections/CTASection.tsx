"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ParallaxSection } from '@/landing/components/ParallaxSection';

export function CTASection() {
  return (
    <ParallaxSection
      id="cta"
      className="py-20 lg:py-32 relative overflow-hidden"
      parallaxStrength={0.3}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] pointer-events-none opacity-30"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(179,224,216,0.35) 0%, transparent 60%)',
        }}
      />

      <motion.div
        className="absolute left-10 top-20 w-24 h-24 rounded-full pointer-events-none"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background: 'rgba(179,224,216,0.4)',
          filter: 'blur(20px)',
        }}
      />
      <motion.div
        className="absolute right-10 bottom-20 w-32 h-32 rounded-full pointer-events-none"
        animate={{
          y: [0, 25, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        style={{
          background: 'rgba(179,224,216,0.3)',
          filter: 'blur(25px)',
        }}
      />

      <div className="section-container relative z-10">
        <div className="max-w-[700px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white mb-4"
              style={{
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                transform: 'translateZ(30px)',
              }}
            >
              Ready to fix, trade, and connect?
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-[var(--gray-400)] max-w-[560px] mx-auto mb-10"
            style={{ transform: 'translateZ(20px)' }}
          >
            Join thousands of Algerians solving electronics problems together
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
            style={{ transform: 'translateZ(40px)' }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/register"
                className="btn-primary text-base py-4 px-9 inline-block rounded-full"
                style={{
                  boxShadow: '0 10px 40px rgba(179,224,216,0.4)',
                }}
              >
                Create Free Account
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/explore"
                className="btn-secondary text-base py-4 px-9 inline-block rounded-full"
              >
                Explore as Guest
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </ParallaxSection>
  );
}
