"use client";

import { Facebook, Twitter, Instagram, Send, Zap, Shield, HelpCircle } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-zinc-200 dark:border-white/10 bg-white/30 dark:bg-black/30 text-zinc-900 dark:text-white overflow-hidden z-40 backdrop-blur-sm">
        <div className="relative z-10 container max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
                
                {/* Brand & Newsletter - Spans 5 columns */}
                <div className="lg:col-span-4 space-y-8">
                     <div className="flex items-center gap-3 select-none">
                         <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-white dark:bg-black border border-zinc-200 dark:border-white/10 flex items-center justify-center shadow-sm">
                            <div className="w-6 h-6 bg-gradient-to-br from-zinc-800 to-zinc-600 dark:from-white dark:to-zinc-300 rounded-sm" />
                         </div>
                         <div className="flex flex-col">
                             <h2 className="font-bold text-xl tracking-tight text-zinc-900 dark:text-white">
                                SGMHA HUB
                             </h2>
                             <span className="text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-medium">Electronics Ecosystem</span>
                         </div>
                     </div>
                     
                     <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm max-w-sm">
                        Algeria&apos;s premier platform for certified electronics repair, schematics, and expert community.
                     </p>

                     <div className="pt-2">
                        <label className="text-xs font-semibold text-zinc-900 dark:text-white mb-3 block">Subscribe to our newsletter</label>
                        <div className="flex gap-2 max-w-sm">
                           <input 
                               type="email" 
                               placeholder="Email address" 
                               className="bg-white dark:bg-black border border-zinc-200 dark:border-white/10 rounded-full px-5 py-2 text-sm flex-1 outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-white/20"
                           />
                           <button className="h-10 w-10 shrink-0 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors flex items-center justify-center">
                              <Send className="h-4 w-4" />
                           </button>
                        </div>
                     </div>
                </div>

                {/* Spacer */}
                <div className="hidden lg:block lg:col-span-2" />

                {/* Links - Spans 6 columns */}
                <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-8">
                    {/* Column 1: Platform */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                            <Zap className="w-3.5 h-3.5" /> Platform
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Smart Feed', href: '#feed' },
                                { label: 'Community Problems', href: '#problems' },
                                { label: 'Marketplace', href: '#marketplace' },
                                { label: 'Experts', href: '#experts' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <a href={item.href} className="text-sm text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Support */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                            <HelpCircle className="w-3.5 h-3.5" /> Support
                        </h3>
                         <ul className="space-y-3">
                            {[
                                { label: 'Help Center', href: '#help' },
                                { label: 'Guidelines', href: '#guidelines' },
                                { label: 'Contact', href: '#contact' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <a href={item.href} className="text-sm text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Legal */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                            <Shield className="w-3.5 h-3.5" /> Legal
                        </h3>
                         <ul className="space-y-3">
                            {[
                                { label: 'Terms', href: '#terms' },
                                { label: 'Privacy', href: '#privacy' },
                                { label: 'Cookies', href: '#cookies' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <a href={item.href} className="text-sm text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors">
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-zinc-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 order-2 md:order-1">
                      © {currentYear} SGMHA Inc. Made in Algeria.
                    </p>
                </div>
                
                {/* Socials & Language */}
                <div className="flex items-center gap-4 md:gap-6 order-1 md:order-2">
                   {/* Language Switcher */}
                   <div className="flex items-center gap-1 bg-zinc-100 dark:bg-white/10 rounded-full p-1 border border-zinc-200 dark:border-white/10">
                      {['EN', 'FR', 'AR'].map((lang, i) => (
                          <button key={lang} className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all ${i === 0 ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm ring-1 ring-zinc-200 dark:ring-white/10' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}`}>
                              {lang}
                          </button>
                      ))}
                   </div>

                   <div className="w-px h-4 bg-zinc-200 dark:bg-white/10 hidden md:block"></div>

                    <div className="flex gap-1">
                       {[Facebook, Twitter, Instagram].map((Icon, i) => (
                           <button key={i} className="h-8 w-8 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 rounded-full transition-all flex items-center justify-center">
                               <Icon className="h-4 w-4" />
                           </button>
                       ))}
                    </div>
                </div>
            </div>
        </div>
    </footer>
  );
}
