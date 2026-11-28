import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH, PRACTICE_METRICS } from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onConsultClick: () => void;
  onProjectsClick: () => void;
}

const CONTENTS_INDEX = [
  { number: '01', label: 'Who We Are', href: '#who-we-are' },
  { number: '02', label: 'Brand Difference', href: '#brand-difference' },
  { number: '03', label: 'Brand Discovery', href: '#brand-discovery' },
  { number: '04', label: 'The Services', href: '#services' },
  { number: '05', label: 'Selected Works', href: '#projects' },
  { number: '06', label: 'The Method', href: '#method' },
  { number: '08', label: 'Consultation', href: '#consultation' },
];

export function Hero({ onConsultClick, onProjectsClick }: HeroProps) {
  return (
    <section id="top" className="bg-white border-b border-[#E5E5E5]">
      <div className="page-shell pt-10 lg:pt-14 pb-12 lg:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E5E5E5]">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#EB8B1D]" aria-hidden="true" />
            <span className="eyebrow">Overview / Editorial Index</span>
          </div>
          <span className="meta">
            RAR — ARCHITECTURE &amp; ENGINEERING · EST. 2007
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 lg:pt-12 pb-10 lg:pb-12">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-5">Brand strategy / practice profile</p>
            <h1
              className="display-title display-title-lg"
              style={{ maxWidth: '17ch' }}
            >
              Design intelligence, engineered for <span className="relative">real impact.
                <span className="absolute left-0 -bottom-1 h-[6px] w-full bg-[#EB8B1D]/30" aria-hidden="true" />
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end gap-6">
            <div className="accent-bar" aria-hidden="true" />
            <p className="text-[15px] leading-[1.7] text-[#4A4A48]">
              RAR Architect &amp; Engineer Sdn. Bhd. unites tropical architectural
              design with civil, structural, and MEP engineering — balancing
              build quality with real-world economics.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={onConsultClick}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#EB8B1D] hover:bg-[#D67A12] transition-colors focus-accent cursor-pointer"
              >
                Start a conversation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onProjectsClick}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1A1A] hover:text-[#A65604] transition-colors focus-accent cursor-pointer underline underline-offset-4 decoration-[#EB8B1D]"
              >
                Explore selected works
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-[#E5E5E5]">
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-[#FAFAFA] border-b lg:border-b-0 lg:border-r border-[#E5E5E5] overflow-hidden">
            <ResilientImage
              src={HERO_IMAGE_PATH}
              alt="STIDGARD University high-rise academic campus proposal by RAR Architect & Engineer"
              fallbackTitle="RAR Architectural Showcase"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-0 left-0 h-[4px] w-28 bg-[#EB8B1D]" aria-hidden="true" />
            <div className="absolute right-0 bottom-0 bg-white/95 backdrop-blur-sm px-5 py-4 max-w-[280px] border-t border-l border-[#E5E5E5]">
              <p className="eyebrow">Featured study / 2025</p>
              <p className="mt-1.5 font-display text-base font-semibold leading-snug">
                High-rise academic campus, Kuala Lumpur
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-white p-6 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between gap-4 pb-4">
              <p className="eyebrow">Contents of this profile</p>
              <span className="meta">01 — 07</span>
            </div>
            <nav aria-label="Page contents" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-8">
              {CONTENTS_INDEX.map((item) => (
                <a key={item.number} href={item.href} className="index-link focus-accent">
                  <span className="meta font-semibold text-[#A65604]">{item.number}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </a>
              ))}
            </nav>
            <div className="mt-auto pt-8 grid grid-cols-2 gap-4">
              {PRACTICE_METRICS.slice(0, 2).map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-2xl font-semibold tracking-tight tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#666666] mt-0.5">{metric.label}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
