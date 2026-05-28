'use client';

import MobilePageHeader from '@/components/layout/MobilePageHeader';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const buyerFaqs = [
  {
    question: "How do I purchase a fix?",
    answer: "Browse the marketplace or search for your specific issue. Once you find a suitable expert, click 'Purchase Fix' and follow the secure checkout process."
  },
  {
    question: "Is my payment secure?",
    answer: "Yes! We use industry-standard encryption. Payment is held in escrow until the fix is delivered and verified by you."
  },
  {
    question: "What if the fix doesn't work?",
    answer: "You are covered by our Buyer Protection. If the expert's solution doesn't resolve your specified issue, you can request a revision or a full refund."
  }
];

const sellerFaqs = [
  {
    question: "How do I list my items?",
    answer: "Navigate to your dashboard and click 'Create Listing'. Provide a clear description, price, and expected delivery time for your service."
  },
  {
    question: "When do I get paid?",
    answer: "Funds are released to your account 24 hours after the buyer approves the fix, or automatically after 3 days if there are no complaints."
  },
  {
    question: "What fees do you charge?",
    answer: "We charge a standard platform fee of 10% on successful transactions to cover payment processing and platform maintenance."
  }
];

const expertFaqs = [
  {
    question: "How do I become a verified expert?",
    answer: "You must complete your profile, submit your portfolio, and pass a brief technical assessment in your category of expertise."
  },
  {
    question: "Can I communicate directly with buyers?",
    answer: "Yes, once an order is placed, a secure chat room opens for you and the buyer to discuss details and share files."
  },
  {
    question: "What is the Expert Tier system?",
    answer: "As you successfully complete more jobs with high ratings, your tier increases. Higher tiers get reduced platform fees and better visibility."
  }
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24">
      <MobilePageHeader title="Help & FAQ" showOnDesktop />
      
      <main className="container max-w-4xl px-4 pt-8 mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4">
            How can we help?
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Find answers to common questions about buying, selling, and offering expert services on PassToFix.
          </p>
        </div>

        <div className="space-y-12">
          {/* Buyers Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <span className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">🛒</span>
              For Buyers
            </h2>
            <Accordion type="single" collapsible className="w-full bg-white dark:bg-zinc-900 rounded-2xl p-4 shadow-sm border border-zinc-200 dark:border-zinc-800">
              {buyerFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`buyer-${index}`}>
                  <AccordionTrigger className="text-left font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Sellers Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2 text-green-600 dark:text-green-400">
              <span className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">🏪</span>
              For Sellers
            </h2>
            <Accordion type="single" collapsible className="w-full bg-white dark:bg-zinc-900 rounded-2xl p-4 shadow-sm border border-zinc-200 dark:border-zinc-800">
              {sellerFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`seller-${index}`}>
                  <AccordionTrigger className="text-left font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Experts Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2 text-purple-600 dark:text-purple-400">
              <span className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">🎓</span>
              For Experts
            </h2>
            <Accordion type="single" collapsible className="w-full bg-white dark:bg-zinc-900 rounded-2xl p-4 shadow-sm border border-zinc-200 dark:border-zinc-800">
              {expertFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`expert-${index}`}>
                  <AccordionTrigger className="text-left font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>
      </main>
    </div>
  );
}
