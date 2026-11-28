const DIFFERENCE_POINTS = [
  'An integrated powerhouse of people and innovative ideas, producing elegant solutions with practicality and economics top of mind.',
  'A leader that conducts itself with the utmost moral and professional standards, associating only with like-minded organisations.',
  'An organisation that listens to both stated and implied concerns — protecting client interests today and tomorrow.',
];

export function BrandPositioningSection() {
  return (
    <section id="brand-difference" className="bg-white border-b border-[#E5E5E5]">
      <div className="page-shell py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5E5E5]">
          <div>
            <p className="eyebrow">02 / Brand Difference</p>
            <h2 className="display-title display-title-md mt-4 max-w-[20ch]">
              A local consulting company with a difference.
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#4A4A48] max-w-[44ch]">
            What sets the practice apart is not a single service — it is the way
            design, engineering, and accountability are held together.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">What we stand for</p>
            {DIFFERENCE_POINTS.map((point, index) => (
              <article
                key={point}
                className="flex gap-5 sm:gap-6 py-6 border-t border-[#E5E5E5] last:border-b"
              >
                <span className="badge-circle font-mono text-xs font-semibold">
                  0{index + 1}
                </span>
                <p className="text-[15px] leading-[1.7] text-[#4A4A48]">{point}</p>
              </article>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -top-3 left-0 h-3 w-24 bg-[#EB8B1D]" aria-hidden="true" />
              <div className="bg-[#EB8B1D] p-7 sm:p-9">
                <p className="eyebrow !text-[#1A1A1A] mb-5">Brand statement</p>
                <p
                  className="text-[24px] sm:text-[28px] leading-[1.3] font-medium text-[#1A1A1A]"
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic' }}
                >
                  “Different by integration. Accountable by design.”
                </p>
                <div className="mt-7 pt-5 border-t border-[#1A1A1A]/20 flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                    RAR Architect &amp; Engineer
                  </span>
                  <span className="meta !text-[#1A1A1A]">EST. 2007</span>
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[#666666]">
              One studio, one line of accountability — from massing study to
              Certificate of Completion &amp; Compliance.
            </p>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-[#E5E5E5]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 border-l-[3px] border-[#EB8B1D] bg-[#FAFAFA] px-6 py-5">
            <span className="eyebrow shrink-0">Brand insight</span>
            <p className="text-sm sm:text-base leading-relaxed text-[#1A1A1A]">
              Buildings are understood long after drawings are filed. We design
              for the way they are used, maintained, and remembered.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
