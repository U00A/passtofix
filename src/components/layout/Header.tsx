'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { Search, X, User, LogOut, Settings, Package, Bell, MessageSquarePlus, Menu, ArrowRight, Store, Eye, CreditCard, Zap, BarChart3, ChevronDown, LucideIcon } from 'lucide-react';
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
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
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
    };
    handleRouteChange();
  }, [pathname]);

  const userRole = getUserRole(session?.user);
  
  const navLinks = [
    { href: "/feed", label: "TERMINAL" },
    { href: "/problems", label: "LOGOUT" },
    { href: "/marketplace", label: "VAULT" },
    { href: "/experts", label: "NODES" },
  ];

  if (userRole === UserRole.PRO || userRole === UserRole.BUSINESS || userRole === UserRole.ADMIN) {
     navLinks.push({ href: "/expert/dashboard", label: "HUB" });
  }

  return (
    <>
    <motion.header 
      variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -100, opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={cn(
        "fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none",
        pathname !== '/' && "hidden md:flex"
      )}
    >
      <div className="pointer-events-auto relative w-full max-w-6xl">
        <div className={cn(
            "flex h-14 items-center justify-between px-4 transition-all duration-300",
            "bg-black/80 backdrop-blur-md border border-[#ccff00]/30 shadow-[0_4px_30px_rgba(0,0,0,0.5)] rounded-none"
        )}>
            {/* Logo Section */}
            <div className="flex items-center gap-8">
                <Link href="/" className="flex items-center gap-3 group relative z-10">
                    <div className="relative h-8 w-8 overflow-hidden bg-black border border-[#ccff00]/50 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300">
                        <Image 
                            src="/images/logo.jpg" 
                            alt="SGMHA Logo" 
                            fill 
                            className="object-cover" 
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold font-mono text-sm tracking-widest leading-none text-white uppercase flex items-center gap-1">
                            SGMHA <span className="w-1.5 h-1.5 bg-[#ccff00] inline-block animate-pulse shadow-[0_0_5px_#ccff00]"></span>
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-2">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.href}
                            href={link.href} 
                            className={cn(
                                "relative px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest transition-colors duration-200",
                                pathname === link.href 
                                    ? "text-[#ccff00] border-b-2 border-[#ccff00]" 
                                    : "text-zinc-500 hover:text-white"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
                
                <div className="hidden sm:flex items-center gap-1">
                     <ThemeToggle />
                     <Button variant="ghost" size="icon" aria-label="Search" className="h-8 w-8 rounded-none text-zinc-500 hover:text-[#ccff00] hover:bg-[#ccff00]/10 border border-transparent hover:border-[#ccff00]/30 transition-colors">
                         <Search className="h-4 w-4" />
                     </Button>
                </div>

                {session?.user && (
                     <>
                        <div className="hidden md:block h-6 w-px bg-zinc-800 mx-1" />
                        
                        <Button variant="ghost" size="icon" className="relative h-8 w-8 rounded-none text-zinc-500 hover:text-[#ccff00] hover:bg-[#ccff00]/10 border border-transparent hover:border-[#ccff00]/30 transition-colors" asChild>
                           <Link href="/notifications">
                             <Bell className="h-4 w-4" />
                             {unreadCount > 0 && (
                               <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-red-500 rounded-none animate-pulse shadow-[0_0_5px_red]"></span>
                             )}
                           </Link>
                        </Button>
                     </>
                )}

                {!session?.user && (
                     <div className="hidden sm:flex items-center gap-3">
                        <div className="h-6 w-px bg-zinc-800 mx-1" />
                        <Link href="/login" className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
                            AUTH
                        </Link>
                     </div>
                )}

                <Button 
                    size="sm" 
                    className={cn(
                        "hidden sm:flex h-9 rounded-none px-4 text-xs font-mono font-bold uppercase tracking-widest transition-all shadow-none",
                        "bg-[#ccff00] text-black hover:bg-white"
                    )}
                    asChild
                >
                    <Link href={session?.user ? "/problems/new" : "/login"}>
                    <Terminal className="h-3.5 w-3.5 mr-2" />
                    <span>RUN DIAGNOSTIC</span>
                    </Link>
                </Button>

                {/* Mobile Menu Toggle */}
                <button 
                    className="md:hidden flex items-center justify-center h-9 w-9 border border-zinc-800 bg-zinc-950 text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>

                {/* User Menu Trigger */}
                {status === 'loading' ? (
                    <div className="h-8 w-8 border border-zinc-800 bg-zinc-900 animate-pulse" />
                ) : session?.user && (
                    <div className="relative ml-1" ref={userMenuRef}>
                        <button 
                            className={cn(
                                "relative flex items-center gap-2 pl-1 pr-2 py-1 border transition-all duration-200 group rounded-none",
                                isUserMenuOpen 
                                    ? "bg-zinc-900 border-[#ccff00]/50" 
                                    : "bg-black border-zinc-800 hover:border-zinc-600"
                            )}
                            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                        >
                            <Avatar className="h-6 w-6 border-none rounded-none">
                              <AvatarImage src={session.user.image || undefined} alt={session.user.name || "User"} />
                              <AvatarFallback className="text-[10px] bg-zinc-800 text-white font-mono rounded-none">{getInitials(session.user.name || "User")}</AvatarFallback>
                            </Avatar>
                            <span className="hidden lg:block text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest max-w-[100px] truncate">
                                {session.user.name?.split(' ')[0]}
                            </span>
                            <ChevronDown className={cn("h-3 w-3 text-zinc-600 transition-transform duration-200 group-hover:text-[#ccff00]", isUserMenuOpen && "rotate-180 text-[#ccff00]")} />
                        </button>

                        <AnimatePresence>
                            {isUserMenuOpen && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 5 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute right-0 top-12 w-64 border border-zinc-800 bg-black/95 backdrop-blur-xl shadow-2xl p-2 z-50 rounded-none"
                                >
                                    <div className="px-3 py-3 border-b border-zinc-900 mb-2 flex items-center gap-3">
                                        <Avatar className="h-8 w-8 rounded-none">
                                            <AvatarImage src={session.user.image || undefined} />
                                            <AvatarFallback className="rounded-none bg-zinc-800">{getInitials(session.user.name || "User")}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-mono font-bold text-white uppercase tracking-wider truncate">{session.user.name}</p>
                                            <p className="text-[10px] font-mono text-zinc-500 truncate">{session.user.email}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-0.5">
                                        <MenuItem href={`/profile/${session.user.id}`} icon={User} label="SYS.PROFILE" />
                                        <MenuItem href="/my-listings" icon={Package} label="VAULT.INV" />
                                        <MenuItem href="/dashboard/installments" icon={CreditCard} label="PAY.LEDGER" />
                                        <MenuItem href="/settings" icon={Settings} label="CONFIG" />
                                        
                                        {(userRole === UserRole.PRO || userRole === UserRole.BUSINESS || userRole === UserRole.ADMIN) && (
                                            <>
                                                <div className="h-px bg-zinc-900 my-2 mx-2" />
                                                <div className="px-3 py-1 text-[10px] font-mono font-bold text-[#ccff00]/50 uppercase tracking-widest">Admin Tier</div>
                                                <MenuItem 
                                                    href="/expert/dashboard" 
                                                    icon={Zap} 
                                                    label="OPERATIONS_HUB" 
                                                    className="text-[#ccff00] hover:bg-[#ccff00]/10 hover:text-[#ccff00] border border-transparent hover:border-[#ccff00]/30"
                                                />
                                            </>
                                        )}
                                        
                                        {userRole === UserRole.ADMIN && (
                                            <>
                                                <div className="h-px bg-zinc-900 my-2 mx-2" />
                                                <MenuItem 
                                                    href="/admin" 
                                                    icon={BarChart3} 
                                                    label="SYS.ROOT" 
                                                    className="text-red-500 hover:bg-red-500/10 hover:text-red-500"
                                                />
                                            </>
                                        )}
                                    </div>

                                    <div className="h-px bg-zinc-900 my-2" />
                                    
                                    <button 
                                        className="flex w-full items-center gap-2 rounded-none px-3 py-2 text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                                        onClick={() => signOut({ callbackUrl: '/' })}
                                    >
                                        <LogOut className="h-3.5 w-3.5" />
                                        TERMINATE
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
                className="fixed top-20 left-4 right-4 z-40 border border-[#ccff00]/30 bg-black/95 backdrop-blur-xl shadow-2xl p-4 overflow-hidden rounded-none"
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
                                className="flex items-center justify-between p-3 border border-transparent hover:border-zinc-800 bg-zinc-950/50 hover:bg-zinc-900 transition-colors group"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <span className={cn("text-xs font-mono font-bold uppercase tracking-widest", pathname === link.href ? "text-[#ccff00]" : "text-zinc-400")}>
                                    {link.label}
                                </span>
                                <ArrowRight className="h-4 w-4 text-zinc-700 group-hover:text-[#ccff00] transition-colors" />
                            </Link>
                        </motion.div>
                    ))}

                    <div className="h-px bg-zinc-900 my-4" />

                    <div className="grid grid-cols-2 gap-2">
                         <div className="p-3 bg-zinc-900 border border-zinc-800 flex justify-center">
                            <ThemeToggle />
                         </div>
                         {!session?.user && (
                            <Link href="/login" className="flex items-center justify-center p-3 bg-zinc-800 border-zinc-700 text-white font-mono text-xs font-bold tracking-widest uppercase">
                                AUTH
                            </Link>
                         )}
                         {session?.user && (
                             <Link href="/problems/new" className="flex items-center justify-center p-3 bg-[#ccff00] text-black font-mono text-[10px] font-bold tracking-widest uppercase" onClick={() => setIsMobileMenuOpen(false)}>
                                <Terminal className="mr-2 h-4 w-4" /> INITIATE TICKET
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
                "flex items-center gap-2.5 rounded-none px-3 py-2 text-xs font-mono font-medium tracking-widest uppercase text-zinc-400 hover:bg-zinc-900 hover:text-white transition-all border border-transparent",
                className
            )}
        >
            <Icon className="h-3.5 w-3.5 opacity-70" />
            {label}
        </Link>
    );
}
