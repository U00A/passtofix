'use client';

import { useSidebarCollapse } from "@/components/layout/CollapsibleSidebar";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, LayoutDashboard, Store, Users, LogOut, ChevronRight, Zap, Settings, MessageSquare, Bell, LucideIcon } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn, getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getUserRole, UserRole } from "@/types/roles";

import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function GlobalMobileDrawer() {
  const { isDrawerOpen, setDrawerOpen, sidebarContent } = useSidebarCollapse();
  const { data: session } = useSession();
  const pathname = usePathname();
  const userRole = getUserRole(session?.user);

  const navLinks = [
    { href: "/feed", label: "Smart Feed", icon: LayoutDashboard },
    { href: "/community", label: "Community", icon: Users },
    { href: "/marketplace", label: "Marketplace", icon: Store },
    { href: "/experts", label: "Experts", icon: Zap },
  ];

  const handleClose = () => setDrawerOpen(false);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] md:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-[85%] max-w-[320px] bg-white dark:bg-zinc-950 z-[110] md:hidden shadow-2xl flex flex-col"
          >
            {/* Header / User Info */}
            <div className="p-6 border-b border-zinc-100 dark:border-white/5 bg-zinc-50/50 dark:bg-white/5">
                <div className="flex items-center justify-between mb-6">
                    <span className="font-bold text-xl tracking-tighter">NAV<span className="text-primary">_</span>MENU</span>
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <button 
                            onClick={handleClose}
                            className="p-2 rounded-full bg-white dark:bg-white/10 shadow-sm border border-zinc-200 dark:border-white/10"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {session?.user ? (
                    <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 rounded-2xl border-2 border-white dark:border-zinc-900 shadow-md">
                            <AvatarImage src={session.user.image || undefined} />
                            <AvatarFallback className="rounded-2xl bg-primary text-primary-foreground font-bold">
                                {getInitials(session.user.name || "User")}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold truncate">{session.user.name}</p>
                            <p className="text-[10px] text-zinc-500 font-mono truncate">{session.user.email}</p>
                        </div>
                    </div>
                ) : (
                    <Link
                        href="/login"
                        onClick={handleClose}
                        className="flex items-center justify-center p-4 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-2xl font-bold text-sm"
                    >
                        Sign In to SGMHA
                    </Link>                )}
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-8 pb-10">
                {/* Main Navigation */}
                <div className="space-y-1">
                    <p className="px-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Explore</p>
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={handleClose}
                                className={cn(
                                    "flex items-center justify-between p-3 rounded-xl transition-all",
                                    isActive ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "hover:bg-zinc-100 dark:hover:bg-white/5 text-zinc-600 dark:text-zinc-400"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <Icon size={18} />
                                    <span className="text-sm font-bold">{link.label}</span>
                                </div>
                                <ChevronRight size={14} className={isActive ? "opacity-100" : "opacity-0"} />
                            </Link>
                        );
                    })}
                </div>

                {/* Sidebar Specific Content */}
                {sidebarContent && (
                    <div className="space-y-4">
                        <p className="px-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Page Shortcuts</p>
                        <div className="bg-zinc-50 dark:bg-white/5 rounded-2xl p-4">
                            {sidebarContent}
                        </div>
                    </div>
                )}

                {/* Account Section (if logged in) */}
                {session?.user && (
                    <div className="space-y-1">
                        <p className="px-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">My Account</p>
                        <DrawerMenuItem href={`/profile/${session.user.id}`} icon={User} label="Profile" onClick={handleClose} />
                        <DrawerMenuItem href="/chat" icon={MessageSquare} label="Messages" onClick={handleClose} />
                        <DrawerMenuItem href="/notifications" icon={Bell} label="Notifications" onClick={handleClose} />
                        <DrawerMenuItem href="/settings" icon={Settings} label="Settings" onClick={handleClose} />
                        
                        {/* Expertise / Business */}
                        {(userRole === UserRole.PRO || userRole === UserRole.BUSINESS || userRole === UserRole.ADMIN) && (
                            <>
                                <div className="h-px bg-zinc-100 dark:bg-white/5 my-3 mx-3" />
                                <DrawerMenuItem href="/expert/dashboard" icon={Zap} label="Expert Hub" onClick={handleClose} className="text-amber-500" />
                            </>
                        )}
                        
                        <div className="h-px bg-zinc-100 dark:bg-white/5 my-3 mx-3" />
                        <button 
                            onClick={() => signOut({ callbackUrl: '/' })}
                            className="flex w-full items-center gap-3 p-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all font-bold text-sm"
                        >
                            <LogOut size={18} />
                            Sign Out
                        </button>
                    </div>
                )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function DrawerMenuItem({ href, icon: Icon, label, onClick, className }: { href: string; icon: LucideIcon; label: string; onClick: () => void; className?: string }) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={cn(
                "flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 text-zinc-600 dark:text-zinc-400 transition-all",
                className
            )}
        >
            <Icon size={18} />
            <span className="text-sm font-bold">{label}</span>
        </Link>
    );
}
