'use client';
import React, { useEffect, useRef } from 'react';

export default function HeroInfographic() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const paths = svgRef?.current?.querySelectorAll('.svg-draw');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          paths?.forEach((p, i) => {
            setTimeout(() => p.classList.add('animate'), i * 120);
          });
        }
      });
    }, { threshold: 0.3 });
    if (svgRef?.current) observer?.observe(svgRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <div className="relative w-full" aria-label="Farm loan anatomy infographic showing topsoil equity layers, pivot irrigation, and farmstead loan options">
      {/* Infographic SVG */}
      <svg
        ref={svgRef}
        viewBox="0 0 900 480"
        className="w-full h-auto"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-describedby="infographic-desc"
      >
        <desc id="infographic-desc">
          Cross-section diagram of a working farm showing soil layers labeled with equity percentages, 
          a pivot irrigation system with operating line annotations, and a farmstead with improvement loan options.
        </desc>

        {/* Sky gradient background */}
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D4E8F5" stopOpacity="0.6"/>
            <stop offset="40%" stopColor="#EBD9B8" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#FAF6F0" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="topsoilGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6B4F2A"/>
            <stop offset="100%" stopColor="#4A3520"/>
          </linearGradient>
          <linearGradient id="subsoilGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B6B45"/>
            <stop offset="100%" stopColor="#7A5A38"/>
          </linearGradient>
          <linearGradient id="bedrockGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A08060"/>
            <stop offset="100%" stopColor="#9A7858"/>
          </linearGradient>
          <linearGradient id="clayAccent" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C2703E"/>
            <stop offset="100%" stopColor="#E8A070"/>
          </linearGradient>
          <linearGradient id="horizonGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E8D5A3" stopOpacity="0.3"/>
            <stop offset="40%" stopColor="#C2703E" stopOpacity="0.15"/>
            <stop offset="70%" stopColor="#7BA7C9" stopOpacity="0.2"/>
            <stop offset="100%" stopColor="#E8D5A3" stopOpacity="0.3"/>
          </linearGradient>
          <filter id="shadow-soft">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#3B2F20" floodOpacity="0.12"/>
          </filter>
          <filter id="glow-clay">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="900" height="280" fill="url(#skyGrad)"/>

        {/* Horizon glow */}
        <rect x="0" y="255" width="900" height="30" fill="url(#horizonGrad)" opacity="0.8"/>

        {/* === GROUND CROSS-SECTION === */}
        {/* Topsoil layer */}
        <rect x="0" y="280" width="900" height="55" fill="url(#topsoilGrad)"/>
        {/* Subsoil layer */}
        <rect x="0" y="335" width="900" height="75" fill="url(#subsoilGrad)"/>
        {/* Deep layer */}
        <rect x="0" y="410" width="900" height="70" fill="url(#bedrockGrad)"/>

        {/* Ground texture dots */}
        {[...Array(30)]?.map((_, i) => (
          <circle key={i} cx={20 + i * 29} cy={300 + (i % 3) * 8} r="1.2" fill="#3B2F20" opacity="0.15"/>
        ))}
        {[...Array(30)]?.map((_, i) => (
          <circle key={i} cx={30 + i * 28} cy={358 + (i % 4) * 7} r="1" fill="#5C4A35" opacity="0.12"/>
        ))}

        {/* Layer labels */}
        <text x="16" y="298" fontSize="8" fontFamily="DM Sans" fontWeight="600" fill="#E8D5A3" opacity="0.9" letterSpacing="1">TOPSOIL — A HORIZON</text>
        <text x="16" y="355" fontSize="8" fontFamily="DM Sans" fontWeight="600" fill="#D4BE88" opacity="0.7" letterSpacing="1">SUBSOIL — B HORIZON</text>
        <text x="16" y="425" fontSize="8" fontFamily="DM Sans" fontWeight="600" fill="#BFA870" opacity="0.6" letterSpacing="1">PARENT MATERIAL — C HORIZON</text>

        {/* === EQUITY ANNOTATION BARS (Left side) === */}
        {/* Topsoil equity */}
        <rect x="220" y="282" width="3" height="51" fill="#C2703E" opacity="0.9"/>
        <line x1="223" y1="307" x2="280" y2="307" stroke="#C2703E" strokeWidth="1" strokeDasharray="3,2" className="svg-draw" opacity="0.8"/>
        <rect x="282" y="296" width="110" height="22" rx="2" fill="#3B2F20" opacity="0.85" filter="url(#shadow-soft)"/>
        <text x="290" y="308" fontSize="9" fontFamily="DM Sans" fontWeight="600" fill="#E8D5A3">40% Equity</text>
        <text x="290" y="317" fontSize="7" fontFamily="DM Sans" fill="#B09A80">Down payment layer</text>

        {/* Subsoil equity */}
        <rect x="220" y="337" width="3" height="71" fill="#7BA7C9" opacity="0.8"/>
        <line x1="223" y1="372" x2="280" y2="372" stroke="#7BA7C9" strokeWidth="1" strokeDasharray="3,2" className="svg-draw" opacity="0.8"/>
        <rect x="282" y="361" width="116" height="22" rx="2" fill="#3B2F20" opacity="0.85" filter="url(#shadow-soft)"/>
        <text x="290" y="373" fontSize="9" fontFamily="DM Sans" fontWeight="600" fill="#9BBDD9">Collateral Depth</text>
        <text x="290" y="382" fontSize="7" fontFamily="DM Sans" fill="#B09A80">Soil productivity index</text>

        {/* Deep layer */}
        <rect x="220" y="412" width="3" height="66" fill="#E8D5A3" opacity="0.6"/>
        <line x1="223" y1="445" x2="280" y2="445" stroke="#E8D5A3" strokeWidth="1" strokeDasharray="3,2" className="svg-draw" opacity="0.7"/>
        <rect x="282" y="434" width="118" height="22" rx="2" fill="#3B2F20" opacity="0.85" filter="url(#shadow-soft)"/>
        <text x="290" y="446" fontSize="9" fontFamily="DM Sans" fontWeight="600" fill="#E8D5A3">Mineral Rights</text>
        <text x="290" y="455" fontSize="7" fontFamily="DM Sans" fill="#B09A80">Separate appraisal line</text>

        {/* === FARMSTEAD (Right) === */}
        {/* Barn */}
        <rect x="600" y="220" width="70" height="55" rx="1" fill="#8B6040" filter="url(#shadow-soft)"/>
        <polygon points="600,220 670,220 635,190" fill="#6B4520"/>
        <rect x="618" y="235" width="14" height="20" rx="1" fill="#3B2F20"/>
        <rect x="637" y="238" width="18" height="12" rx="1" fill="#D4BE88" opacity="0.4"/>
        {/* Silo */}
        <rect x="675" y="225" width="22" height="50" rx="3" fill="#9A7858"/>
        <ellipse cx="686" cy="225" rx="11" ry="5" fill="#8B6848"/>
        {/* House */}
        <rect x="540" y="233" width="48" height="42" rx="1" fill="#C4956A" filter="url(#shadow-soft)"/>
        <polygon points="540,233 588,233 564,212" fill="#A07040"/>
        <rect x="556" y="248" width="16" height="27" rx="1" fill="#3B2F20"/>
        <rect x="543" y="243" width="12" height="10" rx="1" fill="#D4BE88" opacity="0.5"/>
        <rect x="573" y="243" width="12" height="10" rx="1" fill="#D4BE88" opacity="0.5"/>

        {/* Farmstead annotation lines */}
        <line x1="564" y1="212" x2="564" y2="195" stroke="#C2703E" strokeWidth="1.2" strokeDasharray="3,2" className="svg-draw"/>
        <line x1="564" y1="195" x2="490" y2="195" stroke="#C2703E" strokeWidth="1.2" strokeDasharray="3,2" className="svg-draw"/>
        <rect x="385" y="184" width="102" height="22" rx="2" fill="#C2703E" filter="url(#shadow-soft)"/>
        <text x="393" y="196" fontSize="8.5" fontFamily="DM Sans" fontWeight="700" fill="white">Improvement Loan</text>
        <text x="393" y="205" fontSize="7" fontFamily="DM Sans" fill="#FFD4B0">Up to $500K · 20yr fixed</text>

        {/* Barn annotation */}
        <line x1="635" y1="190" x2="635" y2="175" stroke="#7BA7C9" strokeWidth="1.2" strokeDasharray="3,2" className="svg-draw"/>
        <line x1="635" y1="175" x2="720" y2="175" stroke="#7BA7C9" strokeWidth="1.2" strokeDasharray="3,2" className="svg-draw"/>
        <rect x="722" y="164" width="118" height="22" rx="2" fill="#3B2F20" filter="url(#shadow-soft)"/>
        <text x="730" y="176" fontSize="8.5" fontFamily="DM Sans" fontWeight="600" fill="#9BBDD9">Storage &amp; Equipment</text>
        <text x="730" y="185" fontSize="7" fontFamily="DM Sans" fill="#B09A80">Operating line · FSA eligible</text>

        {/* === PIVOT IRRIGATION SYSTEM === */}
        {/* Pivot center point */}
        <circle cx="450" cy="240" r="5" fill="#C2703E" filter="url(#glow-clay)"/>
        <circle cx="450" cy="240" r="9" fill="none" stroke="#C2703E" strokeWidth="1" opacity="0.4"/>
        {/* Pivot arm */}
        <line x1="450" y1="240" x2="530" y2="195" stroke="#7BA7C9" strokeWidth="2.5" strokeLinecap="round" className="svg-draw"/>
        {/* Pivot wheels */}
        {[0.25, 0.5, 0.75, 1]?.map((t, i) => (
          <g key={i}>
            <circle
              cx={450 + t * 80}
              cy={240 - t * 45}
              r="4"
              fill="none"
              stroke="#7BA7C9"
              strokeWidth="1.5"
            />
            <line
              x1={450 + t * 80}
              y1={240 - t * 45 - 4}
              x2={450 + t * 80}
              y2={240 - t * 45 + 4}
              stroke="#7BA7C9"
              strokeWidth="1"
            />
          </g>
        ))}
        {/* Pivot arc (crop circle) */}
        <path
          d="M 450 155 A 95 95 0 0 1 540 200"
          fill="none"
          stroke="#7BA7C9"
          strokeWidth="1"
          strokeDasharray="5,3"
          className="svg-draw"
          opacity="0.5"
        />

        {/* Pivot annotation */}
        <line x1="490" y1="217" x2="490" y2="160" stroke="#7BA7C9" strokeWidth="1" strokeDasharray="3,2" className="svg-draw"/>
        <line x1="490" y1="160" x2="410" y2="160" stroke="#7BA7C9" strokeWidth="1" strokeDasharray="3,2" className="svg-draw"/>
        <rect x="310" y="149" width="98" height="22" rx="2" fill="#3B2F20" filter="url(#shadow-soft)"/>
        <text x="318" y="161" fontSize="8.5" fontFamily="DM Sans" fontWeight="600" fill="#9BBDD9">Pivot Operating Line</text>
        <text x="318" y="170" fontSize="7" fontFamily="DM Sans" fill="#B09A80">$85K · seasonal draw</text>

        {/* === HORIZON RATE LINE === */}
        <line x1="0" y1="268" x2="900" y2="268" stroke="#C2703E" strokeWidth="0.8" opacity="0.25"/>
        {/* Rate markers */}
        {[
          { x: 80, rate: '6.85%', label: 'FSA Farm Ownership' },
          { x: 290, rate: '7.20%', label: 'Conv. Ag Mortgage' },
          { x: 500, rate: '7.45%', label: 'Operating Line' },
          { x: 710, rate: '6.95%', label: 'Land Contract' },
        ]?.map((item, i) => (
          <g key={i}>
            <circle cx={item?.x} cy="268" r="3" fill="#C2703E" opacity="0.7"/>
            <text x={item?.x} y="258" fontSize="9" fontFamily="DM Sans" fontWeight="700" fill="#C2703E" textAnchor="middle">{item?.rate}</text>
            <text x={item?.x} y="249" fontSize="6.5" fontFamily="DM Sans" fill="#8A7560" textAnchor="middle">{item?.label}</text>
          </g>
        ))}
        {/* Rate line label */}
        <rect x="820" y="260" width="72" height="16" rx="2" fill="#C2703E" opacity="0.15"/>
        <text x="856" y="271" fontSize="7" fontFamily="DM Sans" fontWeight="700" fill="#C2703E" textAnchor="middle">CURRENT RATES</text>

        {/* === FIELD ROWS (Crop pattern) === */}
        {[...Array(8)]?.map((_, i) => (
          <line
            key={i}
            x1={110 + i * 12}
            y1="275"
            x2={110 + i * 12}
            y2="280"
            stroke="#6B8C45"
            strokeWidth="1.5"
            opacity="0.6"
          />
        ))}
        {/* Field crop label */}
        <text x="155" y="275" fontSize="7" fontFamily="DM Sans" fill="#6B8C45" opacity="0.8">Winter Wheat ↑</text>

        {/* === COUNTY PLAT GRID OVERLAY === */}
        <rect x="0" y="0" width="900" height="268" fill="none" stroke="#3B2F20" strokeWidth="0.3" opacity="0.06"/>
        {[150, 300, 450, 600, 750]?.map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="268" stroke="#3B2F20" strokeWidth="0.3" opacity="0.06"/>
        ))}
        {[67, 134, 201]?.map((y) => (
          <line key={y} x1="0" y1={y} x2="900" y2={y} stroke="#3B2F20" strokeWidth="0.3" opacity="0.06"/>
        ))}

        {/* Section/quarter labels */}
        <text x="8" y="12" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="#3B2F20" opacity="0.3">NW ¼ · SEC 14</text>
        <text x="760" y="12" fontSize="7" fontFamily="JetBrains Mono, monospace" fill="#3B2F20" opacity="0.3">T22N · R8W</text>

        {/* === ACREAGE BRANDING === */}
        <text x="450" y="32" fontSize="11" fontFamily="Fraunces, Georgia, serif" fontWeight="400" fill="#3B2F20" opacity="0.4" textAnchor="middle" letterSpacing="3">LOAN ANATOMY — WORKING FARM CROSS-SECTION</text>
      </svg>
      {/* Floating annotation card */}
      <div className="absolute top-4 right-4 hidden lg:block animate-float">
        <div className="bg-parchment/90 backdrop-blur-sm border border-parchment-darker rounded px-3 py-2 shadow-loam-sm">
          <div className="text-[8px] font-mono text-muted uppercase tracking-widest mb-1">Soil Productivity Index</div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-display font-semibold text-loam">87.4</span>
            <span className="text-[9px] text-muted">/ 100</span>
          </div>
          <div className="mt-1 h-1.5 w-24 bg-parchment-darker rounded-full overflow-hidden">
            <div className="h-full bg-clay rounded-full" style={{ width: '87.4%' }}/>
          </div>
          <div className="text-[7px] text-muted mt-1">Class II irrigated ground</div>
        </div>
      </div>
    </div>
  );
}