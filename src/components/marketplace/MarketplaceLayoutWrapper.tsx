"use client";

import { ReactNode, useEffect } from "react";
import { useSidebarCollapse, SidebarToggleButton } from "@/components/layout/CollapsibleSidebar";
import { cn } from "@/lib/utils";

interface MarketplaceLayoutWrapperProps {
  sidebar: ReactNode;
  children: ReactNode;
}

export function MarketplaceLayoutWrapper({ sidebar, children }: MarketplaceLayoutWrapperProps) {
  const { isCollapsed, setSidebarContent } = useSidebarCollapse();

  // Sync sidebar content to context for global mobile drawer
  useEffect(() => {
    if (sidebar) {
      setSidebarContent(sidebar);
    }
    return () => setSidebarContent(null);
  }, [sidebar, setSidebarContent]);

  return (
    <div className="w-full min-h-screen">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex gap-6 lg:gap-8">
          
          {/* Fixed Sidebar - Filters */}
          <aside
            className={cn(
              "hidden lg:block shrink-0 transition-all duration-300 ease-in-out",
              isCollapsed ? "w-0 overflow-hidden" : "w-64 xl:w-72"
            )}
          >
            <div
              className={cn(
                "sticky top-24 h-[calc(100vh-7rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent pr-2 transition-all duration-300",
                isCollapsed ? "opacity-0 scale-95" : "opacity-100 scale-100"
              )}
            >
              <div className="bg-card/80 backdrop-blur-xl border border-border rounded-2xl shadow-xl p-5">
                {sidebar}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Toggle Button */}
            <div className="hidden lg:flex mb-4">
              <SidebarToggleButton />
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
