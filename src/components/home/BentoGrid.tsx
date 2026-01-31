"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "framer-motion";
import { Wrench, ShoppingBag, ShieldCheck, Users } from "lucide-react";
import { BentoGrid as AceternityBento, BentoGridItem } from "@/components/ui/bento-grid";

export default function BentoGrid({ memberCount }: { memberCount: number }) {
  const items = [
    {
      title: "Expert Consultations",
      description: "Get direct video help from verified technicians.",
      header: <SkeletonOne />,
      icon: <Wrench className="h-4 w-4 text-neutral-500" />,
      className: "md:col-span-2",
    },
    {
      title: "Rare Parts Marketplace",
      description: "Find components you can't get anywhere else.",
      header: <SkeletonTwo />,
      icon: <ShoppingBag className="h-4 w-4 text-neutral-500" />,
      className: "md:col-span-1",
    },
    {
      title: "Trusted Community",
      description: `Join ${memberCount}+ professionals sharing knowledge.`,
      header: <SkeletonThree />,
      icon: <Users className="h-4 w-4 text-neutral-500" />,
      className: "md:col-span-1",
    },
    {
      title: "Secure Payments",
      description: "Escrow protection for every transaction.",
      header: <SkeletonFour />,
      icon: <ShieldCheck className="h-4 w-4 text-neutral-500" />,
      className: "md:col-span-2",
    },
  ];

  return (
    <section className="py-20 relative z-10">
       <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
           <h2 className="text-3xl md:text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">Everything You Need</h2>
       </div>
      <AceternityBento className="max-w-4xl mx-auto md:auto-rows-[20rem]">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            icon={item.icon}
            className={item.className}
          />
        ))}
      </AceternityBento>
    </section>
  );
}

const SkeletonOne = () => (
  <motion.div
    initial="initial"
    whileHover="animate"
    className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 flex-col space-y-2 relative overflow-hidden border border-white/10"
  >
      <div className="absolute inset-0 bg-grid-white/[0.02]" />
      <motion.div variants={{ initial: { opacity: 0.5 }, animate: { opacity: 1 } }} className="h-full w-full flex items-center justify-center">
         <div className="text-4xl">👨‍🔧</div>
      </motion.div>
  </motion.div>
);
const SkeletonTwo = () => (
  <motion.div
    initial="initial"
    whileHover="animate"
    className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 flex-col space-y-2 border border-white/10 relative overflow-hidden"
  >
      <div className="absolute inset-0 bg-dot-white/[0.2]" />
      <motion.div variants={{ initial: { scale: 1 }, animate: { scale: 1.1 } }} className="h-full w-full flex items-center justify-center">
         <div className="text-4xl">🔌</div>
      </motion.div>
  </motion.div>
);
const SkeletonThree = () => (
  <motion.div
    initial="initial"
    whileHover="animate"
    className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 flex-col space-y-2 border border-white/10"
  >
     <div className="h-full w-full flex items-center justify-center">
         <div className="text-4xl">🇩🇿</div>
      </div>
  </motion.div>
);
const SkeletonFour = () => (
  <motion.div
    initial="initial"
    whileHover="animate"
    className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 flex-col space-y-2 border border-white/10"
  >
       <div className="h-full w-full flex items-center justify-center bg-green-500/10">
         <div className="text-4xl">🔒</div>
      </div>
  </motion.div>
);
