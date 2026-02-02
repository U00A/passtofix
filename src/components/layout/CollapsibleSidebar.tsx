"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarContextType {
  isCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  toggleDrawer: () => void;
  sidebarContent: ReactNode | null;
  setSidebarContent: (content: ReactNode | null) => void;
}

const SidebarContext = createContext<SidebarContextType>({
  isCollapsed: false,
  toggleSidebar: () => {},
  setSidebarCollapsed: () => {},
  isDrawerOpen: false,
  setDrawerOpen: () => {},
  toggleDrawer: () => {},
  sidebarContent: null,
  setSidebarContent: () => {},
});

export const useSidebarCollapse = () => useContext(SidebarContext);

interface CollapsibleSidebarProviderProps {
  children: ReactNode;
  defaultCollapsed?: boolean;
  storageKey?: string;
}

export function CollapsibleSidebarProvider({
  children,
  defaultCollapsed = false,
  storageKey = "sidebar-collapsed",
}: CollapsibleSidebarProviderProps) {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(storageKey);
      return stored !== null ? stored === "true" : defaultCollapsed;
    }
    return defaultCollapsed;
  });

  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [sidebarContent, setSidebarContent] = useState<ReactNode | null>(null);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const newValue = !prev;
      localStorage.setItem(storageKey, String(newValue));
      return newValue;
    });
  };

  const setSidebarCollapsed = (collapsed: boolean) => {
    setIsCollapsed(collapsed);
    localStorage.setItem(storageKey, String(collapsed));
  };

  const toggleDrawer = () => setDrawerOpen(prev => !prev);

  return (
    <SidebarContext.Provider 
      value={{ 
        isCollapsed, 
        toggleSidebar, 
        setSidebarCollapsed,
        isDrawerOpen,
        setDrawerOpen,
        toggleDrawer,
        sidebarContent,
        setSidebarContent
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

interface CollapsibleSidebarProps {
  children: ReactNode;
  className?: string;
  collapsedWidth?: string;
  expandedWidth?: string;
}

export function CollapsibleSidebar({
  children,
  className,
  collapsedWidth = "w-0",
  expandedWidth = "w-64 xl:w-72",
}: CollapsibleSidebarProps) {
  const { isCollapsed } = useSidebarCollapse();

  return (
    <aside
      className={cn(
        "hidden lg:block shrink-0 transition-all duration-300 ease-in-out overflow-hidden",
        isCollapsed ? collapsedWidth : expandedWidth,
        className
      )}
    >
      <div
        className={cn(
          "sticky top-24 h-[calc(100vh-7rem)] transition-all duration-300",
          isCollapsed ? "opacity-0 scale-95" : "opacity-100 scale-100"
        )}
      >
        {children}
      </div>
    </aside>
  );
}

interface SidebarToggleButtonProps {
  className?: string;
}

export function SidebarToggleButton({ className }: SidebarToggleButtonProps) {
  const { isCollapsed, toggleSidebar } = useSidebarCollapse();

  return (
    <button
      onClick={toggleSidebar}
      className={cn(
        "hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl",
        "bg-card hover:bg-muted border-2 border-border hover:border-primary/30",
        "text-sm font-medium text-foreground",
        "transition-all duration-200 shadow-sm hover:shadow-md",
        "active:scale-95",
        className
      )}
      aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
    >
      {isCollapsed ? (
        <>
          <PanelLeftOpen size={20} className="text-primary" />
          <span>Show Sidebar</span>
        </>
      ) : (
        <>
          <PanelLeftClose size={20} className="text-muted-foreground" />
          <span>Hide Sidebar</span>
        </>
      )}
    </button>
  );
}
