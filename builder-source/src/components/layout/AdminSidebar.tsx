import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Megaphone,
  Settings,
  Palette,
  ChevronLeft,
  ChevronRight,
  Store,
  LogOut,
  ExternalLink,
  Menu,
  FolderTree,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
  { icon: Package, label: 'Products', path: '/admin/products' },
  { icon: FolderTree, label: 'Categories', path: '/admin/categories' },
  { icon: Layers, label: 'Collections', path: '/admin/collections' },
  { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
  { icon: Users, label: 'Customers', path: '/admin/customers' },
  { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
  { icon: Megaphone, label: 'Marketing', path: '/admin/marketing' },
  { icon: Settings, label: 'Settings', path: '/admin/settings' },
  { icon: Palette, label: 'Page Builder', path: '/admin/builder' },
];

interface AdminSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  storeName?: string;
  storeSlug?: string;
}

export const AdminSidebar = ({ collapsed, onToggle, storeName, storeSlug }: AdminSidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="flex h-16 items-center border-b px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-500/25">
            <Store className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold truncate bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              {storeName || 'My Store'}
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {menuItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={cn(
                    'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <item.icon className={cn(
                    "h-5 w-5 shrink-0 transition-transform duration-200",
                    !isActive && "group-hover:scale-110"
                  )} />
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Actions */}
      <div className="border-t p-2 space-y-1">
        {/* Gradient divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent mb-3" />
        
        {storeSlug && (
          <Button
            variant="ghost"
            className={cn(
              'w-full justify-start gap-3 hover:bg-violet-500/10 hover:text-violet-600 transition-colors',
              collapsed && 'justify-center px-2'
            )}
            onClick={() => window.open(`/store/${storeSlug}`, '_blank')}
          >
            <ExternalLink className="h-5 w-5 shrink-0" />
            {!collapsed && <span>View Store</span>}
          </Button>
        )}
        <Button
          variant="ghost"
          className={cn(
            'w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors',
            collapsed && 'justify-center px-2'
          )}
          onClick={handleSignOut}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </Button>
      </div>

      {/* Collapse Toggle */}
      <div className="border-t p-2 hidden md:block">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-center hover:bg-violet-500/10 hover:text-violet-600 transition-colors"
          onClick={onToggle}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden md:flex flex-col backdrop-blur-xl bg-background/80 border-r transition-all duration-300',
          collapsed ? 'w-16' : 'w-64'
        )}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="fixed top-4 left-4 z-50 backdrop-blur-sm bg-background/80 shadow-lg">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 backdrop-blur-xl bg-background/95">
            <div className="flex flex-col h-full">
              <SidebarContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};
