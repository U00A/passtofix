"use client";

import { getHomeStats, getRecentTestimonials } from "@/lib/actions/home";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  CheckCircle, 
  Wrench, 
  Users, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Search,
  MessageSquare,
  Package
} from "lucide-react";
import DarkVeil from "@/components/ui/DarkVeil";
import { Input } from "@/components/ui/input";
import AnimatedNumbers from "@/components/ui/AnimatedNumbers";
import Image from "next/image";

// --- Types ---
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

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [stats, setStats] = useState<Stats>({ userCount: 0, solvedCount: 0, itemsCount: 0 });
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const s = await getHomeStats();
        const t = await getRecentTestimonials();
        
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
      } catch (err) {
        console.error("Failed to fetch home data", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-background text-foreground transition-colors duration-300">
      
      {/* --- DARK VEIL BACKGROUND (Preserved from original) --- */}
      <div className="fixed inset-0 z-0 pointer-events-auto opacity-30 dark:opacity-100 transition-opacity duration-500" style={{ width: '100vw', height: '100vh' }}>
        <DarkVeil
          hueShift={0}
          noiseIntensity={0}
          scanlineIntensity={0}
          speed={0.5}
          scanlineFrequency={0}
          warpAmount={0}
          className="pointer-events-auto"
        />
      </div>

      <div className="relative z-10 w-full flex flex-col">
        
        {/* ==================== HERO SECTION ==================== */}
        <section className="min-h-screen flex flex-col items-center justify-center relative px-4 pt-20">
          {/* Subtle glow effect behind text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-zinc-500/10 dark:bg-white/5 blur-[100px] rounded-full pointer-events-none -z-10" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-5xl mx-auto flex flex-col items-center"
          >
            {/* Monochrome Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-white/10 mb-8 shadow-sm"
            >
              <span className="w-2 h-2 bg-zinc-500 dark:bg-zinc-400 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Now serving all 58 Wilayas</span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-500 mb-6 tracking-tight drop-shadow-sm leading-tight">
              Fix. Trade.<br />Connect.
            </h1>

            {/* Subheadline */}
            <p className="text-zinc-700 dark:text-zinc-300 max-w-2xl mx-auto mb-12 text-lg md:text-xl leading-relaxed font-medium drop-shadow-sm">
              Algeria&apos;s premier platform for electronics repair. Get help from certified experts, find rare parts, grow your repair business.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
              <Button asChild size="lg" className="rounded-full h-14 px-10 text-lg bg-zinc-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-zinc-200 border-0 shadow-xl transition-all transform hover:-translate-y-1">
                <Link href="/register">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="rounded-full h-14 px-10 text-lg border-zinc-300 dark:border-white/10 bg-white/80 dark:bg-zinc-900/30 backdrop-blur-md text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/5 transition-all shadow-md">
                <Link href="#how-it-works">
                  See How It Works
                </Link>
              </Button>
            </div>

            {/* Search Bar - Monochrome Styling */}
            <div className="w-full max-w-2xl mb-20 px-4">
              <div className="relative group">
                <Input 
                  type="text" 
                  placeholder="Search problems, parts, or experts..."
                  className="w-full h-14 pl-12 pr-4 rounded-full border border-zinc-300 dark:border-white/10 bg-white/80 dark:bg-zinc-900/40 backdrop-blur-md text-lg focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all shadow-lg"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
              </div>
            </div>

            {/* Stats Row - Real Data Integration */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 max-w-4xl mx-auto border-t border-zinc-200 dark:border-white/10 pt-12 w-full"
            >
              <motion.div variants={fadeInUp} className="text-center">
                <div className="text-4xl font-black text-zinc-900 dark:text-white mb-1">
                  <AnimatedNumbers value={stats.userCount} />+
                </div>
                <div className="text-xs text-zinc-500 uppercase tracking-[0.2em] font-semibold">Active Users</div>
              </motion.div>
              <motion.div variants={fadeInUp} className="text-center md:border-l border-zinc-200 dark:border-white/10">
                <div className="text-4xl font-black text-zinc-900 dark:text-white mb-1">
                  <AnimatedNumbers value={stats.solvedCount} />+
                </div>
                <div className="text-xs text-zinc-500 uppercase tracking-[0.2em] font-semibold">Problems Solved</div>
              </motion.div>
              <motion.div variants={fadeInUp} className="text-center md:border-l border-zinc-200 dark:border-white/10">
                <div className="text-4xl font-black text-zinc-900 dark:text-white mb-1">58</div>
                <div className="text-xs text-zinc-500 uppercase tracking-[0.2em] font-semibold">Wilayas Covered</div>
              </motion.div>
              <motion.div variants={fadeInUp} className="text-center md:border-l border-zinc-200 dark:border-white/10">
                <div className="text-4xl font-black text-zinc-900 dark:text-white mb-1">
                  <AnimatedNumbers value={stats.itemsCount} />+
                </div>
                <div className="text-xs text-zinc-500 uppercase tracking-[0.2em] font-semibold">Parts Listed</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* ==================== HOW IT WORKS ==================== */}
        <section id="how-it-works" className="py-32 px-4 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-24"
            >
              <span className="inline-block px-4 py-1.5 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400 mb-4">The Protocol</span>
              <h2 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white mb-6">How It Works</h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">A seamless workflow for technical excellence and hardware sourcing.</p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 gap-16 lg:gap-32 mb-16">
              {/* Problem Solving Flow - Monochrome Icons */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-10 flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-2xl flex items-center justify-center shadow-lg">
                    <Wrench className="h-6 w-6" />
                  </div>
                  Solve Technical Issues
                </h3>
                <div className="space-y-10 pl-2">
                  {[
                    { title: "Post Your Case", desc: "Submit diagrams and photos of the hardware fault." },
                    { title: "AI/Expert Analysis", desc: "Receive verified solutions from specialized technicians." },
                    { title: "Successful Repair", desc: "Implement the fix and verify system integrity." }
                  ].map((step, idx) => (
                    <div key={idx} className="flex gap-6 relative">
                      <div className="flex-shrink-0 w-10 h-10 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-white/5 rounded-xl flex items-center justify-center shadow-sm">
                        <span className="text-sm font-black text-zinc-800 dark:text-zinc-200">{idx + 1}</span>
                      </div>
                      <div className="pt-1">
                        <h4 className="font-bold text-zinc-900 dark:text-white mb-1">{step.title}</h4>
                        <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              
              {/* Marketplace Flow */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-10 flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-white/10 text-zinc-900 dark:text-white rounded-2xl flex items-center justify-center shadow-md">
                    <Package className="h-6 w-6" />
                  </div>
                  Sourcing & Trade
                </h3>
                <div className="space-y-10 pl-2">
                   {[
                    { title: "Catalog Search", desc: "Locate hard-to-find chips, screens, and components." },
                    { title: "Direct Contact", desc: "Negotiate directly with verified sellers in your Wilaya." },
                    { title: "Secure Handover", desc: "Complete transactions with confidence through local pickup." }
                  ].map((step, idx) => (
                    <div key={idx} className="flex gap-6 relative">
                      <div className="flex-shrink-0 w-10 h-10 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-white/5 rounded-xl flex items-center justify-center shadow-sm">
                        <span className="text-sm font-black text-zinc-800 dark:text-zinc-200">{idx + 1}</span>
                      </div>
                      <div className="pt-1">
                        <h4 className="font-bold text-zinc-900 dark:text-white mb-1">{step.title}</h4>
                        <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ==================== PROBLEM FORUM PREVIEW ==================== */}
        <section className="py-32 px-4 bg-zinc-50/50 dark:bg-black/20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className="inline-block px-3 py-1 bg-zinc-900 dark:bg-white text-white dark:text-black rounded text-[10px] font-black uppercase tracking-[0.3em] mb-4">Forum</span>
                <h2 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white">Active Feed</h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <Button asChild variant="outline" className="rounded-full border-zinc-300 dark:border-white/10 dark:bg-white/5">
                  <Link href="/problems" className="inline-flex items-center gap-2 font-bold px-6">
                    Enter Platform <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
            
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-8"
            >
              {[
                { type: "Laptop", brand: "Dell", title: "Intermittent power cycling on XPS 15", expert: "Ahmed K.", solutions: 12 },
                { type: "Phone", brand: "Samsung", title: "Touch responsiveness after screen change", expert: "Karim M.", solutions: 8 },
                { type: "Console", brand: "Sony", title: "PS5 HDMI port physical damage repair", expert: "Sofiane T.", solutions: 15 }
              ].map((prob, i) => (
                <motion.div key={i} variants={fadeInUp} className="bg-white/50 dark:bg-white/5 backdrop-blur-md border border-zinc-200 dark:border-white/10 rounded-2xl p-8 hover:border-zinc-400 dark:hover:border-white/30 transition-all cursor-pointer group shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 bg-zinc-900 dark:bg-zinc-200 text-white dark:text-zinc-900 rounded text-[10px] font-bold uppercase">{prob.type}</span>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{prob.brand}</span>
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 group-hover:underline underline-offset-4 decoration-zinc-400">
                    {prob.title}
                  </h3>
                  <div className="flex items-center justify-between pt-6 border-t border-zinc-200 dark:border-white/5 mt-auto">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-[10px] font-black shadow-inner">
                        {prob.expert.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">{prob.expert}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">
                      <MessageSquare className="h-3 w-3" /> {prob.solutions} Solutions
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ==================== EXPERT ADVANTAGE ==================== */}
        <section className="py-32 px-4 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-6">The Expert Advantage</h2>
                    <p className="text-lg text-zinc-500 max-w-2xl mx-auto font-medium">Why thousands of Algerian professionals trust PassToFix with their livelihood.</p>
                </motion.div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: Users, title: "Verified Network", desc: "Connect with the most elite technicians in the country." },
                        { icon: ShieldCheck, title: "Fraud Protection", desc: "No more fake parts. We verify every listing for quality." },
                        { icon: Zap, title: "Instant Support", desc: "Get technical answers in minutes, not days." },
                        { icon: Cpu, title: "Hard-to-find Inventory", desc: "Exclusive access to the largest component dump." }
                    ].map((feat, i) => (
                        <motion.div key={i} variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group p-10 bg-zinc-100/50 dark:bg-zinc-900/30 border border-zinc-200 dark:border-white/5 rounded-[2.5rem] hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all">
                            <div className="w-14 h-14 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-xl">
                                <feat.icon className="h-7 w-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">{feat.title}</h3>
                            <p className="text-sm text-zinc-500 leading-relaxed font-medium">{feat.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        {/* ==================== PRICING ==================== */}
        <section className="py-40 px-4 bg-zinc-900 dark:bg-black text-white rounded-[4rem] mx-4 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-24">
                    <span className="text-xs font-black tracking-[0.4em] uppercase text-zinc-500 mb-6 block">Tier Structure</span>
                    <h2 className="text-4xl md:text-7xl font-black mb-6">Scale Your Operations</h2>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-medium">Professional infrastructure for modern technical departments.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                    {[
                        { name: "Free", price: "0", features: ["Browse all Problems", "3 Active Listings", "Ask Unlimited Questions", "Basic Profile"] },
                        { name: "Pro", price: "1,999", popular: true, features: ["Verified Expert Badge", "Unlimited Listings", "Zero Selling Fees", "Priority Support"] },
                        { name: "Business", price: "4,999", features: ["Storefront Builder", "Advanced Inventory", "E-commerce Analytics", "Facility Management"] }
                    ].map((plan, i) => (
                        <motion.div 
                            key={i} 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-10 rounded-[3rem] border ${plan.popular ? 'bg-white text-black border-white' : 'bg-zinc-900/50 text-white border-white/10'} flex flex-col`}
                        >
                            <div className="mb-10">
                                <h3 className={`text-xl font-black mb-2 uppercase tracking-widest ${plan.popular ? 'text-black' : 'text-zinc-400'}`}>{plan.name}</h3>
                                <div className="flex items-end gap-1">
                                    <span className="text-5xl font-black">{plan.price} DA</span>
                                    <span className={`mb-1 text-sm font-bold ${plan.popular ? 'text-zinc-600' : 'text-zinc-500'}`}>/MO</span>
                                </div>
                            </div>
                            <ul className="space-y-5 mb-12 flex-grow">
                                {plan.features.map((f, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-sm font-bold opacity-80">
                                        <CheckCircle className={`h-4 w-4 ${plan.popular ? 'text-zinc-900' : 'text-zinc-400'}`} /> {f}
                                    </li>
                                ))}
                            </ul>
                            <Button asChild size="lg" className={`w-full h-14 rounded-2xl font-black shadow-xl ${plan.popular ? 'bg-black text-white hover:bg-zinc-800' : 'bg-white text-black hover:bg-zinc-200'}`}>
                                <Link href="/register">Initialize {plan.name}</Link>
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        {/* ==================== TESTIMONIALS ==================== */}
        {testimonials.length > 0 && (
            <section className="py-40 px-4">
                 <div className="max-w-7xl mx-auto text-center mb-24">
                    <h2 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-6 uppercase tracking-tighter italic">Trusted by <br /><span className="text-zinc-400">Professionals</span></h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {testimonials.slice(0, 3).map((item) => (
                        <div key={item.id} className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 p-10 rounded-[2.5rem] shadow-sm italic font-medium leading-relaxed group hover:scale-[1.02] transition-transform">
                            &quot;{item.content}&quot;
                            <div className="mt-8 flex items-center gap-4 not-italic">
                                <div className="w-12 h-12 relative bg-zinc-200 dark:bg-zinc-800 rounded-full flex items-center justify-center font-black overflow-hidden">
                                    {item.reviewer.image ? (
                                        <Image 
                                            src={item.reviewer.image} 
                                            alt={item.reviewer.name} 
                                            fill
                                            className="object-cover" 
                                        />
                                    ) : (
                                        item.reviewer.name[0]
                                    )}
                                </div>
                                <div>
                                    <div className="font-black text-sm">{item.reviewer.name}</div>
                                    <div className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest">{item.reviewer.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        )}

        {/* ==================== FINAL CTA ==================== */}
        <section className="py-40 px-4 relative overflow-hidden bg-white dark:bg-black transition-colors">
            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-6xl md:text-8xl lg:text-9xl font-black text-zinc-900 dark:text-white mb-10 tracking-tighter leading-[0.9]">
                        Ready to<br />Join?
                    </h2>
                    <p className="text-xl text-zinc-500 dark:text-zinc-400 mb-16 max-w-xl mx-auto font-bold uppercase tracking-[0.2em]">
                        Algeria&apos;s digital infrastructure for hardware repair.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Button asChild size="lg" className="rounded-full h-20 px-16 text-xl font-black bg-zinc-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-zinc-200 shadow-2xl transition-all hover:scale-105">
                            <Link href="/register">JOIN NOW</Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="rounded-full h-20 px-16 text-xl font-black border-zinc-300 dark:border-white/10 dark:bg-white/5 transition-all hover:scale-105">
                            <Link href="/login">LOG IN</Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
            
            <div className="absolute left-[-5%] bottom-[-5%] text-[20rem] font-black text-zinc-100 dark:text-zinc-900/10 pointer-events-none select-none z-0">
                PASS
            </div>
        </section>

      </div>
    </div>
  );
}
