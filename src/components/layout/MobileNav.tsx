'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, Plus, MessageSquare, Menu, X, PenLine, Package, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSidebarCollapse } from '@/components/layout/CollapsibleSidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function MobileNav() {
  const pathname = usePathname();
  const { toggleDrawer } = useSidebarCollapse();
  const [isPostMenuOpen, setIsPostMenuOpen] = useState(false);

  // Hide on landing page, auth pages, and chat
  if (pathname === '/' || pathname.startsWith('/login') || pathname.startsWith('/register') || pathname.startsWith('/chat')) return null;

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/marketplace', icon: ShoppingBag, label: 'Market' },
    { isPost: true, icon: Plus, label: 'Post' },
    { href: '/chat', icon: MessageSquare, label: 'Messages' },
    { isMenu: true, icon: Menu, label: 'More' },
  ];

  const postOptions = [
    { 
      href: '/problems/new', 
      icon: PenLine, 
      label: 'Ask a Question',
      description: 'Get help from the community',
    },
    { 
      href: '/marketplace/new', 
      icon: Package, 
      label: 'Sell a Part',
      description: 'List an item on marketplace',
    },
  ];

  const handlePostClick = () => {
    setIsPostMenuOpen(!isPostMenuOpen);
  };

  const closePostMenu = () => {
    setIsPostMenuOpen(false);
  };

  return (
    <>
      {/* Post Menu Overlay */}
      <AnimatePresence>
        {isPostMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePostMenu}
              className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Post Options Panel */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 60, scale: 0.95 }}
              transition={{ type: "spring", damping: 28, stiffness: 350 }}
              className="md:hidden fixed bottom-28 left-4 right-4 z-50"
            >
              <div className="bg-card/95 backdrop-blur-xl rounded-2xl p-3 shadow-2xl border border-border/50 ring-1 ring-black/5">
                <div className="flex items-center justify-between px-3 py-2 mb-1">
                  <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Create New</h3>
                  <button 
                    onClick={closePostMenu}
                    className="p-1.5 rounded-full bg-muted/50 text-muted-foreground hover:bg-muted transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
                
                <div className="space-y-1">
                  {postOptions.map((option, index) => (
                    <motion.div
                      key={option.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <Link
                        href={option.href}
                        onClick={closePostMenu}
                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-primary/5 transition-all group"
                      >
                        <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                          <option.icon size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                            {option.label}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {option.description}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe">
        <div className="mx-3 mb-3">
          <div className="h-[68px] bg-background/80 backdrop-blur-2xl border border-border/30 rounded-2xl shadow-[0_-4px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_-4px_24px_rgba(0,0,0,0.3)] flex items-center justify-around px-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              
              // Post button (center, elevated)
              if ('isPost' in item && item.isPost) {
                return (
                  <button 
                    key="post-button"
                    onClick={handlePostClick}
                    className="relative -mt-5 group"
                  >
                    <motion.div 
                      animate={{ rotate: isPostMenuOpen ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className={cn(
                        "h-[52px] w-[52px] rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300",
                        isPostMenuOpen
                          ? "bg-destructive text-destructive-foreground shadow-destructive/25"
                          : "bg-primary text-primary-foreground shadow-primary/30 group-hover:shadow-primary/50 group-hover:scale-105 group-active:scale-95"
                      )}
                    >
                      <Icon className="h-6 w-6" strokeWidth={2.5} />
                    </motion.div>
                    <span className="sr-only">{item.label}</span>
                  </button>
                );
              }

              // Menu button
              if ('isMenu' in item && item.isMenu) {
                return (
                  <button
                    key="mobile-menu"
                    onClick={toggleDrawer}
                    className="flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all text-muted-foreground hover:text-foreground active:scale-95"
                  >
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.8} />
                    <span className="text-[10px] font-medium mt-0.5">{item.label}</span>
                  </button>
                );
              }

              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={cn(
                    "flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all active:scale-95 relative",
                    isActive 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <div className="relative">
                    <Icon className={cn("h-[22px] w-[22px] transition-transform", isActive && "scale-110")} strokeWidth={isActive ? 2.2 : 1.8} />
                    {isActive && (
                      <motion.div 
                        layoutId="mobile-nav-glow"
                        className="absolute -inset-2 bg-primary/15 rounded-xl blur-md -z-10"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </div>
                  <span className={cn(
                    "text-[10px] font-medium mt-0.5 transition-opacity",
                    isActive ? "opacity-100 font-semibold" : "opacity-60"
                  )}>
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div 
                      layoutId="mobile-nav-indicator"
                      className="absolute -top-0.5 w-5 h-[3px] bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
