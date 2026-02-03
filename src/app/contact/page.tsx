
import { Metadata } from 'next';
import Link from 'next/link';
import MobilePageHeader from '@/components/layout/MobilePageHeader';

export const metadata: Metadata = {
  title: 'Contact Us - SGMHA',
  description: 'Get in touch with our sales team.',
};

export default function ContactPage() {
  return (
    <>
      <MobilePageHeader title="Contact" />
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-card border border-border rounded-xl p-8 shadow-sm text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Contact Sales</h1>
          <p className="text-muted-foreground mb-8">
            Interested in our Business plan or have questions? Our team is here to help.
          </p>

          <div className="space-y-4">
            <a
              href="mailto:sales@sgmha.com"
              className="block w-full py-3 px-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Email Sales Team
            </a>

            <Link
              href="/"
              className="block w-full py-3 px-4 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
