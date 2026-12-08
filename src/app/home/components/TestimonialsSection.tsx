'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  county: string;
  operationType: string;
  acreage: string;
  loanYear: string;
  image: string;
  alt: string;
  metric: {value: string;label: string;};
}

const testimonials: Testimonial[] = [
{
  quote: "Three generations on this ground. The bank said the cow-calf operation wasn't 'income-producing' enough. Acreage read the land itself — the AUM capacity, the grass lease history, the water rights. Closed in 38 days.",
  name: 'Roy Beauchamp',
  role: 'Third-generation rancher',
  county: 'Comanche County, KS',
  operationType: 'Cow-Calf Ranch',
  acreage: '2,400 acres',
  loanYear: "'23",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d8753dbb-1772057813447.png",
  alt: 'Weathered rancher in hat standing near fence line on a Kansas ranch at golden hour',
  metric: { value: '38 days', label: 'Close time' }
},
{
  quote: "We were the young couple at the auction — outbid twice before Acreage helped us structure an offer the retiring neighbor would take. Land contract refi into a 25-year fixed, no balloon, no surprises.",
  name: 'Savannah & Cole Reinholt',
  role: 'First-generation farm owners',
  county: 'Custer County, NE',
  operationType: 'First 160 Purchase',
  acreage: '160 acres',
  loanYear: "'24",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e5104de8-1772057808812.png",
  alt: 'Young couple smiling in front of their new farmhouse on a clear Nebraska afternoon',
  metric: { value: '$0 balloon', label: 'Clean structure' }
},
{
  quote: "After the blizzard took calves in February, my debt-to-asset looked terrible on paper. Acreage used the 5-year average, not the worst year. They financed the expansion into the adjacent section before it hit auction.",
  name: 'Denny Figueroa',
  role: 'Cow-calf & stocker operation',
  county: 'Union County, NM',
  operationType: 'Ranch Expansion',
  acreage: '640-acre addition',
  loanYear: "'25",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_18d8eeb01-1772057808673.png",
  alt: 'Hispanic rancher in work clothes with cattle in background on a New Mexico high plains ranch',
  metric: { value: '5-yr avg', label: 'Income basis' }
},
{
  quote: "Our pivot had senior water rights from 1958 — the most valuable thing on the property. Every lender we called couldn't appraise it. Acreage knew exactly what those rights were worth and financed accordingly.",
  name: 'Lori Ostrander',
  role: 'Irrigated grain operation',
  county: 'Goshen County, WY',
  operationType: 'Irrigated Row Crop',
  acreage: '480 acres',
  loanYear: "'24",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c7e0b3cc-1772057809026.png",
  alt: 'Woman farmer standing in irrigated corn field under blue Wyoming sky',
  metric: { value: '1958 rights', label: 'Senior water' }
},
{
  quote: "I wanted 40 acres with a barn and a view. Every mortgage broker sent me to rural residential. Acreage understood the agricultural use exemption and structured a loan that keeps our taxes where they should be.",
  name: 'Marcus Webb',
  role: 'Market garden & small livestock',
  county: 'Larimer County, CO',
  operationType: 'Hobby Acreage',
  acreage: '42 acres',
  loanYear: "'25",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_10e1eec39-1772057808951.png",
  alt: 'Man in late 30s standing in front of small red barn on a Colorado hobby farm with mountains behind',
  metric: { value: 'Ag exempt', label: 'Tax structure' }
},
{
  quote: "FSA had us in their direct loan program but the rate was 50 basis points above what Acreage offered through the guaranteed program. They knew the difference — and they knew how to make the numbers work.",
  name: 'Brenda & James Nkosi',
  role: 'Beginning farmers',
  county: 'Meade County, SD',
  operationType: 'FSA Beginning Farmer',
  acreage: '320 acres dryland',
  loanYear: "'23",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e6f890ec-1772057816605.png",
  alt: 'Black farming couple standing in front of their new wheat field in South Dakota',
  metric: { value: '50 bps', label: 'Rate savings' }
}];


export default function TestimonialsSection() {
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
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stories"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 lg:px-24 bg-parchment-dark relative overflow-hidden">
      
      {/* Subtle background texture */}
      <div className="absolute inset-0 plat-grid opacity-40 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-sm border border-parchment-darker">
            <span className="w-1.5 h-1.5 rounded-full bg-wheat-dark" />
            <span className="text-[10px] font-medium tracking-[0.18em] text-muted uppercase">From the Field</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-display text-4xl md:text-5xl text-loam leading-tight">
              Neighbors who signed<br />
              <span className="italic text-clay">their names to the same land.</span>
            </h2>
            <p className="text-[15px] text-muted leading-relaxed max-w-sm">
              Every borrower financed a different kind of ground — but the same hands closed the loan.
            </p>
          </div>
        </div>

        {/* Testimonials grid — asymmetric bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, idx) =>
          <div
            key={t.name}
            className={`spotlight-card animate-on-scroll group bg-parchment rounded border border-parchment-darker hover:border-clay/30 transition-all duration-400 hover-lift p-7 flex flex-col justify-between ${
            idx === 0 ? 'lg:col-span-1 lg:row-span-1' : ''}`
            }
            style={{ transitionDelay: `${idx * 80}ms` }}>
            
              {/* Quote */}
              <div>
                <div className="flex items-start justify-between mb-5 pb-5 border-b border-parchment-darker">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <AppImage
                      src={t.image}
                      alt={t.alt}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-sm object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                    
                      <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-clay rounded-full border border-parchment" />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-loam">{t.name}</div>
                      <div className="text-[10px] text-muted mt-0.5">{t.role}</div>
                    </div>
                  </div>
                  {/* Operation type badge */}
                  <div className="text-right shrink-0 ml-2">
                    <div className="text-[8px] uppercase tracking-widest text-muted">{t.loanYear}</div>
                    <div className="text-[9px] font-semibold text-clay mt-0.5">{t.metric.value}</div>
                    <div className="text-[8px] text-muted">{t.metric.label}</div>
                  </div>
                </div>

                <p className="font-display italic text-[15px] text-loam/80 leading-snug mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-parchment-darker/60">
                <div>
                  <div className="flex items-center gap-1 text-sky text-[10px]">
                    <svg width="8" height="10" viewBox="0 0 8 10" fill="currentColor">
                      <path d="M4 0C1.79 0 0 1.79 0 4c0 3 4 6 4 6s4-3 4-6c0-2.21-1.79-4-4-4zm0 5.5C3.17 5.5 2.5 4.83 2.5 4S3.17 2.5 4 2.5 5.5 3.17 5.5 4 4.83 5.5 4 5.5z" />
                    </svg>
                    {t.county}
                  </div>
                  <div className="text-[10px] text-muted mt-0.5">{t.operationType} · {t.acreage}</div>
                </div>
                <div className="text-[9px] font-mono text-muted/60 uppercase tracking-widest">
                  {String(idx + 1).padStart(2, '0')}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-parchment-darker animate-on-scroll">
          {[
          { value: '$2.4B', label: 'Land financed since 2008' },
          { value: '94%', label: 'Loans closed as quoted' },
          { value: '38 days', label: 'Average close time' },
          { value: '14 states', label: 'Agricultural lending territory' }].
          map((stat) =>
          <div key={stat.label} className="bg-parchment px-8 py-7 flex flex-col gap-1">
              <div className="font-display text-3xl md:text-4xl text-clay font-semibold">{stat.value}</div>
              <div className="text-[11px] text-muted uppercase tracking-widest leading-tight">{stat.label}</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}