"use client";

import { ReactNode, useEffect } from "react";
import { useSidebarCollapse, SidebarToggleButton } from "@/components/layout/CollapsibleSidebar";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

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
  const { isCollapsed, isDrawerOpen, setDrawerOpen } = useSidebarCollapse();

  // Close drawer on window resize if larger than mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setDrawerOpen]);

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

          {/* Mobile Left Sidebar Drawer */}
          <AnimatePresence>
            {isDrawerOpen && leftSidebar && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setDrawerOpen(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
                />
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="fixed top-0 left-0 bottom-0 w-[85%] max-w-[320px] bg-white dark:bg-zinc-950 z-[70] lg:hidden shadow-2xl overflow-y-auto p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-bold text-lg">Menu</span>
                    <button 
                      onClick={() => setDrawerOpen(false)}
                      className="p-2 rounded-full bg-zinc-100 dark:bg-white/5"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {leftSidebar}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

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
