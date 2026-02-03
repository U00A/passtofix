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
    PlayCircle,
    Zap
  } from "lucide-react";
  import { Button } from "@/components/ui/button";
  import AnimatedNumbers from "@/components/ui/AnimatedNumbers";
  import Image from "next/image";
  import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
  import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
  import DecryptedText from "@/components/ui/DecryptedText";
  import { ShaderBackground } from "@/components/ui/neural-network-hero";
  import ProfileCard from "@/components/ui/profile-card";
  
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
      <div className="relative w-full min-h-screen overflow-x-hidden bg-transparent text-[#0F1419] dark:text-[#F8F9FA] transition-colors duration-300 font-sans">
        
        {/* ==================== HERO SECTION ==================== */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* --- ANIMATED GRADIENT ORBS --- */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div 
              animate={{ 
                x: [0, 100, -50, 0],
                y: [0, -80, 50, 0],
                scale: [1, 1.2, 0.9, 1]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] left-[15%] w-[500px] h-[500px] bg-gradient-to-br from-violet-500/30 via-fuchsia-500/20 to-transparent rounded-full blur-[80px]"
            />
            <motion.div 
              animate={{ 
                x: [0, -80, 60, 0],
                y: [0, 60, -40, 0],
                scale: [1, 0.8, 1.1, 1]
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[40%] right-[10%] w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/25 via-blue-500/15 to-transparent rounded-full blur-[100px]"
            />
            <motion.div 
              animate={{ 
                x: [0, 50, -30, 0],
                y: [0, -50, 80, 0],
                scale: [1, 1.1, 0.95, 1]
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[10%] left-[30%] w-[400px] h-[400px] bg-gradient-to-br from-emerald-500/20 via-lime-500/10 to-transparent rounded-full blur-[70px]"
            />
          </div>

          {/* Noise/Grain Overlay */}
          <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />

          {/* Content */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              
              {/* Left Column - Text Content */}
              <div className="text-left">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/10 via-fuchsia-500/10 to-cyan-500/10 border border-violet-500/20 dark:border-violet-400/20 mb-8"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-sm font-semibold bg-gradient-to-r from-violet-600 to-fuchsia-600 dark:from-violet-400 dark:to-fuchsia-400 bg-clip-text text-transparent">Now serving all 58 Wilayas</span>
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[0.9] mb-8"
                >
                  <span className="block text-black dark:text-white">Fix.</span>
                  <span className="block bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">Trade.</span>
                  <span className="block text-black dark:text-white">Connect.</span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 max-w-xl mb-10 leading-relaxed"
                >
                  Algeria&apos;s premier platform for electronics repair. Get help from certified experts, buy verified parts, and grow your repair business.
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button asChild className="group relative h-14 px-8 rounded-2xl text-base font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 transition-all duration-300 hover:-translate-y-0.5">
                    <Link href="/register">
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="group h-14 px-8 rounded-2xl text-base font-bold border-2 border-zinc-200 dark:border-zinc-700 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm hover:bg-white dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all duration-300">
                    <Link href="#how-it-works">
                      <PlayCircle className="mr-2 h-5 w-5" /> Watch Demo
                    </Link>
                  </Button>
                </motion.div>

                {/* Trust Badges */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.5 }}
                  className="mt-12 flex flex-wrap items-center gap-6 text-sm text-zinc-500 dark:text-zinc-400"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-emerald-500" />
                    <span>Verified Experts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-violet-500" />
                    <span><AnimatedNumbers value={stats.userCount} />+ Users</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-cyan-500" />
                    <span><AnimatedNumbers value={stats.solvedCount} />+ Solved</span>
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Bento Grid Preview */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative hidden lg:block"
              >
                <div className="grid grid-cols-2 gap-4">
                  {/* Card 1 - Large */}
                  <motion.div 
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="col-span-2 p-6 rounded-3xl bg-gradient-to-br from-white/80 to-white/40 dark:from-zinc-800/80 dark:to-zinc-900/40 backdrop-blur-xl border border-white/50 dark:border-zinc-700/50 shadow-xl"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                        <MessageSquare className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-black dark:text-white">Community Forum</h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Post problems, get solutions</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-700" />
                      <div className="h-3 w-3/4 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                    </div>
                  </motion.div>

                  {/* Card 2 */}
                  <motion.div 
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-5 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 dark:from-emerald-500/10 dark:to-cyan-500/5 backdrop-blur-xl border border-emerald-500/20 dark:border-emerald-500/10"
                  >
                    <Package className="h-8 w-8 text-emerald-600 dark:text-emerald-400 mb-3" />
                    <h4 className="font-bold text-black dark:text-white mb-1">Marketplace</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">Buy & sell parts locally</p>
                  </motion.div>

                  {/* Card 3 */}
                  <motion.div 
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-5 rounded-3xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 dark:from-amber-500/10 dark:to-orange-500/5 backdrop-blur-xl border border-amber-500/20 dark:border-amber-500/10"
                  >
                    <Star className="h-8 w-8 text-amber-600 dark:text-amber-400 mb-3" />
                    <h4 className="font-bold text-black dark:text-white mb-1">Expert Network</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">Certified technicians</p>
                  </motion.div>

                  {/* Card 4 - Stats */}
                  <motion.div 
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="col-span-2 p-5 rounded-3xl bg-gradient-to-r from-black to-zinc-800 dark:from-white dark:to-zinc-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-center">
                        <div className="text-2xl font-black text-white dark:text-black">58</div>
                        <div className="text-xs text-zinc-400 dark:text-zinc-600">Wilayas</div>
                      </div>
                      <div className="h-10 w-px bg-zinc-700 dark:bg-zinc-300" />
                      <div className="text-center">
                        <div className="text-2xl font-black text-white dark:text-black"><AnimatedNumbers value={stats.itemsCount} />+</div>
                        <div className="text-xs text-zinc-400 dark:text-zinc-600">Parts</div>
                      </div>
                      <div className="h-10 w-px bg-zinc-700 dark:bg-zinc-300" />
                      <div className="text-center">
                        <div className="text-2xl font-black text-white dark:text-black">24/7</div>
                        <div className="text-xs text-zinc-400 dark:text-zinc-600">Support</div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-8 -right-8 w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30 flex items-center justify-center"
                >
                  <Wrench className="h-10 w-10 text-white" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
  
        {/* ==================== HOW IT WORKS ==================== */}
        <section id="how-it-works" className="py-32 relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-violet-500/5 via-transparent to-transparent rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <motion.span 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-sm font-semibold mb-6"
              >
                <Zap className="h-4 w-4" />
                Simple & Powerful
              </motion.span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white mb-6">
                How It <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Works</span>
              </h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
                Get your devices fixed and find the parts you need in three simple steps
              </p>
            </motion.div>

            {/* Steps Grid - Bento Style */}
            <div className="grid lg:grid-cols-3 gap-6 mb-16">
              {[
                { 
                  step: "01", 
                  title: "Post Your Problem", 
                  desc: "Describe your device issue with photos and detailed specifications. Our AI helps categorize and tag your post for maximum visibility.",
                  icon: <PenTool className="h-7 w-7" />,
                  gradient: "from-violet-500 to-fuchsia-500",
                  bgGradient: "from-violet-500/10 to-fuchsia-500/10"
                },
                { 
                  step: "02", 
                  title: "Get Expert Answers", 
                  desc: "Certified technicians from across Algeria respond with verified solutions. Vote on the best answers and build community trust.",
                  icon: <Users className="h-7 w-7" />,
                  gradient: "from-cyan-500 to-blue-500",
                  bgGradient: "from-cyan-500/10 to-blue-500/10"
                },
                { 
                  step: "03", 
                  title: "Fix & Trade", 
                  desc: "Follow the solution to repair your device, or find the exact parts you need in our marketplace with local pickup options.",
                  icon: <CheckCircle className="h-7 w-7" />,
                  gradient: "from-emerald-500 to-green-500",
                  bgGradient: "from-emerald-500/10 to-green-500/10"
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className={`group relative p-8 rounded-3xl bg-gradient-to-br ${item.bgGradient} dark:from-zinc-800/50 dark:to-zinc-900/50 backdrop-blur-xl border border-white/50 dark:border-zinc-700/50 shadow-xl hover:shadow-2xl transition-all duration-300`}
                >
                  {/* Step Number */}
                  <div className={`absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg`}>
                    <span className="text-2xl font-black text-white">{item.step}</span>
                  </div>

                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 text-white shadow-lg shadow-${item.gradient.split('-')[1]}/25`}>
                    {item.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-black dark:text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:${item.gradient} transition-all">
                    {item.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Visual Flow */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-white/80 to-white/40 dark:from-zinc-800/80 dark:to-zinc-900/40 backdrop-blur-xl border border-white/50 dark:border-zinc-700/50 shadow-xl overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }} />
              
              <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                {/* Device Broken */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-red-500/20 to-orange-500/20 dark:from-red-500/10 dark:to-orange-500/10 flex items-center justify-center">
                    <Smartphone className="h-10 w-10 text-red-500 dark:text-red-400" />
                  </div>
                  <p className="font-bold text-black dark:text-white">Device Broken</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Need help?</p>
                </motion.div>

                {/* Arrow */}
                <div className="hidden md:flex justify-center">
                  <motion.div 
                    animate={{ x: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="h-8 w-8 text-zinc-300 dark:text-zinc-600" />
                  </motion.div>
                </div>

                {/* SGMHA Platform */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-xl shadow-violet-500/25"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-white/20 flex items-center justify-center">
                    <Laptop className="h-10 w-10 text-white" />
                  </div>
                  <p className="font-bold text-white">
                    <DecryptedText 
                      text="SGMHA" 
                      speed={100}
                      maxIterations={10}
                      animateOn="view"
                      className="font-bold"
                    />
                  </p>
                  <p className="text-xs text-white/70 mt-1">Your solution hub</p>
                </motion.div>

                {/* Arrow */}
                <div className="hidden md:flex justify-center">
                  <motion.div 
                    animate={{ x: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                  >
                    <ArrowRight className="h-8 w-8 text-zinc-300 dark:text-zinc-600" />
                  </motion.div>
                </div>

                {/* Problem Solved */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-green-500/20 dark:from-emerald-500/10 dark:to-green-500/10 flex items-center justify-center">
                    <Check className="h-10 w-10 text-emerald-500 dark:text-emerald-400" />
                  </div>
                  <p className="font-bold text-black dark:text-white">Problem Solved</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Back to work!</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
  
        {/* ==================== PROBLEM FORUM PREVIEW ==================== */}
        <section className="py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-8">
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
                        </div>
                    ))}
                </div>
            </div>
        </section>
  
        {/* ==================== MARKETPLACE PREVIEW ==================== --> */}
        <section className="py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-8">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
                    <div>
                        <span className="inline-block px-4 py-2 bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-300 rounded-full text-sm font-semibold mb-4">Marketplace</span>
                        <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white">Featured Parts</h2>
                    </div>
                    <Link href="/marketplace" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-black dark:text-white font-semibold hover:gap-3 transition-all">
                        Browse Marketplace <ArrowRight size={16} />
                    </Link>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                    {featuredItems.length > 0 ? featuredItems.map((item) => (
                         <CardContainer key={item.id} className="inter-var w-full h-full p-0" containerClassName="py-0">
                            <CardBody className="bg-white dark:bg-zinc-900/40 relative group/card border-zinc-200 dark:border-zinc-800 w-auto h-auto rounded-xl border p-0 hover:shadow-2xl hover:shadow-zinc-500/[0.1] transition-all duration-300">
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
        <section className="py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-8">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-semibold mb-4">Why Us</span>
                    <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-4">Why Choose SGMHA?</h2>
                    <p className="text-xl text-zinc-600 dark:text-zinc-200 max-w-2xl mx-auto">What makes us different from just googling your problem</p>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: Users, title: "Community-Driven", desc: "Get answers from real Algerian technicians who understand local devices.", color: "violet" },
                        { icon: MapPin, title: "Parts Nearby", desc: "Find parts in your local area. No more waiting weeks for shipping.", color: "fuchsia" },
                        { icon: ShieldCheck, title: "Trusted Experts", desc: "All experts are verified with their credentials checked.", color: "cyan" },
                        { icon: Package, title: "All in One Place", desc: "Problems, parts, experts, and schematics in one platform.", color: "green" }
                    ].map((feat, i) => (
                        <CardContainer key={i} className="inter-var w-full h-full p-0" containerClassName="py-0">
                            <CardBody className="bg-white dark:bg-zinc-900/40 relative group/card border-zinc-200 dark:border-zinc-800 w-auto h-auto rounded-2xl border p-8 hover:shadow-2xl hover:shadow-zinc-500/[0.1] transition-all duration-300">
                                <CardItem
                                    translateZ="50"
                                    className={`w-14 h-14 bg-${feat.color}-100 dark:bg-${feat.color}-900/30 rounded-2xl flex items-center justify-center mb-6`}
                                >
                                    <feat.icon className={`text-2xl text-${feat.color}-600 dark:text-${feat.color}-400`} size={28} />
                                </CardItem>
                                
                                <CardItem
                                    as="h3"
                                    translateZ="40"
                                    className="text-xl font-bold text-black dark:text-white mb-3"
                                >
                                    {feat.title}
                                </CardItem>
                                
                                <CardItem
                                    as="p"
                                    translateZ="30"
                                    className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed"
                                >
                                    {feat.desc}
                                </CardItem>
                            </CardBody>
                        </CardContainer>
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
                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-semibold text-white/80 mb-6 flex w-fit items-center gap-2">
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
        <section className="py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-8">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full text-sm font-semibold mb-4">Pricing</span>
                    <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-4">Choose Your Plan</h2>
                    <p className="text-xl text-zinc-600 dark:text-zinc-200 max-w-2xl mx-auto">Flexible plans for every type of user</p>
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
                                    <li key={idx} className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                                        <CheckCircle size={16} className="text-green-500" /> {f}
                                    </li>
                                ))}
                            </ul>
                            <Button asChild className={`w-full h-auto py-3 rounded-xl font-semibold ${plan.popular ? 'bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200' : 'bg-transparent border border-zinc-300 text-black dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800'}`}>
                                <Link href={plan.name === "Free" ? "/register" : plan.name === "Pro" ? "/expert/apply" : "/contact"}>
                                    Get Started
                                </Link>
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
  
        {/* ==================== TESTIMONIALS ==================== */}
        {testimonials.length > 0 && (
             <section className="py-24 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-black/20 dark:border-white/10 shadow-lg shadow-black/20 rounded-[20px] p-8">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-sm font-semibold mb-4">Testimonials</span>
                        <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white mb-4">What Our Community Says</h2>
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
