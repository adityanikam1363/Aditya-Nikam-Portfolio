import { Briefcase, ExternalLink, MapPin } from 'lucide-react';

export default function ExperienceCard({ slide }) {
  const isOddThree = slide.items.length === 3;

  return (
    <article className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] border border-olive/20 bg-[#FAF6DE] p-6 sm:p-10 lg:p-12 shadow-[0_14px_40px_-20px_rgba(71,67,6,0.16)]">
      {/* Large Outlined Decorative Number (Top-Right) */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-4 right-5 sm:top-6 sm:right-9 font-extrabold leading-none tracking-[-0.05em] text-transparent"
        style={{
          fontSize: 'clamp(4.25rem, 11vw, 8.75rem)',
          WebkitTextStroke: '1.5px rgba(71, 67, 6, 0.2)',
        }}
      >
        {slide.number}
      </span>

      <div className="relative z-10">
        {/* Badges Row */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-olive/25 bg-[#FFFDF2] px-3.5 py-1 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-navy">
            <Briefcase className="h-3.5 w-3.5 text-olive" strokeWidth={2} />
            <span>{slide.category}</span>
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-olive/20 bg-lemon/65 px-3.5 py-1 text-[11px] sm:text-[12px] font-medium text-olive">
            {slide.isCurrent && (
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#3A6B35]"
              />
            )}
            <span>{slide.status}</span>
          </span>
        </div>

        {/* Position Title */}
        <h3
          className="mt-5 sm:mt-6 max-w-[760px] font-bold tracking-[-0.025em] text-navy leading-[1.12]"
          style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.75rem)' }}
        >
          {slide.position}
        </h3>

        {/* Company & Location Metadata */}
        <div className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] sm:text-[16px] text-navy/85">
          {slide.companyUrl ? (
            <a
              href={slide.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-navy underline-offset-4 transition-colors hover:underline"
            >
              <span>{slide.company}</span>
              <ExternalLink className="h-4 w-4 text-olive" strokeWidth={1.9} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-medium text-navy">
              <span>{slide.company}</span>
              <ExternalLink
                aria-hidden="true"
                className="h-3.5 w-3.5 text-olive/75"
                strokeWidth={1.8}
              />
            </span>
          )}

          <span className="inline-flex items-center gap-1.5 text-olive">
            <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span>{slide.location}</span>
          </span>
        </div>

        {/* Description */}
        <p className="mt-5 sm:mt-6 max-w-[760px] text-[15px] sm:text-[17px] leading-[1.72] text-navy/85">
          {slide.description}
        </p>

        {/* Responsibility / Highlight Cards Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {slide.items.map((item, idx) => {
            const spanFull = isOddThree && idx === 2;
            return (
              <div
                key={`${slide.id}-${item.number}`}
                className={`group rounded-[18px] border border-olive/18 bg-[#FFFDF2] p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-olive/35 hover:shadow-[0_10px_24px_-14px_rgba(71,67,6,0.18)] ${
                  spanFull ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-7 min-w-[34px] items-center justify-center rounded-full border border-olive/20 bg-cream px-2.5 text-[11px] font-semibold tracking-[0.06em] text-olive">
                    {item.number}
                  </span>
                </div>

                <h4 className="mt-3.5 text-[16px] sm:text-[18px] font-semibold tracking-[-0.01em] text-navy">
                  {item.title}
                </h4>

                <p className="mt-1.5 text-[14px] sm:text-[15px] leading-[1.65] text-navy/80">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
