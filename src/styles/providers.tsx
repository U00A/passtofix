"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { SocketProvider } from "@/providers/SocketProvider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { CollapsibleSidebarProvider } from "@/components/layout/CollapsibleSidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";

const queryClient = new QueryClient();

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <SocketProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <SidebarProvider animate={true}>
              <CollapsibleSidebarProvider>
                {children}
                <Toaster />
              </CollapsibleSidebarProvider>
            </SidebarProvider>
          </ThemeProvider>
        </SocketProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}
