import ShopHeader from '@/components/shop/ShopHeader';
import { getShopByUsername } from '@/lib/actions/shop';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

type Props = {
  children: React.ReactNode;
  params: Promise<{ shopId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { shopId } = await params;
  const shop = await getShopByUsername(shopId);
  if (!shop) return { title: 'Shop Not Found' };
  
  return {
    title: `${shop.name} | SGMHA Store`,
    description: shop.description || `Visit ${shop.name} on SGMHA.`,
  };
}

export default async function ShopLayout({ children, params }: Props) {
  // shopId in URL is actually the username
  const { shopId } = await params;
  const shop = await getShopByUsername(shopId);

  if (!shop) {
    notFound(); 
  }

  // We need to ensure the types match exactly what ShopHeader expects
  const headerProfile = {
      name: shop.name,
      logo: shop.logo,
      banner: shop.banner,
      verified: shop.verified,
      address: shop.address,
      status: shop.status as 'OPEN' | 'CLOSED'
  };
  
  // Parse theme config to get dynamic color
  let customStyle = {};
  if (shop.themeConfig) {
      try {
          const theme = JSON.parse(shop.themeConfig);
          if (theme.color) {
              // We set the CSS variable --primary to the user's chosen hex
              // This requires our Tailwind setup to use `var(--primary)` which chadcn does by default in HSL
              // BUT we are passing a HEX string. A quick hack is to just set inline style for specific elements or overrides.
              // For a robust system, we'd convert HEX to HSL or update the variable.
              // Let's use a wrapper with a style prop that overrides standard colors if we can, 
              // or just pass it as a special prop.
              // Actually, simply setting `--primary: hex` won't work if Tailwind expects HSL stats (which it often does in index.css: `0 0% 100%`).
              // To keep it simple for this MVP: We will assume the components inside Shop can read a CSS variable named `--brand`.
              customStyle = { '--brand': theme.color } as React.CSSProperties;
          }
      } catch (e) {
          console.error("Failed to parse theme config", e);
      }
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black" style={customStyle}>
       {/* Store Header overrides Global Header */}
       <ShopHeader business={headerProfile} />
       {/* Global style override for this scope */}
       <style dangerouslySetInnerHTML={{ __html: `
         .bg-primary { background-color: var(--brand, hsl(var(--primary))) !important; }
         .text-primary { color: var(--brand, hsl(var(--primary))) !important; }
         .border-primary { border-color: var(--brand, hsl(var(--primary))) !important; }
       `}} />
       
       <div className="container mx-auto px-4 py-8">
          {children}
       </div>
    </div>
  );
}
