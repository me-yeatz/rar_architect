import { Building2, UsersRound } from 'lucide-react';
import { COMPANY_PROFILE, LOGO_ASSET_PATH } from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

const VALUES = [
  {
    icon: UsersRound,
    title: 'Client first',
    copy: 'We listen to stated and implied concerns, then protect those interests through every stage of delivery.',
  },
  {
    icon: Building2,
    title: 'Built for endurance',
    copy: 'Enjoyable, productive, and enduring living and working environments are the goals of our efforts.',
  },
];

export function CompanyBackgroundSection() {
  return (
    <section id="who-we-are" className="bg-white border-b border-[#E5E5E5]">
      <div className="page-shell py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E5]">
          <div>
            <p className="eyebrow">01 / Who We Are</p>
            <h2 className="display-title display-title-md mt-4 max-w-[21ch]">
              A practice shaped by clarity, discipline, and place.
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#4A4A48] max-w-[44ch]">
            RAR brings architecture and engineering into one studio — so design
            intent, technical delivery, and client accountability stay aligned.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-[#E5E5E5]">
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[500px] bg-[#FAFAFA] border-b lg:border-b-0 lg:border-r border-[#E5E5E5] overflow-hidden">
            <ResilientImage
              src="/src/assets/images/the_firm_director_portrait.png"
              alt="RAR studio leadership in a contemporary interior"
              fallbackTitle="RAR Leadership"
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute top-0 left-0 h-3 w-28 bg-[#EB8B1D]" aria-hidden="true" />
            <div className="absolute bottom-5 left-5 right-5 bg-white/95 px-5 py-4 border border-[#E5E5E5]">
              <p className="eyebrow">Leadership / Studio</p>
              <p className="mt-1.5 font-display text-base font-semibold">
                Principal-led from first sketch to final handover.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-10">
            <div>
              <div className="flex items-center gap-5">
                <div className="accent-bar" aria-hidden="true" />
                <p className="eyebrow">About us</p>
              </div>
              <h3 className="display-title display-title-sm mt-5 max-w-[26ch]">
                Local knowledge. Professional rigour. Enduring value.
              </h3>
              <p className="mt-5 text-sm sm:text-[15px] leading-[1.75] text-[#4A4A48] max-w-[66ch]">
                {COMPANY_PROFILE.backgroundStatement}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VALUES.map(({ icon: Icon, title, copy }) => (
                <article key={title} className="panel-soft p-6 panel-hover">
                  <span className="badge-circle">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h4 className="mt-5 font-display text-base font-semibold">{title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#666666]">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
            <div>
              <p className="eyebrow">About us / Corporate particulars</p>
              <h3 className="display-title display-title-sm mt-3">
                The practice, at a glance.
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={LOGO_ASSET_PATH}
                alt=""
                className="w-9 h-9 object-contain"
              />
              <span className="meta">SSM {COMPANY_PROFILE.ssmNumber}</span>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-x border-t border-[#E5E5E5]">
            {[
              { label: 'Company', value: COMPANY_PROFILE.legalName },
              { label: 'Incorporated', value: COMPANY_PROFILE.dateIncorporated },
              { label: 'Principal Business', value: COMPANY_PROFILE.principalBusiness },
              {
                label: 'Registrations',
                value: `LAM ${COMPANY_PROFILE.lamRegistration.replace('LAM ', '')} · BEM ${COMPANY_PROFILE.bemRegistration}`,
              },
              { label: 'Directors', value: COMPANY_PROFILE.directors.join(' · ') },
              { label: 'Principal Office', value: COMPANY_PROFILE.address, wide: true },
              { label: 'Telephone / Fax', value: `Tel: ${COMPANY_PROFILE.telephone}\nFax: ${COMPANY_PROFILE.fax}` },
              { label: 'Official Email', value: COMPANY_PROFILE.email },
            ].map((item) => (
              <div
                key={item.label}
                className={`p-5 sm:p-6 border-b border-[#E5E5E5] sm:border-r last:sm:border-r-0 ${item.wide ? 'lg:col-span-2' : ''}`}
              >
                <dt className="eyebrow">{item.label}</dt>
                <dd className="mt-2 text-sm font-medium whitespace-pre-line leading-relaxed">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
