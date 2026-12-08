'use client';
import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroInfographic from './components/HeroInfographic';
import PropertyGallery from './components/PropertyGallery';
import TestimonialsSection from './components/TestimonialsSection';
import RatesSection from './components/RatesSection';
import ResourceHub from './components/ResourceHub';
import TickerBanner from './components/TickerBanner';

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);

  // Spotlight card mouse tracking
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('.spotlight-card');
    const handleMouseMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    };
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Hero scroll parallax
  useEffect(() => {
    const handleScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const scrollY = window.scrollY;
      const infographic = hero.querySelector<HTMLElement>('.hero-infographic');
      if (infographic) {
        infographic.style.transform = `translateY(${scrollY * 0.12}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initial hero animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -3% 0px' }
    );
    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-parchment">
      <Header />

      {/* ═══════════════════════════════════════════════
          HERO — Infographic Loan Anatomy
      ═══════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        id="how-it-works"
        className="relative pt-20 overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #FAF6F0 0%, #F0E8DC 60%, #E8D5A3 100%)',
        }}
      >
        {/* Atmospheric depth layers */}
        {/* Layer 1: Far background blob */}
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-20"
          style={{
            background: 'radial-gradient(circle, #C2703E 0%, transparent 70%)',
            filter: 'blur(80px)',
            transform: 'translate(30%, -20%)',
          }}
        />
        {/* Layer 2: Mid atmosphere */}
        <div
          className="absolute top-20 left-0 w-[400px] h-[400px] rounded-full pointer-events-none opacity-15"
          style={{
            background: 'radial-gradient(circle, #7BA7C9 0%, transparent 70%)',
            filter: 'blur(60px)',
            transform: 'translate(-30%, 0)',
          }}
        />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pb-0">
          {/* Hero text block */}
          <div className="pt-16 pb-12 grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              {/* Badge */}
              <div className="animate-on-scroll mb-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-clay/30 bg-clay/8 text-[10px] font-semibold tracking-[0.18em] text-clay uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-clay"/>
                  Agricultural Land Finance · Est. 2008
                </span>
              </div>

              <h1 className="animate-on-scroll font-display leading-[0.95] text-loam mb-6" style={{ transitionDelay: '80ms' }}>
                <span className="block text-5xl md:text-6xl lg:text-7xl font-light text-loam/70">We underwrite</span>
                <span className="block text-5xl md:text-6xl lg:text-7xl font-semibold italic">the dirt itself.</span>
              </h1>

              <p
                className="animate-on-scroll text-lg text-muted max-w-xl leading-relaxed mb-8"
                style={{ transitionDelay: '160ms' }}
              >
                Quarter-sections of winter wheat, irrigated alfalfa pivots, and third-generation cattle ground that commercial banks won&apos;t touch. We read the land — the soil class, the water rights, the yield history — and build a loan around what the ground is actually worth.
              </p>

              <div
                className="animate-on-scroll flex flex-col sm:flex-row gap-4"
                style={{ transitionDelay: '240ms' }}
              >
                <a
                  href="#worksheet"
                  className="group inline-flex items-center gap-2.5 bg-clay text-parchment font-semibold text-[13px] uppercase tracking-wide px-7 py-4 rounded-sm hover:bg-clay-dark transition-all duration-300 shadow-clay-md hover:shadow-clay-lg btn-pulse"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v8M4 7l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="1" y="11" width="12" height="2" rx="1" fill="currentColor"/>
                  </svg>
                  Download Land Buyer&apos;s Worksheet
                </a>
                <a
                  href="#land-types"
                  className="group inline-flex items-center gap-2 bg-transparent text-loam font-medium text-[13px] px-5 py-4 rounded-sm border border-loam/20 hover:border-clay/40 hover:text-clay transition-all duration-300"
                >
                  See Land Types
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="group-hover:translate-x-0.5 transition-transform">
                    <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Right — key stats */}
            <div className="lg:col-span-5 animate-on-scroll" style={{ transitionDelay: '320ms' }}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '$2.4B', label: 'Land financed', sub: 'Since 2008' },
                  { value: '38 days', label: 'Avg. close time', sub: 'vs. 65-day industry avg' },
                  { value: '14', label: 'Ag states', sub: 'Great Plains coverage' },
                  { value: '94%', label: 'Close as quoted', sub: 'No bait-and-switch' },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className="bg-parchment/60 backdrop-blur-sm border border-parchment-darker/60 rounded p-5"
                    style={{ transitionDelay: `${320 + i * 60}ms` }}
                  >
                    <div className="font-display text-3xl text-clay font-semibold leading-none mb-1">{stat.value}</div>
                    <div className="text-[12px] font-semibold text-loam">{stat.label}</div>
                    <div className="text-[10px] text-muted mt-0.5">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Infographic — full width */}
          <div className="hero-infographic animate-on-scroll" style={{ transitionDelay: '400ms' }}>
            <div className="border border-parchment-darker/50 rounded-t overflow-hidden shadow-loam-md bg-parchment/40 backdrop-blur-sm">
              <div className="border-b border-parchment-darker/40 px-4 py-2 flex items-center gap-2 bg-parchment/60">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-parchment-darker"/>
                  <div className="w-2.5 h-2.5 rounded-full bg-parchment-darker"/>
                  <div className="w-2.5 h-2.5 rounded-full bg-parchment-darker"/>
                </div>
                <span className="text-[10px] font-mono text-muted ml-2 uppercase tracking-widest">Acreage — Loan Anatomy · Working Farm Cross-Section</span>
              </div>
              <HeroInfographic />
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <TickerBanner />

      {/* ═══════════════════════════════════════════════
          PROPERTY GALLERY
      ═══════════════════════════════════════════════ */}
      <PropertyGallery />

      {/* ═══════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════ */}
      <TestimonialsSection />

      {/* ═══════════════════════════════════════════════
          RATES
      ═══════════════════════════════════════════════ */}
      <RatesSection />

      {/* ═══════════════════════════════════════════════
          RESOURCE HUB
      ═══════════════════════════════════════════════ */}
      <ResourceHub />

      {/* ═══════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════ */}
      <Footer />
    </div>
  );
}