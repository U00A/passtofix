"use client";

import { getHomeStats, getRecentTestimonials, getFeaturedMarketplaceItems } from "@/lib/actions/home";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Wrench, Users, Monitor, Cpu, ShieldCheck } from "lucide-react";
import AnimatedNumbers from "@/components/ui/AnimatedNumbers";
import Testimonials from "@/components/home/Testimonials";
import HeroSearchBar from "@/components/landing/HeroSearchBar";

import Stepper, { Step } from "@/components/ui/Stepper";
import DarkVeil from "@/components/ui/DarkVeil";

// New Components
import { TestimonialsCard, type TestimonialItem } from "@/components/ui/testimonials-card";
import Carousel from "@/components/ui/Carousel";
import ScrollStack, { ScrollStackItem } from "@/components/ui/ScrollStack";
import TrueFocus from "@/components/ui/TrueFocus";
import ShinyText from "@/components/ui/ShinyText";
import VariableProximity from "@/components/ui/VariableProximity";
import DecryptedText from "@/components/ui/DecryptedText";
import InfiniteMenu from "@/components/ui/InfiniteMenu";
import { FeatureCards } from "@/components/shop/sections";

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
    price: number;
    images: { url: string }[];
    seller: { name: string | null; image: string | null } | null;
}

export default function Home() {
  const [stats, setStats] = useState<Stats>({ userCount: 0, solvedCount: 0, itemsCount: 0 });
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [featuredItems, setFeaturedItems] = useState<FeaturedItem[]>([]);
  const proximityContainerRef = React.useRef<HTMLElement>(null);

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
        setFeaturedItems(f);
      } catch (err) {
        console.error("Failed to fetch home data", err);
      }
    };
    fetchData();
  }, []);

  // Map featured items to testimonial format
  const testimonialItems: TestimonialItem[] = featuredItems.length > 0 
    ? featuredItems.map(item => ({
        id: item.id,
        image: item.images[0]?.url || 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
        title: item.title,
        description: `Featured item in our marketplace for ${item.price} DZD. Verified by our community.`
    }))
    : [
        { id: 1, title: 'Professional Motherboards', description: 'Advanced diagnostics and precision repair for modern mainboards.', image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1000&auto=format&fit=crop' },
        { id: 2, title: 'Precision Workstations', description: 'Powerful computing solutions for industrial and creative professionals.', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop' },
        { id: 3, title: 'Genuine Components', description: 'Sourced directly from manufacturers for guaranteed performance.', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000&auto=format&fit=crop' },
        { id: 4, title: 'Specialized Tools', description: 'Equip your laboratory with tools designed for electronics micro-soldering.', image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?q=80&w=1000&auto=format&fit=crop' },
    ];

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-background text-foreground transition-colors duration-300">
      {/* --- DARK VEIL BACKGROUND --- */}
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

      <div className="relative z-10 w-full flex flex-col gap-24 pb-24">
        
        {/* --- HERO SECTION --- */}
        <section className="min-h-[90vh] flex flex-col items-center justify-center relative px-4">
           {/* Simple spot glow behind text for readability */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-sky-500/20 dark:bg-white/5 blur-[100px] rounded-full pointer-events-none -z-10" />

           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="text-center max-w-5xl mx-auto flex flex-col items-center"
           >
               <h1 className="text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-white dark:to-neutral-400 mb-6 tracking-tight drop-shadow-sm flex flex-col items-center gap-2">
                  <span>The Heart of</span>
                  <div className="text-primary drop-shadow-md">
                    <TrueFocus 
                      sentence="Algerian Electronics"
                      manualMode={false}
                      blurAmount={5}
                      borderColor="#ef4444" 
                      glowColor="rgba(239, 68, 68, 0.6)"
                      animationDuration={0.5}
                      pauseBetweenAnimations={1}
                    />
                  </div>
               </h1>
               
                <p className="text-zinc-700 dark:text-zinc-200 max-w-2xl mx-auto mb-12 text-lg md:text-xl leading-relaxed font-medium drop-shadow-sm">
                  Join the largest community of technicians. Repair devices, find rare parts, and grow your business with trusted experts. Proven by <strong>{stats.solvedCount}+</strong> solved cases.
               </p>

               <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
                    <Button asChild size="lg" className="rounded-full h-14 px-10 text-lg bg-zinc-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-neutral-200 border-0 shadow-xl transition-all transform hover:-translate-y-1">
                      <Link href="/register">
                         Join the Community <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                   </Button>
                   
                   <Button asChild variant="outline" size="lg" className="rounded-full h-14 px-10 text-lg border-zinc-300 dark:border-white/20 bg-white/80 dark:bg-black/20 backdrop-blur-md text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-all shadow-md">
                      <Link href="/about">
                         Learn More
                      </Link>
                   </Button>
               </div>

               {/* Search Bar */}
               <div className="mb-20">
                  <HeroSearchBar />
               </div>

               {/* Stats Row */}
               <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8 max-w-3xl mx-auto border-t border-zinc-200 dark:border-white/10 pt-8">
                  <div className="text-center">
                     <div className="text-4xl font-bold text-zinc-900 dark:text-white mb-1 flex justify-center items-center">
                        <AnimatedNumbers value={stats.userCount} />+
                     </div>
                     <div className="text-sm text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-medium">Active Members</div>
                  </div>
                  <div className="text-center sm:border-l sm:border-r border-zinc-200 dark:border-white/10">
                     <div className="text-4xl font-bold text-zinc-900 dark:text-white mb-1 flex justify-center items-center">
                        <AnimatedNumbers value={stats.solvedCount} />+
                     </div>
                     <div className="text-sm text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-medium">Solutions</div>
                  </div>
                  <div className="text-center">
                     <div className="text-4xl font-bold text-zinc-900 dark:text-white mb-1 flex justify-center items-center">
                        <AnimatedNumbers value={stats.itemsCount} />+
                     </div>
                     <div className="text-sm text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-medium">Rare Parts</div>
                  </div>
               </div>
           </motion.div>
        </section>

        {/* --- FEATURED SHOWCASE (TestimonialsCard) --- */}
        <section className="w-full relative overflow-hidden px-4 py-20">
             <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
                 <div className="max-w-xl text-center md:text-left">
                    <motion.h2 
                       initial={{ opacity: 0, x: -20 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       transition={{ duration: 0.4 }}
                       className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white mb-6 uppercase tracking-tighter"
                    >
                       Community <br /> <span className="text-primary italic">Favorites</span>
                    </motion.h2>
                    <p className="text-zinc-600 dark:text-zinc-400 text-lg md:text-xl font-medium leading-relaxed mb-8">
                       Discover the most verified components and specialized repair services trending in our community across Algeria.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                        <div className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-white/5 rounded-full text-sm font-bold text-zinc-600 dark:text-zinc-400">
                           <CheckCircle className="w-4 h-4 text-primary" /> Verified Sellers
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-white/5 rounded-full text-sm font-bold text-zinc-600 dark:text-zinc-400">
                           <ShieldCheck className="w-4 h-4 text-primary" /> Escrow Protection
                        </div>
                    </div>
                 </div>
                 
                 <div className="w-full md:w-auto">
                    <TestimonialsCard 
                        items={testimonialItems}
                        width={600}
                        autoPlay={true}
                        autoPlayInterval={5000}
                        className="p-0 shadow-none bg-transparent"
                    />
                 </div>
             </div>
        </section>

        {/* --- CAROUSEL (Everything You Need) --- */}
        <section className="px-4 py-20 bg-zinc-50/50 dark:bg-black/20">
           <div className="max-w-7xl mx-auto mb-16 text-center">
               <div className="flex justify-center mb-4">
                 <ShinyText 
                    text="Everything You Need" 
                    disabled={false} 
                    speed={3} 
                    className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-500 dark:from-violet-400 dark:to-fuchsia-300 justify-center" 
                  />
               </div>
               <p className="text-zinc-600 dark:text-zinc-200 max-w-2xl mx-auto">Explore the powerful ecosystem of SGMHA.</p>
           </div>
           
           <div className="h-[400px] md:h-[600px]" style={{ position: 'relative' }}>
               <InfiniteMenu 
                  items={[
                     {
                      image: 'https://picsum.photos/id/1/600/600',
                      link: '/consult',
                      title: 'Consultations',
                      description: 'Get video help from verified techs.'
                    },
                    {
                       image: 'https://picsum.photos/id/20/600/600',
                       link: '/marketplace',
                       title: 'Marketplace',
                       description: 'Securely buy & sell parts.'
                    },
                    {
                       image: 'https://picsum.photos/id/2/600/600',
                       link: '/schematics',
                       title: 'Schematics',
                       description: 'Thousands of technical diagrams.'
                    },
                    {
                       image: 'https://picsum.photos/id/3/600/600',
                       link: '/training',
                       title: 'Training',
                       description: 'Skill up with certified courses.'
                    },
                    {
                       image: 'https://picsum.photos/id/4/600/600',
                       link: '/tools',
                       title: 'Pro Tools',
                       description: 'Equip your lab with the best.'
                    },
                    {
                        image: 'https://picsum.photos/id/5/600/600',
                        link: '/diagnostics',
                        title: 'Diagnostics',
                        description: 'Advanced software tools.'
                    },
                    {
                        image: 'https://picsum.photos/id/6/600/600',
                        link: '/community',
                        title: 'Community',
                        description: 'Join the repair revolution.'
                    },
                    {
                        image: 'https://picsum.photos/id/7/600/600',
                        link: '/events',
                        title: 'Events',
                        description: 'Tech meetups and workshops.'
                    },
                    {
                        image: 'https://picsum.photos/id/24/600/600',
                        link: '/blog',
                        title: 'Blog',
                        description: 'Latest industry news & tips.'
                    },
                    {
                         image: 'https://picsum.photos/id/201/600/600',
                         link: '/support',
                         title: 'Support',
                         description: 'We are here to help you.'
                    }
                  ]}
                  scale={1.1}
               />
           </div>
        </section>

        {/* --- SCROLL STACK (Why Choose Us) --- */}
        {/* --- WHY CHOOSE US (Feature Cards) --- */}
        <div className="relative z-10">
           <FeatureCards 
              title="Why Choose Us?"
              subtitle="We provide the tools and community you need to succeed in the electronics repair industry."
              columns={4}
              features={[
                {
                  id: "1",
                  title: "Trusted Community",
                  description: "Join thousands of verified Algerian technicians who share their knowledge and expertise daily. You are never alone with a difficult repair.",
                  icon: "Users"
                },
                {
                  id: "2",
                  title: "Verified Parts",
                  description: "Stop worrying about fake components. Our marketplace uses strict verification and escrow payments to ensure you get exactly what you paid for.",
                  icon: "Cpu"
                },
                {
                  id: "3",
                  title: "Professional Growth",
                  description: "From novice to master—access thousands of schematics, training courses, and direct mentorship to level up your repair business.",
                  icon: "Wrench"
                },
                {
                  id: "4",
                  title: "24/7 Support",
                  description: "Our platform never sleeps. Post your problem anytime and get answers from experts across the country within minutes.",
                  icon: "ShieldCheck"
                }
              ]}
           />
        </div>

        {/* --- HOW IT WORKS (Enhanced) --- */}
        <section className="px-4 py-24 relative overflow-hidden">
           {/* Dynamic Background Glow */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-to-r from-neutral-900 via-black to-neutral-900 rounded-full blur-[100px] opacity-50 -z-10" />

           <div className="max-w-7xl mx-auto">
             <div className="text-center mb-20">
                 <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4">
                    <DecryptedText 
                      text="System" 
                      animateOn="view" 
                      speed={80} 
                      maxIterations={15}
                      sequential={true}
                      className="text-zinc-900 dark:text-white"
                      parentClassName="relative"
                    />
                    <DecryptedText 
                      text="Workflow" 
                      animateOn="view" 
                      speed={80} 
                      maxIterations={15}
                      sequential={true}
                      className="text-zinc-400 dark:text-zinc-400"
                      parentClassName="relative"
                    />
                 </h2>
                 <p className="text-zinc-600 dark:text-zinc-300 text-lg max-w-2xl mx-auto">
                    Seamlessly connect with the hardware ecosystem in three executed phases.
                 </p>
             </div>

             <Stepper
                initialStep={1}
                stepCircleContainerClassName="bg-white dark:bg-black border border-zinc-200 dark:border-white/20 shadow-lg dark:shadow-[0_0_20px_rgba(255,255,255,0.1)] backdrop-blur-xl"
                stepContainerClassName="border-b border-zinc-200 dark:border-white/10"
                contentClassName="py-12"
                footerClassName="pt-8"
                backButtonText="PREV"
                nextButtonText="NEXT"
                completionContent={
                  <div className="flex flex-col items-center justify-center py-8 space-y-6 text-center">
                      <div className="relative">
                         <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center animate-bounce">
                            <ShieldCheck className="w-10 h-10 text-black fill-black" />
                         </div>
                         <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-20" />
                      </div>
                      
                      <div className="space-y-2">
                         <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-wider">System Online</h2>
                         <p className="text-zinc-600 dark:text-zinc-300">All protocols verified. You are ready to join.</p>
                      </div>

                      <Button asChild size="lg" className="rounded-full h-12 px-8 bg-white text-black hover:bg-neutral-200 font-bold mt-4">
                         <Link href="/register">Initialize Account</Link>
                      </Button>
                  </div>
                }
              >
                <Step>
                  <div className="flex flex-col items-center text-center space-y-8">
                     {/* Magic Visual 1: Identity Card */}
                     <motion.div 
                        initial={{ rotateY: 90, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="relative w-64 h-40 bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-md flex flex-col p-4 shadow-2xl"
                     >
                        <div className="absolute top-0 left-0 w-full h-1 bg-white/40" />
                        <div className="flex items-center gap-4 mb-4">
                           <div className="w-12 h-12 bg-neutral-800 rounded-full animate-pulse" />
                           <div className="space-y-2">
                              <div className="w-32 h-2 bg-neutral-700 rounded" />
                              <div className="w-20 h-2 bg-neutral-800 rounded" />
                           </div>
                        </div>
                        <div className="mt-auto flex justify-between items-end">
                            <div className="w-16 h-16 bg-white/10 rounded overflow-hidden relative">
                               <motion.div 
                                 animate={{ x: [0, 64, 0] }} 
                                 transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                 className="absolute top-0 bottom-0 w-1 bg-white/50 blur-[2px]" 
                               />
                            </div>
                            <div className="text-[10px] text-neutral-500 font-mono">ID: SGMHA-2026-X</div>
                        </div>
                     </motion.div>

                     <div>
                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Initialize Identity</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">Register your secure technician profile. Verification ensures a trusted network of professionals.</p>
                     </div>
                  </div>
                </Step>
                <Step>
                  <div className="flex flex-col items-center text-center space-y-8">
                      {/* Magic Visual 2: Schematic Scan */}
                      <div className="relative w-48 h-48 bg-transparent border border-white/10 rounded-full flex items-center justify-center overflow-hidden">
                           <div className="absolute inset-0 border-[4px] border-t-white/80 border-r-transparent border-b-white/20 border-l-transparent rounded-full animate-spin [animation-duration:3s]" />
                           <div className="absolute inset-4 border-[2px] border-t-transparent border-r-white/50 border-b-transparent border-l-white/20 rounded-full animate-spin [animation-duration:2s] direction-reverse" />
                           
                           <motion.div 
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className="w-24 h-32 bg-white/5 border border-white/20 rounded flex flex-col p-2 space-y-2"
                           >
                              <div className="w-full h-1/2 bg-neutral-800/50 rounded" />
                              <div className="w-full h-2 bg-neutral-800/50 rounded" />
                              <div className="w-2/3 h-2 bg-neutral-800/50 rounded" />
                           </motion.div>
                           
                           {/* Scanning Line */}
                           <motion.div 
                              animate={{ top: ["0%", "100%", "0%"] }}
                              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                              className="absolute left-0 right-0 h-[2px] bg-white shadow-[0_0_10px_white] z-10"
                           />
                      </div>

                     <div>
                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Diagnose & Broadcast</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">Submit your hardware fault. Our algorithms distribute your case to specialized experts instantly.</p>
                     </div>
                  </div>
                </Step>
                <Step>
                   <div className="flex flex-col items-center text-center space-y-8">
                       {/* Magic Visual 3: Solution Lock */}
                       <div className="relative">
                          <motion.div 
                             initial={{ scale: 0 }}
                             animate={{ scale: 1 }}
                             transition={{ type: "spring", bounce: 0.5 }}
                             className="w-32 h-32 bg-white text-black rounded-full flex items-center justify-center text-5xl shadow-[0_0_50px_rgba(255,255,255,0.3)]"
                          >
                             <motion.div
                               initial={{ scale: 0, opacity: 0 }}
                               animate={{ scale: 1, opacity: 1 }}
                               transition={{ delay: 0.3 }}
                             >
                               <ShieldCheck size={48} strokeWidth={2.5} />
                             </motion.div>
                          </motion.div>
                          <motion.div 
                             animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                             transition={{ repeat: Infinity, duration: 2 }}
                             className="absolute inset-0 bg-white rounded-full -z-10"
                          />
                       </div>

                     <div>
                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Protocol Solved</h2>
                        <p className="text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">Receive verified schematics, part numbers, or expert guidance. Close the case.</p>
                     </div>
                  </div>
                </Step>
              </Stepper>
           </div>
        </section>

        {/* --- TESTIMONIALS --- */}
        <section className="px-4">
           {testimonials.length > 0 && <Testimonials testimonials={testimonials} />}
        </section>

        {/* --- CTA --- */}
        <section className="px-4 py-20 text-center relative overflow-hidden" ref={proximityContainerRef} style={{position: 'relative'}}>
             {/* Glow effect */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />
             
              <div className="relative z-10 max-w-4xl mx-auto space-y-8">
                  <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-500 tracking-tight" style={{ lineHeight: '1.2', paddingBottom: '0.1em' /* Prevent clipping */ }}>
                    <VariableProximity
                      label={'Ready to Fix It?'}
                      className={'variable-proximity-demo cursor-default'}
                      fromFontVariationSettings="'wght' 400, 'opsz' 9"
                      toFontVariationSettings="'wght' 900, 'opsz' 40"
                      containerRef={proximityContainerRef}
                      radius={150}
                      falloff='linear'
                      style={{ display: 'inline-block' }}
                    />
                  </h2>
                  <p className="text-xl text-zinc-600 dark:text-zinc-200 max-w-2xl mx-auto">
                    Join the fastest growing electronics community in Algeria today. It&apos;s free and always will be for technicians.
                 </p>
                 <Link href="/register">
                    <Button size="lg" className="rounded-full h-16 px-12 text-lg font-bold bg-zinc-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-neutral-200 shadow-xl">
                       Get Started Now
                    </Button>
                 </Link>
             </div>
        </section>

      </div>
    </div>
  );
}
