'use client';
import React, { useState, useRef, useEffect } from 'react';

interface Rate {
  program: string;
  description: string;
  rate: string;
  term: string;
  ltv: string;
  note: string;
}

const rates: Rate[] = [
  {
    program: 'FSA Farm Ownership',
    description: 'Beginning farmer & first-time land buyer program',
    rate: '6.85%',
    term: '25–40 yr fixed',
    ltv: 'Up to 95%',
    note: 'Direct & guaranteed options available',
  },
  {
    program: 'Conventional Ag Mortgage',
    description: 'Established operators with 3+ years production history',
    rate: '7.20%',
    term: '15–25 yr fixed',
    ltv: 'Up to 70%',
    note: 'Soil productivity index required',
  },
  {
    program: 'Irrigated Ground',
    description: 'Pivot & flood irrigation with documented water rights',
    rate: '7.35%',
    term: '20 yr fixed',
    ltv: 'Up to 75%',
    note: 'Senior water rights add collateral value',
  },
  {
    program: 'Cow-Calf Ranch',
    description: 'Deeded pasture with AUM documentation',
    rate: '7.45%',
    term: '25–30 yr amortization',
    ltv: 'Up to 65%',
    note: '5-year average income basis available',
  },
  {
    program: 'Hobby Acreage',
    description: 'Rural residential with agricultural use classification',
    rate: '6.95%',
    term: '30 yr fixed',
    ltv: 'Up to 80%',
    note: 'Ag exemption structuring included',
  },
  {
    program: 'Operating Line of Credit',
    description: 'Seasonal draw against land equity',
    rate: 'Prime + 1.25%',
    term: '12-month revolving',
    ltv: 'Up to 50% of land value',
    note: 'Planting-to-harvest cycle aligned',
  },
];

