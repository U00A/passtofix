import MobilePageHeader from '@/components/layout/MobilePageHeader';
import { PageWithSidebars } from '@/components/layout/PageWithSidebars';

export const metadata = {
  title: 'Cookies Policy | SGMHA',
};

export default function CookiesPage() {
  return (
    <>
      <MobilePageHeader title="Cookies Policy" />
      <PageWithSidebars>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-b border-border pb-6">
            <h1 className="text-3xl font-bold mb-4 tracking-tight">Cookies Policy</h1>
            <p className="text-muted-foreground">Last updated: May 2026</p>
          </div>
          
          <div className="space-y-6 prose prose-invert">
            <p>
              At SGMHA, we use cookies to enhance your experience. This policy explains how we use them.
            </p>
            
            <h2 className="text-xl font-semibold">What are cookies?</h2>
            <p>
              Cookies are small text files placed on your device to help the site provide a better user experience.
            </p>

            <h2 className="text-xl font-semibold">How we use cookies</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Authentication:</strong> To keep you logged in between visits.</li>
              <li><strong>Preferences:</strong> To remember your theme choices and feed settings.</li>
              <li><strong>Analytics:</strong> To understand how you interact with our platform to improve it.</li>
            </ul>

            <h2 className="text-xl font-semibold">Managing Cookies</h2>
            <p>
              You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed.
            </p>
          </div>
        </div>
      </PageWithSidebars>
    </>
  );
}
