"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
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
} from "lucide-react";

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
    href: "/admin/analytics",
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

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 border-r bg-background">
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Shield className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="font-bold text-xl tracking-tight">Admin Central</span>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.title}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t mt-auto">
        <div className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          System Status: Healthy
        </div>
      </div>
    </aside>
  );
}
