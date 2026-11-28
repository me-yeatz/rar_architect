import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_PROFILE, LOGO_ASSET_PATH } from '../data/practiceData';

const NAV_LINKS = [
  { label: 'Who We Are', href: '#who-we-are' },
  { label: 'The Services', href: '#services' },
  { label: 'Selected Works', href: '#projects' },
  { label: 'Leadership', href: '#leadership' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E5E5]">
      <div className="hidden lg:block border-b border-[#E5E5E5] bg-[#FAFAFA]">
        <div className="page-shell h-8 flex items-center justify-between meta">
          <span>RAR / BRAND &amp; PRACTICE INDEX — 2026</span>
          <span className="flex items-center gap-6">
            <span>{COMPANY_PROFILE.lamRegistration} · BEM {COMPANY_PROFILE.bemRegistration}</span>
            <span>SHAH ALAM, SELANGOR</span>
          </span>
        </div>
      </div>

      <div className="page-shell h-20 lg:h-24 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="group flex items-center gap-4 shrink-0 focus-accent"
        >
          <img
            src={LOGO_ASSET_PATH}
            alt=""
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain transition-transform duration-200 group-hover:scale-[1.04]"
          />
          <span className="hidden sm:block w-px h-10 bg-[#E5E5E5]" aria-hidden="true" />
          <span className="flex flex-col min-w-0">
            <span className="font-display text-[17px] sm:text-lg lg:text-xl font-semibold tracking-tight leading-none whitespace-nowrap">
              RAR <span className="font-normal text-[#666666]">Architect &amp; Engineer</span>
            </span>
            <span className="mt-2 text-[9px] sm:text-[10px] font-medium tracking-[0.16em] uppercase text-[#666666] whitespace-nowrap">
              ARCHITECTURE | INTERIOR | CONSTRUCTION
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-8"
        >
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-baseline gap-2 text-[13px] font-medium text-[#4A4A48] hover:text-[#1A1A1A] transition-colors focus-accent"
            >
              <span className="font-mono text-[10px] text-[#A65604] tabular-nums">
                0{index + 1}
              </span>
              <span className="relative py-2 whitespace-nowrap after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#EB8B1D] group-hover:after:w-full after:transition-all after:duration-200">
                {link.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden lg:inline-flex meta border-l border-[#E5E5E5] pl-4">
            EST. 2007
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="xl:hidden w-11 h-11 inline-flex items-center justify-center border border-[#E5E5E5] hover:bg-[#FAFAFA] transition-colors focus-accent cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="h-[2px] w-24 bg-[#EB8B1D]" aria-hidden="true" />

      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E5E5E5] bg-white">
          <nav aria-label="Mobile Navigation" className="page-shell py-5">
            <p className="eyebrow mb-2">Section index</p>
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="grid grid-cols-10 gap-4 items-baseline py-3 border-b border-[#E5E5E5] last:border-b-0 focus-accent hover:text-[#A65604] transition-colors"
              >
                <span className="col-span-2 meta">0{index + 1}</span>
                <span className="col-span-8 text-base font-medium">{link.label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
