'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X, MessageSquarePlus, Menu, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { cn } from '@/landing/lib/utils';
import { ThemeToggle } from '@/landing/components/ThemeToggle';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hidden, setHidden] = useState(false);
  const [activeLink, setActiveLink] = useState("#hero");
  const { scrollY } = useScroll();
  const searchRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
      const previous = scrollY.getPrevious() ?? 0;
      if (latest > previous && latest > 150) {
          setHidden(true);
      } else {
          setHidden(false);
      }
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { href: "#hero", label: "Home" },
    { href: "#feed", label: "Smart Feed" },
    { href: "#problems", label: "Community" },
    { href: "#marketplace", label: "Marketplace" },
    { href: "#experts", label: "Experts" },
  ];

  return (
    <>
    <motion.header 
      variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -100, opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={cn(
        "fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
      )}
    >
      <div className="pointer-events-auto relative w-full max-w-5xl">
        <div className={cn(
            "flex h-16 items-center justify-between px-2 pl-6 pr-2 rounded-full transition-all duration-300",
            "bg-white dark:bg-black border border-zinc-200 dark:border-white/10 shadow-lg dark:shadow-white/5"
        )}>
            {/* Logo Section */}
            <div className="flex items-center gap-8">
                <a href="#hero" className="flex items-center gap-2.5 group relative z-10">
                    <div className="relative h-9 w-9 overflow-hidden rounded-xl bg-white dark:bg-black border border-zinc-200 dark:border-white/10 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                        <div className="w-5 h-5 bg-gradient-to-br from-zinc-800 to-zinc-600 dark:from-white dark:to-zinc-300 rounded-sm" />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold text-sm tracking-tight leading-none text-zinc-900 dark:text-white">SGMHA</span>
                        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium leading-none mt-0.5">Algeria</span>
                    </div>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1 p-1">
                    {navLinks.map((link) => (
                        <a 
                            key={link.href}
                            href={link.href} 
                            className={cn(
                                "relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-200",
                                activeLink === link.href 
                                    ? "text-zinc-900 dark:text-white" 
                                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                            )}
                            onClick={() => setActiveLink(link.href)}
                        >
                            {activeLink === link.href && (
                                <motion.div
                                    layoutId="navbar-indicator"
                                    className="absolute inset-0 bg-zinc-100 dark:bg-zinc-800 rounded-full"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    style={{ zIndex: -1 }}
                                />
                            )}
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
                
                <div className="hidden sm:flex items-center gap-1 mr-2 relative" ref={searchRef}>
                     <ThemeToggle />
                     <button 
                       aria-label="Search" 
                       className="h-9 w-9 rounded-full text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
                       onClick={() => setIsSearchOpen(!isSearchOpen)}
                     >
                         <Search className="h-4 w-4" />
                     </button>

                     <AnimatePresence>
                         {isSearchOpen && (
                             <motion.div 
                                 initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                 animate={{ opacity: 1, scale: 1, y: 0 }}
                                 exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                 transition={{ duration: 0.15 }}
                                 className="absolute right-0 top-12 w-64 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-black shadow-2xl p-2 z-50 overflow-hidden"
                             >
                                 <form onSubmit={(e) => e.preventDefault()} className="relative">
                                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                                     <input 
                                         type="text" 
                                         autoFocus
                                         placeholder="Search problems, items, users..."
                                         className="w-full bg-zinc-100 dark:bg-zinc-900 rounded-xl py-2 pl-9 pr-4 text-sm outline-none transition-all"
                                         value={searchQuery}
                                         onChange={(e) => setSearchQuery(e.target.value)}
                                     />
                                 </form>
                             </motion.div>
                         )}
                     </AnimatePresence>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className="hidden sm:flex h-10 gap-2 rounded-full px-5 text-xs font-bold transition-all shadow-lg shadow-zinc-500/20 dark:shadow-black/40 bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                >
                    <MessageSquarePlus className="h-3.5 w-3.5" />
                    <span>Ask Now</span>
                </motion.button>

                {/* Mobile Menu Toggle */}
                <div className="flex sm:hidden items-center gap-1">
                    <ThemeToggle />
                    <button 
                        className="flex items-center justify-center h-10 w-10 rounded-full bg-zinc-100 dark:bg-white/10 text-zinc-900 dark:text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                    </button>
                </div>
            </div>
        </div>
      </div>
    </motion.header>

    {/* Mobile Menu Overlay */}
    <AnimatePresence>
        {isMobileMenuOpen && (
            <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="fixed top-24 left-4 right-4 z-40 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-black shadow-2xl p-4 overflow-hidden"
            >
                <nav className="flex flex-col gap-1">
                    {navLinks.map((link, i) => (
                        <motion.div
                            key={link.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <a 
                                href={link.href} 
                                className="flex items-center justify-between p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors group"
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    setActiveLink(link.href);
                                }}
                            >
                                <span className={cn("text-sm font-medium", activeLink === link.href ? "text-zinc-900 dark:text-white font-bold" : "text-zinc-500 dark:text-zinc-400")}>
                                    {link.label}
                                </span>
                                <ArrowRight className="h-4 w-4 text-zinc-300 group-hover:text-zinc-900 dark:text-zinc-600 dark:group-hover:text-white transition-colors" />
                            </a>
                        </motion.div>
                    ))}
                    
                    <div className="h-px bg-zinc-100 dark:bg-white/5 my-2" />
                    
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex w-full h-10 gap-2 rounded-full px-5 text-xs font-bold transition-all bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 items-center justify-center"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <MessageSquarePlus className="h-3.5 w-3.5" />
                        <span>Ask Now</span>
                    </motion.button>
                </nav>
            </motion.div>
        )}
    </AnimatePresence>
    </>
  );
}
