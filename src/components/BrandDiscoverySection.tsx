import { Compass, Eye, Flag, Layers3 } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

const DISCOVERY_POINTS = [
  'Client aspirations are translated into measurable spatial and performance objectives.',
  'Site constraints, tropical climate, and local context shape the concept from day one.',
  'Functionality, aesthetics, sustainability, and technical excellence are resolved together.',
];

const MISSION_POINTS = [
  'Client-focused delivery with utmost obligation to client needs and interests.',
  'Enjoyable, productive, and enduring living and working environments.',
  'Continuous improvement and innovation across every discipline.',
];

const VISION_POINTS = [
  'A practice recognised for elegant, practical, and economically sound solutions.',
  'Communities enriched through sensitive planning and considered design.',
  'Long-term value created through technical rigour and professional integrity.',
];

export function BrandDiscoverySection() {
  return (
    <section id="brand-discovery" className="bg-[#FAFAFA] border-b border-[#E5E5E5]">
      <div className="page-shell py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E5]">
          <div>
            <p className="eyebrow">03 / Brand Discovery</p>
            <h2 className="display-title display-title-md mt-4 max-w-[22ch]">
              We begin by understanding what a place needs to become.
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#4A4A48] max-w-[42ch]">
            Discovery is the quiet discipline behind every decisive line — a
            structured reading of people, place, and possibility.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden border border-[#E5E5E5] bg-white">
          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[480px] bg-[#FAFAFA] border-b lg:border-b-0 lg:border-r border-[#E5E5E5]">
            <ResilientImage
              src="/src/assets/images/project_tropical_villa.png"
              alt="Tropical Villa — contemporary residential architecture shaped around landscape"
              fallbackTitle="Tropical Villa"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-0 left-0 h-3 w-28 bg-[#EB8B1D]" aria-hidden="true" />
            <div className="absolute left-5 bottom-5 bg-white/95 px-4 py-3 border border-[#E5E5E5]">
              <p className="eyebrow">Context study</p>
              <p className="mt-1 text-sm font-semibold">Tropical Villa · Residential</p>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-4">
                <span className="badge-circle">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                </span>
                <p className="eyebrow">The discovery method</p>
              </div>
              <h3 className="display-title display-title-sm mt-5 max-w-[24ch]">
                Context first. Concept second.
              </h3>
              <p className="mt-4 text-sm leading-[1.7] text-[#4A4A48] max-w-[62ch]">
                {COMPANY_PROFILE.backgroundStatement}
              </p>
            </div>
            <ul className="space-y-4">
              {DISCOVERY_POINTS.map((point, index) => (
                <li
                  key={point}
                  className="flex items-start gap-4 pt-4 border-t border-[#E5E5E5]"
                >
                  <span className="meta font-semibold text-[#A65604] pt-0.5">
                    0{index + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-[#1A1A1A]">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <article className="panel panel-hover p-7 sm:p-9 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="badge-circle">
                  <Flag className="w-4 h-4" aria-hidden="true" />
                </span>
                <p className="eyebrow">Brand Mission</p>
              </div>
              <span className="meta">01 / 02</span>
            </div>
            <div>
              <h3 className="display-title display-title-sm max-w-[24ch]">
                Purpose you can measure in the built environment.
              </h3>
              <ul className="mt-6 space-y-3">
                {MISSION_POINTS.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-[#4A4A48]">
                    <span className="mt-2 h-1.5 w-1.5 bg-[#EB8B1D] shrink-0" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="panel panel-hover p-7 sm:p-9 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="badge-circle">
                  <Eye className="w-4 h-4" aria-hidden="true" />
                </span>
                <p className="eyebrow">Brand Vision</p>
              </div>
              <span className="meta">02 / 02</span>
            </div>
            <div>
              <h3 className="display-title display-title-sm max-w-[24ch]">
                A longer view of quality, community, and value.
              </h3>
              <ul className="mt-6 space-y-3">
                {VISION_POINTS.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-[#4A4A48]">
                    <span className="mt-2 h-1.5 w-1.5 bg-[#EB8B1D] shrink-0" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <div className="mt-6 flex items-center gap-4 border border-[#E5E5E5] bg-white px-6 py-5">
          <Layers3 className="w-5 h-5 text-[#EB8B1D] shrink-0" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#4A4A48]">
            <span className="font-semibold text-[#1A1A1A]">Our design approach:</span>{' '}
            successful architecture emerges from the seamless integration of
            functionality, aesthetics, sustainability, and technical excellence.
          </p>
        </div>
      </div>
    </section>
  );
}
