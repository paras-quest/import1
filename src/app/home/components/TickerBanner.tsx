'use client';
import React from 'react';

const items = [
  { icon: '🌾', text: 'WINTER WHEAT GROUND' },
  { icon: '💧', text: 'IRRIGATED PIVOT ACRES' },
  { icon: '🐄', text: 'COW-CALF RANCH GROUND' },
  { icon: '🌿', text: 'NATIVE GRASS PASTURE' },
  { icon: '📋', text: 'FSA GUARANTEED LOANS' },
  { icon: '🏡', text: 'HOBBY ACREAGE' },
  { icon: '🌽', text: 'ROW CROP GROUND' },
  { icon: '⚖️', text: 'WATER RIGHTS APPRAISAL' },
  { icon: '📈', text: 'BEGINNING FARMER PROGRAMS' },
  { icon: '🗺️', text: 'COUNTY PLAT RESEARCH' },
];

export default function TickerBanner() {
  return (
    <div className="border-y border-parchment-darker bg-parchment-dark/60 overflow-hidden py-4">
      <div className="flex w-max animate-ticker">
        {[...items, ...items]?.map((item, i) => (
          <div key={i} className="flex items-center gap-2.5 px-8 shrink-0">
            <span className="text-sm">{item?.icon}</span>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-muted uppercase">{item?.text}</span>
            <span className="text-parchment-darker mx-2">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}