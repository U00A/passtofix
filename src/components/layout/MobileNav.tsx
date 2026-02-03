'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, Plus, MessageSquare, Menu, X, PenLine, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSidebarCollapse } from '@/components/layout/CollapsibleSidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function MobileNav() {
  const pathname = usePathname();
  const { toggleDrawer } = useSidebarCollapse();
  const [isPostMenuOpen, setIsPostMenuOpen] = useState(false);

  // Hide on landing page
  if (pathname === '/') return null;

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/marketplace', icon: ShoppingBag, label: 'Market' },
    { isPost: true, icon: Plus, label: 'Post' },
    { href: '/notifications', icon: MessageSquare, label: 'Alerts' },
    { isMenu: true, icon: Menu, label: 'Menu' },
  ];

  const postOptions = [
    { 
      href: '/problems/new', 
      icon: PenLine, 
      label: 'Ask a Question',
      description: 'Get help from the community',
      color: 'bg-cyan-500'
    },
    { 
      href: '/marketplace/new', 
      icon: Package, 
      label: 'Sell a Part',
      description: 'List an item on marketplace',
      color: 'bg-violet-500'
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
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Post Options Panel */}
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="md:hidden fixed bottom-28 left-4 right-4 z-50"
            >
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-4 shadow-2xl border border-zinc-200 dark:border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Create New</h3>
                  <button 
                    onClick={closePostMenu}
                    className="p-2 rounded-full bg-zinc-100 dark:bg-white/10 text-zinc-500"
                  >
                    <X size={16} />
                  </button>
                </div>
                
                <div className="space-y-3">
                  {postOptions.map((option, index) => (
                    <motion.div
                      key={option.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={option.href}
                        onClick={closePostMenu}
                        className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 transition-all group"
                      >
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center text-white",
                          option.color
                        )}>
                          <option.icon size={22} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-zinc-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                            {option.label}
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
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
        <div className="mx-4 mb-4">
          <div className="h-[72px] bg-white/80 dark:bg-zinc-950/80 backdrop-blur-2xl border border-zinc-200/50 dark:border-white/10 rounded-[28px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex items-center justify-around px-3">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              
              // Post button (center, elevated)
              if ('isPost' in item && item.isPost) {
                return (
                  <button 
                    key="post-button"
                    onClick={handlePostClick}
                    className="relative -mt-6 group"
                  >
                    <motion.div 
                      animate={{ rotate: isPostMenuOpen ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={cn(
                        "h-14 w-14 rounded-2xl flex items-center justify-center shadow-xl transition-all",
                        "bg-gradient-to-br from-cyan-500 to-blue-600 text-white",
                        "group-hover:scale-110 group-active:scale-95",
                        isPostMenuOpen && "from-red-500 to-pink-600"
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
                    className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-all relative text-zinc-400 hover:text-zinc-900 dark:hover:text-white active:scale-95"
                  >
                    <div className="relative">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-semibold mt-1 opacity-70">{item.label}</span>
                  </button>
                );
              }

              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={cn(
                    "flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-all relative active:scale-95",
                    isActive 
                      ? "text-cyan-600 dark:text-cyan-400" 
                      : "text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  )}
                >
                  <div className="relative">
                    <Icon className={cn("h-5 w-5 transition-transform", isActive && "scale-110")} />
                    {isActive && (
                      <motion.div 
                        layoutId="mobile-nav-glow"
                        className="absolute -inset-2 bg-cyan-500/20 dark:bg-cyan-400/20 rounded-xl blur-md -z-10"
                      />
                    )}
                  </div>
                  <span className={cn(
                    "text-[10px] font-semibold mt-1",
                    isActive ? "opacity-100" : "opacity-70"
                  )}>
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div 
                      layoutId="mobile-nav-dot"
                      className="absolute -top-1 w-1.5 h-1.5 bg-cyan-500 rounded-full"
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
