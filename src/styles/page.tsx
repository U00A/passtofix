"use client";

  import { getHomeStats, getRecentTestimonials, getFeaturedMarketplaceItems } from "@/lib/actions/home";
  import React, { useState, useEffect } from "react";
  import Link from "next/link";
  import { motion } from "framer-motion";
  // Lucide icons
  import { 
    ArrowRight,
    CheckCircle,
    Users,
    ShieldCheck,
    Package, 
    Star, 
    PenTool, 
    MessageSquare,
    PlayCircle
  } from "lucide-react";
  import { Button } from "@/components/ui/button";
  import AnimatedNumbers from "@/components/ui/AnimatedNumbers";
  import Image from "next/image";
  import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
  import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
  import { ShaderBackground } from "@/components/ui/neural-network-hero";
  import ProfileCard from "@/components/ui/profile-card";

  import InfiniteMenu from "@/components/ui/infinite-menu";
  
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
  

  
  export default function Home() {
    const [stats, setStats] = useState<Stats>({ userCount: 0, solvedCount: 0, itemsCount: 0 });
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [featuredItems, setFeaturedItems] = useState<FeaturedItem[]>([]);
  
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
      <div className="relative w-full min-h-screen overflow-x-hidden bg-zinc-50 dark:bg-[#0F1419] text-[#0F1419] dark:text-[#F8F9FA] transition-colors duration-300 font-sans">
        
        {/* --- FULL-PAGE NEURAL NETWORK BACKGROUND --- */}
        <div className="fixed inset-0 z-0 pointer-events-none dark:invert-0 invert opacity-30 dark:opacity-100 mix-blend-darken dark:mix-blend-screen" style={{ width: '100vw', height: '100vh' }}>
          <ShaderBackground />
        </div>

        {/* ==================== HERO SECTION ==================== */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">

            {/* Glow Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-zinc-500/10 dark:bg-white/5 blur-[100px] rounded-full pointer-events-none z-0" />
            
            {/* Content */}
            <div className="relative z-10 text-center px-4 sm:px-6 max-w-6xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800 mb-8 shadow-sm"
                >
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-sm font-medium text-zinc-800 dark:text-zinc-300">Now serving all 58 Wilayas</span>
                </motion.div>
                
                <motion.h1 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tight mb-4 sm:mb-6 leading-none bg-clip-text text-transparent bg-gradient-to-br from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-400 drop-shadow-sm dark:drop-shadow-none"
                >
                    Fix. Trade.<br />Connect.
                </motion.h1>
                
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-base sm:text-xl md:text-2xl text-zinc-800 font-medium dark:font-normal dark:text-zinc-400 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed"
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
                    <Button asChild className="group h-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                        <Link href="/register">
                             Get Started <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="h-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold bg-white/80 dark:bg-zinc-900/50 backdrop-blur-sm border-zinc-300 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800 transition-all">
                        <Link href="#how-it-works">
                             <PlayCircle className="mr-2" /> See How It Works
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
  
        <section className="relative z-20 py-8 sm:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 divide-x divide-zinc-200/20 dark:divide-zinc-800/20 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-4 sm:p-8">
                    {[
                        { label: "Active Users", value: stats.userCount, useAnimated: true },
                        { label: "Problems Solved", value: stats.solvedCount, useAnimated: true },
                        { label: "Wilayas Covered", value: 58, useAnimated: false },
                        { label: "Parts Listed", value: stats.itemsCount, useAnimated: true },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="text-center group px-4"
                        >
                            <div className="text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white mb-2 group-hover:scale-110 transition-transform">
                                {stat.useAnimated ? <><AnimatedNumbers value={stat.value} />+</> : stat.value}
                            </div>
                            <div className="text-sm font-medium text-zinc-500 uppercase tracking-wider">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
  
        {/* ==================== HOW IT WORKS ==================== */}
        <section id="how-it-works" className="py-16 sm:py-24 relative z-10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-sm font-semibold text-zinc-600 dark:text-zinc-300 mb-4">Simple Process</span>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-black dark:text-white mb-4">How It Works</h2>
                    <p className="text-xl text-zinc-600 dark:text-zinc-200 max-w-2xl mx-auto">Get your devices fixed and find the parts you need in just a few steps</p>
                </motion.div>
                
                {/* Timeline */}
                <div className="relative">
                    {/* Center line */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800 -translate-x-1/2" />

                    {[
                        { icon: PenTool, title: "Describe Your Issue", desc: "Post your device problem with photos and details. Our AI categorizes it instantly for maximum visibility.", color: "bg-blue-100 dark:bg-blue-900/30", iconColor: "text-blue-600 dark:text-blue-400", step: "01" },
                        { icon: Users, title: "Experts Respond", desc: "Certified technicians from across all 58 Wilayas respond with verified, tested solutions.", color: "bg-violet-100 dark:bg-violet-900/30", iconColor: "text-violet-600 dark:text-violet-400", step: "02" },
                        { icon: Package, title: "Find Parts", desc: "Search our marketplace for genuine replacement parts filtered by location for easy local pickup.", color: "bg-fuchsia-100 dark:bg-fuchsia-900/30", iconColor: "text-fuchsia-600 dark:text-fuchsia-400", step: "03" },
                        { icon: CheckCircle, title: "Fix & Verify", desc: "Follow the solution, complete the repair, and mark it as solved to help the next person.", color: "bg-green-100 dark:bg-green-900/30", iconColor: "text-green-600 dark:text-green-400", step: "04" },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-12 mb-12 last:mb-0 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Content Card */}
                            <div className={`flex-1 ${i % 2 !== 0 ? 'md:text-right' : ''}`}>
                                <div className="bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                    <div className={`flex items-center gap-3 mb-3 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                                        <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center shrink-0`}>
                                            <item.icon className={item.iconColor} size={20} />
                                        </div>
                                        <h3 className="text-lg font-bold text-black dark:text-white">{item.title}</h3>
                                    </div>
                                    <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </div>

                            {/* Center Step Marker */}
                            <div className="hidden md:flex w-12 h-12 rounded-full bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-700 items-center justify-center shrink-0 z-10 shadow-md">
                                <span className="text-xs font-black text-black dark:text-white">{item.step}</span>
                            </div>

                            {/* Spacer for alternating layout */}
                            <div className="flex-1 hidden md:block" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
  
        {/* ==================== PROBLEM FORUM PREVIEW ==================== */}
        <section className="py-16 sm:py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-4 sm:p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
                >
                    <div>
                        <span className="inline-block px-4 py-2 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded-full text-sm font-semibold mb-4">Community</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white">Recent Problems</h2>
                    </div>
                    <Link href="/feed" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-black dark:text-white font-semibold hover:gap-3 transition-all">
                        View All Problems <ArrowRight size={16} />
                    </Link>
                </motion.div>
                
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                    {[
                         { type: "Laptop", brand: "Dell", color: "blue", title: "My laptop won't turn on after update", desc: "After installing the latest Windows update, my Dell XPS 13 won't boot...", user: "Ahmed K.", votes: 24, comments: 8 },
                         { type: "Phone", brand: "iPhone", color: "green", title: "Screen flickering after replacement", desc: "I replaced my iPhone 11 screen with a third-party display. Now it's flickering...", user: "Sarah M.", votes: 42, comments: 15 },
                         { type: "Console", brand: "PS5", color: "purple", title: "HDMI port no signal - repair advice", desc: "PS5 was working fine yesterday, now no HDMI output. Tried different cables...", user: "Karim B.", votes: 67, comments: 23 }
                    ].map((prob, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} whileHover={{ y: -4, transition: { duration: 0.2 } }} className="bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-xl p-6 cursor-pointer group shadow-sm hover:shadow-xl transition-shadow duration-300">
                            <div className="flex items-center gap-2 mb-4">
                                <span className={`px-3 py-1 bg-${prob.color}-100 dark:bg-${prob.color}-900/30 text-${prob.color}-700 dark:text-${prob.color}-300 rounded-full text-xs font-semibold`}>{prob.type}</span>
                                <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-full text-xs font-semibold">{prob.brand}</span>
                            </div>
                            <h3 className="text-lg font-bold text-black dark:text-white mb-2 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors line-clamp-2">
                                {prob.title}
                            </h3>
                            <p className="text-zinc-600 dark:text-zinc-300 text-sm mb-4 line-clamp-2">
                                {prob.desc}
                            </p>
                            <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center font-bold text-xs text-black dark:text-white">{prob.user[0]}</div>
                                    <span className="text-sm text-zinc-600 dark:text-zinc-300">{prob.user}</span>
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
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
  
        {/* ==================== MARKETPLACE PREVIEW ==================== --> */}
        <section className="py-16 sm:py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-4 sm:p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
                >
                    <div>
                        <span className="inline-block px-4 py-2 bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-300 rounded-full text-sm font-semibold mb-4">Marketplace</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white">Featured Parts</h2>
                    </div>
                    <Link href="/marketplace" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-black dark:text-white font-semibold hover:gap-3 transition-all">
                        Browse Marketplace <ArrowRight size={16} />
                    </Link>
                </motion.div>
                
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                    {featuredItems.length > 0 ? featuredItems.map((item) => (
                         <CardContainer key={item.id} className="inter-var w-full h-full p-0" containerClassName="py-0">
                            <CardBody className="bg-white/60 dark:bg-white/5 backdrop-blur-xl relative group/card border-black/10 dark:border-white/10 w-auto h-auto rounded-xl border p-0 hover:shadow-2xl hover:shadow-zinc-500/[0.1] transition-all duration-300">
                                <CardItem
                                    translateZ="50"
                                    className="w-full aspect-[4/3] relative overflow-hidden rounded-t-xl bg-zinc-100 dark:bg-zinc-800"
                                >
                                    {item.images[0]?.url ? (
                                        <Image 
                                            src={item.images[0].url} 
                                            alt={item.title} 
                                            fill
                                            className="object-cover group-hover/card:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-zinc-400">No Image</div>
                                    )}
                                    <div className="absolute bottom-3 left-3 bg-white dark:bg-zinc-800 px-3 py-1 rounded-lg shadow-md">
                                        <span className="font-bold text-black dark:text-white">{item.price ? `${item.price} DA` : 'N/A'}</span>
                                    </div>
                                </CardItem>
                                
                                <div className="p-4">
                                    <CardItem
                                        as="h3"
                                        translateZ="40"
                                        className="font-bold text-black dark:text-white mb-1 transition-colors line-clamp-1"
                                    >
                                        {item.title}
                                    </CardItem>
                                    <CardItem
                                        as="p"
                                        translateZ="30"
                                        className="text-sm text-zinc-500 mb-3"
                                    >
                                        Professional Seller
                                    </CardItem>
                                    <div className="flex items-center justify-between">
                                        <CardItem translateZ="20" className="flex items-center gap-2">
                                            {item.seller?.image ? (
                                                 <Image src={item.seller.image} alt="Seller" width={24} height={24} className="rounded-full" />
                                            ) : (
                                                <div className="w-6 h-6 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                            )}
                                            <span className="text-xs text-zinc-600 dark:text-zinc-300">{item.seller?.name || "Seller"}</span>
                                        </CardItem>
                                        <CardItem translateZ="20" className="inline-flex items-center gap-1 text-xs text-green-600 font-medium">
                                            <ShieldCheck size={12} /> Verified
                                        </CardItem>
                                    </div>
                                </div>
                            </CardBody>
                         </CardContainer>
                    )) : (
                        <div className="col-span-3 text-center py-12 text-zinc-500">
                            No active listings at the moment.
                        </div>
                    )}
                </div>
            </div>
        </section>
  
        {/* ==================== WHY SGMHA ==================== */}
        <section className="py-16 sm:py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-semibold mb-4">Why Us</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white mb-6">Why Choose SGMHA?</h2>
                    <p className="text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
                        Explore our features - drag the sphere to discover what makes us different
                    </p>
                </motion.div>
                
                <div className="h-[400px] sm:h-[500px] md:h-[600px] relative rounded-2xl overflow-hidden bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10">
                    <InfiniteMenu
                        items={[
                            {
                                image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop',
                                link: '/problems',
                                title: 'Community',
                                description: 'Real Algerian technicians helping you solve problems'
                            },
                            {
                                image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=600&fit=crop',
                                link: '/marketplace',
                                title: 'Parts',
                                description: 'Find verified parts in your local Wilaya'
                            },
                            {
                                image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=600&fit=crop',
                                link: '/experts',
                                title: 'Experts',
                                description: 'Connect with certified repair professionals'
                            },
                            {
                                image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=600&fit=crop',
                                link: '/about',
                                title: 'All-in-One',
                                description: 'Problems, parts, and experts unified'
                            }
                        ]}
                        scale={1}
                    />
                </div>
            </div>
        </section>
  
        {/* ==================== EXPERT / PRO SECTION ==================== */}
        <section className="py-16 sm:py-24 relative overflow-hidden z-10">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                    <div>
                        <span className="px-4 py-2 bg-black/10 dark:bg-white/10 backdrop-blur-sm rounded-full text-sm font-semibold text-zinc-700 dark:text-white/80 mb-6 flex w-fit items-center gap-2">
                             <Star size={14} /> For Professionals
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 text-black dark:text-white">
                            Are you a repair<br />professional?
                        </h2>
                        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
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
                                     <div className="w-10 h-10 bg-black/5 dark:bg-white/10 rounded-lg flex items-center justify-center">
                                         <CheckCircle size={20} className={`text-${item.color}-400`} />
                                     </div>
                                     <span className="text-zinc-600 dark:text-zinc-300">{item.text}</span>
                                 </div>
                             ))}
                        </div>
                        
                        <Button asChild className="h-auto px-8 py-4 bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 rounded-full text-lg font-semibold">
                            <Link href="/expert/apply">Become an Expert <ArrowRight className="ml-2" /></Link>
                        </Button>
                    </div>
                    
                    <div className="relative">
                        <ProfileCard 
                            name="Amine Tech"
                            role="Mobile Repair Specialist"
                            email="amine.tech@sgmha.dz"
                            statusText="Available for repairs"
                            glowText="Expert in Micro-soldering"
                            className="scale-90 sm:scale-100"
                        />
                    </div>
                </div>
            </div>
        </section>
  
        {/* ==================== SUBSCRIPTION PLANS ==================== */}
        <section className="py-16 sm:py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-4 sm:p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full text-sm font-semibold mb-4">Pricing</span>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-black dark:text-white mb-4">Choose Your Plan</h2>
                    <p className="text-xl text-zinc-600 dark:text-zinc-200 max-w-2xl mx-auto">Flexible plans for every type of user</p>
                </motion.div>
                
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
                    {[
                         { name: "Free", price: "0", sub: "For casual users", features: ["Browse all problems", "Post 3 active listings", "Ask unlimited questions", "Basic profile"] },
                         { name: "Pro", price: "1,500", sub: "For technicians", popular: true, features: ["Verified Expert badge", "Unlimited listings", "Zero selling fees", "Priority support"] },
                         { name: "Business", price: "3,500", sub: "For repair shops", features: ["Custom storefront", "E-commerce analytics", "Bulk upload tools", "Premium support"] },
                    ].map((plan, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }} whileHover={{ y: plan.popular ? -20 : -6, transition: { duration: 0.2 } }} className={`backdrop-blur-xl ${plan.popular ? 'bg-black/80 dark:bg-white/10 border-black/40 dark:border-white/30 transform md:-translate-y-4 shadow-xl text-white dark:text-white' : 'bg-white/60 dark:bg-white/5 border-black/10 dark:border-white/10 text-black dark:text-white'} border rounded-2xl p-8 relative cursor-pointer`}>
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black dark:bg-white text-white dark:text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Popular</div>
                            )}
                            <div className="mb-6">
                                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-black dark:text-white'}`}>{plan.name}</h3>
                                <p className={`text-sm ${plan.popular ? 'text-zinc-300' : 'text-zinc-500'}`}>{plan.sub}</p>
                            </div>
                            <div className="mb-6">
                                <span className={`text-5xl font-black ${plan.popular ? 'text-white' : 'text-black dark:text-white'}`}>{plan.price} DA</span>
                                <span className={`${plan.popular ? 'text-zinc-300' : 'text-zinc-500'}`}>/mo</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {plan.features.map((f, idx) => (
                                    <li key={idx} className={`flex items-center gap-3 text-sm ${plan.popular ? 'text-zinc-200' : 'text-zinc-600 dark:text-zinc-300'}`}>
                                        <CheckCircle size={16} className="text-green-500" /> {f}
                                    </li>
                                ))}
                            </ul>
                            <Button asChild className={`w-full h-auto py-3 rounded-xl font-semibold ${plan.popular ? 'bg-white text-black hover:bg-zinc-200' : 'bg-transparent border border-black/20 dark:border-white/20 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10'}`}>
                                <Link href={plan.name === "Free" ? "/register" : plan.name === "Pro" ? "/expert/apply" : "/contact"}>
                                    Get Started
                                </Link>
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
  
        {/* ==================== TESTIMONIALS ==================== */}
        {testimonials.length > 0 && (
             <section className="py-16 sm:py-24 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-4 sm:p-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <span className="inline-block px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-sm font-semibold mb-4">Testimonials</span>
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-black dark:text-white mb-4">What Our Community Says</h2>
                    </div>
                    
                <div className="h-[20rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden">
                    <InfiniteMovingCards
                        items={testimonials}
                        direction="right"
                        speed="slow"
                    />
                </div>
                </div>
            </section>
        )}
  
        {/* ==================== CALL TO ACTION ==================== */}
        <section className="py-20 sm:py-32 relative overflow-hidden z-10">
             {/* Glassmorphic CTA background */}
             <div className="absolute inset-0 bg-black/80 dark:bg-black/60 backdrop-blur-xl" />
             {/* Floating Glow Effects */}
             <motion.div animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/2 left-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-white/5 rounded-full blur-3xl" />
             <motion.div animate={{ x: [0, -25, 15, 0], y: [0, 20, -10, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-0 right-1/4 w-32 sm:w-64 h-32 sm:h-64 bg-white/5 rounded-full blur-3xl" />
             
             <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                 <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight text-white">
                     Ready to fix,<br />trade, and connect?
                 </h2>
                 <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
                     Join Algeria&apos;s largest electronics repair community today. It&apos;s free to get started.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                     <Button asChild className="h-auto px-8 sm:px-10 py-4 sm:py-5 bg-white text-black hover:bg-zinc-200 rounded-full text-base sm:text-lg font-bold shadow-2xl hover:shadow-white/20">
                         <Link href="/register">Get Started Free <ArrowRight className="ml-2" /></Link>
                     </Button>
                     <Button asChild className="h-auto px-8 sm:px-10 py-4 sm:py-5 bg-transparent border border-white/20 hover:bg-white/10 text-white rounded-full text-base sm:text-lg font-bold backdrop-blur-sm">
                         <Link href="/contact">Contact Sales</Link>
                     </Button>
                 </div>
                 
                 <div className="mt-8 sm:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm text-zinc-400">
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
