import { useMemo, useState } from 'react';
import { Award, Image as ImageIcon, TrendingUp, Trophy, ZoomIn } from 'lucide-react';
import {
  mentorshipSpotlight,
  originalPosters,
  resultCohorts,
  type ResultYearKey,
  type StudentResult,
} from '../data/results';
import { ImageWithFallback } from './ImageWithFallback';
import { LightboxModal, type LightboxSlide } from './LightboxModal';

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

function FeaturedTopperCard({ student }: { student: StudentResult }) {
  const isGold = Boolean(
    student.specialBadge || student.rankBadge?.toLowerCase().includes('1')
  );

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-5 transition hover:shadow-md ${
        isGold
          ? 'border-[#EAB308]/80 bg-amber-50/35'
          : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ${
              isGold ? 'ring-[#EAB308]' : 'ring-[#1E2B58]/20'
            }`}
          >
            <ImageWithFallback
              src={student.avatar}
              alt={student.name}
              initials={getInitials(student.name)}
              className="h-full w-full object-cover object-top"
              fallbackClassName={`h-full w-full text-sm ${
                isGold ? 'bg-[#1E2B58] text-amber-300' : 'bg-[#EEF2FA] text-[#1E2B58]'
              }`}
              loading="lazy"
            />
          </div>
          <div className="min-w-0">
            <h4 className="truncate font-display text-base font-bold text-[#1E2B58]">
              {student.name}
            </h4>
            <p className="truncate text-xs font-medium text-slate-600">{student.school}</p>
          </div>
        </div>

        {student.percentage && (
          <span className="shrink-0 font-display text-2xl font-extrabold leading-none text-[#9B1C2E] tabular-nums">
            {student.percentage}
          </span>
        )}
      </div>

      {(student.specialBadge || student.rankBadge) && (
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {student.specialBadge && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#EAB308]/70 bg-[#FEF9C3] px-2.5 py-0.5 text-[11px] font-bold text-[#854D0E]">
              <Trophy className="h-3 w-3 shrink-0" />
              {student.specialBadge}
            </span>
          )}
          {student.rankBadge && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1E2B58] px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
              <Award className="h-3 w-3 shrink-0 text-[#EAB308]" />
              {student.rankBadge}
            </span>
          )}
        </div>
      )}

      {student.scores && student.scores.length > 0 && (
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3">
            {student.scores.map((s) => (
              <span
                key={`${student.name}-${s.label}`}
                className={`rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums ${
                  s.perfect
                    ? 'border border-[#EAB308]/70 bg-[#FEF9C3] text-[#854D0E]'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {s.label}: <strong className={s.perfect ? 'text-[#854D0E]' : 'text-[#1E2B58]'}>{s.score}</strong>
                {s.perfect ? '/100' : ''}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

function StudentRow({ student }: { student: StudentResult }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3.5 transition hover:bg-slate-50/80 sm:px-5">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-slate-200">
          <ImageWithFallback
            src={student.avatar}
            alt={student.name}
            initials={getInitials(student.name)}
            className="h-full w-full object-cover object-top"
            fallbackClassName="h-full w-full bg-[#EEF2FA] text-xs font-bold text-[#1E2B58]"
            loading="lazy"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-[#1E2B58] sm:text-[15px]">
            {student.name}
          </p>
          <p className="truncate text-xs font-medium text-slate-600">{student.school}</p>
        </div>
      </div>

      {student.scores && student.scores.length > 0 && (
        <div className="order-3 flex w-full flex-wrap gap-1.5 pl-[52px] sm:order-2 sm:w-auto sm:justify-end sm:pl-0">
          {student.scores.map((s) => (
            <span
              key={`${student.name}-${s.label}`}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 tabular-nums"
            >
              {s.label}: <strong className="text-[#1E2B58]">{s.score}</strong>
            </span>
          ))}
        </div>
      )}

      {student.percentage && (
        <span className="order-2 shrink-0 font-display text-base font-extrabold text-[#9B1C2E] tabular-nums sm:order-3 sm:min-w-[58px] sm:text-right sm:text-lg">
          {student.percentage}
        </span>
      )}
    </div>
  );
}

export function HallOfFameSection() {
  const [selectedYear, setSelectedYear] = useState<ResultYearKey>('2024-25');
  const [showPosters, setShowPosters] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeCohort = useMemo(
    () => resultCohorts.find((c) => c.key === selectedYear) ?? resultCohorts[0],
    [selectedYear]
  );

  const { featuredStudents, otherStudents } = useMemo(() => {
    const featured = activeCohort.students.filter((s) => s.featured);
    const others = activeCohort.students.filter((s) => !s.featured);
    return { featuredStudents: featured, otherStudents: others };
  }, [activeCohort]);

  const posterSlides: LightboxSlide[] = useMemo(
    () =>
      originalPosters.map((p) => ({
        src: p.src,
        title: p.title,
        subtitle: `Verified Result Poster (${p.year})`,
        caption: p.caption,
      })),
    []
  );

  return (
    <section id="results" className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Poster Toggle */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#9B1C2E]">
              <Trophy className="h-3.5 w-3.5 text-[#EAB308]" />
              Hall of Fame
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#1E2B58] sm:text-3xl lg:text-[34px]">
              Verified Board &amp; Class XI Results
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Consistent 100% pass record across Bilaspur’s top schools, year after year.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowPosters((prev) => !prev)}
            className={`inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition cursor-pointer ${
              showPosters
                ? 'border-[#1E2B58] bg-[#1E2B58] text-white'
                : 'border-slate-300 bg-white text-[#1E2B58] hover:border-[#1E2B58]'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            {showPosters ? 'View Scorecards' : 'Original Posters'}
          </button>
        </div>

        {/* Toggle between Scorecards & Posters */}
        {showPosters ? (
          <div className="mt-8 animate-fade-slide-up">
            <div className="grid gap-5 md:grid-cols-3">
              {originalPosters.map((poster, idx) => (
                <button
                  key={poster.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition hover:shadow-md cursor-pointer"
                >
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={poster.src}
                      alt={poster.title}
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                      fallbackTitle={poster.title}
                    />
                    <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/75 text-white transition group-hover:bg-[#9B1C2E]">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#9B1C2E]">
                      Session {poster.year}
                    </p>
                    <h3 className="mt-1 font-display text-sm font-bold text-[#1E2B58]">
                      {poster.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">
              Tap any poster to zoom in. Official 2025–26 poster can be added anytime.
            </p>
          </div>
        ) : (
          <div className="mt-8">
            {/* Clean Year Tabs */}
            <div
              role="tablist"
              aria-label="Result cohorts by year"
              className="flex gap-2 overflow-x-auto no-scrollbar pb-1"
            >
              {resultCohorts.map((cohort) => {
                const isActive = selectedYear === cohort.key;
                return (
                  <button
                    key={cohort.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedYear(cohort.key)}
                    className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                      isActive
                        ? 'border-[#1E2B58] bg-[#1E2B58] text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-[#1E2B58]/50 hover:text-[#1E2B58]'
                    }`}
                  >
                    {cohort.tabLabel}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {cohort.students.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Cohort Heading */}
            <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#1E2B58] sm:text-xl">
                  {activeCohort.title}
                </h3>
                <p className="text-sm text-slate-600">{activeCohort.subtitle}</p>
              </div>
              {originalPosters.some((p) => p.year === activeCohort.key) && (
                <button
                  type="button"
                  onClick={() => {
                    const idx = originalPosters.findIndex((p) => p.year === activeCohort.key);
                    if (idx !== -1) setLightboxIndex(idx);
                  }}
                  className="mt-1 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#9B1C2E] hover:underline underline-offset-4 sm:mt-0 cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  Open {activeCohort.key} Poster
                </button>
              )}
            </div>

            <div key={activeCohort.key} className="mt-5 space-y-5 animate-fade-slide-up">
              {/* Tier 1: Featured Toppers (Crisp 3-col grid) */}
              <div
                className={`grid gap-4 ${
                  featuredStudents.length === 1
                    ? 'max-w-md grid-cols-1'
                    : featuredStudents.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {featuredStudents.map((student) => (
                  <FeaturedTopperCard
                    key={`${activeCohort.key}-feat-${student.name}`}
                    student={student}
                  />
                ))}
              </div>

              {/* Tier 2: Compact Scannable List for Remaining Achievers (No Empty Space!) */}
              {otherStudents.length > 0 && (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 sm:px-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                      More Achievers — {activeCohort.key} ({otherStudents.length})
                    </p>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {otherStudents.map((student) => (
                      <StudentRow
                        key={`${activeCohort.key}-row-${student.name}`}
                        student={student}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Consistent Mentorship Spotlight — Compact & Clean at Bottom */}
        <div className="mt-10 rounded-2xl bg-[#1E2B58] p-5 text-white sm:p-6">
          <div className="flex items-center gap-2.5">
            <TrendingUp className="h-5 w-5 shrink-0 text-amber-300" />
            <div>
              <h3 className="font-display text-base font-bold sm:text-lg">
                Class XI → Class XII Mentorship Track Record
              </h3>
              <p className="text-xs text-slate-300">
                Top Class XI performers carried their foundation straight into 90%+ Class XII board scores
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {mentorshipSpotlight.map((m) => (
              <div
                key={m.name}
                className="flex items-start gap-3 rounded-xl bg-white/10 p-3.5"
              >
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-[#EAB308]/80">
                  <ImageWithFallback
                    src={m.avatar}
                    alt={m.name}
                    initials={getInitials(m.name)}
                    className="h-full w-full object-cover object-top"
                    fallbackClassName="h-full w-full bg-white/20 text-xs text-white"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-white">
                    {m.name} <span className="font-normal text-slate-300">({m.school})</span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-200 tabular-nums">{m.xiLabel}</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-amber-300 tabular-nums">
                    → {m.xiiLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <LightboxModal
        slides={posterSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
