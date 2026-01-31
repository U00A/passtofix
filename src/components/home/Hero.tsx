"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";

interface HeroProps {
  stats: {
    userCount: number;
    solvedCount: number;
    itemsCount: number;
  };
}

export default function Hero({ stats }: HeroProps) {
  return (
    <div className="h-[40rem] w-full rounded-md bg-transparent relative z-10 flex flex-col items-center justify-center antialiased border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto p-4 relative z-10 w-full pt-20 md:pt-0">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="text-center"
        >
             <h1 className="text-4xl md:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 font-sans font-bold leading-tight tracking-tight mb-8">
                The Heart of <br/>
                <span className="text-white">Algerian Electronics</span>
             </h1>
             
             <p className="text-neutral-500 max-w-2xl mx-auto mb-10 text-base md:text-lg">
                Join the largest community of technicians. Repair devices, find rare parts, and grow your business with trusted experts. Proven by <strong>{stats.solvedCount}+</strong> solved cases.
             </p>

             <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button asChild size="lg" className="rounded-full h-12 px-8 text-base bg-white text-black hover:bg-neutral-200 border-0 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transform hover:-translate-y-1">
                    <Link href="/problems/new">
                       Ask a Question <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                 </Button>
                 
                 <Button asChild variant="outline" size="lg" className="rounded-full h-12 px-8 text-base border-neutral-700 text-neutral-300 hover:bg-neutral-900 hover:text-white transition-all">
                    <Link href="/marketplace">
                       Browse Parts
                    </Link>
                 </Button>
             </div>

             <div className="mt-12 grid grid-cols-3 gap-8 max-w-3xl mx-auto border-t border-white/10 pt-8">
                <div className="text-center">
                   <div className="text-3xl font-bold text-white mb-1 flex justify-center items-center">
                      <AnimatedNumber value={stats.userCount} />+
                   </div>
                   <div className="text-sm text-neutral-500 uppercase tracking-wider">Active Members</div>
                </div>
                <div className="text-center border-l border-white/10 border-r">
                   <div className="text-3xl font-bold text-white mb-1 flex justify-center items-center">
                      <AnimatedNumber value={stats.solvedCount} />+
                   </div>
                   <div className="text-sm text-neutral-500 uppercase tracking-wider">Solutions</div>
                </div>
                <div className="text-center">
                   <div className="text-3xl font-bold text-white mb-1 flex justify-center items-center">
                      <AnimatedNumber value={stats.itemsCount} />+
                   </div>
                   <div className="text-sm text-neutral-500 uppercase tracking-wider">Rare Parts</div>
                </div>
             </div>
        </motion.div>
      </div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/50 via-black to-black opacity-80">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>
    </div>
  );
}
