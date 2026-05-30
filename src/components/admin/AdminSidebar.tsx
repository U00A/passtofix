"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Store,
  AlertTriangle,
  Settings,
  Shield,
  BarChart3,
  MessageSquare,
  Package,
  FileText,
  Menu,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  {
    title: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "User Management",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Shop Moderation",
    href: "/admin/shops",
    icon: Store,
  },
  {
    title: "Problem Reports",
    href: "/admin/problems",
    icon: AlertTriangle,
  },
  {
    title: "Marketplace Items",
    href: "/admin/items",
    icon: Package,
  },
  {
    title: "Content Management",
    href: "/admin/content",
    icon: FileText,
  },
  {
    title: "Expert Verifications",
    href: "/admin/experts",
    icon: Shield,
  },
  {
    title: "Platform Stats",
    href: "/admin/stats",
    icon: BarChart3,
  },
  {
    title: "Support Tickets",
    href: "/admin/support",
    icon: MessageSquare,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

function SidebarContent({ pathname, isCollapsed = false, onClick = () => {} }: { pathname: string; isCollapsed?: boolean; onClick?: () => void }) {
  return (
    <>
      <div className={cn("p-6 flex items-center gap-2", isCollapsed && "justify-center px-2")}>
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <Shield className="w-5 h-5 text-primary-foreground" />
        </div>
        {!isCollapsed && <span className="font-bold text-xl tracking-tight whitespace-nowrap">Admin Central</span>}
      </div>
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          // Check if exact match or sub-route (e.g. /admin/support/123 starts with /admin/support, but /admin doesn't match /admin/users)
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClick}
              title={isCollapsed ? item.title : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg text-sm font-medium transition-colors",
                isCollapsed ? "justify-center p-2" : "px-3 py-2",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {!isCollapsed && <span>{item.title}</span>}
            </Link>
          );
        })}
      </nav>
      <div className={cn("p-4 border-t mt-auto", isCollapsed && "flex justify-center p-2")}>
        {isCollapsed ? (
          <div className="w-2 h-2 rounded-full bg-green-500" title="System Status: Healthy" />
        ) : (
          <div className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
            System Status: Healthy
          </div>
        )}
      </div>
    </>
  );
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden md:flex flex-col border-r bg-background shrink-0 z-10 transition-all duration-300 relative",
        isCollapsed ? "w-20" : "w-64"
      )}>
        <Button
          variant="outline"
          size="icon"
          className="absolute -right-3 top-6 h-6 w-6 rounded-full shadow-md z-20 hidden md:flex items-center justify-center"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
        </Button>
        <SidebarContent pathname={pathname} isCollapsed={isCollapsed} />
      </aside>

      {/* Mobile Sidebar Trigger & Drawer */}
      <div className="md:hidden">
        <Button
          variant="outline"
          size="icon"
          className="fixed bottom-4 right-4 z-50 rounded-full shadow-lg"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        {isMobileOpen && (
          <div className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm" onClick={() => setIsMobileOpen(false)}>
            <div 
              className="fixed inset-y-0 left-0 w-3/4 max-w-sm bg-background border-r shadow-lg flex flex-col pt-16"
              onClick={e => e.stopPropagation()}
            >
              <SidebarContent pathname={pathname} onClick={() => setIsMobileOpen(false)} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
