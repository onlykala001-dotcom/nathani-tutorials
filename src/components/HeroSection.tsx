import { ArrowRight, Award, CheckCircle2, GraduationCap, MessageCircle, Star, Trophy } from 'lucide-react';
import { bilaspurSchools } from '../data/results';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onBookDemo: (course?: string) => void;
}

export function HeroSection({ onBookDemo }: HeroSectionProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Nathani Tutorials! I would like details about admissions and a free demo class for Session 2027–28.'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      {/* Subtle academic grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(to bottom, black 20%, transparent 90%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 20%, transparent 90%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            {/* Trust Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50/90 px-3.5 py-1.5 text-xs font-semibold text-[#1E2B58] shadow-xs">
              <span className="inline-flex items-center gap-1 text-[#854D0E]">
                <Star className="h-3.5 w-3.5 fill-[#EAB308] text-[#EAB308]" />
                {siteConfig.ratings.score} Rated
              </span>
              <span className="text-slate-400">•</span>
              <span>
                {siteConfig.ratings.totalReviews}+ Reviews on Justdial &amp; magicpin
              </span>
              <span className="text-slate-400 hidden sm:inline">•</span>
              <span className="hidden sm:inline text-[#9B1C2E]">Bilaspur</span>
            </div>

            <h1 className="mt-5 font-display text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#1E2B58] sm:text-[42px] lg:text-[48px]">
              Bilaspur’s Trusted{' '}
              <span className="text-[#9B1C2E]">Commerce &amp; Humanities</span> Coaching —{' '}
              <span className="relative inline-block">
                100% Board Results
                <span
                  className="absolute bottom-1 left-0 -z-10 h-2.5 w-full rounded bg-[#EAB308]/30"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Concept-first mentoring for <strong className="font-semibold text-slate-800">Class XI &amp; XII (CBSE &amp; CG Board)</strong>,{' '}
              <strong className="font-semibold text-slate-800">B.Com / BBA / M.Com / MBA</strong>, and{' '}
              <strong className="font-semibold text-slate-800">CA / CS / CMA Foundation</strong> — inside small, focused AC batches near Ganesh Chowk.
            </p>

            {/* Primary Dual CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onBookDemo()}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#9B1C2E] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7E1524] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B1C2E] focus-visible:ring-offset-2 cursor-pointer"
              >
                Book Free Demo Class
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#1E2B58] bg-white px-6 text-sm font-semibold text-[#1E2B58] transition hover:bg-[#EEF2FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2B58] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 text-[#15803D]" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Secondary quick checks */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                {siteConfig.sessionBanner}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                Small Focused Batches
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                {siteConfig.address.short}
              </span>
            </div>
          </div>

          {/* Right Authentic Classroom Visual + Floating Stat Cards */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-2xl">
              {/* Decorative Navy offset backing */}
              <div
                className="hidden sm:block absolute -inset-2.5 translate-x-2 translate-y-2 rounded-3xl bg-gradient-to-br from-[#1E2B58]/10 via-transparent to-[#9B1C2E]/10"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-xl">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ImageWithFallback
                    src="/images/classroom.jpg"
                    alt="Students studying attentively inside Nathani Tutorials air-conditioned classroom in Bilaspur"
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                    fallbackTitle="Nathani Tutorials — AC Classroom"
                    fallbackSubtitle="Ganesh Chowk, Bilaspur"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141D3D]/90 via-[#141D3D]/45 to-transparent p-4 sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                    Live Learning Environment
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Air-conditioned classrooms with focused weekly tests &amp; personal mentoring
                  </p>
                </div>
              </div>

              {/* Floating Stat Cards — responsive grid on mobile, crisp floating badges on sm+ */}
              <div className="mt-4 grid grid-cols-3 gap-2 sm:hidden">
                <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-center shadow-xs">
                  <p className="font-display text-sm font-extrabold text-[#1E2B58] tabular-nums">100%</p>
                  <p className="mt-0.5 text-[10px] font-medium leading-tight text-slate-600">Annual Result</p>
                </div>
                <div className="rounded-xl border border-amber-300/70 bg-amber-50 p-2.5 text-center shadow-xs">
                  <p className="font-display text-sm font-extrabold text-[#854D0E] tabular-nums">100/100</p>
                  <p className="mt-0.5 text-[10px] font-medium leading-tight text-slate-700">BSt Topper</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-center shadow-xs">
                  <p className="font-display text-sm font-extrabold text-[#9B1C2E] tabular-nums">10+ Yrs</p>
                  <p className="mt-0.5 text-[10px] font-medium leading-tight text-slate-600">Experience</p>
                </div>
              </div>

              {/* Desktop/Tablet Floating Stat Pills */}
              <div className="hidden sm:flex absolute -top-4 -left-4 items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-lg">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2FA] text-[#1E2B58]">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-extrabold leading-none text-[#1E2B58] tabular-nums">
                    100%
                  </p>
                  <p className="mt-1 text-[11px] font-medium leading-none text-slate-500">
                    Annual Result
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex absolute top-6 -right-4 items-center gap-2.5 rounded-2xl border border-amber-300/80 bg-white px-3.5 py-2.5 shadow-lg">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#854D0E]">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-extrabold leading-none text-[#1E2B58] tabular-nums">
                    100/100
                  </p>
                  <p className="mt-1 text-[11px] font-medium leading-none text-slate-600">
                    BSt Topper
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex absolute -bottom-5 left-6 items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-lg">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF2F4] text-[#9B1C2E]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-extrabold leading-none text-[#1E2B58] tabular-nums">
                    10+ Yrs
                  </p>
                  <p className="mt-1 text-[11px] font-medium leading-none text-slate-500">
                    Faculty Experience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bilaspur Schools Trust Row */}
        <div className="mt-12 sm:mt-16 border-t border-slate-200/80 pt-6">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
            Consistent 100% Results With Students From Bilaspur’s Leading Schools
          </p>
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            {bilaspurSchools.map((school) => (
              <span
                key={school}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
              >
                {school}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
