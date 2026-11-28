import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/practiceData';

interface ConsultationSectionProps {
  selectedTypology: string;
}

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  typology: string;
  estimatedGfa: string;
  brief: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  brief?: string;
}

const TYPOLOGY_OPTIONS = [
  'Commercial & Mixed-Use',
  'Industrial & Infrastructure',
  'Institutional Building Project',
  'Residential High-Rise',
  'Luxury Residential',
  'Structural & MEP Retrofit',
];

const FIELD_CLASS =
  'w-full px-3.5 py-2.5 text-sm text-[#1A1A1A] bg-white border border-[#E5E5E5] focus:outline-none focus:border-[#EB8B1D] transition-colors';

export function ConsultationSection({ selectedTypology }: ConsultationSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    typology: selectedTypology || TYPOLOGY_OPTIONS[0],
    estimatedGfa: '',
    brief: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedTypology) {
      setForm((prev) => ({ ...prev, typology: selectedTypology }));
      setSubmittedRef(null);
    }
  }, [selectedTypology]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work or personal email address.';
    }
    const digitsOnly = form.phone.replace(/[\s\-()+]/g, '');
    if (digitsOnly.length < 8 || !/^\d+$/.test(digitsOnly)) {
      nextErrors.phone = 'Please enter a valid contact phone number (at least 8 digits).';
    }
    if (form.brief.trim().length < 15) {
      nextErrors.brief = 'Please provide a short project summary (minimum 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRef(`RAR-2026-${Math.floor(100 + Math.random() * 900)}`);
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      typology: TYPOLOGY_OPTIONS[0],
      estimatedGfa: '',
      brief: '',
    });
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <section id="consultation" className="bg-white border-b border-[#E5E5E5]">
      <div className="page-shell py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E5]">
          <div>
            <p className="eyebrow">07 / Consultation</p>
            <h2 className="display-title display-title-md mt-4 max-w-[23ch]">
              Commission an integrated feasibility or design review.
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#4A4A48] max-w-[44ch]">
            Share your site location, target gross floor area, and project
            timeline. Our Shah Alam principals will respond within one business
            day.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-[#E5E5E5]">
          <aside className="lg:col-span-4 bg-[#FAFAFA] p-7 sm:p-9 border-b lg:border-b-0 lg:border-r border-[#E5E5E5] flex flex-col justify-between gap-10">
            <div>
              <div className="accent-bar" aria-hidden="true" />
              <p className="eyebrow mt-6">Studio contact desk</p>
              <h3 className="font-display text-xl font-semibold mt-3 leading-snug">
                {COMPANY_PROFILE.legalName}
              </h3>
              <p className="meta mt-2">
                SSM {COMPANY_PROFILE.ssmNumber} · {COMPANY_PROFILE.lamRegistration} · BEM {COMPANY_PROFILE.bemRegistration}
              </p>

              <div className="mt-8 pt-6 border-t border-[#E5E5E5] space-y-6 text-sm">
                <div className="flex items-start gap-3">
                  <span className="badge-circle !w-8 !h-8">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold">Principal Office</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#666666]">{COMPANY_PROFILE.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="badge-circle !w-8 !h-8">
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold">Telephone / Fax</p>
                    <p className="mt-1 text-xs text-[#666666] tabular-nums">Tel: {COMPANY_PROFILE.telephone}</p>
                    <p className="text-xs text-[#666666] tabular-nums">Fax: {COMPANY_PROFILE.fax}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="badge-circle !w-8 !h-8">
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold">Official Email</p>
                    <p className="mt-1 text-xs text-[#666666]">{COMPANY_PROFILE.email}</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="pt-5 border-t border-[#E5E5E5] text-xs leading-relaxed text-[#666666]">
              All project briefs and feasibility documents are handled under
              strict professional confidentiality.
            </p>
          </aside>

          <div className="lg:col-span-8 bg-white p-7 sm:p-10">
            {submittedRef ? (
              <div className="py-6 space-y-5" role="status" aria-live="polite">
                <div className="inline-flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-[#EB8B1D]" aria-hidden="true" />
                  Consultation brief logged
                </div>
                <h3 className="display-title display-title-sm">Thank you, {form.fullName}.</h3>
                <p className="text-sm leading-relaxed text-[#4A4A48]">
                  Your inquiry for <strong className="text-[#1A1A1A]">{form.typology}</strong> has
                  been assigned reference{' '}
                  <span className="font-mono font-semibold tabular-nums">{submittedRef}</span>. Our
                  Shah Alam architectural and engineering leads will follow up via{' '}
                  <span className="font-medium text-[#1A1A1A]">{form.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-sm font-semibold bg-[#FAFAFA] border border-[#E5E5E5] hover:bg-[#EB8B1D] hover:border-[#EB8B1D] transition-colors focus-accent cursor-pointer"
                >
                  Submit another brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="rar-full-name" className="block text-xs font-semibold mb-1.5">Full Name *</label>
                    <input id="rar-full-name" type="text" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="e.g. Amirul Hakim" className={FIELD_CLASS} />
                    {errors.fullName && <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="rar-organization" className="block text-xs font-semibold mb-1.5">Company / Organization</label>
                    <input id="rar-organization" type="text" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} placeholder="e.g. Sentral Properties Sdn. Bhd." className={FIELD_CLASS} />
                  </div>
                  <div>
                    <label htmlFor="rar-email" className="block text-xs font-semibold mb-1.5">Email Address *</label>
                    <input id="rar-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@company.com.my" className={FIELD_CLASS} />
                    {errors.email && <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="rar-phone" className="block text-xs font-semibold mb-1.5">Contact Number *</label>
                    <input id="rar-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+60 12-345 6789" className={`${FIELD_CLASS} tabular-nums`} />
                    {errors.phone && <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="rar-typology" className="block text-xs font-semibold mb-1.5">Project Typology</label>
                    <select id="rar-typology" value={form.typology} onChange={(e) => setForm({ ...form, typology: e.target.value })} className={FIELD_CLASS}>
                      {TYPOLOGY_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rar-gfa" className="block text-xs font-semibold mb-1.5">Estimated GFA / Site Area</label>
                    <input id="rar-gfa" type="text" value={form.estimatedGfa} onChange={(e) => setForm({ ...form, estimatedGfa: e.target.value })} placeholder="e.g. 25,000 m² · Shah Alam" className={FIELD_CLASS} />
                  </div>
                </div>

                <div>
                  <label htmlFor="rar-brief" className="block text-xs font-semibold mb-1.5">Project Brief &amp; Required Disciplines *</label>
                  <textarea id="rar-brief" rows={4} value={form.brief} onChange={(e) => setForm({ ...form, brief: e.target.value })} placeholder="Describe your development objectives, site location, and whether you require Architecture, C&S, MEP, or full PSP submission services." className={`${FIELD_CLASS} resize-y`} />
                  {errors.brief && <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />{errors.brief}</p>}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#666666]">Direct submission to RAR Shah Alam principal desk.</span>
                  <button type="submit" className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#EB8B1D] hover:bg-[#D67A12] transition-colors focus-accent cursor-pointer">
                    Request consultation <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
