import Link from 'next/link';
import { LayoutDashboard, Store, Package, ShoppingBag, Settings, LogOut, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SIDEBAR_ITEMS = [
  { name: 'Overview', href: '/dashboard/business', icon: LayoutDashboard },
  { name: 'Visual Editor', href: '/dashboard/business/design', icon: Store },
  { name: 'Inventory Manager', href: '/dashboard/business/inventory', icon: Package },
  { name: 'Orders', href: '/dashboard/business/orders', icon: ShoppingBag },
  { name: 'Settings', href: '/dashboard/business/settings', icon: Settings },
];

export default function BusinessDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hidden md:flex flex-col">
        <div className="p-6">
           <h2 className="font-bold text-xl tracking-tight">Vendor Portal</h2>
           <p className="text-xs text-zinc-500">Manage your business</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
           {SIDEBAR_ITEMS.map((item) => (
             <Link 
               key={item.href} 
               href={item.href}
               className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white transition-colors"
             >
                <item.icon className="w-4 h-4" />
                {item.name}
             </Link>
           ))}
        </nav>

        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
           <Link 
             href="/shops/tech-repair-blida" 
             target="_blank"
             className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white transition-colors"
           >
              <Eye className="w-4 h-4" /> View Live Shop
           </Link>
           <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10">
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
           </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
         {children}
      </main>
    </div>
  );
}
