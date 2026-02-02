'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, PlusCircle, MessageSquare, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSidebarCollapse } from '@/components/layout/CollapsibleSidebar';
import { motion } from 'framer-motion';

export default function MobileNav() {
  const pathname = usePathname();
  const { toggleDrawer } = useSidebarCollapse();

  // Hide on landing page
  if (pathname === '/') return null;

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/marketplace', icon: ShoppingBag, label: 'Market' },
    { href: '/problems/new', icon: PlusCircle, label: 'Post', isPrimary: true },
    { href: '/notifications', icon: MessageSquare, label: 'Alerts' },
    { isMenu: true, icon: Menu, label: 'Menu' },
  ];

  return (
    <nav className="md:hidden fixed bottom-6 left-4 right-4 h-16 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-2xl border border-zinc-200 dark:border-white/5 rounded-2xl z-50 flex items-center justify-around px-2 shadow-[0_12px_40px_rgba(0,0,0,0.3)] ring-1 ring-black/5">
      {navItems.map((item) => {
        const Icon = item.icon;
        
        if (item.isPrimary) {
           return (
             <Link 
                key={item.href} 
                href={item.href!}
                className="relative -mt-12 group"
             >
                <motion.div 
                  whileTap={{ scale: 0.9, rotate: 90 }}
                  className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 h-14 w-14 rounded-2xl flex items-center justify-center shadow-xl transition-all group-hover:scale-110"
                >
                  <Icon className="h-6 w-6" />
                </motion.div>
                <span className="sr-only">{item.label}</span>
             </Link>
           );
        }

        if ('isMenu' in item && item.isMenu) {
            return (
                <button
                    key="mobile-menu"
                    onClick={toggleDrawer}
                    className="flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all relative text-muted-foreground hover:text-foreground"
                >
                    <Icon className="h-5 w-5 text-zinc-400" />
                    <span className="text-[9px] font-bold mt-1 uppercase tracking-widest opacity-60">{item.label}</span>
                </button>
            );
        }

        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href!}
            className={cn(
              "flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all relative",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className={cn("h-5 w-5 transition-transform", isActive && "scale-110")} />
            <span className="text-[9px] font-bold mt-1 uppercase tracking-widest opacity-60">{item.label}</span>
            {isActive && (
                <motion.div 
                    layoutId="mobile-nav-active"
                    className="absolute -bottom-2 w-1 h-1 bg-primary rounded-full"
                />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
