'use client';
import React, { useState, useRef, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';

interface PropertyType {
  id: string;
  type: string;
  acres: string;
  region: string;
  image: string;
  alt: string;
  tagline: string;
  badge: string;
  badgeColor: string;
  loanStructure: {
    amount: string;
    term: string;
    rate: string;
    ltv: string;
    program: string;
  };
  cashFlow: {
    months: {month: string;inflow: number;outflow: number;label: string;}[];
  };
  testimonial: {
    quote: string;
    name: string;
    operation: string;
    county: string;
  };
  details: string;
}

const properties: PropertyType[] = [
{
  id: 'dryland',
  type: 'Dryland Crop Ground',
  acres: '320 Acres',
  region: 'Western Kansas',
  image: "https://images.unsplash.com/photo-1596361802742-9f0e8a3e00e1",
  alt: 'Golden winter wheat fields stretching to the horizon under a wide blue Kansas sky',
  tagline: 'Quarter-sections of hard red winter wheat. Ground that banks call "non-conforming" — we call it equity.',
  badge: 'Winter Wheat',
  badgeColor: 'bg-wheat-dark text-loam',
  loanStructure: {
    amount: '$480,000',
    term: '25-year fixed',
    rate: '6.85%',
    ltv: '65% LTV',
    program: 'FSA Farm Ownership'
  },
  cashFlow: {
    months: [
    { month: 'Oct', inflow: 0, outflow: 45, label: 'Planting' },
    { month: 'Nov', inflow: 0, outflow: 12, label: 'Input costs' },
    { month: 'Dec', inflow: 0, outflow: 8, label: 'Dormancy' },
    { month: 'Jan', inflow: 0, outflow: 6, label: 'Carry' },
    { month: 'Feb', inflow: 0, outflow: 6, label: 'Carry' },
    { month: 'Mar', inflow: 0, outflow: 18, label: 'Topdress' },
    { month: 'Apr', inflow: 0, outflow: 10, label: 'Crop ins.' },
    { month: 'May', inflow: 0, outflow: 22, label: 'Harvest prep' },
    { month: 'Jun', inflow: 95, outflow: 30, label: 'Harvest + loan pmt' },
    { month: 'Jul', inflow: 0, outflow: 8, label: 'Summer fallow' },
    { month: 'Aug', inflow: 0, outflow: 15, label: 'Preplant' },
    { month: 'Sep', inflow: 0, outflow: 8, label: 'Ground prep' }]

  },
  testimonial: {
    quote: "Acreage looked at my yield history and APH records, not just my tax returns. They understood that a dry year doesn't make bad ground.",
    name: 'Dale Whetstone',
    operation: 'Dryland wheat & fallow rotation',
    county: 'Finney County, KS'
  },
  details: '320-acre dryland parcel with Class II soils, 18" annual precipitation average, and 12-year yield history. Clean title, no easements.'
},
{
  id: 'irrigated',
  type: 'Irrigated Row Crop',
  acres: '160 Acres',
  region: 'Nebraska Panhandle',
  image: "https://images.unsplash.com/photo-1498052001638-98ea2c4821f5",
  alt: 'Center-pivot irrigation system spraying water over green corn fields on a clear summer evening',
  tagline: 'Pivot ground with water rights attached. The most bankable acres in the county — if your lender understands water law.',
  badge: 'Irrigated Corn',
  badgeColor: 'bg-sky/20 text-sky-dark',
  loanStructure: {
    amount: '$820,000',
    term: '20-year fixed',
    rate: '7.20%',
    ltv: '70% LTV',
    program: 'Conventional Ag Mortgage'
  },
  cashFlow: {
    months: [
    { month: 'Oct', inflow: 0, outflow: 20, label: 'Fall field work' },
    { month: 'Nov', inflow: 0, outflow: 8, label: 'Equipment maint.' },
    { month: 'Dec', inflow: 0, outflow: 5, label: 'Planning' },
    { month: 'Jan', inflow: 0, outflow: 25, label: 'Input contracts' },
    { month: 'Feb', inflow: 0, outflow: 12, label: 'Seed delivery' },
    { month: 'Mar', inflow: 0, outflow: 18, label: 'Pivot inspection' },
    { month: 'Apr', inflow: 0, outflow: 35, label: 'Plant + irrigate' },
    { month: 'May', inflow: 0, outflow: 28, label: 'Irrigate + fert.' },
    { month: 'Jun', inflow: 0, outflow: 22, label: 'Peak water use' },
    { month: 'Jul', inflow: 0, outflow: 15, label: 'Tassel + fill' },
    { month: 'Aug', inflow: 0, outflow: 8, label: 'Drydown' },
    { month: 'Sep', inflow: 145, outflow: 40, label: 'Harvest + loan pmt' }]

  },
  testimonial: {
    quote: "Our water rights were senior appropriation — 1962 priority date. Every bank we talked to couldn't underwrite that. Acreage built the appraisal around it.",
    name: 'Karla & Tom Streibel',
    operation: '320 acres irrigated corn & soybeans',
    county: 'Scotts Bluff County, NE'
  },
  details: '160-acre irrigated parcel with 4-tower pivot, senior water rights (1962), Class I Ogallala soils. Avg 215 bu/ac corn yield over 10 years.'
},
{
  id: 'cowcalf',
  type: 'Cow-Calf Ranch',
  acres: '1,280 Acres',
  region: 'Oklahoma Panhandle',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1250249d9-1772057808806.png",
  alt: 'Black Angus cattle grazing on brown native grass pasture with red rock mesas in the background at sunset',
  tagline: 'Deeded pasture, native grass, and a calving barn that\'s been in the family since \'74. This is the ground commercial lenders can\'t price.',
  badge: 'Cow-Calf',
  badgeColor: 'bg-clay/15 text-clay-dark',
  loanStructure: {
    amount: '$1,100,000',
    term: '30-year amortization',
    rate: '7.45%',
    ltv: '60% LTV',
    program: 'Ag Real Estate + Operating'
  },
  cashFlow: {
    months: [
    { month: 'Oct', inflow: 0, outflow: 18, label: 'Preg check & cull' },
    { month: 'Nov', inflow: 35, outflow: 12, label: 'Cull cow sales' },
    { month: 'Dec', inflow: 0, outflow: 22, label: 'Winter hay' },
    { month: 'Jan', inflow: 0, outflow: 28, label: 'Calving season' },
    { month: 'Feb', inflow: 0, outflow: 32, label: 'Peak calving' },
    { month: 'Mar', inflow: 0, outflow: 25, label: 'Branding & vac.' },
    { month: 'Apr', inflow: 0, outflow: 15, label: 'Turn out to grass' },
    { month: 'May', inflow: 0, outflow: 10, label: 'Grass season' },
    { month: 'Jun', inflow: 0, outflow: 10, label: 'Pasture rotation' },
    { month: 'Jul', inflow: 0, outflow: 12, label: 'Summer work' },
    { month: 'Aug', inflow: 0, outflow: 14, label: 'Weaning prep' },
    { month: 'Sep', inflow: 110, outflow: 45, label: 'Calf sales + loan pmt' }]

  },
  testimonial: {
    quote: "We had a tough calving season — lost 18 head to a March blizzard. Acreage refinanced us based on the herd value and the land, not the bad year.",
    name: 'Merle & Judy Crandall',
    operation: '180-cow commercial Angus operation',
    county: 'Beaver County, OK'
  },
  details: '1,280-acre deeded ranch, 900ac native grass pasture, 380ac CRP, calving barn (2018), 6 water tanks, 3-wire perimeter fence. Carrying capacity: 1 AUM/8ac.'
},
{
  id: 'hobby',
  type: 'Hobby Acreage',
  acres: '40 Acres',
  region: 'Colorado Front Range',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e637df82-1772057808959.png",
  alt: 'Small farm with red barn, vegetable garden, and mountain views on a sunny Colorado afternoon',
  tagline: 'Forty acres with a barn, a garden, and mountain views. Your first land purchase — and maybe your last mortgage.',
  badge: 'Small Farm',
  badgeColor: 'bg-loam/10 text-loam',
  loanStructure: {
    amount: '$385,000',
    term: '30-year fixed',
    rate: '6.95%',
    ltv: '75% LTV',
    program: 'Rural Residential + Ag'
  },
  cashFlow: {
    months: [
    { month: 'Oct', inflow: 0, outflow: 8, label: 'Winter prep' },
    { month: 'Nov', inflow: 0, outflow: 5, label: 'Carry' },
    { month: 'Dec', inflow: 0, outflow: 5, label: 'Carry' },
    { month: 'Jan', inflow: 0, outflow: 5, label: 'Carry' },
    { month: 'Feb', inflow: 0, outflow: 5, label: 'Carry' },
    { month: 'Mar', inflow: 0, outflow: 10, label: 'Spring work' },
    { month: 'Apr', inflow: 0, outflow: 8, label: 'Garden plant' },
    { month: 'May', inflow: 8, outflow: 6, label: 'Market sales' },
    { month: 'Jun', inflow: 12, outflow: 6, label: 'Peak market' },
    { month: 'Jul', inflow: 15, outflow: 6, label: 'Summer peak' },
    { month: 'Aug', inflow: 12, outflow: 6, label: 'Late harvest' },
    { month: 'Sep', inflow: 8, outflow: 8, label: 'Fall market' }]

  },
  testimonial: {
    quote: "We found 40 acres with a retiring neighbor willing to carry a short contract. Acreage refinanced us into a 30-year fixed before the contract balloon hit.",
    name: 'Priya & Nathan Holloway',
    operation: 'Market garden & small-scale livestock',
    county: 'Weld County, CO'
  },
  details: '40-acre parcel, 2-bed farmhouse (1987), 3-stall barn, 2ac market garden, 38ac pasture/hay. Well (8 GPM), septic (2019), mountain views, paved county road.'
}];


function CashFlowChart({ data }: {data: PropertyType['cashFlow'];}) {
  const maxVal = Math.max(...data.months.map((m) => Math.max(m.inflow, m.outflow)));
  return (
    <div>
      <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-3">12-Month Cash Flow Timeline</div>
      <div className="flex items-end gap-1.5 h-24">
        {data.months.map((m, i) =>
        <div key={i} className="flex-1 flex flex-col items-center gap-0.5 group relative">
            {/* Inflow bar */}
            <div
            className="w-full bg-clay/70 rounded-t-sm transition-all duration-500 hover:bg-clay"
            style={{ height: m.inflow > 0 ? `${m.inflow / maxVal * 80}px` : '2px', minHeight: m.inflow > 0 ? '4px' : '2px' }} />
          
            {/* Outflow bar */}
            <div
            className="w-full bg-wheat-dark/60 rounded-b-sm"
            style={{ height: m.outflow > 0 ? `${m.outflow / maxVal * 40}px` : '2px', minHeight: '2px' }} />
          
            <span className="text-[7px] text-muted mt-1 hidden sm:block">{m.month}</span>
            {/* Tooltip */}
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-loam text-parchment text-[8px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              <div className="font-semibold">{m.month}: {m.label}</div>
              {m.inflow > 0 && <div className="text-clay-light">+${m.inflow}K income</div>}
              <div className="text-wheat">-${m.outflow}K expense</div>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center gap-4 mt-2">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-clay/70" />
          <span className="text-[9px] text-muted">Income</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-wheat-dark/60" />
          <span className="text-[9px] text-muted">Expenses</span>
        </div>
        <span className="text-[9px] text-muted ml-auto">Hover for detail</span>
      </div>
    </div>);

}

export default function PropertyGallery() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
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
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleCard = (id: string) => {
    const newId = activeId === id ? null : id;
    setActiveId(newId);
    if (newId) {
      setTimeout(() => {
        panelRefs.current[newId]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    }
  };

  return (
    <section
      id="land-types"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 lg:px-24 relative plat-grid">
      
      <div className="max-w-[1440px] mx-auto">
        {/* Section header */}
        <div className="mb-16 animate-on-scroll">
          <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-sm border border-parchment-darker bg-parchment-dark/50">
            <span className="w-1.5 h-1.5 rounded-full bg-clay" />
            <span className="text-[10px] font-medium tracking-[0.18em] text-muted uppercase">Four Operation Types</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-display text-4xl md:text-5xl text-loam leading-tight max-w-xl">
              Every mile of farm-to-market road<br />
              <span className="italic text-clay">tells a different story.</span>
            </h2>
            <p className="text-[15px] text-muted leading-relaxed max-w-sm">
              Click any property type to see a sample loan structure, seasonal cash-flow timeline, and a borrower who financed the same kind of ground.
            </p>
          </div>
        </div>

        {/* Bento Grid — varied sizes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {properties.map((prop, idx) =>
          <div key={prop.id} className={`animate-on-scroll`} style={{ transitionDelay: `${idx * 100}ms` }}>
              {/* Property Card */}
              <div
              className={`spotlight-card group cursor-pointer rounded overflow-hidden border transition-all duration-400 hover-lift ${
              activeId === prop.id ?
              'border-clay shadow-clay-md' :
              'border-parchment-darker hover:border-clay/40 shadow-loam-sm'}`
              }
              onClick={() => toggleCard(prop.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && toggleCard(prop.id)}
              aria-expanded={activeId === prop.id}
              aria-controls={`panel-${prop.id}`}>
              
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <AppImage
                  src={prop.image}
                  alt={prop.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-loam/60 via-transparent to-transparent" />
                  {/* Badge */}
                  <div className={`absolute top-4 left-4 ${prop.badgeColor} text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-sm backdrop-blur-sm`}>
                    {prop.badge}
                  </div>
                  {/* Acres */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div>
                      <div className="text-parchment font-display text-xl font-semibold leading-none">{prop.type}</div>
                      <div className="text-wheat text-[11px] mt-1">{prop.acres} · {prop.region}</div>
                    </div>
                    <div className={`w-8 h-8 rounded-full border border-parchment/30 flex items-center justify-center bg-parchment/10 backdrop-blur-sm transition-transform duration-300 ${activeId === prop.id ? 'rotate-45' : ''}`}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 2v10M2 7h10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Card footer */}
                <div className="bg-parchment px-5 py-4 flex items-center justify-between">
                  <p className="text-[13px] text-muted leading-snug max-w-[80%]">{prop.tagline}</p>
                  <div className="text-right ml-4 shrink-0">
                    <div className="text-[10px] text-muted uppercase tracking-widest">Rate from</div>
                    <div className="font-display text-lg text-clay font-semibold">{prop.loanStructure.rate}</div>
                  </div>
                </div>
              </div>

              {/* Expandable Detail Panel */}
              <div
              id={`panel-${prop.id}`}
              ref={(el) => {panelRefs.current[prop.id] = el;}}
              className={`detail-panel ${activeId === prop.id ? 'open' : ''} bg-parchment-dark border border-t-0 border-parchment-darker rounded-b overflow-hidden`}>
              
                <div className="p-6 md:p-8">
                  <div className="grid md:grid-cols-3 gap-8">
                    {/* Loan Structure */}
                    <div>
                      <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-4 flex items-center gap-2">
                        <div className="w-3 h-px bg-clay" />
                        Loan Structure
                      </div>
                      <div className="space-y-3">
                        {[
                      { label: 'Loan Amount', value: prop.loanStructure.amount },
                      { label: 'Term', value: prop.loanStructure.term },
                      { label: 'Rate (Est.)', value: prop.loanStructure.rate },
                      { label: 'LTV', value: prop.loanStructure.ltv },
                      { label: 'Program', value: prop.loanStructure.program }].
                      map((item) =>
                      <div key={item.label} className="flex justify-between items-center py-1.5 border-b border-parchment-darker/60">
                            <span className="text-[11px] text-muted">{item.label}</span>
                            <span className="text-[12px] font-semibold text-loam">{item.value}</span>
                          </div>
                      )}
                      </div>
                      <div className="mt-4 p-3 bg-parchment rounded border border-parchment-darker">
                        <div className="text-[9px] text-muted uppercase tracking-widest mb-1">Property Notes</div>
                        <p className="text-[11px] text-loam-lighter leading-relaxed">{prop.details}</p>
                      </div>
                    </div>

                    {/* Cash Flow Timeline */}
                    <div>
                      <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-4 flex items-center gap-2">
                        <div className="w-3 h-px bg-sky" />
                        Seasonal Cash Flow
                      </div>
                      <CashFlowChart data={prop.cashFlow} />
                    </div>

                    {/* Testimonial */}
                    <div>
                      <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-4 flex items-center gap-2">
                        <div className="w-3 h-px bg-wheat-dark" />
                        From the Field
                      </div>
                      <div className="bg-parchment rounded border border-parchment-darker p-5 h-full flex flex-col justify-between">
                        <div>
                          <svg width="24" height="18" viewBox="0 0 24 18" className="text-clay/30 mb-3">
                            <path d="M0 18V10.8C0 7.2 1.2 4.4 3.6 2.4 6 .4 9.2-.4 13.2 0v3.6c-2.4-.4-4.4.2-5.8 1.8C6 7 5.2 8.8 5.2 11H9V18H0zm13.2 0V10.8c0-3.6 1.2-6.4 3.6-8.4C19.2.4 22.4-.4 26.4 0v3.6c-2.4-.4-4.4.2-5.8 1.8C19.2 7 18.4 8.8 18.4 11H22.2V18H13.2z" fill="currentColor" />
                          </svg>
                          <p className="text-[13px] text-loam leading-relaxed font-display italic mb-4">
                            &ldquo;{prop.testimonial.quote}&rdquo;
                          </p>
                        </div>
                        <div>
                          <div className="font-semibold text-[13px] text-loam">{prop.testimonial.name}</div>
                          <div className="text-[11px] text-muted mt-0.5">{prop.testimonial.operation}</div>
                          <div className="text-[10px] text-sky mt-0.5 flex items-center gap-1">
                            <svg width="9" height="11" viewBox="0 0 9 11" fill="currentColor" className="shrink-0">
                              <path d="M4.5 0C2.015 0 0 2.015 0 4.5c0 3.375 4.5 6.5 4.5 6.5S9 7.875 9 4.5C9 2.015 6.985 0 4.5 0zm0 6.125A1.625 1.625 0 1 1 4.5 2.875a1.625 1.625 0 0 1 0 3.25z" />
                            </svg>
                            {prop.testimonial.county}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CTA row */}
                  <div className="mt-6 pt-5 border-t border-parchment-darker flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-[12px] text-muted">
                      Sample structure only. Rates and terms vary by property, creditworthiness, and program availability.
                    </p>
                    <div className="flex gap-3">
                      <a
                      href="#rates"
                      className="text-[12px] font-medium text-sky hover:text-sky-dark transition-colors border-b border-sky/40 hover:border-sky pb-0.5">
                      
                        See today&apos;s rates
                      </a>
                      <a
                      href="#worksheet"
                      className="inline-flex items-center gap-1.5 bg-clay text-parchment text-[12px] font-semibold px-4 py-2 rounded-sm hover:bg-clay-dark transition-colors shadow-clay-sm">
                      
                        Get pre-qualified
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}