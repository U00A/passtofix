import ShopHeader from '@/components/shop/ShopHeader';
import { getShopByUsername } from '@/lib/actions/shop';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

function hexToHsl(hex: string) {
  let r = 0, g = 0, b = 0;
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else if (hex.length === 7) {
    r = parseInt(hex.substring(1, 3), 16);
    g = parseInt(hex.substring(3, 5), 16);
    b = parseInt(hex.substring(5, 7), 16);
  }
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return `${(h * 360).toFixed(1)} ${(s * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%`;
}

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
              // We set the CSS variable --primary to the user's chosen hex converted to HSL
              // This requires our Tailwind setup to use `var(--primary)` which chadcn does by default in HSL
              customStyle = { '--primary': hexToHsl(theme.color) } as React.CSSProperties;
          }
      } catch (e) {
          console.error("Failed to parse theme config", e);
      }
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black" style={customStyle}>
       {/* Store Header overrides Global Header */}
       <ShopHeader business={headerProfile} />
       <div className="container mx-auto px-4 py-8">
          {children}
       </div>
    </div>
  );
}
