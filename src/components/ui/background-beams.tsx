"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BackgroundBeams = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "absolute h-full w-full inset-0 bg-neutral-950 overflow-hidden",
        className
      )}
    >
      <div className="absolute h-full w-full pointer-events-none inset-0 flex items-center justify-center bg-neutral-950 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="absolute w-full h-[100%] bg-neutral-950 [mask-image:radial-gradient(ellipse_at_center,transparent,black)]"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/algochurn/image/upload/v1584799778/Grid_Pattern_2_ccxhmZ.svg')] opacity-[0.2] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>

      {/* Moving Gradients */}
      <motion.div
        animate={{
          x: ["0%", "100%", "0%"],
          y: ["0%", "50%", "0%"],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
          repeatType: "mirror",
        }}
        className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] bg-purple-500/30 rounded-full blur-3xl opacity-20"
      />
      <motion.div
        animate={{
          x: ["100%", "0%", "100%"],
          y: ["50%", "0%", "50%"],
           scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
          repeatType: "mirror",
        }}
        className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] bg-blue-500/20 rounded-full blur-3xl opacity-20"
      />
       <motion.div
        animate={{
          x: ["50%", "0%", "50%"],
          y: ["50%", "100%", "50%"],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
          repeatType: "mirror",
        }}
        className="absolute top-[30%] left-[30%] h-[400px] w-[400px] bg-green-500/20 rounded-full blur-3xl opacity-20"
      />
    </div>
  );
};
