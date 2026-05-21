"use client";

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { label: 'Home', target: '#hero' },
  { label: 'Community', target: '#forum' },
  { label: 'Marketplace', target: '#marketplace' },
  { label: 'Experts', target: '#experts' },
  { label: 'Support', target: '#cta' },
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-[#090D10]/80 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.06] shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between h-16 lg:h-20">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="font-bold text-xl lg:text-2xl transition-colors text-black dark:text-white"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          SGMHA
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.target}
              onClick={(e) => handleNavClick(e, link.target)}
              className="text-sm font-medium transition-colors text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle />
          <button className="text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
            Log In
          </button>
          <button className="btn-primary text-sm py-2.5 px-5">Get Started</button>
        </div>

        {/* Mobile menu button & Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            className="p-2 text-black dark:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-[#090D10]/95 backdrop-blur-xl border-t border-zinc-100 dark:border-zinc-800 absolute top-full left-0 right-0 shadow-lg">
          <div className="section-container py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.target}
                onClick={(e) => handleNavClick(e, link.target)}
                className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white py-3 px-4 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-zinc-100 dark:border-zinc-800 mt-2">
              <button className="text-sm font-medium text-zinc-600 dark:text-zinc-400 py-3 px-4 text-left">
                Log In
              </button>
              <button className="btn-primary text-sm py-3 w-full">Get Started</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
