import { ReactNode } from 'react';
import { StorefrontConfig } from '@/types/storefront';
import { StorefrontHeader } from './StorefrontHeader';
import { StorefrontFooter } from './StorefrontFooter';

interface StorefrontLayoutProps {
  config: StorefrontConfig;
  slug: string;
  children: ReactNode;
}

export const StorefrontLayout = ({ config, slug, children }: StorefrontLayoutProps) => {
  const { theme } = config;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: `hsl(${theme.colors.background})`,
        color: `hsl(${theme.colors.foreground})`,
        fontFamily: theme.typography.fontFamily === 'system' 
          ? 'system-ui, sans-serif' 
          : theme.typography.fontFamily,
      }}
    >
      <StorefrontHeader config={config} slug={slug} />
      <main className="flex-1">
        {children}
      </main>
      <StorefrontFooter config={config} slug={slug} />
    </div>
  );
};
