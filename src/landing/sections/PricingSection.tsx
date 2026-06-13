"use client";

import { ScrollReveal } from '@/landing/components/ScrollReveal';
import { Check, X } from 'lucide-react';

const tiers = [
  {
    name: 'Free',
    price: '0 DA',
    frequency: '/month',
    description: 'Perfect for individuals who occasionally need repair help.',
    featured: false,
    features: [
      { text: 'Post up to 5 problems per month', included: true },
      { text: 'Browse community solutions', included: true },
      { text: 'Basic marketplace access', included: true },
      { text: 'Community support', included: true },
      { text: 'Video consultations', included: false },
      { text: 'Priority responses', included: false },
    ],
    cta: 'Get Started',
    ctaStyle: 'secondary' as const,
  },
  {
    name: 'Pro',
    price: '2,500 DA',
    frequency: '/month',
    description: 'For enthusiasts and frequent DIY repairers who need expert guidance.',
    featured: true,
    badge: 'Most Popular',
    features: [
      { text: 'Unlimited problem posting', included: true },
      { text: 'Video consultations (2/month)', included: true },
      { text: 'Priority expert responses', included: true },
      { text: 'Full marketplace access', included: true },
      { text: 'Save favorite solutions', included: true },
      { text: 'Ad-free experience', included: true },
    ],
    cta: 'Start Pro Trial',
    ctaStyle: 'primary' as const,
  },
  {
    name: 'Business',
    price: '5,000 DA',
    frequency: '/month',
    description: 'For repair shops and professionals managing multiple devices.',
    featured: false,
    features: [
      { text: 'Everything in Pro', included: true },
      { text: 'Unlimited video consultations', included: true },
      { text: 'Verified business badge', included: true },
      { text: 'Priority marketplace listing', included: true },
      { text: 'Team management (up to 5)', included: true },
      { text: 'Analytics dashboard', included: true },
    ],
    cta: 'Contact Sales',
    ctaStyle: 'secondary' as const,
  },
];

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

// ... (keep tiers)
// Then in PricingSection:
export function PricingSection() {
  const { data: session } = useSession();
  const router = useRouter();

  const handlePlanClick = () => {
    if (!session?.user) {
      router.push('/login?callbackUrl=/pricing');
    } else {
      router.push('/pricing');
    }
  };

  return (
    <section id="pricing" className="py-20 lg:py-32">
      <div className="section-container">
        <ScrollReveal className="text-center mb-12 lg:mb-16">
          <p className="section-eyebrow mb-4">PRICING</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-[var(--gray-400)] max-w-[500px] mx-auto">
            Choose the plan that fits your needs. No hidden fees.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start max-w-md md:max-w-4xl lg:max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <ScrollReveal
              key={index}
              delay={index === 1 ? 0.15 : index === 0 ? 0 : 0.3}
              scale={tier.featured ? 0.95 : 1}
            >
              <div
                className={`glass-card p-8 lg:p-10 relative ${
                  tier.featured ? '-mt-0 md:-mt-5' : ''
                }`}
                style={
                  tier.featured
                    ? {
                        border: '2px solid var(--accent)',
                        boxShadow:
                          '0 20px 60px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.6)',
                      }
                    : {}
                }
              >
                {tier.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                    {tier.badge}
                  </span>
                )}

                <h3
                  className="text-xl lg:text-2xl font-medium text-black dark:text-white mb-2"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  {tier.name}
                </h3>

                <div className="flex items-baseline gap-1 mb-3">
                  <span
                    className="text-3xl lg:text-[40px] font-medium"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {tier.price}
                  </span>
                  <span className="text-sm text-[var(--gray-400)]">
                    {tier.frequency}
                  </span>
                </div>

                <p className="text-sm text-[var(--gray-400)] mb-6">
                  {tier.description}
                </p>

                <div className="border-t border-[var(--gray-200)] pt-6 mb-6">
                  {tier.features.map((feature, fi) => (
                    <div key={fi} className="flex items-start gap-3 py-2.5">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-[var(--gray-300)] flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-[15px] ${
                          feature.included
                            ? 'text-black dark:text-white'
                            : 'text-[var(--gray-300)]'
                        }`}
                      >
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handlePlanClick}
                  className={
                    tier.ctaStyle === 'primary' ? 'btn-primary w-full rounded-full' : 'btn-secondary w-full rounded-full'
                  }
                >
                  {tier.cta}
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
