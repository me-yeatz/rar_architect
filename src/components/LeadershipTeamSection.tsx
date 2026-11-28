import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  DIRECTORS,
  INITIAL_TEAM_PROFILES,
  TEAM_DIVISIONS,
  type DirectorProfile,
  type TeamDivision,
  type TeamMemberProfile,
} from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

interface LeadershipTeamSectionProps {
  onConsultDirector: (typologyPreset: string) => void;
}

const DIVISION_CODES: Record<Exclude<TeamDivision, 'All Divisions'>, string> = {
  'Architecture Studio': 'AR',
  'Civil & Structural': 'CS',
  'Administration': 'AD',
};

export function LeadershipTeamSection({
  onConsultDirector,
}: LeadershipTeamSectionProps) {
  const [selectedDirector, setSelectedDirector] = useState<DirectorProfile | null>(
    null,
  );
  const [activeDivision, setActiveDivision] =
    useState<TeamDivision>('All Divisions');
  const [teamMembers, setTeamMembers] =
    useState<TeamMemberProfile[]>(INITIAL_TEAM_PROFILES);

  const filteredMembers =
    activeDivision === 'All Divisions'
      ? teamMembers
      : teamMembers.filter((member) => member.division === activeDivision);

  const getInitials = (fullName: string) => {
    const cleaned = fullName
      .replace(/^(Ar\.|Ir\.|Ts\.|Engr\.|Hfz\.|Dr\.)\s*/i, '')
      .trim();
    const parts = cleaned.split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  return (
    <section
      id="leadership"
      className="bg-[#FAFAFA] py-16 lg:py-24 border-b border-[#E5E5E5]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E5]">
          <div>
            <p className="text-sm font-semibold text-[#A65604]">
              04. Leadership &amp; Studio Team
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F0F0F]"
              style={{ textWrap: 'balance' }}
            >
              Principal-led governance across architecture and engineering.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A4A48] max-w-[46ch] leading-relaxed">
            Every commission is directly overseen by our Managing Director and
            Engineering Director, supported by dedicated studio discipline leads.
          </p>
        </div>

        {/* Part A: Full-Width Alternating Editorial Director Vitae Rows */}
        <div className="mt-10 space-y-8">
          {DIRECTORS.map((director, idx) => {
            const reverseDesktop = idx % 2 === 1;
            return (
              <article
                key={director.id}
                className="bg-white border border-[#E5E5E5] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Portrait Column (4 cols) */}
                <div
                  className={`lg:col-span-4 bg-[#FAFAFA] min-h-[320px] lg:min-h-[400px] border-b lg:border-b-0 border-[#E5E5E5] ${
                    reverseDesktop
                      ? 'lg:order-2 lg:border-l'
                      : 'lg:order-1 lg:border-r'
                  }`}
                >
                  {director.portrait ? (
                  <ResilientImage
                    src={director.portrait}
                    alt={director.portraitAlt}
                    fallbackTitle={director.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#FAFAFA] text-[#A65604] font-display text-3xl font-bold">
                    {director.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                )}
                </div>

                {/* Vitae Content Column (8 cols) */}
                <div
                  className={`lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between ${
                    reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#666663] tabular-nums">
                        <span className="font-semibold text-[#A65604]">
                          {director.role}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{director.disciplineLead}</span>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#0F0F0F] tabular-nums">
                        {director.experienceYears}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F0F0F]">
                      {director.name}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#4A4A48] max-w-[66ch]">
                      {director.summary}
                    </p>

                    {/* Structured Qualifications & Registration Grid */}
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 pt-5 border-t border-[#E5E5E5] text-xs sm:text-sm">
                      <div>
                        <h4 className="font-display text-xs font-bold text-[#0F0F0F] mb-2">
                          Professional Qualification
                        </h4>
                        <ul className="space-y-1.5 text-[#4A4A48]">
                          {director.qualifications.map((q) => (
                            <li key={`${q.degree}-${q.institution}`}>
                              <span className="font-medium text-[#0F0F0F]">
                                {q.degree}
                              </span>
                              <span className="block text-xs text-[#666663]">
                                {q.institution}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-display text-xs font-bold text-[#0F0F0F] mb-2">
                          Registration &amp; Membership
                        </h4>
                        <ul className="space-y-1.5 text-[#4A4A48]">
                          {director.registrationsList.map((r) => (
                            <li key={r.title}>
                              <span className="font-medium text-[#0F0F0F]">
                                {r.title}
                              </span>
                              <span className="block text-xs text-[#666663]">
                                {r.detail}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Working Experience Strip */}
                    <div className="mt-5 pt-5 border-t border-[#E5E5E5]">
                      <h4 className="font-display text-xs font-bold text-[#0F0F0F] mb-3">
                        Working Experience
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {director.workingExperience.map((exp, stepIdx) => (
                          <div
                            key={`${exp.role}-${exp.organization}`}
                            className="p-3 bg-[#FAFAFA] border border-[#E5E5E5] rounded-sm"
                          >
                            <span className="font-mono text-[11px] font-semibold text-[#A65604] tabular-nums">
                              0{stepIdx + 1}
                            </span>
                            <p className="mt-1 text-xs font-semibold text-[#0F0F0F]">
                              {exp.role}
                            </p>
                            <p className="text-[11px] text-[#4A4A48] mt-0.5 leading-snug">
                              {exp.organization}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#666663]">
                      Key Stewardship: {director.signatureProjects[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedDirector(director)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F0F0F] bg-[#EB8B1D] hover:bg-[#D67A12] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Full Vitae
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Part B: Studio Team Profile Template (2-Column Architectural Ledger) */}
        <div className="mt-14 pt-12 border-t border-[#E5E5E5]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F0F0F]">
                Multidisciplinary Team Directory
              </h3>
              <p className="mt-1.5 text-sm text-[#4A4A48]">
                Browse the studio roster by division — portraits, roles, and expertise at a glance.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter team by division"
                className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E5E5E5] rounded-sm"
              >
                {TEAM_DIVISIONS.map((division) => {
                  const isActive = activeDivision === division;
                  return (
                    <button
                      key={division}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDivision(division)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FAFAFA] text-[#A65604]'
                          : 'text-[#4A4A48] hover:text-[#0F0F0F] hover:bg-[#FAFAFA]'
                      }`}
                    >
                      {division}
                    </button>
                  );
                })}
              </div>


            </div>
          </div>

          {/* Team Member Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredMembers.map((member) => {
              return (
                <article
                  key={member.id}
                  className="group flex flex-col overflow-hidden rounded-sm border border-[#E5E5E5] bg-white transition-colors hover:border-[#EB8B1D]"
                >
                  <div className="relative aspect-[4/3] shrink-0 overflow-hidden border-b border-[#E5E5E5] bg-[#FAFAFA]">
                    {member.portrait ? (
                      <ResilientImage
                        src={member.portrait}
                        alt={member.name}
                        fallbackTitle={getInitials(member.name)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#FAFAFA] font-display text-4xl font-bold tracking-wide text-[#A65604]">
                        {getInitials(member.name)}
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-sm bg-white/90 px-2 py-1 font-mono text-[11px] font-semibold text-[#A65604] backdrop-blur-sm">
                      {member.code}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-semibold text-[#0F0F0F]">
                        {member.division}
                      </span>
                      {member.experience !== '—' && (
                        <span className="text-[11px] text-[#666663]">
                          {member.experience}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F0F0F]">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-[#A65604]">
                      {member.role}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#666663]">
                      {member.credentials}
                    </p>

                    <div className="mt-auto pt-4">
                      <div className="border-t border-[#E5E5E5] pt-4">
                        <p className="text-sm leading-relaxed text-[#4A4A48]">
                          {member.specialization}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Director Detailed Vitae Modal */}
      {selectedDirector && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="director-modal-title"
          onClick={() => setSelectedDirector(null)}
        >
          <div
            className="w-full max-w-2xl bg-white border border-[#E5E5E5] rounded-sm overflow-hidden my-auto max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5E5E5] shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#A65604]">
                  {selectedDirector.role} · {selectedDirector.experienceYears}
                </p>
                <h3
                  id="director-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-[#0F0F0F] truncate"
                >
                  {selectedDirector.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDirector(null)}
                aria-label="Close director dossier"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#E5E5E5] hover:bg-[#FAFAFA] rounded-sm text-[#0F0F0F] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-5 aspect-[3/4] border border-[#E5E5E5] bg-[#FAFAFA] rounded-sm overflow-hidden">
                  {selectedDirector.portrait ? (
                    <ResilientImage
                      src={selectedDirector.portrait}
                      alt={selectedDirector.portraitAlt}
                      fallbackTitle={selectedDirector.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#FAFAFA] text-[#A65604] font-display text-4xl font-bold">
                      {selectedDirector.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="sm:col-span-7 space-y-4">
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#0F0F0F]">
                      Principal Practice Profile
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A4A48]">
                      {selectedDirector.biography}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5E5E5] space-y-3 text-xs text-[#4A4A48]">
                    <div>
                      <span className="font-semibold text-[#0F0F0F] block mb-1">
                        Professional Qualification
                      </span>
                      <ul className="space-y-1">
                        {selectedDirector.qualifications.map((q) => (
                          <li key={`${q.degree}-${q.institution}`}>
                            <span className="font-medium text-[#0F0F0F]">
                              {q.degree}
                            </span>{' '}
                            — {q.institution}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="font-semibold text-[#0F0F0F] block mb-1">
                        Registration &amp; Membership
                      </span>
                      <ul className="space-y-1">
                        {selectedDirector.registrationsList.map((r) => (
                          <li key={r.title}>
                            <span className="font-medium text-[#0F0F0F]">
                              {r.title}
                            </span>{' '}
                            — {r.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E5E5]">
                <h4 className="font-display text-sm font-bold text-[#0F0F0F] mb-3">
                  Working Experience
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedDirector.workingExperience.map((exp, idx) => (
                    <div
                      key={`${exp.role}-${exp.organization}`}
                      className="p-3.5 bg-[#FAFAFA] border border-[#E5E5E5] rounded-sm"
                    >
                      <span className="font-mono text-[11px] font-medium text-[#A65604] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <p className="mt-1 text-sm font-semibold text-[#0F0F0F]">
                        {exp.role}
                      </p>
                      <p className="text-xs text-[#4A4A48] mt-0.5">
                        {exp.organization}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E5E5E5]">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0F0F0F] mb-2.5">
                    Core Areas of Governance
                  </h4>
                  <ul className="space-y-2">
                    {selectedDirector.specializations.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-[#4A4A48] flex items-start gap-2.5"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 bg-[#EB8B1D] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-[#0F0F0F] mb-2.5">
                    Selected Project Stewardship
                  </h4>
                  <ul className="space-y-2">
                    {selectedDirector.signatureProjects.map((proj) => (
                      <li
                        key={proj}
                        className="text-sm text-[#4A4A48] flex items-start gap-2.5"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 bg-[#EB8B1D] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{proj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E5E5E5] bg-[#FAFAFA] flex items-center justify-between gap-4 shrink-0">
              <span className="text-xs text-[#666663]">
                RAR Architect &amp; Engineer Sdn. Bhd.
              </span>
              <button
                type="button"
                onClick={() => {
                  const preset =
                    selectedDirector.id === 'rosyatimah-abd-rahman'
                      ? 'Commercial & Mixed-Use'
                      : 'Industrial & Infrastructure';
                  setSelectedDirector(null);
                  onConsultDirector(preset);
                }}
                className="px-5 py-2.5 text-sm font-semibold text-[#0F0F0F] bg-[#EB8B1D] hover:bg-[#D67A12] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Principal Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
