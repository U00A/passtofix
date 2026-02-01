"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { useSidebarCollapse, SidebarToggleButton } from "@/components/layout/CollapsibleSidebar";
import CategoryBadge from "@/components/ui/CategoryBadge";
import { cn } from "@/lib/utils";
import { 
  Smartphone, 
  Laptop, 
  Home, 
  Gamepad2, 
  Zap, 
  Wrench, 
  Volume2, 
  MoreHorizontal,
  LayoutGrid
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  _count: { problems: number };
}

interface Tag {
  name: string;
  count?: number;
}

interface ProblemsSidebarProps {
  categories: Category[];
  tags: Tag[];
  totalCount: number;
  activeCategory?: string;
}

const getCategoryIcon = (slug: string) => {
  switch (slug) {
    case "mobile-devices": return <Smartphone size={16} />;
    case "computers": return <Laptop size={16} />;
    case "home-appliances": return <Home size={16} />;
    case "entertainment": return <Gamepad2 size={16} />;
    case "power-charging": return <Zap size={16} />;
    case "tools": return <Wrench size={16} />;
    case "audio": return <Volume2 size={16} />;
    default: return <MoreHorizontal size={16} />;
  }
};

export function ProblemsSidebar({ 
  categories, 
  tags, 
  totalCount, 
  activeCategory 
}: ProblemsSidebarProps) {
  return (
    <div className="p-5 space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 font-mono">Categories</h3>
        <div className="flex flex-col gap-1">
          <Link href="/problems" className="block mb-1 group/sidebar">
             <CategoryBadge 
                name="All Categories" 
                icon={<LayoutGrid size={16} />}
                count={totalCount} 
                variant="menu" 
                isActive={!activeCategory} 
                size="sm"
             />
          </Link>
          <div className="flex flex-col gap-1">
            {categories.map((category) => (
              <Link key={category.id} href={`/problems?category=${category.id}`} className="block group/sidebar">
                <CategoryBadge 
                  name={category.name} 
                  icon={getCategoryIcon(category.slug)} 
                  count={category._count.problems} 
                  variant="menu" 
                  isActive={activeCategory === category.id} 
                  size="sm"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Tags */}
      <div>
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 font-mono">Popular Tags</h3>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Link 
              key={tag.name} 
              href={`/problems?q=${tag.name}`}
              className="px-2 py-1 text-xs font-medium text-muted-foreground bg-muted/50 border border-border/50 rounded-full cursor-pointer transition-colors hover:border-primary/50 hover:text-foreground hover:bg-primary/5"
            >
              {tag.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ProblemsLayoutWrapperProps {
  sidebar: ReactNode;
  children: ReactNode;
}

export function ProblemsLayoutWrapper({ sidebar, children }: ProblemsLayoutWrapperProps) {
  const { isCollapsed } = useSidebarCollapse();

  return (
    <div className="w-full min-h-screen">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex gap-6 lg:gap-8">
          
          {/* Fixed Sidebar - Left */}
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
