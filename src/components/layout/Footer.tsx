"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Send, Heart, Zap, Shield, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import DecryptedText from '@/components/ui/DecryptedText';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();

  if (pathname.startsWith('/chat')) return null;

  return (
    <footer className="relative w-full border-t border-border bg-background/50 text-foreground overflow-hidden z-40 backdrop-blur-sm">
        <div className="relative z-10 container max-w-screen-2xl px-6 md:px-12 py-16 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
                
                {/* Brand & Newsletter - Spans 5 columns */}
                <div className="lg:col-span-4 space-y-8">
                     <div className="flex items-center gap-3 group select-none">
                         <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-card border border-border flex items-center justify-center shadow-sm">
                            <Image 
                                src="/images/logo.png" 
                                alt="SGMHA Logo" 
                                fill 
                                className="object-cover" 
                            />
                         </div>
                         <div className="flex flex-col">
                             <h2 className="font-bold text-xl tracking-tight text-foreground">
                                <DecryptedText 
                                    text="SGMHA HUB" 
                                    animateOn="hover" 
                                    speed={100} 
                                    maxIterations={10} 
                                    className="cursor-pointer"
                                />
                             </h2>
                             <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Electronics Ecosystem</span>
                         </div>
                     </div>
                     
                     <p className="text-muted-foreground leading-relaxed text-sm max-w-sm">
                        Algeria&apos;s premier platform for certified electronics repair, schematics, and expert community.
                     </p>

                     <div className="pt-2">
                        <label className="text-xs font-semibold text-foreground mb-3 block">Subscribe to our newsletter</label>
                        <div className="flex gap-2 max-w-sm">
                           <Input 
                               type="email" 
                               placeholder="Email address" 
                               className="bg-card border-border focus-visible:ring-ring h-10 rounded-full px-5 text-sm"
                           />
                           <Button size="icon" className="h-10 w-10 shrink-0 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                              <Send className="h-4 w-4 ml-0.5" />
                           </Button>
                        </div>
                     </div>
                </div>

                {/* Spacer */}
                <div className="hidden lg:block lg:col-span-2" />

                {/* Links - Spans 6 columns */}
                <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-8">
                    {/* Column 1: Platform */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold text-foreground uppercase tracking-widest flex items-center gap-2">
                            <Zap className="w-3.5 h-3.5" /> Platform
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Smart Feed', href: '/feed' },
                                { label: 'Community Problems', href: '/problems' },
                                { label: 'Marketplace', href: '/marketplace' },
                                { label: 'Experts', href: '/experts' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Support */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold text-foreground uppercase tracking-widest flex items-center gap-2">
                            <HelpCircle className="w-3.5 h-3.5" /> Support
                        </h3>
                         <ul className="space-y-3">
                            {[
                                { label: 'Help Center', href: '/help' },
                                { label: 'Guidelines', href: '/guidelines' },
                                { label: 'Contact', href: '/contact' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Legal */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold text-foreground uppercase tracking-widest flex items-center gap-2">
                            <Shield className="w-3.5 h-3.5" /> Legal
                        </h3>
                         <ul className="space-y-3">
                            {[
                                { label: 'Terms', href: '/terms' },
                                { label: 'Privacy', href: '/privacy' },
                                { label: 'Cookies', href: '/cookies' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5 order-2 md:order-1">
                      © {currentYear} SGMHA Inc. Made in Algeria.
                    </p>
                </div>
                
                {/* Socials & Language */}
                <div className="flex items-center gap-4 md:gap-6 order-1 md:order-2">
                   {/* Language Switcher */}
                   <div className="flex items-center gap-1 bg-muted rounded-full p-1 border border-border">
                      {['EN', 'FR', 'AR'].map((lang, i) => (
                          <button key={lang} className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all ${i === 0 ? 'bg-background text-foreground shadow-sm ring-1 ring-border' : 'text-muted-foreground hover:text-foreground'}`}>
                              {lang}
                          </button>
                      ))}
                   </div>

                   <div className="w-px h-4 bg-border hidden md:block"></div>

                    <div className="flex gap-1">
                       {[Facebook, Twitter, Instagram].map((Icon, i) => (
                           <Button key={i} variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full">
                               <Icon className="h-4 w-4" />
                           </Button>
                       ))}
                    </div>
                </div>
            </div>
        </div>
    </footer>
  );
}
