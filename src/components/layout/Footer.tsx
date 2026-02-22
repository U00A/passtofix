import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Send, Heart, Zap, Shield, HelpCircle, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import DecryptedText from '@/components/ui/DecryptedText';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-zinc-900 bg-black text-zinc-400 overflow-hidden z-40 selection:bg-[#ccff00] selection:text-black">
        {/* Background Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>

        <div className="relative z-10 container max-w-screen-2xl px-6 md:px-12 py-16 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
                
                {/* Brand & Newsletter - Spans 5 columns */}
                <div className="lg:col-span-4 space-y-8">
                     <div className="flex items-center gap-3 group select-none">
                         <div className="relative h-11 w-11 bg-black border border-[#ccff00]/50 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300">
                            <Image 
                                src="/images/logo.jpg" 
                                alt="SGMHA Logo" 
                                fill 
                                className="object-cover" 
                            />
                         </div>
                         <div className="flex flex-col">
                             <h2 className="font-bold text-xl tracking-tight text-white font-mono uppercase">
                                <DecryptedText 
                                    text="SGMHA.SYS" 
                                    animateOn="hover" 
                                    speed={100} 
                                    maxIterations={10} 
                                    className="cursor-pointer"
                                />
                             </h2>
                             <span className="text-[10px] uppercase tracking-widest text-[#ccff00] font-mono">Central Node</span>
                         </div>
                     </div>
                     
                     <p className="text-zinc-500 font-mono text-xs leading-relaxed max-w-sm uppercase tracking-wider">
                        Algeria&apos;s premier protocol for certified electronics repair, schematics exchange, and expert networking.
                     </p>

                     <div className="pt-2">
                        <label className="text-xs font-mono font-bold text-white mb-3 block uppercase tracking-widest border-l-2 border-[#ccff00] pl-2">Establish Uplink</label>
                        <div className="flex gap-0 max-w-sm">
                           <Input 
                               type="email" 
                               placeholder="ENTER_EMAIL_ADDRESS" 
                               className="bg-zinc-950 border-zinc-800 focus-visible:ring-0 focus-visible:border-[#ccff00] h-10 rounded-none text-xs font-mono uppercase placeholder:text-zinc-700"
                           />
                           <Button size="icon" className="h-10 w-10 shrink-0 rounded-none bg-[#ccff00] text-black hover:bg-white transition-colors">
                              <Terminal className="h-4 w-4" />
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
                        <h3 className="text-[10px] font-mono font-bold text-white uppercase tracking-widest flex items-center gap-2 border-b border-zinc-900 pb-2">
                            <Zap className="w-3.5 h-3.5 text-[#ccff00]" /> SYSTEM
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Terminal Feed', href: '/feed' },
                                { label: 'Active Logs', href: '/problems' },
                                { label: 'Data Vault', href: '/marketplace' },
                                { label: 'Expert Nodes', href: '/experts' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="text-xs font-mono tracking-wider text-zinc-500 hover:text-[#ccff00] transition-colors relative group">
                                        <span className="absolute -left-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#ccff00]">&gt;</span>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Support */}
                    <div className="space-y-6">
                        <h3 className="text-[10px] font-mono font-bold text-white uppercase tracking-widest flex items-center gap-2 border-b border-zinc-900 pb-2">
                            <HelpCircle className="w-3.5 h-3.5 text-[#ccff00]" /> DIRECTIVE
                        </h3>
                         <ul className="space-y-3">
                            {[
                                { label: 'Manuals', href: '/help' },
                                { label: 'Protocols', href: '/guidelines' },
                                { label: 'Comms', href: '/contact' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="text-xs font-mono tracking-wider text-zinc-500 hover:text-[#ccff00] transition-colors relative group">
                                        <span className="absolute -left-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#ccff00]">&gt;</span>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Legal */}
                    <div className="space-y-6">
                        <h3 className="text-[10px] font-mono font-bold text-white uppercase tracking-widest flex items-center gap-2 border-b border-zinc-900 pb-2">
                            <Shield className="w-3.5 h-3.5 text-[#ccff00]" /> SECURITY
                        </h3>
                         <ul className="space-y-3">
                            {[
                                { label: 'T.O.S', href: '/terms' },
                                { label: 'Privacy', href: '/privacy' },
                                { label: 'Cookies', href: '/cookies' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="text-xs font-mono tracking-wider text-zinc-500 hover:text-[#ccff00] transition-colors relative group">
                                        <span className="absolute -left-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#ccff00]">&gt;</span>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <p className="text-[10px] font-mono tracking-widest text-zinc-600 uppercase order-2 md:order-1">
                      © {currentYear} SGMHA_SYS. INIT: ALGERIA. Status: ONLINE.
                    </p>
                </div>
                
                {/* Socials & Language */}
                <div className="flex items-center gap-4 md:gap-6 order-1 md:order-2">
                   {/* Language Switcher */}
                   <div className="flex items-center gap-1 bg-zinc-950 border border-zinc-800 p-0.5">
                      {['EN', 'FR', 'AR'].map((lang, i) => (
                          <button key={lang} className={`px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest transition-all ${i === 0 ? 'bg-[#ccff00] text-black' : 'text-zinc-600 hover:text-white hover:bg-zinc-900'}`}>
                              {lang}
                          </button>
                      ))}
                   </div>

                   <div className="w-px h-4 bg-zinc-800 hidden md:block"></div>

                    <div className="flex gap-2">
                       {[Facebook, Twitter, Instagram].map((Icon, i) => (
                           <Button key={i} variant="ghost" size="icon" className="h-8 w-8 rounded-none text-zinc-600 hover:text-[#ccff00] hover:bg-[#ccff00]/10 border border-transparent hover:border-[#ccff00]/30 transition-colors">
                               <Icon className="h-3.5 w-3.5" />
                           </Button>
                       ))}
                    </div>
                </div>
            </div>
        </div>
    </footer>
  );
}
