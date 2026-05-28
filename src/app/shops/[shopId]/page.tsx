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
      businessProfile: true,
      marketplaceItems: {
        where: { status: 'ACTIVE' },
        include: { images: true }
      }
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

  // Format real items to match ProductItem
  const realProducts = user.marketplaceItems.map(item => ({
    id: item.id,
    name: item.title,
    price: new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD', maximumFractionDigits: 0 }).format(item.price),
    image: item.images[0]?.url || '/images/placeholder.jpg',
    link: `/marketplace/${item.id}`
  }));

  // Inject real products into any product-grid section
  let hasProductGrid = false;
  if (themeConfig.sections) {
    themeConfig.sections = themeConfig.sections.map(section => {
      if (section.type === 'product-grid') {
        hasProductGrid = true;
        return {
          ...section,
          props: {
            ...section.props,
            products: realProducts
          }
        };
      }
      return section;
    });
  }

  // If no product grid exists but the user has items, we might want to append one.
  // We'll trust the user's config for now, but if it's empty, we add it.
  if (!hasProductGrid && realProducts.length > 0) {
    themeConfig.sections.push({
      id: 'auto-products',
      type: 'product-grid',
      props: {
        title: 'Our Products',
        subtitle: 'Latest items from our shop',
        columns: 3,
        products: realProducts
      }
    });
  }

  return <StorefrontRenderer config={themeConfig} />;
}
