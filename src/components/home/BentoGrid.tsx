"use client";
import React from "react";
import { motion } from "framer-motion";
import { Wrench, ShoppingBag, ShieldCheck, Users, Video, Cpu, Package, Zap } from "lucide-react";
import { BentoGrid as AceternityBento, BentoGridItem } from "@/components/ui/bento-grid";

export default function BentoGrid({ memberCount }: { memberCount: number }) {
  const items = [
    {
      title: "Expert Consultations",
      description: "Get direct video help from verified technicians who know your exact device.",
      header: <SkeletonOne />,
      icon: <Wrench className="h-4 w-4 text-primary" />,
      className: "md:col-span-2",
    },
    {
      title: "Rare Parts Marketplace",
      description: "Find components you can't get anywhere else.",
      header: <SkeletonTwo />,
      icon: <ShoppingBag className="h-4 w-4 text-primary" />,
      className: "md:col-span-1",
    },
    {
      title: "Trusted Community",
      description: `Join ${memberCount.toLocaleString()}+ professionals sharing knowledge.`,
      header: <SkeletonThree />,
      icon: <Users className="h-4 w-4 text-primary" />,
      className: "md:col-span-1",
    },
    {
      title: "Secure Payments",
      description: "Escrow protection for every transaction.",
      header: <SkeletonFour />,
      icon: <ShieldCheck className="h-4 w-4 text-primary" />,
      className: "md:col-span-2",
    },
  ];

  return (
    <section className="py-20 md:py-28 relative z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16">
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-5 mx-auto"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{ display: "flex", width: "fit-content", margin: "0 auto 1.25rem auto" }}
        >
          <Zap className="h-3.5 w-3.5" />
          Platform Features
        </motion.div>
        <h2 className="text-3xl md:text-5xl font-bold text-center">
          <span className="bg-gradient-to-r from-foreground via-foreground/80 to-foreground bg-clip-text text-transparent">
            Everything You Need
          </span>
        </h2>
        <p className="text-muted-foreground text-center mt-4 max-w-xl mx-auto text-lg">
          A complete toolkit for electronics repair, buying, selling, and learning.
        </p>
      </div>
      <AceternityBento className="max-w-5xl mx-auto md:auto-rows-[20rem] px-4">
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

// --- Premium Animated Skeleton Headers ---

const SkeletonOne = () => (
  <motion.div
    initial="initial"
    whileHover="animate"
    className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex-col relative overflow-hidden border border-border/30"
  >
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,hsl(var(--primary)/0.15),transparent_70%)]" />
    <motion.div
      variants={{ initial: { opacity: 0.6 }, animate: { opacity: 1 } }}
      className="h-full w-full flex items-center justify-center gap-4 p-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
          <Video className="w-6 h-6 text-primary" />
        </div>
        <div className="space-y-1.5">
          <div className="text-sm font-semibold text-foreground/80">Live Support</div>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-green-500"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const SkeletonTwo = () => (
  <motion.div
    initial="initial"
    whileHover="animate"
    className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-accent/10 to-primary/5 flex-col relative overflow-hidden border border-border/30"
  >
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--accent)/0.12),transparent_60%)]" />
    <motion.div
      variants={{ initial: { y: 0 }, animate: { y: -4 } }}
      className="h-full w-full flex items-center justify-center p-4"
    >
      <div className="grid grid-cols-3 gap-2">
        {[Cpu, Package, Zap].map((Icon, i) => (
          <motion.div
            key={i}
            className="w-12 h-12 rounded-lg bg-background/80 border border-border/50 flex items-center justify-center shadow-sm"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
          >
            <Icon className="w-5 h-5 text-muted-foreground" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  </motion.div>
);

const SkeletonThree = () => (
  <motion.div
    initial="initial"
    whileHover="animate"
    className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-green-500/10 to-primary/5 flex-col relative overflow-hidden border border-border/30"
  >
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,hsl(var(--primary)/0.1),transparent_60%)]" />
    <div className="h-full w-full flex items-center justify-center p-4">
      <div className="flex -space-x-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="w-10 h-10 rounded-full border-2 border-background flex items-center justify-center text-xs font-bold shadow-md"
            style={{
              background: `hsl(${200 + i * 30}, 60%, ${50 + i * 5}%)`,
              color: 'white',
            }}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            {String.fromCharCode(65 + i)}
          </motion.div>
        ))}
        <motion.div
          className="w-10 h-10 rounded-full border-2 border-background bg-primary/15 text-primary flex items-center justify-center text-xs font-bold shadow-md"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          +
        </motion.div>
      </div>
    </div>
  </motion.div>
);

const SkeletonFour = () => (
  <motion.div
    initial="initial"
    whileHover="animate"
    className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/5 flex-col relative overflow-hidden border border-border/30"
  >
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(142_76%_36%/0.08),transparent_60%)]" />
    <motion.div
      variants={{ initial: { scale: 1 }, animate: { scale: 1.05 } }}
      className="h-full w-full flex items-center justify-center p-4"
    >
      <div className="flex items-center gap-3">
        <motion.div
          className="w-14 h-14 rounded-2xl bg-green-500/15 flex items-center justify-center"
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <ShieldCheck className="w-7 h-7 text-green-600 dark:text-green-400" />
        </motion.div>
        <div className="space-y-1">
          <div className="text-sm font-semibold text-foreground/80">Escrow Protected</div>
          <div className="text-xs text-muted-foreground">100% Buyer Guarantee</div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);
