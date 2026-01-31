import prisma from '@/lib/prisma';
import StorefrontRenderer from '@/components/shop/StorefrontRenderer';
import { StorefrontConfig, defaultStorefrontConfig } from '@/types/storefront';

export default async function ShopPage({ params }: { params: Promise<{ shopId: string }> }) {
  const { shopId } = await params;
  
  // Fetch Business Profile to get theme/storefront config
  const user = await prisma.user.findUnique({
      where: { username: shopId },
      include: { businessProfile: true }
  });

  if (!user || !user.businessProfile) {
      return (
          <div className="flex flex-col items-center justify-center min-h-screen">
              <h1 className="text-2xl font-bold">Shop Not Found</h1>
              <p className="text-muted-foreground">The shop you are looking for does not exist.</p>
          </div>
      );
  }

  // Use saved config or fall back to default
  const themeConfig = (user.businessProfile.themeConfig as unknown as StorefrontConfig) || defaultStorefrontConfig;

  return <StorefrontRenderer config={themeConfig} />;
}
