import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Help Center | SGMHA',
  description: 'Get help and support for SGMHA.',
};

export default function HelpPage() {
  return (
    <div className="min-h-screen pt-32 pb-12 px-4 md:px-8 max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-zinc-900 dark:text-white tracking-tight">Help Center</h1>
      <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-12 max-w-2xl">
        How can we help you today? Browse our documentation or reach out to our support team.
      </p>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-6">
            <svg className="w-6 h-6 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold mb-3 text-zinc-900 dark:text-white">FAQ</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">Our FAQ section is currently being updated. Check back soon for detailed guides and community solutions.</p>
        </div>
        
        <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-6">
            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold mb-3 text-zinc-900 dark:text-white">Contact Support</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Need immediate assistance? Email our technical team at <a href="mailto:support@sgmha.com" className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium">support@sgmha.com</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
