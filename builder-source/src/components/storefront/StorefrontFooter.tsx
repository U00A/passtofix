import { Link } from 'react-router-dom';
import { StorefrontConfig } from '@/types/storefront';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

interface StorefrontFooterProps {
  config: StorefrontConfig;
  slug: string;
}

export const StorefrontFooter = ({ config, slug }: StorefrontFooterProps) => {
  const { branding, theme } = config;

  const quickLinks = [
    { label: 'Home', href: `/store/${slug}` },
    { label: 'Shop', href: `/store/${slug}/shop` },
    { label: 'About', href: `/store/${slug}/about` },
    { label: 'Contact', href: `/store/${slug}/contact` },
  ];

  const legalLinks = [
    { label: 'Terms of Service', href: `/store/${slug}/legal/terms` },
    { label: 'Privacy Policy', href: `/store/${slug}/legal/privacy` },
    { label: 'Return Policy', href: `/store/${slug}/legal/returns` },
  ];

  return (
    <footer
      className="border-t relative overflow-hidden"
      style={{
        backgroundColor: `hsl(${theme.colors.background})`,
        color: `hsl(${theme.colors.foreground})`,
      }}
    >
      {/* Gradient Top Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {branding.logo ? (
                <img
                  src={branding.logo}
                  alt={branding.storeName}
                  className="h-10 w-10 object-contain rounded-lg"
                />
              ) : (
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold shadow-lg"
                  style={{
                    backgroundColor: `hsl(${theme.colors.primary})`,
                    color: `hsl(${theme.colors.background})`,
                  }}
                >
                  {branding.storeName.charAt(0)}
                </div>
              )}
              <span className="text-lg font-bold">{branding.storeName}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted destination for quality products and exceptional service.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted hover:bg-violet-500/10 hover:text-violet-600 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted hover:bg-violet-500/10 hover:text-violet-600 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted hover:bg-violet-500/10 hover:text-violet-600 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-violet-600 transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-violet-600 transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                  <MapPin className="h-4 w-4" />
                </div>
                <span>Algiers, Algeria</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                  <Phone className="h-4 w-4" />
                </div>
                <span>+213 XXX XXX XXX</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                  <Mail className="h-4 w-4" />
                </div>
                <span>contact@store.dz</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border/50 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {branding.storeName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
