import MobilePageHeader from '@/components/layout/MobilePageHeader';
import { PageWithSidebars } from '@/components/layout/PageWithSidebars';

export const metadata = {
  title: 'Privacy Policy | SGMHA',
};

export default function PrivacyPage() {
  return (
    <>
      <MobilePageHeader title="Privacy Policy" />
      <PageWithSidebars>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-b border-border pb-6">
            <h1 className="text-3xl font-bold mb-4 tracking-tight">Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: May 2026</p>
          </div>
          
          <div className="space-y-6 prose prose-invert">
            <p>
              Your privacy is extremely important to us at SGMHA. This policy outlines what data we collect and how we use it.
            </p>
            
            <h2 className="text-xl font-semibold">Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account, update your profile, or post content. This includes your email, name, and any other data you choose to share.
            </p>

            <h2 className="text-xl font-semibold">How We Use Information</h2>
            <p>
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide, maintain, and improve our services</li>
              <li>Personalize your experience (e.g., Smart Feed)</li>
              <li>Process transactions for marketplace and consultations</li>
              <li>Send technical notices, updates, and support messages</li>
            </ul>

            <h2 className="text-xl font-semibold">Data Sharing</h2>
            <p>
              We do not sell your personal data. We may share data with service providers who perform services on our behalf (like payment processing via Stripe or chat services via CometChat).
            </p>
          </div>
        </div>
      </PageWithSidebars>
    </>
  );
}
