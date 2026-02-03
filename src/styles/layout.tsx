import type { Metadata } from "next";
import { Inter, Tajawal, JetBrains_Mono, Roboto_Flex } from "next/font/google";
// import "./globals.css"; // Imported in src/app/layout.tsx
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Providers from "./providers";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-tajawal" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
const robotoFlex = Roboto_Flex({ subsets: ["latin"], variable: "--font-roboto-flex" });

export const metadata: Metadata = {
  title: "PassToFix - Fix. Trade. Connect. | Algeria's Premier Electronics Repair Platform",
  description: "Join Algeria's largest community of technicians. Repair devices, find rare parts, and grow your business with trusted experts across all 58 wilayas.",
  keywords: ["electronics repair", "Algeria", "technician", "parts marketplace", "wilaya", "Algiers", "repair community"],
  openGraph: {
    title: "PassToFix - Algeria's Premier Electronics Repair Platform",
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
  const unreadCount = await getUnreadNotificationCount();

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${tajawal.variable} ${jetbrains.variable} ${robotoFlex.variable} font-sans relative`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <ConditionalSidebarTrigger />
            <Header unreadCount={unreadCount} />
            <GlobalMobileDrawer />
            <MainContentWrapper>{children}</MainContentWrapper>
            <Footer />
            <MobileNav />
            <Analytics />
          </div>
        </Providers>
      </body>
    </html>
  );
}
