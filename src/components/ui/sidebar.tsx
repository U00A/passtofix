"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React, { useState, createContext, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronLeft } from "lucide-react";

interface Links {
  label: string;
  href: string;
  icon: React.JSX.Element | React.ReactNode;
}

interface SidebarContextProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}

const SidebarContext = createContext<SidebarContextProps | undefined>(
  undefined
);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};

export const SidebarProvider = ({
  children,
  open: openProp,
  setOpen: setOpenProp,
  animate = true,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  const [openState, setOpenState] = useState(true);

  const open = openProp !== undefined ? openProp : openState;
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState;

  return (
    <SidebarContext.Provider value={{ open, setOpen, animate }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const Sidebar = ({
  children,
  open,
  setOpen,
  animate,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  return (
    <SidebarProvider open={open} setOpen={setOpen} animate={animate}>
      {children}
    </SidebarProvider>
  );
};

export const SidebarBody = (props: React.HTMLAttributes<HTMLDivElement>) => {
  // Filter out HTML drag handlers that conflict with Framer Motion
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { onDrag, onDragStart, onDragEnd, ...filteredProps } = props as Record<string, unknown>;
  
  return (
    <>
      <DesktopSidebar {...filteredProps} />
      <MobileSidebar {...filteredProps} />
    </>
  );
};

export const DesktopSidebar = ({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof motion.div>, 'children'> & {
  children?: React.ReactNode;
}) => {
  const { open, animate } = useSidebar();
  return (
    <>
      <motion.div
        className={cn(
          "h-[calc(100vh-8rem)] my-16 ml-4 hidden md:flex md:flex-col bg-white/80 dark:bg-black/40 backdrop-blur-2xl border border-zinc-200 dark:border-white/10 rounded-3xl flex-shrink-0 relative overflow-hidden shadow-2xl",
          className
        )}
        animate={{
          width: animate ? (open ? "280px" : "0px") : "280px",
          opacity: animate ? (open ? 1 : 0) : 1,
          x: animate ? (open ? 0 : -20) : 0,
          scale: animate ? (open ? 1 : 0.95) : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20
        }}
        {...props}
      >
        {children}
      </motion.div>
    </>
  );
};

export const MobileSidebar = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  const { open, setOpen } = useSidebar();
  return (
    <>
      <motion.div
        className={cn(
          "h-10 px-4 py-4 flex flex-row md:hidden items-center justify-between bg-white/5 dark:bg-black/20 backdrop-blur-xl border-b border-white/10 w-full"
        )}
      >
        <div className="flex justify-end z-20 w-full">
          <Menu
            className="text-neutral-800 dark:text-neutral-200 cursor-pointer"
            onClick={() => setOpen(!open)}
          />
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className={cn(
                "fixed h-full w-full inset-0 bg-white dark:bg-black/90 backdrop-blur-3xl p-10 z-[100] flex flex-col justify-between",
                className
              )}
            >
              <div
                className="absolute right-10 top-10 z-50 text-neutral-800 dark:text-neutral-200 cursor-pointer"
                onClick={() => setOpen(!open)}
              >
                <X />
              </div>
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export const SidebarLink = ({
  link,
  className,
}: {
  link: Links;
  className?: string;
}) => {
  const { open } = useSidebar();
  return (
      <Link
        href={link.href}
        className={cn(
          "flex items-center justify-start gap-3 group/sidebar py-2.5 px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-all duration-200",
          className
        )}
      >
        <div className="flex-shrink-0 text-zinc-700 dark:text-zinc-400 group-hover/sidebar:text-black dark:group-hover/sidebar:text-white transition-colors">
          {link.icon}
        </div>

      <AnimatePresence>
        {open && (
           <motion.span
             initial={{ opacity: 0, x: -10 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -10 }}
             transition={{ duration: 0.2 }}
              className="text-zinc-800 dark:text-zinc-300 group-hover/sidebar:text-black dark:group-hover/sidebar:text-white text-sm font-bold whitespace-pre inline-block !p-0 !m-0"
            >
             {link.label}
           </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );
};

export const SidebarTrigger = ({ className }: { className?: string }) => {
  const { open, setOpen } = useSidebar();
  return (
    <button
      onClick={() => setOpen(!open)}
      className={cn(
        "fixed top-6 left-6 z-[99999] h-12 w-12 rounded-2xl flex items-center justify-center transition-all bg-white dark:bg-zinc-900 backdrop-blur-3xl border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 hover:scale-110 active:scale-95 shadow-2xl",
        className
      )}
      aria-label="Toggle Sidebar"
    >
      <motion.div
        animate={{ rotate: open ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {open ? <ChevronLeft size={20} /> : <Menu size={20} />}
      </motion.div>
    </button>
  );
};
