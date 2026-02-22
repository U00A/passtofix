"use client";

import { getHomeStats, getRecentTestimonials, getFeaturedMarketplaceItems } from "@/lib/actions/home";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight,
  CheckCircle,
  Package, 
  MapPin, 
  Search, 
  Handshake, 
  MessageSquare,
  Zap,
  Cpu,
  ShieldAlert,
  Terminal,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedNumbers from "@/components/ui/AnimatedNumbers";
import Image from "next/image";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { ShaderBackground } from "@/components/ui/neural-network-hero";
import ProfileCard from "@/components/ui/profile-card";
import InfiniteMenu from "@/components/ui/infinite-menu";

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
  const [stats, setStats] = useState<Stats>({ userCount: 0, solvedCount: 0, itemsCount: 0 });
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [featuredItems, setFeaturedItems] = useState<FeaturedItem[]>([]);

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
    <div className="dark min-h-screen bg-[#09090b] text-zinc-300 font-sans selection:bg-[#ccff00] selection:text-black pb-0 mb-0">
      
      {/* GLOBAL BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 border-b border-zinc-900 border-dashed">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen scale-110 pointer-events-none">
          <ShaderBackground />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/20 to-[#09090b]" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-7xl mx-auto flex flex-col items-center">
          <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-3 py-1.5 rounded-none bg-black border border-[#ccff00]/30 mb-8"
          >
              <span className="w-1.5 h-1.5 bg-[#ccff00] animate-pulse"></span>
              <span className="text-xs font-mono font-bold text-[#ccff00] uppercase tracking-widest">Network Online: 58 Wilayas</span>
          </motion.div>
          
          <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
              className="text-6xl md:text-[8rem] lg:text-[10rem] font-black tracking-tighter mb-4 leading-[0.8] text-white"
          >
              FIX.<br className="md:hidden" /><span className="text-[#ccff00] md:mx-4">TRADE.</span><br className="md:hidden" />CONNECT.
          </motion.h1>
          
          <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 text-base md:text-xl font-mono text-zinc-400 max-w-2xl text-left border-l-2 border-[#ccff00] pl-6"
          >
              <span className="text-white font-sans">Algeria&apos;s digital infrastructure for hardware repair.</span><br/>
              Diagnostics, component sourcing, and expert networks.
          </motion.p>
          
          <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex flex-col sm:flex-row gap-6"
          >
              <Button asChild className="group rounded-none h-14 px-8 bg-[#ccff00] text-black font-mono font-bold hover:bg-white transition-colors relative overflow-hidden">
                  <Link href="/register">
                      INITIALIZE <Zap className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
              </Button>
              <Button asChild className="group rounded-none h-14 px-8 border border-zinc-700 bg-black text-white font-mono hover:bg-zinc-800 transition-colors">
                  <Link href="#how-it-works">
                      VIEW PROTOCOL <Terminal className="ml-2 w-4 h-4 opacity-50 group-hover:opacity-100" />
                  </Link>
              </Button>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="relative bg-black/50 border-b border-zinc-900 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y divide-zinc-900 lg:divide-y-0 lg:divide-x lg:divide-zinc-900">
              {[
                { label: "Active Nodes", val: stats.userCount, icon: Users },
                { label: "Tickets Resolved", val: stats.solvedCount, icon: Activity },
                { label: "Wilayas Mapped", val: 58, icon: MapPin },
                { label: "Hardware Listed", val: stats.itemsCount, icon: Cpu },
              ].map((stat, i) => (
                  <div key={i} className="p-8 group flex flex-col items-center justify-center relative hover:bg-zinc-900/50 transition-colors">
                      <div className="text-4xl md:text-5xl font-black text-white font-mono mb-2 flex items-center">
                          <AnimatedNumbers value={stat.val} /><span className="text-[#ccff00]">+</span>
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                          <stat.icon size={12}/> {stat.label}
                      </div>
                  </div>
              ))}
          </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
              <div className="mb-20 font-mono">
                  <span className="text-[#ccff00] text-xs font-bold uppercase tracking-widest block mb-4">{"// Architecture"}</span>
                  <h2 className="text-5xl font-black text-white uppercase tracking-tight font-sans">Operational Protocol</h2>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-16">
                  {/* Flow 1 */}
                  <div className="border border-zinc-800 bg-black p-8 group hover:border-zinc-700 transition-colors">
                      <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 border border-zinc-700 font-bold bg-[#111] flex items-center justify-center text-[#ccff00]">01</div>
                          <h3 className="text-xl font-bold text-white uppercase font-sans">Diagnostics</h3>
                      </div>
                      <div className="space-y-6">
                          {[
                              { title: "Log Syntax Error", desc: "Submit technical specs of failure." },
                              { title: "Expert Analysis", desc: "Network technicians provide schematics." },
                              { title: "System Restore", desc: "Execute repair based on verified data." }
                          ].map((step, i) => (
                              <div key={i} className="p-4 border border-zinc-900 bg-zinc-950 font-mono">
                                  <h4 className="text-sm font-bold text-white mb-1 uppercase">Step_{i+1}: {step.title}</h4>
                                  <p className="text-xs text-zinc-500">{step.desc}</p>
                              </div>
                          ))}
                      </div>
                  </div>

                  {/* Flow 2 */}
                  <div className="border border-zinc-800 bg-black p-8 group hover:border-zinc-700 transition-colors">
                      <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 border border-zinc-700 font-bold bg-[#111] flex items-center justify-center text-[#ccff00]">02</div>
                          <h3 className="text-xl font-bold text-white uppercase font-sans">Marketplace</h3>
                      </div>
                      <div className="space-y-6">
                          {[
                              { title: "Component Query", desc: "Scan database for replacement parts." },
                              { title: "Geo-Filter", desc: "Localize hardware within Wilaya." },
                              { title: "Execute Trade", desc: "Establish comms and secure asset." }
                          ].map((step, i) => (
                              <div key={i} className="p-4 border border-zinc-900 bg-zinc-950 font-mono">
                                  <h4 className="text-sm font-bold text-white mb-1 uppercase">Step_{i+1}: {step.title}</h4>
                                  <p className="text-xs text-zinc-500">{step.desc}</p>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* 4. ACTIVE TICKETS SECTION */}
      <section className="py-24 border-t border-zinc-900 border-dashed bg-gradient-to-b from-black to-[#09090b]">
          <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-zinc-800 pb-6">
                  <div>
                      <h2 className="text-3xl font-black text-white uppercase">Active Terminal<span className="text-[#ccff00]">_</span></h2>
                  </div>
                  <Link href="/feed" className="mt-6 md:mt-0 font-mono text-xs text-white uppercase flex items-center gap-2 hover:text-[#ccff00]">
                       Access Logs <ArrowRight size={14} />
                  </Link>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                  {/* Sample Problems */}
                  {[
                       { tag: "SYS.LAPTOP", title: "My laptop won't turn on after update", user: "Ahmed K.", votes: 24, comments: 8 },
                       { tag: "SYS.MOBILE", title: "Screen flickering after replacement", user: "Sarah M.", votes: 42, comments: 15 },
                       { tag: "SYS.CONSOLE", title: "HDMI port no signal - repair advice", user: "Karim B.", votes: 67, comments: 23 }
                  ].map((prob, i) => (
                      <div key={i} className="p-6 border border-zinc-800 bg-zinc-950 flex flex-col justify-between hover:border-zinc-500 transition-colors">
                          <div>
                              <span className="text-[10px] bg-[#ccff00]/10 text-[#ccff00] font-mono px-2 py-1 mb-4 inline-block">{prob.tag}</span>
                              <h3 className="text-lg font-bold text-white mb-4 line-clamp-2 leading-snug">{prob.title}</h3>
                          </div>
                          <div className="flex justify-between items-center pt-4 border-t border-zinc-900 font-mono text-xs text-zinc-500">
                              <span>USER:{prob.user.toUpperCase()}</span>
                              <div className="flex gap-3">
                                  <span className="flex items-center gap-1"><Zap size={12}/>{prob.votes}</span>
                                  <span className="flex items-center gap-1"><MessageSquare size={12}/>{prob.comments}</span>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* 5. EXPERT RECRUITMENT SECTION */}
      <section className="py-32 border-t border-zinc-900 border-dashed relative overflow-hidden bg-black">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ccff00]/10 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div>
                  <span className="font-mono text-xs text-[#ccff00] border border-[#ccff00]/20 bg-[#ccff00]/5 px-3 py-1 uppercase mb-8 inline-block">Professional Tier</span>
                  <h2 className="text-5xl font-black text-white uppercase leading-[0.9] mb-8">ELEVATE YOUR<br/>WORKSHOP.</h2>
                  <p className="font-mono text-sm text-zinc-400 mb-10 leading-relaxed max-w-lg">
                      Command higher rates, unlock secure schematics, and optimize your local supply chain. Apply for Tier-1 status.
                  </p>
                  <Button asChild className="rounded-none bg-white text-black font-bold uppercase tracking-widest hover:bg-zinc-200 px-8 py-6 h-auto">
                      <Link href="/expert/apply">Request Admin Access</Link>
                  </Button>
              </div>
              <div className="relative border border-zinc-800 bg-[#09090b] p-6">
                  <ProfileCard 
                      name="SYS.ADMIN.01" 
                      role="Micro-soldering Lead" 
                      email="admin@sgmha.dz" 
                      statusText="ONLINE_AND_READY" 
                      glowText="Authorized Entity" 
                      className="w-full grayscale filter"
                  />
              </div>
          </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="py-32 bg-[#ccff00] text-black text-center relative overflow-hidden border-t-4 border-black border-dashed">
          <div className="max-w-4xl mx-auto px-6 relative z-10">
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.85]">SYSTEM IS<br/>ONLINE.</h2>
              <Button asChild className="rounded-none bg-black text-white hover:bg-zinc-800 text-lg font-black uppercase tracking-widest px-12 py-8 h-auto">
                  <Link href="/register">Boot Sequence <ArrowRight className="ml-2 w-6 h-6" /></Link>
              </Button>
          </div>
      </section>

    </div>
  );
}
