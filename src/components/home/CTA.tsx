"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-24 relative z-10 overflow-hidden">
       <div className="absolute inset-0 bg-primary/20 backdrop-blur-sm" />
       <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
       <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-accent/50 opacity-50" />
       
       <div className="container relative z-10 px-4 md:px-6 text-center text-primary-foreground space-y-8">
           <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Ready to Fix It?
           </h2>
           <p className="mx-auto max-w-[600px] text-primary-foreground/90 md:text-xl">
              Join the fastest growing electronics community in Algeria today. It&apos;s free.
           </p>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                 <Button size="lg" variant="secondary" className="rounded-full px-8 h-12 text-base font-semibold w-full sm:w-auto">
                    Get Started Now
                 </Button>
              </Link>
           </div>
       </div>
    </section>
  );
}
