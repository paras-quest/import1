import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-parchment-darker bg-parchment">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + copyright */}
          <div className="flex items-center gap-4">
            <AppLogo
              size={24}
              iconName="HomeModernIcon"
              text="Acreage"
              className="text-loam font-display font-semibold text-base"
            />
            <span className="text-muted text-xs hidden sm:block">|</span>
            <span className="text-muted text-xs hidden sm:block">© 2026 Acreage Land Finance, LLC</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 flex-wrap justify-center">
            {['How It Works', 'Land Types', 'Resources', 'About']?.map((link) => (
              <a
                key={link}
                href="#"
                className="text-[13px] font-medium text-muted hover:text-loam transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social + legal */}
          <div className="flex items-center gap-5">
            {/* Twitter/X */}
            <a href="#" className="text-muted-light hover:text-clay transition-colors" aria-label="Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* Facebook */}
            <a href="#" className="text-muted-light hover:text-clay transition-colors" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <span className="text-muted-light text-xs">·</span>
            <a href="#" className="text-[12px] text-muted hover:text-loam transition-colors">Privacy</a>
            <a href="#" className="text-[12px] text-muted hover:text-loam transition-colors">Terms</a>
          </div>
        </div>
        <div className="mt-4 md:hidden text-center">
          <span className="text-muted text-xs">© 2026 Acreage Land Finance, LLC</span>
        </div>
      </div>
    </footer>
  );
}