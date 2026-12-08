'use client';
import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-parchment-darker/60 bg-parchment/92 backdrop-blur-md shadow-loam-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group" aria-label="Acreage Home">
          <AppLogo
            size={32}
            iconName="HomeModernIcon"
            text="Acreage"
            className="text-loam font-display font-semibold tracking-tight text-xl"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {[
            { label: 'How It Works', href: '#how-it-works' },
            { label: 'Land Types', href: '#land-types' },
            { label: 'Rates', href: '#rates' },
            { label: 'Stories', href: '#stories' },
          ]?.map((item) => (
            <a
              key={item?.label}
              href={item?.href}
              className="text-[13px] font-medium text-loam-lighter hover:text-clay transition-colors duration-200 tracking-wide"
            >
              {item?.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#rates"
            className="hidden sm:block text-[13px] font-medium text-sky hover:text-sky-dark transition-colors duration-200"
          >
            Today&apos;s Rates
          </a>
          <a
            href="#worksheet"
            className="group relative inline-flex items-center gap-2 bg-clay text-parchment text-[12px] font-semibold tracking-wide uppercase px-5 py-2.5 rounded-sm hover:bg-clay-dark transition-all duration-300 shadow-clay-sm hover:shadow-clay-md"
          >
            <span>Get Worksheet</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-loam"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {menuOpen ? (
                <path d="M4 4l12 12M4 16L16 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              ) : (
                <>
                  <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-parchment/98 backdrop-blur-md border-t border-parchment-darker px-6 py-6 flex flex-col gap-5">
          {[
            { label: 'How It Works', href: '#how-it-works' },
            { label: 'Land Types', href: '#land-types' },
            { label: 'Rates', href: '#rates' },
            { label: 'Stories', href: '#stories' },
          ]?.map((item) => (
            <a
              key={item?.label}
              href={item?.href}
              className="text-sm font-medium text-loam hover:text-clay transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item?.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}