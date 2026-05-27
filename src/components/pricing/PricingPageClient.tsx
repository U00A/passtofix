'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

type BillingCycle = 'MONTHLY' | 'YEARLY';


interface PricingCardProps {
  tier: 'FREE' | 'PRO' | 'EXPERT';
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  billingCycle: BillingCycle;
  features: string[];
  highlighted?: boolean;
  currentTier?: string;
  simulatePayment?: boolean;
}

function PricingCard({ 
  tier, 
  name, 
  description, 
  monthlyPrice, 
  annualPrice, 
  billingCycle,
  features, 
  highlighted,
  currentTier,
  simulatePayment
}: PricingCardProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  const price = billingCycle === 'MONTHLY' ? monthlyPrice : annualPrice;
  const displayPrice = billingCycle === 'MONTHLY' ? price : Math.round(price / 12);
  const savings = billingCycle === 'YEARLY' ? Math.round(((monthlyPrice * 12 - annualPrice) / (monthlyPrice * 12)) * 100) : 0;

  const isCurrentTier = currentTier === tier;
  const isDowngrade = currentTier === 'EXPERT' && tier === 'PRO'; // Logic needs update for BUSINESS but kept simple for now

  const handleSubscribe = async () => {
    if (!session?.user) {
      router.push('/login');
      return;
    }

    if (isDowngrade) {
      alert('Cannot downgrade mid-cycle. Please cancel your current subscription first.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/subscriptions/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier, billingCycle }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create subscription');
      }

      // Redirect to Chargily Pay checkout or simulate it
      if (data.checkoutUrl) {
        if (simulatePayment) {
          window.location.href = `/subscription/success?id=${data.subscription.id}&fake=true`;
        } else {
          window.location.href = data.checkoutUrl;
        }
      } else {
        alert('Subscription created! Payment integration coming soon.');
        router.refresh();
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('An unexpected error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`relative bg-card border-2 rounded-2xl p-8 ${highlighted ? 'border-primary shadow-xl scale-105' : 'border-border'}`}>
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
          Most Popular
        </div>
      )}

      {isCurrentTier && (
        <div className="absolute -top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
          Current Plan
        </div>
      )}

      <h3 className="text-2xl font-bold text-foreground mb-2">{name}</h3>
      <p className="text-muted-foreground mb-6">{description}</p>

      <div className="mb-6">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-foreground">{displayPrice.toLocaleString()} DA</span>
          <span className="text-muted-foreground">/{billingCycle === 'MONTHLY' ? 'month' : 'month'}</span>
        </div>
        {billingCycle === 'YEARLY' && (
          <div className="flex items-center gap-2 mt-2">
            <span className="text-sm text-muted-foreground line-through">{monthlyPrice.toLocaleString()} DA/mo</span>
            <span className="text-sm font-semibold text-green-600 dark:text-green-400">Save {savings}%</span>
          </div>
        )}
        <p className="text-xs text-muted-foreground mt-1">
          {billingCycle === 'YEARLY' ? `Billed ${annualPrice.toLocaleString()} DA annually` : 'Billed monthly'}
        </p>
      </div>

      <button
        onClick={handleSubscribe}
        disabled={isLoading || isCurrentTier || isDowngrade}
        className={`w-full py-3 rounded-lg font-semibold transition-all mb-6 ${
          highlighted 
            ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {isLoading ? 'Processing...' : isCurrentTier ? 'Current Plan' : isDowngrade ? 'Downgrade Not Allowed' : 'Get Started'}
      </button>

      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3 text-sm">
            <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface PricingPageClientProps {
  currentTier?: string;
}

export default function PricingPageClient({ currentTier = 'FREE' }: PricingPageClientProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('MONTHLY');
  const [simulatePayment, setSimulatePayment] = useState(false);


  const freeFeatures = [
    'Browse all Problems & Marketplace items',
    'Post up to 2 Active Listings',
    'Post up to 3 Problems per month',
    '7% marketplace transaction fee',
    'Basic Profile',
  ];

  const professionalFeatures = [
    'Everything in Free',
    '"Verified Expert" Badge (Trust signal)',
    'Unlimited Listings & Problems',
    'Zero Marketplace Selling Fees',
    'Paid Consultations (20% platform fee)',
    'Priority Support',
    'Search Boost: Profile higher in Expert Directory',
  ];

  const businessFeatures = [
    'Storefront Builder (Unique URL /shop/name)',
    'Custom Banner, Logo & Map Integration',
    'Searchable Inventory Storefront',
    'E-commerce Analytics (Views, Clicks, Revenue)',
    'Advanced Inventory Management (Bulk Upload)',
    'Facility Management (Track Installments)',
  ];

  return (
    <div>
      {/* Testing Mode Toggle (Bypass API Redirect Blocks) */}
      <div className="flex justify-center mb-6">
        <label className="flex items-center gap-2 text-sm font-medium text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-950/30 px-4 py-2 rounded-lg border border-amber-200 dark:border-amber-900/50 cursor-pointer hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors">
          <input 
            type="checkbox" 
            checked={simulatePayment}
            onChange={(e) => setSimulatePayment(e.target.checked)}
            className="rounded border-amber-300 text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer"
          />
          Enable Testing Mode (Bypasses Real Payment Gateway)
        </label>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center mb-12">
        <div className="inline-flex bg-secondary/50 rounded-lg p-1 border border-border">
          <button
            onClick={() => setBillingCycle('MONTHLY')}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
              billingCycle === 'MONTHLY' 
                ? 'bg-primary text-primary-foreground shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('YEARLY')}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all relative ${
              billingCycle === 'YEARLY'
                ? 'bg-primary text-primary-foreground shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Annual
            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
              Save 16%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
        {/* Tier 1: Starter (Free) */}
        <PricingCard
          tier="FREE"
          name="Starter"
          description="The casual browser or hobbyist"
          monthlyPrice={0}
          annualPrice={0}
          billingCycle={billingCycle}
          features={freeFeatures}
          currentTier={currentTier}
          simulatePayment={simulatePayment}
        />

        {/* Tier 2: Professional (Expert) */}
        <PricingCard
          tier="PRO" 
          name="Professional"
          description="The skilled technician or freelancer"
          monthlyPrice={2499}
          annualPrice={24999}
          billingCycle={billingCycle}
          features={professionalFeatures}
          highlighted
          currentTier={currentTier}
          simulatePayment={simulatePayment}
        />

        {/* Tier 3: Business (Vendor) */}
        <PricingCard
          tier="EXPERT"
          name="Business"
          description="Repair shops & Parts retailers"
          monthlyPrice={4999}
          annualPrice={49999}
          billingCycle={billingCycle}
          features={businessFeatures}
          currentTier={currentTier}
          simulatePayment={simulatePayment}
        />
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto mt-20">
        <h3 className="text-2xl font-bold text-foreground text-center mb-8">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {[
            {
              q: 'Can I cancel my subscription anytime?',
              a: 'Yes! You can cancel your subscription at any time. You\'ll retain access until the end of your billing period.',
            },
            {
              q: 'What payment methods do you accept?',
              a: 'We accept all major payment methods through Chargily Pay, including CIB cards, Dahabia cards, and other local payment options.',
            },
            {
              q: 'Can I upgrade from PRO to EXPERT?',
              a: 'Yes, you can upgrade at any time. You\'ll be charged the prorated difference for the remainder of your billing period.',
            },
            {
              q: 'What happens if I downgrade?',
              a: 'You need to cancel your current subscription first. Once it expires, you can then subscribe to a lower tier.',
            },
          ].map((faq, index) => (
            <details key={index} className="bg-card border border-border rounded-lg p-6 group">
              <summary className="font-semibold text-foreground cursor-pointer flex items-center justify-between">
                {faq.q}
                <svg className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </summary>
              <p className="text-muted-foreground text-sm mt-4">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
