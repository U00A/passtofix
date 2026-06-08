'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { Search, X, User, LogOut, Settings, Package, Bell, MessageSquarePlus, MessageSquare, Menu, ArrowRight, Store, Eye, CreditCard, Zap, BarChart3, ChevronDown, LucideIcon } from 'lucide-react';
import { getUserRole, UserRole } from '@/types/roles';
import { cn, getInitials } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

interface HeaderProps {
  unreadCount?: number;
}

export default function Header({ unreadCount = 0 }: HeaderProps) {
  const { data: session, status } = useSession();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const userMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Hide header on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (latest) => {
      const previous = scrollY.getPrevious() ?? 0;
      if (latest > previous && latest > 150) {
          setHidden(true);
      } else {
          setHidden(false);
      }
  });

  // Close menus when clicking outside
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    const handleRouteChange = () => {
       setIsMobileMenuOpen(false);
       setIsUserMenuOpen(false);
       setIsSearchOpen(false);
    };
    handleRouteChange();
  }, [pathname]);

  if (pathname.startsWith('/chat')) return null;

  // Get user role using helper function
  const userRole = getUserRole(session?.user);
  
  // Build navigation links based on role
  const navLinks = [
    { href: "/feed", label: "Smart Feed" },
    { href: "/problems", label: "Community" },
    { href: "/marketplace", label: "Marketplace" },
    { href: "/experts", label: "Experts" },
  ];

  // Add role-specific navigation items
  if (userRole === UserRole.PRO || userRole === UserRole.BUSINESS || userRole === UserRole.ADMIN) {
     navLinks.push({ href: "/expert/dashboard", label: "Hub" });
  }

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
        "fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none",
        pathname !== '/' && "hidden md:flex"
      )}
    >
      <div className="pointer-events-auto relative w-full max-w-5xl">
        <div className={cn(
            "flex h-16 items-center justify-between px-2 pl-6 pr-2 rounded-full transition-all duration-300",
            "bg-white dark:bg-black border border-zinc-200 dark:border-transparent shadow-lg dark:shadow-white/5"
        )}>
            {/* Logo Section */}
            <div className="flex items-center gap-8">
                <Link href="/" className="flex items-center gap-2.5 group relative z-10">
                    <div className="relative h-9 w-9 overflow-hidden rounded-xl bg-white dark:bg-black border border-zinc-200 dark:border-white/10 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                        <Image 
                            src="/images/logo.png" 
                            alt="SGMHA Logo" 
                            fill 
                            className="object-cover" 
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold text-sm tracking-tight leading-none text-zinc-900 dark:text-white">SGMHA</span>
                        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium leading-none mt-0.5">Algeria</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1 p-1">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.href}
                            href={link.href} 
                            className={cn(
                                "relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-200",
                                pathname === link.href 
                                    ? "text-zinc-900 dark:text-white" 
                                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                            )}
                        >
                            {pathname === link.href && (
                                <motion.div
                                    layoutId="navbar-indicator"
                                    className="absolute inset-0 bg-zinc-100 dark:bg-zinc-800 rounded-full"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    style={{ zIndex: -1 }}
                                />
                            )}
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
                
                <div className="hidden sm:flex items-center gap-1 mr-2 relative" ref={searchRef}>
                     <ThemeToggle />
                     <Button 
                       variant="ghost" 
                       size="icon" 
                       aria-label="Search" 
                       className="h-9 w-9 rounded-full text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
                       onClick={() => setIsSearchOpen(!isSearchOpen)}
                     >
                         <Search className="h-4 w-4" />
                     </Button>

                     <AnimatePresence>
                         {isSearchOpen && (
                             <motion.div 
                                 initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                 animate={{ opacity: 1, scale: 1, y: 0 }}
                                 exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                 transition={{ duration: 0.15 }}
                                 className="absolute right-0 top-12 w-64 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-black shadow-2xl p-2 z-50 overflow-hidden"
                             >
                                 <form onSubmit={(e) => {
                                     e.preventDefault();
                                     if(searchQuery.trim().length > 1) {
                                         window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
                                     }
                                 }} className="relative">
                                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                                     <input 
                                         type="text" 
                                         autoFocus
                                         placeholder="Search problems, items, users..."
                                         className="w-full bg-zinc-100 dark:bg-zinc-900 rounded-xl py-2 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-black transition-all"
                                         value={searchQuery}
                                         onChange={(e) => setSearchQuery(e.target.value)}
                                     />
                                 </form>
                             </motion.div>
                         )}
                     </AnimatePresence>
                </div>

                {session?.user && (
                     <>
                        <div className="hidden md:block h-6 w-px bg-zinc-200 dark:bg-white/10 mx-1" />
                        
                        <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-full text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors mr-1" asChild>
                           <Link href="/chat">
                             <MessageSquare className="h-4 w-4" />
                           </Link>
                        </Button>

                        <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-full text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors" asChild>
                           <Link href="/notifications">
                             <Bell className="h-4 w-4" />
                             {unreadCount > 0 && (
                               <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-black"></span>
                             )}
                           </Link>
                        </Button>
                     </>
                )}

                {!session?.user && (
                     <div className="hidden sm:flex items-center gap-2">
                        <div className="h-6 w-px bg-zinc-200 dark:bg-white/10 mx-1" />
                        <Link href="/login" className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors px-2">
                            Sign In
                        </Link>
                     </div>
                )}

                <Button 
                    size="sm" 
                    className={cn(
                        "hidden sm:flex h-10 gap-2 rounded-full px-5 text-xs font-bold shadow-lg shadow-zinc-500/20 dark:shadow-black/40 transition-all hover:scale-105 active:scale-95",
                        "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    )}
                    asChild
                >
                    <Link href={session?.user ? "/problems/new" : "/login"}>
                    <MessageSquarePlus className="h-3.5 w-3.5" />
                    <span>Ask Now</span>
                    </Link>
                </Button>

                {/* Mobile Menu Toggle */}
                <button 
                    className="md:hidden flex items-center justify-center h-10 w-10 rounded-full bg-zinc-100 dark:bg-white/10 text-zinc-900 dark:text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>

                {/* User Menu Trigger */}
                {status === 'loading' ? (
                    <div className="h-9 w-9 animate-pulse rounded-full bg-zinc-200 dark:bg-white/10" />
                ) : session?.user && (
                    <div className="relative ml-1" ref={userMenuRef}>
                        <button 
                            className={cn(
                                "relative flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-zinc-200 dark:border-white/10 transition-all duration-200 group",
                                isUserMenuOpen 
                                    ? "bg-zinc-100 dark:bg-white/10 ring-2 ring-zinc-200 dark:ring-white/5" 
                                    : "bg-zinc-50 dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 hover:border-zinc-300 dark:hover:border-white/20"
                            )}
                            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                        >
                            <Avatar className="h-8 w-8 border border-zinc-100 dark:border-black shadow-sm">
                              <AvatarImage src={session.user.image || undefined} alt={session.user.name || "User"} />
                              <AvatarFallback className="text-[10px] bg-primary/10 text-primary uppercase font-bold">{getInitials(session.user.name || "User")}</AvatarFallback>
                            </Avatar>
                            <span className="hidden lg:block text-xs font-bold text-zinc-700 dark:text-zinc-200 max-w-[100px] truncate">
                                {session.user.name?.split(' ')[0]}
                            </span>
                            <ChevronDown className={cn("h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400 transition-transform duration-200 group-hover:text-black dark:group-hover:text-white", isUserMenuOpen && "rotate-180")} />
                        </button>

                        <AnimatePresence>
                            {isUserMenuOpen && (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.95, y: 10, filter: "blur(10px)" }}
                                    animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, scale: 0.95, y: 10, filter: "blur(10px)" }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute right-0 top-14 w-64 rounded-2xl border border-zinc-200 dark:border-transparent bg-white dark:bg-black shadow-2xl p-2 z-50 overflow-hidden"
                                >
                                    <div className="px-3 py-3 bg-zinc-50 dark:bg-white/5 rounded-xl mb-2 flex items-center gap-3">
                                        <Avatar className="h-10 w-10 rounded-lg">
                                            <AvatarImage src={session.user.image || undefined} />
                                            <AvatarFallback className="rounded-lg">{getInitials(session.user.name || "User")}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">{session.user.name}</p>
                                            <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 truncate">{session.user.email}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-0.5">
                                        <MenuItem href={`/profile/${session.user.id}`} icon={User} label="My Profile" />
                                        <MenuItem href="/chat" icon={MessageSquare} label="Messages" />
                                        <MenuItem href="/my-listings" icon={Package} label="My Listings" />
                                        <MenuItem href="/dashboard/installments" icon={CreditCard} label="My Payments" />
                                        <MenuItem href="/settings" icon={Settings} label="Settings" />
                                        
                                        {/* Expert Menu Items */}
                                        {(userRole === UserRole.PRO || userRole === UserRole.BUSINESS || userRole === UserRole.ADMIN) && (
                                            <>
                                                <div className="h-px bg-zinc-100 dark:bg-white/5 my-2 mx-2" />
                                                <div className="px-3 py-1 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Expert Zone</div>
                                                <MenuItem 
                                                    href="/expert/dashboard" 
                                                    icon={Zap} 
                                                    label="Expert Dashboard" 
                                                    className="text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                                                />
                                            </>
                                        )}
                                        
                                        {/* Business Menu Items */}
                                        {(userRole === UserRole.BUSINESS || userRole === UserRole.ADMIN) && (
                                            <>
                                                <MenuItem 
                                                    href="/dashboard/business" 
                                                    icon={Store} 
                                                    label="Manage Shop" 
                                                    className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                                />
                                                <MenuItem 
                                                    href={`/shops/${session.user.username || session.user.id}`} 
                                                    icon={Eye} 
                                                    label="View Live Shop" 
                                                />
                                            </>
                                        )}
                                        
                                        {/* Admin Menu Items */}
                                        {userRole === UserRole.ADMIN && (
                                            <>
                                                <div className="h-px bg-zinc-100 dark:bg-white/5 my-2 mx-2" />
                                                <MenuItem 
                                                    href="/admin" 
                                                    icon={BarChart3} 
                                                    label="Admin Panel" 
                                                    className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                                                />
                                            </>
                                        )}
                                    </div>

                                    <div className="h-px bg-zinc-100 dark:bg-white/5 my-2" />
                                    
                                    <button 
                                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-zinc-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                                        onClick={() => signOut({ callbackUrl: '/' })}
                                    >
                                        <LogOut className="h-3.5 w-3.5" />
                                        Sign Out
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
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
                className="fixed top-24 left-4 right-4 z-40 rounded-3xl border border-zinc-200 dark:border-transparent bg-white dark:bg-black shadow-2xl p-4 overflow-hidden"
            >
                <nav className="flex flex-col gap-1">
                    {navLinks.map((link, i) => (
                        <motion.div
                            key={link.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <Link 
                                href={link.href} 
                                className="flex items-center justify-between p-3 rounded-2xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors group"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <span className={cn("text-sm font-medium", pathname === link.href ? "text-zinc-900 dark:text-white font-bold" : "text-zinc-500 dark:text-zinc-400")}>
                                    {link.label}
                                </span>
                                <ArrowRight className="h-4 w-4 text-zinc-300 group-hover:text-zinc-900 dark:text-zinc-600 dark:group-hover:text-white transition-colors" />
                            </Link>
                        </motion.div>
                    ))}

                    <div className="h-px bg-zinc-100 dark:bg-white/5 my-2" />

                    <div className="grid grid-cols-2 gap-2">
                         <div className="p-3 bg-zinc-50 dark:bg-white/5 rounded-2xl flex justify-center">
                            <ThemeToggle />
                         </div>
                         {!session?.user && (
                            <Link href="/login" className="flex items-center justify-center p-3 bg-zinc-900 dark:bg-white rounded-2xl text-white dark:text-black font-bold text-sm">
                                Login
                            </Link>
                         )}
                         {session?.user && (
                             <Link href="/problems/new" className="flex items-center justify-center p-3 bg-zinc-900 dark:bg-white rounded-2xl text-white dark:text-black font-bold text-sm" onClick={() => setIsMobileMenuOpen(false)}>
                                <MessageSquarePlus className="mr-2 h-4 w-4" /> Ask Question
                             </Link>
                         )}
                    </div>
                </nav>
            </motion.div>
        )}
    </AnimatePresence>
    </>
  );
}

function MenuItem({ href, icon: Icon, label, className }: { href: string; icon: LucideIcon; label: string; className?: string }) {
    return (
        <Link 
            href={href} 
            className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white transition-all",
                className
            )}
        >
            <Icon className="h-3.5 w-3.5 opacity-70" />
            {label}
        </Link>
    );
}
