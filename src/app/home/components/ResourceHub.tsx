'use client';
import React, { useRef, useEffect } from 'react';

const resources = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="2" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M7 7h6M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Land Buyer\'s Worksheet',
    subtitle: 'Fillable PDF · 12 pages',
    description: 'FSA loan eligibility checklist, soil productivity index explainer, debt-to-asset ratio calculator, and a county-by-county appraisal guide. Everything a first-time buyer needs before the first phone call.',
    cta: 'Download Free',
    ctaHref: '#worksheet',
    accent: 'bg-clay/10 text-clay border-clay/20',
    ctaStyle: 'bg-clay text-parchment hover:bg-clay-dark',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2C5.58 2 2 5.58 2 10s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Planting-to-Payment Calendar',
    subtitle: 'Interactive · Crop specific',
    description: 'Map your operation\'s cash flow cycle to your payment schedule. Corn, winter wheat, cow-calf, and alfalfa templates. Shows exactly when income arrives relative to principal and interest due dates.',
    cta: 'View Calendar',
    ctaHref: '#calendar',
    accent: 'bg-sky/10 text-sky-dark border-sky/20',
    ctaStyle: 'bg-sky text-white hover:bg-sky-dark',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M2 10h16M2 6h16M2 14h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="14" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 12.5v1.5l1 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'County Appraisal Guide',
    subtitle: 'PDF · 14-state coverage',
    description: 'Per-county land value ranges, soil class breakdowns, and appraisal methodology notes for 14 agricultural states. Understand what your ground is worth before you sit across from a lender.',
    cta: 'Get the Guide',
    ctaHref: '#appraisal',
    accent: 'bg-wheat/40 text-loam border-wheat-dark/30',
    ctaStyle: 'bg-wheat-dark text-loam hover:bg-wheat-darker',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 16V8l6-6 6 6v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="7" y="11" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    title: 'FSA Eligibility Checklist',
    subtitle: 'PDF · Beginner farmer focused',
    description: 'Beginning farmer and socially disadvantaged applicant checklists for FSA direct and guaranteed loan programs. Know before you apply whether you qualify — and which program fits your situation.',
    cta: 'Download Checklist',
    ctaHref: '#fsa',
    accent: 'bg-loam/8 text-loam-lighter border-loam/15',
    ctaStyle: 'bg-loam text-parchment hover:bg-loam-light',
  },
];

export default function ResourceHub() {
  const sectionRef = useRef<HTMLElement>(null);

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
      { threshold: 0.08 }
    );
    sectionRef?.current?.querySelectorAll('.animate-on-scroll')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="worksheet"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 lg:px-24 bg-loam relative overflow-hidden"
    >
      {/* Plat grid on dark bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(232,213,163,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(232,213,163,0.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Golden beams */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="golden-beam" style={{ left: '20%' }}/>
        <div className="golden-beam golden-beam-2" style={{ left: '55%' }}/>
        <div className="golden-beam golden-beam-3" style={{ left: '80%' }}/>
      </div>
      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-sm border border-wheat/20 bg-wheat/5">
            <span className="w-1.5 h-1.5 rounded-full bg-wheat-dark"/>
            <span className="text-[10px] font-medium tracking-[0.18em] text-wheat/70 uppercase">Free Resources</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-display text-4xl md:text-5xl text-parchment leading-tight">
              We give away the knowledge<br/>
              <span className="italic text-wheat">before we ask for the call.</span>
            </h2>
            <p className="text-[15px] text-wheat/60 leading-relaxed max-w-sm">
              Every tool here is genuinely useful, even if you never borrow from us. That&apos;s how we earn the conversation.
            </p>
          </div>
        </div>

        {/* Resource cards — asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {resources?.map((res, idx) => (
            <div
              key={res?.title}
              className={`animate-on-scroll spotlight-card group bg-parchment/5 border border-parchment/10 rounded p-7 hover:bg-parchment/8 hover:border-parchment/20 transition-all duration-300 flex flex-col justify-between ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div>
                {/* Icon + tag */}
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-10 h-10 rounded-sm border flex items-center justify-center ${res?.accent}`}>
                    {res?.icon}
                  </div>
                  <span className="text-[9px] font-mono text-wheat/40 uppercase tracking-widest">{res?.subtitle}</span>
                </div>

                <h3 className="font-display text-xl text-parchment mb-2 group-hover:text-wheat transition-colors duration-200">
                  {res?.title}
                </h3>
                <p className="text-[13px] text-wheat/60 leading-relaxed">
                  {res?.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <a
                  href={res?.ctaHref}
                  className={`inline-flex items-center gap-2 text-[12px] font-semibold px-4 py-2.5 rounded-sm transition-all duration-200 ${res?.ctaStyle}`}
                >
                  {res?.cta}
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <span className="text-[9px] font-mono text-wheat/25 uppercase tracking-widest">
                  {String(idx + 1)?.padStart(2, '0')}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Primary CTA — Worksheet download */}
        <div className="animate-on-scroll">
          <div className="relative rounded overflow-hidden border border-clay/30 bg-gradient-to-r from-clay/20 via-clay/10 to-transparent p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Background field photo */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-loam/90 to-loam/60"/>
            </div>

            <div className="relative z-10 max-w-xl">
              <div className="text-[10px] font-mono text-clay uppercase tracking-widest mb-3">Primary Resource</div>
              <h3 className="font-display text-3xl md:text-4xl text-parchment mb-3 leading-tight">
                The Land Buyer&apos;s Worksheet
              </h3>
              <p className="text-[14px] text-wheat/70 leading-relaxed">
                A fillable PDF that walks first-time buyers through FSA loan eligibility, soil productivity indexes, and debt-to-asset ratios. The same worksheet our loan officers use on the first call — yours, free.
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                {['FSA Eligibility', 'Soil Productivity Index', 'Debt-to-Asset Ratio', 'Appraisal Checklist']?.map((tag) => (
                  <span key={tag} className="text-[10px] text-wheat/60 bg-parchment/5 border border-parchment/10 px-2.5 py-1 rounded-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex flex-col gap-3 shrink-0">
              <a
                href="#"
                className="group inline-flex items-center gap-2.5 bg-clay text-parchment font-semibold text-[13px] uppercase tracking-wide px-7 py-4 rounded-sm hover:bg-clay-dark transition-all duration-300 shadow-clay-lg btn-pulse"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2v8M5 8l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="2" y="12" width="12" height="2" rx="1" fill="currentColor"/>
                </svg>
                Download Free Worksheet
              </a>
              <p className="text-[10px] text-wheat/40 text-center">No email required. No strings.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}