export default function RatesSection() {
  const [emailGateOpen, setEmailGateOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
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
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmailGateOpen(false);
    }
  };

  return (
    <section
      id="rates"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-parchment via-parchment to-parchment-dark pointer-events-none"/>

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Header */}
        <div className="mb-14 animate-on-scroll">
          <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-sm border border-parchment-darker bg-parchment/80">
            <div className="w-1.5 h-1.5 rounded-full bg-sky animate-pulse"/>
            <span className="text-[10px] font-medium tracking-[0.18em] text-muted uppercase">Updated Feb 25, 2026</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-display text-4xl md:text-5xl text-loam leading-tight">
              Current ag rates —<br/>
              <span className="italic text-clay">no broker, no bait-and-switch.</span>
            </h2>
            <p className="text-[15px] text-muted leading-relaxed max-w-md">
              Rates are posted weekly, tied to the 10-year CMT. What you see here is what we quote. We don&apos;t advertise a teaser rate and adjust at closing.
            </p>
          </div>
        </div>

        {/* Rates table */}
        <div className="animate-on-scroll" style={{ transitionDelay: '100ms' }}>
          <div className="border border-parchment-darker rounded overflow-hidden shadow-loam-sm">
            {/* Table header */}
            <div className="grid grid-cols-6 bg-loam/5 border-b border-parchment-darker px-6 py-3">
              {['Program', 'Est. Rate', 'Term', 'Max LTV', 'Notes', ''].map((h, i) => (
                <div key={i} className="text-[9px] font-semibold text-muted uppercase tracking-widest">
                  {h}
                </div>
              ))}
            </div>

            {rates.map((rate, idx) => (
              <div
                key={rate.program}
                className={`grid grid-cols-6 items-center px-6 py-5 border-b border-parchment-darker/60 last:border-0 transition-colors duration-200 cursor-default ${
                  hoveredRow === idx ? 'bg-parchment-dark/60' : 'bg-parchment'
                }`}
                onMouseEnter={() => setHoveredRow(idx)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <div>
                  <div className="text-[13px] font-semibold text-loam leading-tight">{rate.program}</div>
                  <div className="text-[10px] text-muted mt-0.5 leading-tight">{rate.description}</div>
                </div>
                <div>
                  {submitted ? (
                    <div className="font-display text-xl text-clay font-semibold">{rate.rate}</div>
                  ) : (
                    <div
                      className="font-display text-xl text-loam/20 font-semibold blur-sm select-none cursor-pointer hover:blur-none hover:text-clay transition-all duration-300"
                      onClick={() => setEmailGateOpen(true)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && setEmailGateOpen(true)}
                      aria-label={`See rate for ${rate.program}`}
                    >
                      {rate.rate}
                    </div>
                  )}
                </div>
                <div className="text-[12px] text-muted">{rate.term}</div>
                <div className="text-[12px] text-muted">{rate.ltv}</div>
                <div className="text-[11px] text-muted/80 leading-tight">{rate.note}</div>
                <div className="flex justify-end">
                  <a href="#worksheet" className="text-[11px] text-sky hover:text-sky-dark transition-colors border-b border-sky/30 hover:border-sky pb-0.5">
                    Apply
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Rate gate prompt */}
          {!submitted && (
            <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 bg-sky/8 border border-sky/20 rounded">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-sm bg-sky/15 flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v6M4 10l3 3 3-3" stroke="#7BA7C9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="1" y="1" width="12" height="12" rx="2" stroke="#7BA7C9" strokeWidth="1" strokeDasharray="3,2"/>
                  </svg>
                </div>
                <p className="text-[12px] text-muted">
                  Rates are live — enter your email to unlock full rate sheet and weekly updates.
                </p>
              </div>
              <button
                onClick={() => setEmailGateOpen(true)}
                className="shrink-0 inline-flex items-center gap-1.5 bg-sky text-white text-[12px] font-semibold px-4 py-2 rounded-sm hover:bg-sky-dark transition-colors"
              >
                See Today&apos;s Rates
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          )}

          {submitted && (
            <div className="mt-4 flex items-center gap-3 p-4 bg-clay/8 border border-clay/20 rounded">
              <div className="w-6 h-6 rounded-full bg-clay flex items-center justify-center shrink-0">
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-[12px] text-loam">
                Rate sheet sent to <strong>{email}</strong>. Weekly updates every Monday morning.
              </p>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <p className="mt-6 text-[10px] text-muted/70 leading-relaxed animate-on-scroll">
          Rates effective week of Feb 24, 2026. Based on 10-year CMT plus program spread. All rates subject to property appraisal, borrower creditworthiness, and program availability. FSA rates set by USDA and may differ. Not a commitment to lend.
        </p>
      </div>

      {/* Email Gate Modal */}
      {emailGateOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 rate-gate-overlay bg-loam/30"
          onClick={(e) => e.target === e.currentTarget && setEmailGateOpen(false)}
        >
          <div className="bg-parchment border border-parchment-darker rounded-lg shadow-loam-md max-w-md w-full p-8 relative">
            <button
              onClick={() => setEmailGateOpen(false)}
              className="absolute top-4 right-4 text-muted hover:text-loam transition-colors"
              aria-label="Close"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 4l8 8M4 12L12 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>

            <div className="mb-6">
              <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-3">Rate Access</div>
              <h3 className="font-display text-2xl text-loam mb-2">See Today&apos;s Ag Rates</h3>
              <p className="text-[13px] text-muted leading-relaxed">
                Get the full rate sheet — all 6 programs, updated weekly. No sales call. No commitment. Just the numbers.
              </p>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-medium text-muted uppercase tracking-widest block mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourfarm.com"
                  required
                  className="w-full bg-parchment-dark border border-parchment-darker rounded-sm px-4 py-3 text-[13px] text-loam placeholder-muted/50 focus:border-sky transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-clay text-parchment font-semibold text-[13px] py-3 rounded-sm hover:bg-clay-dark transition-colors shadow-clay-sm btn-pulse"
              >
                Send Me the Rate Sheet
              </button>
              <p className="text-[10px] text-muted/70 text-center">
                Unsubscribe anytime. We don&apos;t sell lists. We lend on land.
              </p>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}