import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY_PROFILE, LOGO_ASSET_PATH } from '../data/practiceData';
import { TermsConditionsModal } from './TermsConditionsModal';

const FOOTER_LINKS = [
  { label: 'Who We Are', href: '#who-we-are' },
  { label: 'Brand Difference', href: '#brand-difference' },
  { label: 'The Services', href: '#services' },
  { label: 'Selected Works', href: '#projects' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Consultation', href: '#consultation' },
];

export function Footer() {
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#FAFAFA] border-t border-[#E5E5E5]">
        <div className="h-[3px] w-24 bg-[#EB8B1D]" aria-hidden="true" />
        <div className="page-shell py-14">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 pb-10 border-b border-[#E5E5E5]">
            <div className="max-w-[420px]">
              <div className="flex items-center gap-4">
                <img
                  src={LOGO_ASSET_PATH}
                  alt=""
                  className="w-16 h-16 object-contain shrink-0"
                />
                <span className="hidden sm:block w-px h-12 bg-[#E5E5E5]" aria-hidden="true" />
                <div>
                  <p className="font-display text-base font-semibold leading-snug">
                    {COMPANY_PROFILE.legalName}
                  </p>
                  <p className="mt-1.5 text-[9px] font-medium tracking-[0.16em] uppercase text-[#666666]">
                    ARCHITECTURE | INTERIOR | CONSTRUCTION
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[#4A4A48]">
                Integrated architectural design, civil and structural
                engineering, and MEP consultancy — delivered from one studio in
                Shah Alam, Selangor.
              </p>
              <a
                href="mailto:rar_consultant@yahoo.com"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:text-[#A65604] transition-colors focus-accent"
              >
                rar_consultant@yahoo.com
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <nav aria-label="Footer Navigation" className="grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-3 flex-1 max-w-[620px]">
              {FOOTER_LINKS.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group flex items-baseline gap-3 text-sm text-[#4A4A48] hover:text-[#1A1A1A] transition-colors focus-accent"
                >
                  <span className="font-mono text-[10px] text-[#A65604]">
                    0{index + 1}
                  </span>
                  <span className="border-b border-transparent group-hover:border-[#EB8B1D] transition-colors">
                    {link.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#666666]">
            <p>
              © {new Date().getFullYear()} {COMPANY_PROFILE.legalName}. All rights
              reserved.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setTermsOpen(true)}
                className="hover:text-[#1A1A1A] transition-colors focus-accent cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <span className="tabular-nums">
                {COMPANY_PROFILE.lamRegistration} · BEM {COMPANY_PROFILE.bemRegistration} · SSM {COMPANY_PROFILE.ssmNumber}
              </span>
            </div>
          </div>
        </div>
      </footer>
      <TermsConditionsModal open={termsOpen} onClose={() => setTermsOpen(false)} />
    </>
  );
}
