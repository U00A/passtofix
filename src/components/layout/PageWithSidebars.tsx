"use client";

import { ReactNode, useEffect } from "react";
import { useSidebarCollapse, SidebarToggleButton } from "@/components/layout/CollapsibleSidebar";
import { cn } from "@/lib/utils";

interface PageWithSidebarsProps {
  leftSidebar?: ReactNode;
  rightSidebar?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function PageWithSidebars({
  leftSidebar,
  rightSidebar,
  children,
  className,
}: PageWithSidebarsProps) {
  const { isCollapsed, setSidebarContent } = useSidebarCollapse();

  // Sync sidebar content to context for global mobile drawer
  useEffect(() => {
    if (leftSidebar) {
      setSidebarContent(leftSidebar);
    }
    return () => setSidebarContent(null);
  }, [leftSidebar, setSidebarContent]);

  return (
    <div className={cn("w-full min-h-screen", className)}>
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex gap-6 lg:gap-8">
          
          {/* Desktop Left Sidebar */}
          {leftSidebar && (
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
                <div className="bg-card/80 backdrop-blur-xl border border-border rounded-2xl shadow-xl overflow-hidden">
                  {leftSidebar}
                </div>
              </div>
            </aside>
          )}

          {/* Mobile drawer is now handled by GlobalMobileDrawer in RootLayout */}

          {/* Main Content - Center */}
          <main className="flex-1 min-w-0">
            {/* Desktop Toggle Button */}
            {leftSidebar && (
              <div className="hidden lg:flex mb-4">
                <SidebarToggleButton />
              </div>
            )}
            {children}
          </main>

          {/* Right Sidebar - Optional for wider screens */}
          {rightSidebar && (
            <aside className="hidden xl:block w-64 shrink-0">
              <div className="sticky top-24">
                {rightSidebar}
              </div>
            </aside>
          )}

        </div>
      </div>
    </div>
  );
}
