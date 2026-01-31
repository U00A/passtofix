import { Link } from 'react-router-dom';
import { StorefrontConfig } from '@/types/storefront';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useCart } from '@/contexts/CartContext';

interface StorefrontHeaderProps {
  config: StorefrontConfig;
  slug: string;
}

export const StorefrontHeader = ({ config, slug }: StorefrontHeaderProps) => {
  const { branding, theme } = config;
  const { itemCount, setIsOpen } = useCart();

  const navItems = [
    { label: 'Home', href: `/store/${slug}` },
    { label: 'Shop', href: `/store/${slug}/shop` },
    { label: 'About', href: `/store/${slug}/about` },
    { label: 'Contact', href: `/store/${slug}/contact` },
  ];

  const NavLinks = () => (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
        >
          {item.label}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 transition-all duration-300 group-hover:w-full" />
        </Link>
      ))}
    </>
  );

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{
        backgroundColor: `hsl(${theme.colors.background} / 0.8)`,
      }}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo / Store Name */}
        <Link to={`/store/${slug}`} className="flex items-center gap-3 group">
          {branding.logo ? (
            <img
              src={branding.logo}
              alt={branding.storeName}
              className="h-10 w-10 object-contain rounded-lg"
            />
          ) : (
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold shadow-lg transition-all duration-300 group-hover:shadow-xl"
              style={{
                backgroundColor: `hsl(${theme.colors.primary})`,
                color: `hsl(${theme.colors.background})`,
              }}
            >
              {branding.storeName.charAt(0)}
            </div>
          )}
          <span className="text-lg font-bold hidden sm:block">
            {branding.storeName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLinks />
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hover:bg-violet-500/10 hover:text-violet-600 transition-colors">
            <Search className="h-5 w-5" />
          </Button>
          
          {/* Theme Toggle */}
          <ThemeToggle />
          
          <Button variant="ghost" size="icon" className="hover:bg-violet-500/10 hover:text-violet-600 transition-colors">
            <User className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative hover:bg-violet-500/10 hover:text-violet-600 transition-colors"
            onClick={() => setIsOpen(true)}
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-[10px] font-bold text-white flex items-center justify-center">
              {itemCount}
            </span>
          </Button>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="backdrop-blur-xl bg-background/95">
                <nav className="flex flex-col gap-6 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
