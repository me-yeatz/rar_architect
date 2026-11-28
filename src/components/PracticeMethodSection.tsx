import { ArrowRight } from 'lucide-react';
import { PROCESS_STAGES } from '../data/practiceData';

export function PracticeMethodSection() {
  return (
    <section id="method" className="bg-[#FAFAFA] border-b border-[#E5E5E5]">
      <div className="page-shell py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E5]">
          <div>
            <p className="eyebrow">06 / The RAR Method</p>
            <h2 className="display-title display-title-md mt-4 max-w-[23ch]">
              Four synchronized gates from feasibility to CCC handover.
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#4A4A48] max-w-[44ch]">
            Parallel architectural and engineering sign-offs prevent redesign
            loops between planning approval, building plan clearance, and site
            construction.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#E5E5E5] bg-white">
          {PROCESS_STAGES.map((stage, index) => (
            <article
              key={stage.number}
              className={`p-6 sm:p-7 flex flex-col justify-between min-h-[280px] ${
                index > 0 ? 'border-t md:border-t-0 md:border-l border-[#E5E5E5]' : ''
              }`}
            >
              <div>
                <div className="h-[3px] w-10 bg-[#EB8B1D] mb-6" aria-hidden="true" />
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-sm font-semibold text-[#A65604]">
                    {stage.number}
                  </span>
                  <span className="meta">{stage.duration}</span>
                </div>
                <h3 className="font-display text-lg font-semibold mt-5 leading-snug">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4A48]">
                  {stage.description}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-[#E5E5E5] text-xs text-[#666666]">
                Output
                <span className="mt-1 block text-sm font-medium text-[#1A1A1A]">
                  {stage.keyOutput}
                </span>
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-l-[3px] border-[#EB8B1D] bg-white px-6 sm:px-8 py-6">
          <div>
            <p className="eyebrow">Method in one line</p>
            <p
              className="mt-2 text-xl sm:text-2xl text-[#1A1A1A]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic' }}
            >
              “One team, one model, one line of accountability.”
            </p>
          </div>
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-[#A65604] transition-colors focus-accent shrink-0"
          >
            Discuss your project <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
