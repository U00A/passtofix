"use client";

import React, { useState, useEffect } from "react";
import { getHomeStats, getRecentTestimonials, getFeaturedMarketplaceItems } from "@/lib/actions/home";

// Landing page components
import { SilkBackground } from "@/landing/components/SilkBackground";
import { HeroSection } from "@/landing/sections/HeroSection";
import { StatsBarSection } from "@/landing/sections/StatsBarSection";
import { ValuePropSection } from "@/landing/sections/ValuePropSection";
import { HowItWorksSection } from "@/landing/sections/HowItWorksSection";
import { ForumPreviewSection } from "@/landing/sections/ForumPreviewSection";
import { MarketplaceSection } from "@/landing/sections/MarketplaceSection";
import { ExpertSpotlightSection } from "@/landing/sections/ExpertSpotlightSection";
import { PricingSection } from "@/landing/sections/PricingSection";
import { TestimonialsSection } from "@/landing/sections/TestimonialsSection";
import { CTASection } from "@/landing/sections/CTASection";

// Types
interface Stats {
  userCount: number;
  solvedCount: number;
  itemsCount: number;
}

interface Testimonial {
  id: string;
  content: string;
  reviewer: {
    name: string;
    role: string;
    image: string | null;
  };
}

interface FeaturedItem {
  id: string;
  title: string;
  price: number | null;
  images: { url: string }[];
  seller: { name: string | null; image: string | null } | null;
}

export default function Home() {
  const [stats, setStats] = useState<Stats | undefined>(undefined);
  const [testimonials, setTestimonials] = useState<Testimonial[] | undefined>(undefined);
  const [featuredItems, setFeaturedItems] = useState<FeaturedItem[] | undefined>(undefined);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const s = await getHomeStats();
        const t = await getRecentTestimonials();
        const f = await getFeaturedMarketplaceItems();
        
        setStats(s);
        
        setTestimonials(t.map((item) => ({
            id: item.id,
            content: item.content || "",
            reviewer: {
              name: item.reviewer.name || "Anonymous",
              role: (item.reviewer.role as string) || "Member",
              image: item.reviewer.image,
            },
        })));
        
        setFeaturedItems(f.map(item => ({
            id: item.id,
            title: item.title,
            price: (item as any).price || 0,
            images: item.images,
            seller: item.seller
        })));

      } catch (err) {
        console.error("Failed to fetch home data", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden text-[#0F1419] dark:text-white transition-colors duration-300 font-sans">
      <SilkBackground />
      
      <main className="relative z-10 pt-10 pb-20">
        <HeroSection />
        <StatsBarSection stats={stats} />
        <ValuePropSection />
        <HowItWorksSection />
        <ForumPreviewSection />
        <MarketplaceSection featuredItems={featuredItems} />
        <ExpertSpotlightSection />
        <PricingSection />
        <TestimonialsSection testimonials={testimonials} />
        <CTASection />
      </main>
    </div>
  );
}
