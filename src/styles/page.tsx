"use client";

import { getHomeStats, getRecentTestimonials, getFeaturedMarketplaceItems } from "@/lib/actions/home";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, ShieldCheck } from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import Testimonials from "@/components/home/Testimonials";
import HeroSearchBar from "@/components/landing/HeroSearchBar";
import FeaturedExperts from "@/components/landing/FeaturedExperts";

import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import Stepper, { Step } from "@/components/ui/Stepper";
import InfiniteMenu from "@/components/ui/InfiniteMenu";
import UnifiedFeed from "@/components/feed/UnifiedFeed";
import DarkVeil from "@/components/ui/DarkVeil";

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
             className="text-center max-w-5xl mx-auto"
           >
               <h1 className="text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-white dark:to-neutral-400 mb-6 tracking-tight drop-shadow-sm">
                  The Heart of <br/>
                  <span className="text-primary drop-shadow-md">Algerian Electronics</span>
               </h1>
               
               <p className="text-zinc-700 dark:text-neutral-300 max-w-2xl mx-auto mb-12 text-lg md:text-xl leading-relaxed font-medium drop-shadow-sm">
                  Join the largest community of technicians. Repair devices, find rare parts, and grow your business with trusted experts. Proven by <strong>{stats.solvedCount}+</strong> solved cases.
               </p>

               <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
                    <Button asChild size="lg" className="rounded-full h-14 px-10 text-lg bg-zinc-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-neutral-200 border-0 shadow-xl transition-all transform hover:-translate-y-1">
                      <Link href="/problems/new">
                         Ask a Question <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                   </Button>
                   
                   <Button asChild variant="outline" size="lg" className="rounded-full h-14 px-10 text-lg border-zinc-300 dark:border-white/20 bg-white/80 dark:bg-black/20 backdrop-blur-md text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-all shadow-md">
                      <Link href="/marketplace">
                         Browse Parts
                      </Link>
                   </Button>
               </div>

               {/* Search Bar */}
               <div className="mb-20">
                  <HeroSearchBar />
               </div>

               {/* Stats Row */}
               <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto border-t border-zinc-200 dark:border-white/10 pt-8">
                  <div className="text-center">
                     <div className="text-4xl font-bold text-zinc-900 dark:text-white mb-1 flex justify-center items-center">
                        <AnimatedNumber value={stats.userCount} />+
                     </div>
                     <div className="text-sm text-zinc-500 dark:text-neutral-500 uppercase tracking-wider font-medium">Active Members</div>
                  </div>
                  <div className="text-center border-l border-r border-zinc-200 dark:border-white/10">
                     <div className="text-4xl font-bold text-zinc-900 dark:text-white mb-1 flex justify-center items-center">
                        <AnimatedNumber value={stats.solvedCount} />+
                     </div>
                     <div className="text-sm text-zinc-500 dark:text-neutral-500 uppercase tracking-wider font-medium">Solutions</div>
                  </div>
                  <div className="text-center">
                     <div className="text-4xl font-bold text-zinc-900 dark:text-white mb-1 flex justify-center items-center">
                        <AnimatedNumber value={stats.itemsCount} />+
                     </div>
                     <div className="text-sm text-zinc-500 dark:text-neutral-500 uppercase tracking-wider font-medium">Rare Parts</div>
                  </div>
               </div>
           </motion.div>
        </section>

        {/* --- FEATURED EXPERTS --- */}
        <FeaturedExperts />

        {/* --- FEATURED PARTS (3D CARDS - B&W Style) --- */}
        {featuredItems.length > 0 && (
          <section className="px-4">
            <div className="max-w-7xl mx-auto">
               <div className="text-center mb-16">
                   <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">Featured Parts</h2>
                   <p className="text-zinc-600 dark:text-neutral-500">Rare finds from our trusted sellers</p>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                  {featuredItems.map((item) => (
                    <CardContainer key={item.id} className="inter-var">
                      <CardBody className="bg-white dark:bg-black border border-zinc-200 dark:border-white/10 relative group/card hover:shadow-xl dark:hover:shadow-white/[0.05] w-auto sm:w-[22rem] h-auto rounded-xl p-6">
                        
                        <CardItem translateZ="50" className="w-full mb-4">
                           <Image
                            src={item.images[0]?.url || "/images/placeholder.jpg"}
                            height="1000"
                            width="1000"
                            className="h-60 w-full object-cover rounded-lg group-hover/card:shadow-xl grayscale group-hover/card:grayscale-0 transition-all duration-500"
                            alt={item.title}
                          />
                        </CardItem>

                        <CardItem
                          as="h5"
                          translateZ="60"
                          className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white mb-2"
                        >
                          {item.title}
                        </CardItem>

                        <CardItem translateZ="40" className="flex items-center mb-5">
                             {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className="w-4 h-4 text-neutral-600 fill-neutral-600" />
                             ))}
                             <span className="bg-neutral-800 text-neutral-300 text-xs font-semibold px-2.5 py-0.5 rounded ml-3">
                               5.0
                             </span>
                        </CardItem>
                        
                        <div className="flex items-center justify-between">
                            <CardItem
                              translateZ="30"
                              className="text-2xl font-bold text-zinc-900 dark:text-white"
                            >
                               {item.price.toLocaleString()} DA
                            </CardItem>
                             <Link href={`/marketplace/${item.id}`}>
                                  <CardItem
                                  translateZ="40"
                                  as="button"
                                  className="text-white bg-zinc-900 dark:bg-neutral-900 border border-zinc-800 dark:border-white/10 hover:bg-black dark:hover:bg-neutral-800 focus:ring-4 focus:outline-none focus:ring-neutral-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                                >
                                  Details
                                </CardItem>
                            </Link>
                        </div>
                      </CardBody>
                    </CardContainer>
                  ))}
               </div>
               
               <div className="text-center mt-12">
                  <Link href="/marketplace">
                     <Button variant="outline" className="border-white/10 text-neutral-400 hover:bg-white/5 hover:text-white rounded-full px-8">
                        View All Items <ArrowRight className="ml-2 h-4 w-4"/>
                     </Button>
                  </Link>
               </div>
            </div>
          </section>
        )}

        {/* --- SMART FEED (UNIFIED) --- */}
        <section className="px-4 py-12">
           <div className="max-w-4xl mx-auto">
               <div className="text-center mb-12">
                   <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">For You</h2>
                   <p className="text-zinc-600 dark:text-neutral-500 text-sm">Personalized mix of discussions and deals</p>
               </div>
               
               <UnifiedFeed />
           </div>
        </section>

        {/* --- EVERYTHING YOU NEED (Infinite 3D Menu) --- */}
        <section className="px-4 py-20">
           <div className="max-w-7xl mx-auto mb-16 text-center">
               <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-500 dark:from-white dark:to-neutral-400 mb-4">Everything You Need</h2>
               <p className="text-zinc-600 dark:text-neutral-500 max-w-2xl mx-auto">Explore the powerful ecosystem of SGMHA.</p>
           </div>
           
           <div className="max-w-7xl mx-auto h-[600px] relative">
              <InfiniteMenu 
                items={[
                  {
                    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1000&auto=format&fit=crop&grayscale',
                    link: '/problems/new',
                    title: 'Expert Consultations',
                    description: 'Get direct video help from verified technicians.'
                  },
                  {
                    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop&grayscale',
                    link: '/register',
                    title: 'Trusted Community',
                    description: `Join ${stats.userCount}+ professionals sharing knowledge.`
                  },
                  {
                     image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000&auto=format&fit=crop&grayscale',
                     link: '/marketplace',
                     title: 'Secure Payments',
                     description: 'Escrow protection for every transaction.'
                  },
                  {
                    image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?q=80&w=1000&auto=format&fit=crop&grayscale',
                    link: '/marketplace',
                    title: 'Rare Parts',
                    description: 'Find elusive components for your repairs.'
                  },
                  {
                    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd90f9?q=80&w=1000&auto=format&fit=crop&grayscale',
                    link: '/resources',
                    title: 'Repair Schematics',
                    description: 'Access thousands of technical diagrams.'
                  },
                  {
                    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop&grayscale',
                    link: '/training',
                    title: 'Expert Training',
                    description: 'Skill up with certified courses and workshops.'
                  },
                  {
                     image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=1000&auto=format&fit=crop&grayscale',
                     link: '/tools',
                     title: 'Diagnostic Tools',
                     description: 'Advanced software for modern troubleshooting.'
                  },
                  {
                    image: 'https://images.unsplash.com/photo-1566576912902-1b619d009211?q=80&w=1000&auto=format&fit=crop&grayscale',
                    link: '/marketplace',
                    title: 'Wholesale Orders',
                    description: 'Bulk pricing for professional repair shops.'
                  },
                  {
                    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1000&auto=format&fit=crop&grayscale',
                    link: '/support',
                    title: '24/7 Support',
                    description: 'Round-the-clock assistance for urgent issues.'
                  },
                  {
                    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop&grayscale',
                    link: '/forum',
                    title: 'Global Forum',
                    description: 'Connect with technicians worldwide.'
                  }
                ]}
              />
           </div>
        </section>

        {/* --- HOW IT WORKS (Enhanced) --- */}
        <section className="px-4 py-24 relative overflow-hidden">
           {/* Dynamic Background Glow */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-to-r from-neutral-900 via-black to-neutral-900 rounded-full blur-[100px] opacity-50 -z-10" />

           <div className="max-w-7xl mx-auto">
             <div className="text-center mb-20">
                 <h2 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white mb-6 uppercase tracking-tighter">
                    System <span className="text-zinc-400 dark:text-neutral-500">Workflow</span>
                 </h2>
                 <p className="text-zinc-600 dark:text-neutral-400 text-lg max-w-2xl mx-auto">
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
                         <p className="text-zinc-600 dark:text-neutral-400">All protocols verified. You are ready to join.</p>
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
                        <p className="text-zinc-600 dark:text-neutral-400 max-w-md mx-auto">Register your secure technician profile. Verification ensures a trusted network of professionals.</p>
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
                        <p className="text-zinc-600 dark:text-neutral-400 max-w-md mx-auto">Submit your hardware fault. Our algorithms distribute your case to specialized experts instantly.</p>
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
                        <p className="text-zinc-600 dark:text-neutral-400 max-w-md mx-auto">Receive verified schematics, part numbers, or expert guidance. Close the case.</p>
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
        <section className="px-4 py-20 text-center relative overflow-hidden">
             {/* Glow effect */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-white/5 blur-[120px] rounded-full pointer-events-none -z-10" />
             
              <div className="relative z-10 max-w-4xl mx-auto space-y-8">
                  <h2 className="text-4xl md:text-6xl font-bold text-zinc-900 dark:text-white tracking-tight">Ready to Fix It?</h2>
                  <p className="text-xl text-zinc-600 dark:text-neutral-400 max-w-2xl mx-auto">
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
