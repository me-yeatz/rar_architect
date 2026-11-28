import { ClipboardCheck, Compass, Layers3 } from 'lucide-react';
import { DISCIPLINES } from '../data/practiceData';

const DISCIPLINE_META: Record<
  string,
  { icon: typeof Compass; pill: string; eyebrow: string }
> = {
  architecture: {
    icon: Compass,
    pill: '31% faster submissions',
    eyebrow: 'Architecture',
  },
  structural: {
    icon: Layers3,
    pill: '18% concrete reduction',
    eyebrow: 'Civil & Structural',
  },
  delivery: {
    icon: ClipboardCheck,
    pill: '98.4% on-schedule CCC',
    eyebrow: 'Delivery',
  },
};

export function DisciplinesSection() {
  return (
    <section id="services" className="bg-[#FAFAFA] border-b border-[#E5E5E5]">
      <div className="page-shell py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E5]">
          <div>
            <p className="eyebrow">04 / The Services</p>
            <h2 className="display-title display-title-md mt-4 max-w-[22ch]">
              One practice. Four connected service pillars.
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#4A4A48] max-w-[44ch]">
            Each discipline is led by a registered professional and delivered
            inside a shared BIM workflow — with one desk accountable for the
            outcome.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {DISCIPLINES.map((discipline) => {
            const meta = DISCIPLINE_META[discipline.id] ?? DISCIPLINE_META.architecture;
            const Icon = meta.icon;
            return (
              <article key={discipline.id} className="panel panel-hover flex flex-col">
                <div className="h-[3px] w-full bg-[#EB8B1D]" aria-hidden="true" />
                <div className="p-6 sm:p-8 flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex items-center gap-4">
                      <span className="badge-circle">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="eyebrow">{meta.eyebrow}</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#A65604]">
                      {discipline.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight mt-6 leading-snug">
                    {discipline.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#4A4A48]">
                    {discipline.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="metric-pill !border-[#EB8B1D] !bg-[#EB8B1D]/10">
                      <span className="h-1.5 w-1.5 bg-[#EB8B1D] rounded-full" aria-hidden="true" />
                      {meta.pill}
                    </span>
                    <span className="metric-pill">LAM A/R 29 · BEM C1976</span>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-[#E5E5E5] space-y-2.5">
                    {discipline.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#4A4A48]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 bg-[#EB8B1D] shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-auto pt-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#A65604]">
                    Verified outcome
                    <span className="mt-1.5 block text-sm font-normal normal-case tracking-normal text-[#1A1A1A] leading-relaxed">
                      {discipline.outcomeMetric}
                    </span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
