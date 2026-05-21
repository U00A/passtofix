"use client";

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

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
          ? 'bg-white/90 backdrop-blur-xl border-b border-black/[0.06] shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between h-16 lg:h-20">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className={`font-bold text-xl lg:text-2xl transition-colors ${
            scrolled ? 'text-black' : 'text-black'
          }`}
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
              className={`text-sm font-medium transition-colors hover:text-[var(--accent)] ${
                scrolled ? 'text-[var(--gray-500)]' : 'text-[var(--gray-500)]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-4">
          <button className="text-sm font-medium text-[var(--gray-500)] hover:text-black transition-colors">
            Log In
          </button>
          <button className="btn-primary text-sm py-2.5 px-5">Get Started</button>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6 text-black" />
          ) : (
            <Menu className="w-6 h-6 text-black" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 absolute top-full left-0 right-0 shadow-lg">
          <div className="section-container py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.target}
                onClick={(e) => handleNavClick(e, link.target)}
                className="text-sm font-medium text-[var(--gray-500)] hover:text-black py-3 px-4 rounded-xl hover:bg-gray-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-gray-100 mt-2">
              <button className="text-sm font-medium text-[var(--gray-500)] py-3 px-4 text-left">
                Log In
              </button>
              <button className="btn-primary text-sm py-3">Get Started</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
