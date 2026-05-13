import prisma from '@/lib/prisma';
import StorefrontRenderer from '@/components/shop/StorefrontRenderer';
import { StorefrontConfig, defaultStorefrontConfig } from '@/types/storefront';

export default async function ShopPage({ params }: { params: Promise<{ shopId: string }> }) {
  const { shopId } = await params;
  
  // Find user by username, user ID, or business profile ID
  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { username: shopId },
        { id: shopId },
        { businessProfile: { id: shopId } },
        { businessProfile: { slug: shopId } }
      ]
    },
    include: {
      businessProfile: true
    }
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
  let themeConfig: StorefrontConfig = defaultStorefrontConfig;
  
  if (user.businessProfile.themeConfig) {
      try {
          themeConfig = JSON.parse(user.businessProfile.themeConfig) as StorefrontConfig;
      } catch (e) {
          console.error("Failed to parse themeConfig", e);
      }
  }

  return <StorefrontRenderer config={themeConfig} />;
}
