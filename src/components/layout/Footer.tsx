import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Send, Heart, Zap, Shield, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-border bg-transparent text-foreground overflow-hidden z-40">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
             <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
             <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 container max-w-screen-2xl px-6 md:px-12 py-16 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
                
                {/* Brand & Newsletter - Spans 5 columns */}
                <div className="lg:col-span-4 space-y-8">
                     <div className="flex items-center gap-3">
                         <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white dark:bg-black border border-zinc-200 dark:border-white/10 flex items-center justify-center shadow-lg shadow-primary/20">
                            <Image 
                                src="/images/logo.jpg" 
                                alt="SGMHA Logo" 
                                fill 
                                className="object-cover" 
                            />
                         </div>
                         <span className="font-bold text-2xl tracking-tighter text-foreground">
                            SGMHA <span className="font-light text-muted-foreground">Hub</span>
                         </span>
                     </div>
                     
                     <p className="text-muted-foreground leading-relaxed text-sm max-w-sm">
                        Algeria&apos;s premier community for electronics enthusiasts. 
                        Join thousands of experts solving problems and fixing the future, one device at a time.
                     </p>

                     <div className="pt-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3 block">Subscribe to our newsletter</label>
                        <div className="flex gap-2 max-w-sm">
                           <div className="relative flex-1 group">
                             <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-blue-600 rounded-lg blur opacity-0 group-hover:opacity-25 transition duration-500"></div>
                             <Input 
                               type="email" 
                               placeholder="Email address" 
                               className="relative bg-background border-input text-foreground placeholder:text-muted-foreground focus-visible:ring-ring focus-visible:border-primary/50 h-10 rounded-lg text-sm"
                             />
                           </div>
                           <Button size="icon" className="h-10 w-10 shrink-0 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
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
                            <Zap className="w-3.5 h-3.5 text-primary" /> Platform
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Smart Feed', href: '/feed' },
                                { label: 'Community Problems', href: '/problems' },
                                { label: 'Marketplace', href: '/marketplace' },
                                { label: 'Find Experts', href: '/experts' },
                                { label: 'Business Hub', href: '/business' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground hover:pl-1 transition-all duration-200 inline-block">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Support */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold text-foreground uppercase tracking-widest flex items-center gap-2">
                            <HelpCircle className="w-3.5 h-3.5 text-blue-500" /> Support
                        </h3>
                         <ul className="space-y-3">
                            {[
                                { label: 'Help Center', href: '/help' },
                                { label: 'Community Guidelines', href: '/guidelines' },
                                { label: 'Contact Us', href: '/contact' },
                                { label: 'Repair Guides', href: '/guides' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground hover:pl-1 transition-all duration-200 inline-block">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Legal */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-bold text-foreground uppercase tracking-widest flex items-center gap-2">
                            <Shield className="w-3.5 h-3.5 text-emerald-500" /> Legal
                        </h3>
                         <ul className="space-y-3">
                            {[
                                { label: 'Terms of Service', href: '/terms' },
                                { label: 'Privacy Policy', href: '/privacy' },
                                { label: 'Cookie Policy', href: '/cookies' },
                                { label: 'GDPR', href: '/gdpr' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground hover:pl-1 transition-all duration-200 inline-block">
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
                      © {currentYear} SGMHA Inc. Made with <Heart className="w-3 h-3 text-red-500 fill-red-500/50" /> in Algeria.
                    </p>
                </div>
                
                {/* Socials & Language */}
                <div className="flex items-center gap-4 md:gap-6 order-1 md:order-2">
                   {/* Language Switcher */}
                   <div className="flex items-center gap-1 bg-muted/50 rounded-full p-1 border border-border">
                      {['EN', 'FR', 'عربي'].map((lang, i) => (
                          <button key={lang} className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all ${i === 0 ? 'bg-background text-foreground shadow-sm ring-1 ring-border' : 'text-muted-foreground hover:text-foreground'}`}>
                              {lang}
                          </button>
                      ))}
                   </div>

                   <div className="w-px h-4 bg-border hidden md:block"></div>

                    <div className="flex gap-1">
                       {[Facebook, Twitter, Instagram].map((Icon, i) => (
                           <Button key={i} variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-accent rounded-full">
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
