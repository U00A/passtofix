'use client';

import MobilePageHeader from '@/components/layout/MobilePageHeader';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24">
      <MobilePageHeader title="Terms of Service" showOnDesktop />
      
      <main className="container max-w-3xl px-4 pt-12 mx-auto">
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 md:p-12 shadow-sm border border-zinc-200 dark:border-zinc-800">
          
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 text-zinc-900 dark:text-white">Terms of Service</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mb-10">Last updated: May 28, 2026</p>
          
          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-zinc-100">1. Acceptance of Terms</h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                By accessing and using PassToFix ("the Platform"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-zinc-100">2. User Accounts</h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">
                You must be at least 18 years old to create an account. You are responsible for maintaining the confidentiality of your account and password.
              </p>
              <ul className="list-disc pl-5 text-zinc-600 dark:text-zinc-400 space-y-2">
                <li>Provide accurate and complete registration information.</li>
                <li>Do not share your account credentials with third parties.</li>
                <li>Notify us immediately of any unauthorized use of your account.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-zinc-100">3. Platform Services</h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                PassToFix provides a marketplace connecting buyers with experts. We facilitate the transaction but are not directly responsible for the quality of services provided by independent experts on the platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-zinc-100">4. Payments and Refunds</h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                All payments are processed securely. Refunds are available according to our Buyer Protection Policy if an expert fails to deliver the agreed-upon solution within the specified timeframe.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-zinc-100">5. Limitation of Liability</h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                In no event shall PassToFix, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages resulting from your use of the platform.
              </p>
            </section>
          </div>
          
          <hr className="my-10 border-zinc-200 dark:border-zinc-800" />
          
          <p className="text-sm text-zinc-500 dark:text-zinc-500 text-center">
            If you have any questions about these Terms, please contact us at <a href="mailto:support@passtofix.com" className="text-blue-600 dark:text-blue-400 hover:underline">support@passtofix.com</a>.
          </p>
        </div>
      </main>
    </div>
  );
}
