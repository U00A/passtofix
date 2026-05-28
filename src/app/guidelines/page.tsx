import MobilePageHeader from '@/components/layout/MobilePageHeader';
import { PageWithSidebars } from '@/components/layout/PageWithSidebars';

export const metadata = {
  title: 'Community Guidelines | SGMHA',
};

export default function GuidelinesPage() {
  return (
    <>
      <MobilePageHeader title="Community Guidelines" />
      <PageWithSidebars>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-b border-border pb-6">
            <h1 className="text-3xl font-bold mb-4 tracking-tight">Community Guidelines</h1>
            <p className="text-muted-foreground">Last updated: May 2026</p>
          </div>
          
          <div className="space-y-6 prose prose-invert">
            <p>
              SGMHA is Algeria's premier electronics hub. To maintain a safe and productive environment, we ask all members to adhere to these guidelines.
            </p>
            
            <h2 className="text-xl font-semibold">Be Respectful</h2>
            <p>
              Treat others with respect. Harassment, hate speech, and bullying are strictly prohibited and will result in immediate account termination.
            </p>

            <h2 className="text-xl font-semibold">Quality Contributions</h2>
            <p>
              When asking for help or providing solutions, be detailed and clear. Avoid spam, self-promotion, and off-topic posts. Ensure your marketplace items are accurately described.
            </p>

            <h2 className="text-xl font-semibold">Safety First</h2>
            <p>
              Electronics repair can be dangerous. Do not post advice that encourages unsafe practices or endangers other users. Always prioritize safety when dealing with high voltage equipment.
            </p>

            <h2 className="text-xl font-semibold">Reporting</h2>
            <p>
              If you see content that violates these guidelines, use the reporting tools available on the platform. Our moderation team reviews all reports.
            </p>
          </div>
        </div>
      </PageWithSidebars>
    </>
  );
}
