'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, PlusCircle, MessageSquare, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSession } from 'next-auth/react';

export default function MobileNav() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/marketplace', icon: ShoppingBag, label: 'Market' },
    { href: '/problems/new', icon: PlusCircle, label: 'Post', isPrimary: true },
    { href: '/notifications', icon: MessageSquare, label: 'Alerts' },
    { href: session?.user ? `/profile/${session.user.id}` : '/login', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t border-border z-50 flex items-center justify-around px-2 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        
        if (item.isPrimary) {
           return (
             <Link 
                key={item.href} 
                href={item.href}
                className="flex flex-col items-center justify-center -mt-6"
             >
               <div className="bg-primary text-primary-foreground h-14 w-14 rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-transform active:scale-95">
                 <Icon className="h-6 w-6" />
               </div>
               <span className="text-[10px] mt-1 font-medium text-muted-foreground">{item.label}</span>
             </Link>
           );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className={cn("h-5 w-5", isActive && "fill-current")} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
