"use client";

import { Quote } from "lucide-react";
import { getInitials } from "@/lib/utils";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

interface Testimonial {
  id: string;
  content: string;
  reviewer: {
    name: string | null;
    role: string;
    image: string | null;
  };
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  if (testimonials.length === 0) return null;

  return (
    <section className="py-24 bg-transparent relative z-10">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center mb-16 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Trusted by the Community
        </h2>
        
        <div className="rounded-md flex flex-col antialiased bg-transparent dark:bg-transparent dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
           <InfiniteMovingCards
             items={testimonials.map(t => ({
               ...t,
               reviewer: {
                 ...t.reviewer,
                 name: t.reviewer.name || "Anonymous",
                 image: t.reviewer.image || undefined
               }
             }))}
             direction="right"
             speed="slow"
           />
        </div>
      </div>
    </section>
  );
}
