"use client";

  import { getHomeStats, getRecentTestimonials, getFeaturedMarketplaceItems } from "@/lib/actions/home";
  import React, { useState, useEffect } from "react";
  import Link from "next/link";
  import { motion } from "framer-motion";
  // Lucide icons
  import { 
    Wrench, 
    ArrowRight, 
    CheckCircle, 
    Users, 
    ShieldCheck, 
    Zap, 
    Cpu, 
    Package, 
    MapPin, 
    Star, 
    PenTool, 
    Search, 
    Handshake, 
    Smartphone, 
    Laptop, 
    Check, 
    MessageSquare,
    PlayCircle
  } from "lucide-react";
  import { Button } from "@/components/ui/button";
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
  
  interface FeaturedItem {
    id: string;
    title: string;
    price: number | null; // Prisma might return null if not set, though usually it's required
    images: { url: string }[];
    seller: { name: string | null; image: string | null } | null;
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
    const [featuredItems, setFeaturedItems] = useState<FeaturedItem[]>([]);
    const [theme, setTheme] = useState<'light' | 'dark'>('light'); // Default to light if preferred, or check system
  
    // Theme toggle handler (optional, if you want local control, otherwise use a global provider)
    // For now, we'll assume global theme handling but can add local state if needed for specific toggles.
  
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
          
          // Map featured items to match our interface if necessary
          setFeaturedItems(f.map(item => ({
             id: item.id,
             title: item.title,
             price: (item as any).price || 0, // Ensure price exists if typings are loose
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
      <div className="relative w-full min-h-screen overflow-x-hidden bg-[#F8F9FA] dark:bg-[#0F1419] text-[#0F1419] dark:text-[#F8F9FA] transition-colors duration-300 font-sans">
        
        {/* ==================== HERO SECTION ==================== */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Animated Circuit Background (Implemented via CSS in globals.css) */}
            <div className="absolute inset-0 overflow-hidden z-0">
                {/* Horizontal Lines */}
                <div className="circuit-line top-[20%] w-[60%] [animation-delay:0s]"></div>
                <div className="circuit-line top-[40%] w-[40%] [animation-delay:5s]"></div>
                <div className="circuit-line top-[60%] w-[80%] [animation-delay:10s]"></div>
                <div className="circuit-line top-[80%] w-[50%] [animation-delay:15s]"></div>
                
                {/* Nodes */}
                <div className="circuit-node top-[20%] left-[30%]"></div>
                <div className="circuit-node top-[40%] left-[60%] [animation-delay:1s]"></div>
                <div className="circuit-node top-[60%] left-[20%] [animation-delay:2s]"></div>
                <div className="circuit-node top-[80%] left-[70%] [animation-delay:0.5s]"></div>
                
                {/* Floating Icons (Lucide) */}
                <div className="floating-shape top-[10%] left-[10%] text-6xl text-zinc-300 dark:text-zinc-700">
                    <Cpu size={60} />
                </div>
                <div className="floating-shape top-[70%] right-[15%] text-8xl text-zinc-300 dark:text-zinc-700 [animation-delay:2s]">
                    <Zap size={80} />
                </div>
                <div className="floating-shape bottom-[20%] left-[20%] text-5xl text-zinc-300 dark:text-zinc-700 [animation-delay:4s]">
                    <Wrench size={50} />
                </div>
            </div>
            
            {/* Glow Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zinc-500/5 dark:bg-white/5 blur-[100px] rounded-full pointer-events-none z-0" />
            
            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 mb-8 shadow-sm"
                >
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Now serving all 58 Wilayas</span>
                </motion.div>
                
                <motion.h1 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight mb-6 leading-none bg-clip-text text-transparent bg-gradient-to-br from-black to-zinc-600 dark:from-white dark:to-zinc-400"
                >
                    Fix. Trade.<br />Connect.
                </motion.h1>
                
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    Algeria&apos;s premier platform for electronics repair. <br className="hidden md:block" />
                    Get help from certified experts, buy verified parts, grow your repair business.
                </motion.p>
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <Button asChild className="group h-auto px-8 py-4 rounded-full text-lg font-bold bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                        <Link href="/register">
                             Get Started <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="h-auto px-8 py-4 rounded-full text-lg font-bold bg-white/80 dark:bg-zinc-900/50 backdrop-blur-sm border-zinc-300 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800 transition-all">
                        <Link href="#how-it-works">
                             <PlayCircle className="mr-2" /> See How It Works
                        </Link>
                    </Button>
                </motion.div>
            </div>
            
            {/* Wave Divider (SVG) */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px]">
                    <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" className="fill-[#F8F9FA] dark:fill-[#0F1419] opacity-25"></path>
                    <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" className="fill-[#F8F9FA] dark:fill-[#0F1419] opacity-50"></path>
                    <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="fill-[#F8F9FA] dark:fill-[#0F1419]"></path>
                </svg>
            </div>
        </section>
  
        {/* ==================== STATS BAR ==================== */}
        <section className="bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 py-12 relative z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-zinc-200 dark:divide-zinc-800">
                    <div className="text-center group px-4">
                        <div className="text-4xl md:text-5xl font-black text-black dark:text-white mb-2 group-hover:scale-110 transition-transform">
                            <AnimatedNumbers value={stats.userCount} />+
                        </div>
                        <div className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Active Users</div>
                    </div>
                    <div className="text-center group px-4">
                        <div className="text-4xl md:text-5xl font-black text-black dark:text-white mb-2 group-hover:scale-110 transition-transform">
                            <AnimatedNumbers value={stats.solvedCount} />+
                        </div>
                        <div className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Problems Solved</div>
                    </div>
                    <div className="text-center group px-4">
                        <div className="text-4xl md:text-5xl font-black text-black dark:text-white mb-2 group-hover:scale-110 transition-transform">
                            58
                        </div>
                        <div className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Wilayas Covered</div>
                    </div>
                    <div className="text-center group px-4">
                        <div className="text-4xl md:text-5xl font-black text-black dark:text-white mb-2 group-hover:scale-110 transition-transform">
                             <AnimatedNumbers value={stats.itemsCount} />+
                        </div>
                        <div className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Parts Listed</div>
                    </div>
                </div>
            </div>
        </section>
  
        {/* ==================== HOW IT WORKS ==================== */}
        <section id="how-it-works" className="py-24 gradient-mesh dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-sm font-semibold text-zinc-600 dark:text-zinc-300 mb-4">Simple Process</span>
                    <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-4">How It Works</h2>
                    <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">Get your devices fixed and find the parts you need in just a few steps</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-16 mb-16">
                    {/* Problem Solving Flow */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <h3 className="text-2xl font-bold text-black dark:text-white mb-8 flex items-center gap-3">
                            <span className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-lg flex items-center justify-center">
                                <Wrench size={20} />
                            </span>
                            Fix Your Problem
                        </h3>
                        <div className="space-y-6">
                            {[
                                { title: "1. Post Your Problem", desc: "Describe your device issue with photos and details", icon: <PenTool size={20} /> },
                                { title: "2. Community Answers", desc: "Certified experts from across Algeria respond", icon: <Users size={20} /> },
                                { title: "3. Get It Fixed", desc: "Follow the solution and repair your device", icon: <CheckCircle size={20} /> }
                            ].map((step, idx) => (
                                <div key={idx} className="flex gap-4 relative">
                                    <div className="flex-shrink-0 w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                                        {step.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-black dark:text-white mb-1">{step.title}</h4>
                                        <p className="text-zinc-600 dark:text-zinc-400 text-sm">{step.desc}</p>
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
                        <h3 className="text-2xl font-bold text-black dark:text-white mb-8 flex items-center gap-3">
                            <span className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-lg flex items-center justify-center">
                                <Package size={20} />
                            </span>
                            Buy & Sell Parts
                        </h3>
                        <div className="space-y-6">
                            {[
                                { title: "1. List or Browse", desc: "Post parts for sale or find what you need", icon: <Search size={20} /> },
                                { title: "2. Filter by Location", desc: "Find parts in your Wilaya for easy pickup", icon: <MapPin size={20} /> },
                                { title: "3. Trade Securely", desc: "Complete safe transactions with verified sellers", icon: <Handshake size={20} /> }
                            ].map((step, idx) => (
                                <div key={idx} className="flex gap-4 relative">
                                    <div className="flex-shrink-0 w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                                        {step.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-black dark:text-white mb-1">{step.title}</h4>
                                        <p className="text-zinc-600 dark:text-zinc-400 text-sm">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
                
                {/* Visual Flow Diagram */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden"
                >
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                        <div className="text-center p-4">
                            <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl text-zinc-700 dark:text-zinc-300">
                                <Smartphone size={32} />
                            </div>
                            <p className="font-semibold text-sm">Device Broken</p>
                        </div>
                        <div className="hidden md:flex justify-center">
                            <ArrowRight className="text-zinc-300 dark:text-zinc-600" size={32} />
                        </div>
                        <div className="text-center p-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl transform hover:scale-105 transition-transform">
                            <div className="w-16 h-16 bg-white/10 dark:bg-black/10 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl">
                                <Laptop size={32} />
                            </div>
                            <p className="font-semibold text-sm">PassToFix</p>
                        </div>
                        <div className="hidden md:flex justify-center">
                            <ArrowRight className="text-zinc-300 dark:text-zinc-600" size={32} />
                        </div>
                        <div className="text-center p-4">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl">
                                <Check className="text-green-600 dark:text-green-400" size={32} />
                            </div>
                            <p className="font-semibold text-sm">Problem Solved</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
  
        {/* ==================== PROBLEM FORUM PREVIEW ==================== */}
        <section className="py-24 bg-white dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
                    <div>
                        <span className="inline-block px-4 py-2 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded-full text-sm font-semibold mb-4">Community</span>
                        <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white">Recent Problems</h2>
                    </div>
                    <Link href="/feed" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-black dark:text-white font-semibold hover:gap-3 transition-all">
                        View All Problems <ArrowRight size={16} />
                    </Link>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                    {[
                         { type: "Laptop", brand: "Dell", color: "blue", title: "My laptop won't turn on after update", desc: "After installing the latest Windows update, my Dell XPS 13 won't boot...", user: "Ahmed K.", votes: 24, comments: 8 },
                         { type: "Phone", brand: "iPhone", color: "green", title: "Screen flickering after replacement", desc: "I replaced my iPhone 11 screen with a third-party display. Now it's flickering...", user: "Sarah M.", votes: 42, comments: 15 },
                         { type: "Console", brand: "PS5", color: "purple", title: "HDMI port no signal - repair advice", desc: "PS5 was working fine yesterday, now no HDMI output. Tried different cables...", user: "Karim B.", votes: 67, comments: 23 }
                    ].map((prob, i) => (
                        <div key={i} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 hover-lift cursor-pointer group">
                            <div className="flex items-center gap-2 mb-4">
                                <span className={`px-3 py-1 bg-${prob.color}-100 dark:bg-${prob.color}-900/30 text-${prob.color}-700 dark:text-${prob.color}-300 rounded-full text-xs font-semibold`}>{prob.type}</span>
                                <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-full text-xs font-semibold">{prob.brand}</span>
                            </div>
                            <h3 className="text-lg font-bold text-black dark:text-white mb-2 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors line-clamp-2">
                                {prob.title}
                            </h3>
                            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4 line-clamp-2">
                                {prob.desc}
                            </p>
                            <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center font-bold text-xs">{prob.user[0]}</div>
                                    <span className="text-sm text-zinc-600 dark:text-zinc-400">{prob.user}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-500">
                                    <span className="flex items-center gap-1">
                                        <ArrowRight className="rotate-270 text-orange-500" size={14} /> {prob.votes}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MessageSquare size={14} /> {prob.comments}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
  
        {/* ==================== MARKETPLACE PREVIEW ==================== --> */}
        <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
                    <div>
                        <span className="inline-block px-4 py-2 bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-300 rounded-full text-sm font-semibold mb-4">Marketplace</span>
                        <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white">Featured Parts</h2>
                    </div>
                    <Link href="/market" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-black dark:text-white font-semibold hover:gap-3 transition-all">
                        Browse Marketplace <ArrowRight size={16} />
                    </Link>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                    {featuredItems.length > 0 ? featuredItems.map((item) => (
                         <div key={item.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden hover-lift cursor-pointer group">
                            <div className="aspect-[4/3] relative overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                                {item.images[0]?.url ? (
                                    <Image 
                                        src={item.images[0].url} 
                                        alt={item.title} 
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-zinc-400">No Image</div>
                                )}
                                <div className="absolute bottom-3 left-3 bg-white dark:bg-zinc-800 px-3 py-1 rounded-lg shadow-md">
                                    <span className="font-bold text-black dark:text-white">{item.price ? `${item.price} DA` : 'N/A'}</span>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-black dark:text-white mb-1 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors line-clamp-1">{item.title}</h3>
                                <p className="text-sm text-zinc-500 mb-3">Professional Seller</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        {item.seller?.image ? (
                                             <Image src={item.seller.image} alt="Seller" width={24} height={24} className="rounded-full" />
                                        ) : (
                                            <div className="w-6 h-6 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                        )}
                                        <span className="text-xs text-zinc-600 dark:text-zinc-400">{item.seller?.name || "Seller"}</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1 text-xs text-green-600 font-medium">
                                        <ShieldCheck size={12} /> Verified
                                    </span>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="col-span-3 text-center py-12 text-zinc-500">
                            No active listings at the moment.
                        </div>
                    )}
                </div>
            </div>
        </section>
  
        {/* ==================== WHY PASSTOFIX ==================== */}
        <section className="py-24 gradient-mesh dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-semibold mb-4">Why Us</span>
                    <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-4">Why Choose PassToFix?</h2>
                    <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">What makes us different from just googling your problem</p>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: Users, title: "Community-Driven", desc: "Get answers from real Algerian technicians who understand local devices.", color: "violet" },
                        { icon: MapPin, title: "Parts Nearby", desc: "Find parts in your local area. No more waiting weeks for shipping.", color: "fuchsia" },
                        { icon: ShieldCheck, title: "Trusted Experts", desc: "All experts are verified with their credentials checked.", color: "cyan" },
                        { icon: Package, title: "All in One Place", desc: "Problems, parts, experts, and schematics in one platform.", color: "green" }
                    ].map((feat, i) => (
                        <div key={i} className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover-lift group">
                            <div className={`w-14 h-14 bg-${feat.color}-100 dark:bg-${feat.color}-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                <feat.icon className={`text-2xl text-${feat.color}-600 dark:text-${feat.color}-400`} size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-black dark:text-white mb-3">{feat.title}</h3>
                            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                                {feat.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
  
        {/* ==================== EXPERT / PRO SECTION ==================== */}
        <section className="py-24 bg-black text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-semibold text-white/80 mb-6 flex w-fit items-center gap-2">
                             <Star size={14} /> For Professionals
                        </span>
                        <h2 className="text-4xl md:text-6xl font-black mb-6">
                            Are you a repair<br />professional?
                        </h2>
                        <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
                            Join our network of certified experts and turn your skills into income. Build your reputation, get bookings, and access exclusive resources.
                        </p>
                        
                        <div className="space-y-4 mb-8">
                             {[
                                 { text: "Earn money with paid consultations", color: "green" },
                                 { text: "Build reputation with verified badge", color: "yellow" },
                                 { text: "Get direct repair bookings", color: "blue" },
                                 { text: "Access premium schematics & tools", color: "purple" },
                             ].map((item, i) => (
                                 <div key={i} className="flex items-center gap-3">
                                     <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                                         <CheckCircle size={20} className={`text-${item.color}-400`} />
                                     </div>
                                     <span className="text-zinc-300">{item.text}</span>
                                 </div>
                             ))}
                        </div>
                        
                        <Button asChild className="h-auto px-8 py-4 bg-white text-black hover:bg-zinc-200 rounded-full text-lg font-semibold">
                            <Link href="/expert/register">Become an Expert <ArrowRight className="ml-2" /></Link>
                        </Button>
                    </div>
                    
                    <div className="relative">
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 relative z-10">
                            {/* Expert Card Preview */}
                            <div className="bg-gradient-to-br from-black to-zinc-800 rounded-2xl p-6 mb-6 border border-white/10">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full border-4 border-white/20 bg-zinc-600" />
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h4 className="font-bold text-white text-lg">Amine Tech</h4>
                                            <span className="bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                                                <CheckCircle size={10} /> Verified
                                            </span>
                                        </div>
                                        <p className="text-zinc-400 text-sm">Mobile Repair Specialist</p>
                                        <div className="flex items-center gap-1 mt-1">
                                            <div className="flex text-yellow-400 text-xs">
                                                <Star fill="currentColor" size={12} />
                                                <Star fill="currentColor" size={12} />
                                                <Star fill="currentColor" size={12} />
                                                <Star fill="currentColor" size={12} />
                                                <Star fill="currentColor" size={12} />
                                            </div>
                                            <span className="text-white text-sm ml-1">4.9</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-3 gap-4 text-center">
                                <div className="bg-white/5 rounded-xl p-3">
                                    <div className="text-2xl font-bold text-white">156</div>
                                    <div className="text-xs text-zinc-400">Problems</div>
                                </div>
                                <div className="bg-white/5 rounded-xl p-3">
                                    <div className="text-2xl font-bold text-white">89</div>
                                    <div className="text-xs text-zinc-400">Consultations</div>
                                </div>
                                <div className="bg-white/5 rounded-xl p-3">
                                    <div className="text-2xl font-bold text-white">12K</div>
                                    <div className="text-xs text-zinc-400">DA Earned</div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Decorative Elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                    </div>
                </div>
            </div>
        </section>
  
        {/* ==================== SUBSCRIPTION PLANS ==================== */}
        <section className="py-24 gradient-mesh dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full text-sm font-semibold mb-4">Pricing</span>
                    <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-4">Choose Your Plan</h2>
                    <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">Flexible plans for every type of user</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {[
                         { name: "Free", price: "0", sub: "For casual users", features: ["Browse all problems", "Post 3 active listings", "Ask unlimited questions", "Basic profile"] },
                         { name: "Pro", price: "1,500", sub: "For technicians", popular: true, features: ["Verified Expert badge", "Unlimited listings", "Zero selling fees", "Priority support"] },
                         { name: "Business", price: "3,500", sub: "For repair shops", features: ["Custom storefront", "E-commerce analytics", "Bulk upload tools", "Premium support"] },
                    ].map((plan, i) => (
                        <div key={i} className={`bg-white dark:bg-zinc-900 border-2 ${plan.popular ? 'border-black dark:border-white transform md:-translate-y-4 shadow-xl' : 'border-zinc-200 dark:border-zinc-800'} rounded-2xl p-8 hover-lift relative`}>
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black dark:bg-white text-white dark:text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Popular</div>
                            )}
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-black dark:text-white mb-2">{plan.name}</h3>
                                <p className="text-zinc-500 text-sm">{plan.sub}</p>
                            </div>
                            <div className="mb-6">
                                <span className="text-5xl font-black text-black dark:text-white">{plan.price} DA</span>
                                <span className="text-zinc-500">/mo</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {plan.features.map((f, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                                        <CheckCircle size={16} className="text-green-500" /> {f}
                                    </li>
                                ))}
                            </ul>
                            <Button className={`w-full h-auto py-3 rounded-xl font-semibold ${plan.popular ? 'bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200' : 'bg-transparent border border-zinc-300 text-black dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800'}`}>
                                Get Started
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
  
        {/* ==================== TESTIMONIALS ==================== */}
        {testimonials.length > 0 && (
             <section className="py-24 bg-white dark:bg-zinc-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-sm font-semibold mb-4">Testimonials</span>
                        <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-4">What Our Community Says</h2>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.slice(0, 3).map((item) => (
                             <div key={item.id} className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 hover-lift shadow-sm">
                                <div className="flex items-center gap-1 mb-4 text-yellow-400">
                                    <Star fill="currentColor" size={14} />
                                    <Star fill="currentColor" size={14} />
                                    <Star fill="currentColor" size={14} />
                                    <Star fill="currentColor" size={14} />
                                    <Star fill="currentColor" size={14} />
                                </div>
                                <p className="text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
                                    &quot;{item.content}&quot;
                                </p>
                                <div className="flex items-center gap-3">
                                    {item.reviewer.image ? (
                                        <Image src={item.reviewer.image} alt={item.reviewer.name} width={48} height={48} className="rounded-full" />
                                    ) : (
                                        <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center font-bold">{item.reviewer.name[0]}</div>
                                    )}
                                    <div>
                                        <h4 className="font-bold text-black dark:text-white text-sm">{item.reviewer.name}</h4>
                                        <p className="text-xs text-zinc-500">{item.reviewer.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        )}
  
        {/* ==================== CALL TO ACTION ==================== */}
        <section className="py-32 cta-gradient relative overflow-hidden text-white">
             {/* Glow Effects */}
             <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
             <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
             
             <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                 <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                     Ready to fix,<br />trade, and connect?
                 </h2>
                 <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
                     Join Algeria&apos;s largest electronics repair community today. It&apos;s free to get started.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                     <Button asChild className="h-auto px-10 py-5 bg-white text-black hover:bg-zinc-200 rounded-full text-lg font-bold shadow-2xl hover:shadow-white/20">
                         <Link href="/register">Get Started Free <ArrowRight className="ml-2" /></Link>
                     </Button>
                     <Button asChild className="h-auto px-10 py-5 bg-transparent border border-white/20 hover:bg-white/10 text-white rounded-full text-lg font-bold backdrop-blur-sm">
                         <Link href="/contact">Contact Sales</Link>
                     </Button>
                 </div>
                 
                 <div className="mt-12 flex items-center justify-center gap-8 text-sm text-zinc-400">
                     <div className="flex items-center gap-2">
                         <ShieldCheck className="text-green-400" size={16} /> Secure Platform
                     </div>
                     <div className="flex items-center gap-2">
                         <CheckCircle className="text-green-400" size={16} /> Data Protected
                     </div>
                     <div className="flex items-center gap-2">
                         <CheckCircle className="text-green-400" size={16} /> No Hidden Fees
                     </div>
                 </div>
             </div>
        </section>
  
      </div>
    );
  }
