import type { Metadata } from "next";
import { Inter, Tajawal, JetBrains_Mono, Roboto_Flex, Space_Grotesk } from "next/font/google";
// import "./globals.css"; // Imported in src/app/layout.tsx
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Providers from "./providers";
import { Analytics } from "@vercel/analytics/next";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { AlertTriangle } from "lucide-react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-tajawal" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
const robotoFlex = Roboto_Flex({ subsets: ["latin"], variable: "--font-roboto-flex" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "SGMHA - Fix. Trade. Connect. | Algeria's Premier Electronics Repair Platform",
  description: "Join Algeria's largest community of technicians. Repair devices, find rare parts, and grow your business with trusted experts across all 58 wilayas.",
  keywords: ["electronics repair", "Algeria", "technician", "parts marketplace", "wilaya", "Algiers", "repair community"],
  openGraph: {
    title: "SGMHA - Algeria's Premier Electronics Repair Platform",
    description: "Fix. Trade. Connect. Join the largest community of technicians in Algeria.",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
  },
};

import MobileNav from "@/components/layout/MobileNav";
import GlobalMobileDrawer from "@/components/layout/GlobalMobileDrawer";
import ConditionalSidebarTrigger from "@/components/layout/ConditionalSidebarTrigger";
import MainContentWrapper from "@/components/layout/MainContentWrapper";

import { getUnreadNotificationCount } from "@/lib/actions/notifications";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [unreadCount, settings, session] = await Promise.all([
    getUnreadNotificationCount().catch(() => 0),
    prisma.systemSettings.findUnique({ where: { id: 'singleton' } }).catch(() => null),
    auth().catch(() => null),
  ]);
  const isMaintenance = settings?.maintenanceMode && !(session?.user?.role === 'ADMIN');

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${tajawal.variable} ${jetbrains.variable} ${robotoFlex.variable} ${spaceGrotesk.variable} font-sans relative`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <ConditionalSidebarTrigger />
            {settings?.maintenanceMode && (
              <div className="bg-amber-500 text-amber-950 text-xs py-1 px-4 text-center font-bold flex items-center justify-center gap-2">
                <AlertTriangle className="h-3 w-3" />
                SYSTEM UNDER MAINTENANCE - SOME FEATURES MAY BE LIMITED
              </div>
            )}
            <Header unreadCount={unreadCount} />
            <GlobalMobileDrawer />
            <MainContentWrapper>
              {isMaintenance ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[60vh]">
                  <AlertTriangle className="h-16 w-16 text-amber-500 mb-6" />
                  <h1 className="text-4xl font-bold mb-4">Under Maintenance</h1>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    SGMHA is currently undergoing scheduled maintenance to improve our services. 
                    We'll be back shortly!
                  </p>
                </div>
              ) : children}
            </MainContentWrapper>
            <Footer />
            <MobileNav />
            <Analytics />
          </div>
        </Providers>
      </body>
    </html>
  );
}
