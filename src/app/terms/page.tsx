import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | SGMHA',
  description: 'Terms of Service and Privacy Policy for SGMHA.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-32 pb-16 px-4 md:px-8 max-w-3xl mx-auto">
      <div className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-bold prose-h1:text-4xl md:prose-h1:text-5xl prose-h1:tracking-tight prose-a:text-emerald-600 dark:prose-a:text-emerald-400 hover:prose-a:text-emerald-500">
        
        <h1>Terms of Service</h1>
        <p className="lead text-xl text-zinc-500 dark:text-zinc-400 pb-8 border-b border-zinc-200 dark:border-zinc-800">
          Last updated: May 2026
        </p>
        
        <div className="mt-12 space-y-10">
          <section>
            <h2 className="text-2xl mt-0">1. Acceptance of Terms</h2>
            <p>
              By accessing and using SGMHA, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl">2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on SGMHA's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl">3. Disclaimer</h2>
            <p>
              The materials on SGMHA's website are provided on an 'as is' basis. SGMHA makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl">4. Limitations</h2>
            <p>
              In no event shall SGMHA or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on SGMHA's website, even if SGMHA or a SGMHA authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
