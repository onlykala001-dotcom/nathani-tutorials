import { useMemo, useState } from 'react';
import { Award, Image as ImageIcon, Sparkles, TrendingUp, Trophy, ZoomIn } from 'lucide-react';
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

function StudentCard({ student }: { student: StudentResult }) {
  const isRankOneOrPerfect = Boolean(
    student.specialBadge || student.rankBadge?.toLowerCase().includes('1')
  );

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-4 sm:p-5 transition-all hover:shadow-md ${
        student.specialBadge
          ? 'border-[#EAB308]/70 bg-gradient-to-br from-[#FEF9C3]/45 via-white to-white ring-1 ring-[#EAB308]/30'
          : isRankOneOrPerfect
            ? 'border-[#EAB308]/55 bg-white shadow-xs'
            : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ${
              isRankOneOrPerfect ? 'ring-[#EAB308]' : 'ring-slate-200'
            }`}
          >
            <ImageWithFallback
              src={student.avatar}
              alt={student.name}
              initials={getInitials(student.name)}
              className="h-full w-full object-cover object-top"
              fallbackClassName={`h-full w-full text-sm ${
                isRankOneOrPerfect ? 'bg-[#1E2B58] text-amber-300' : 'bg-[#EEF2FA] text-[#1E2B58]'
              }`}
              loading="lazy"
            />
          </div>
          <div className="min-w-0">
            <h4 className="truncate font-display text-[15px] font-bold text-[#1E2B58]">
              {student.name}
            </h4>
            <p className="truncate text-xs font-medium text-slate-500">{student.school}</p>
          </div>
        </div>

        {student.percentage && (
          <div className="shrink-0 text-right">
            <span className="font-display text-lg font-extrabold leading-none text-[#9B1C2E] tabular-nums sm:text-xl">
              {student.percentage}
            </span>
          </div>
        )}
      </div>

      {/* Rank / Special Achievement Badges */}
      {(student.specialBadge || student.rankBadge) && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {student.specialBadge && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#EAB308]/60 bg-[#FEF9C3] px-2.5 py-0.5 text-[11px] font-bold text-[#854D0E]">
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

      {/* Subject Score Pills */}
      {student.scores && student.scores.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
          {student.scores.map((s) => (
            <span
              key={`${student.name}-${s.label}`}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold tabular-nums ${
                s.perfect
                  ? 'border border-[#EAB308]/70 bg-[#FEF9C3] text-[#854D0E]'
                  : 'bg-[#F8FAFC] text-slate-700 ring-1 ring-slate-200/80'
              }`}
            >
              {s.label}: <strong className={s.perfect ? 'text-[#854D0E]' : 'text-[#1E2B58]'}>{s.score}</strong>
              {s.perfect ? '/100' : ''}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export function HallOfFameSection() {
  const [selectedYear, setSelectedYear] = useState<ResultYearKey>('2025-26');
  const [showPosters, setShowPosters] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeCohort = useMemo(
    () => resultCohorts.find((c) => c.key === selectedYear) ?? resultCohorts[0],
    [selectedYear]
  );

  const posterSlides: LightboxSlide[] = useMemo(
    () =>
      originalPosters.map((p) => ({
        src: p.src,
        title: p.title,
        subtitle: `Verified Nathani Tutorials Result Poster (${p.year})`,
        caption: p.caption,
      })),
    []
  );

  return (
    <section id="results" className="border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Poster Toggle */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#9B1C2E]">
              <Trophy className="h-3.5 w-3.5 text-[#EAB308]" />
              Hall of Fame • 100% Board Track Record
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E2B58] sm:text-3xl lg:text-[36px]">
              Verified School Toppers Year After Year
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Every score below is verified from Nathani Tutorials’ annual board and Class XI results — highlighted by Rank 1 finishes and a perfect 100/100 in Business Studies.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowPosters((prev) => !prev)}
            className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition cursor-pointer ${
              showPosters
                ? 'border-[#1E2B58] bg-[#1E2B58] text-white'
                : 'border-slate-300 bg-white text-[#1E2B58] hover:border-[#1E2B58] hover:bg-[#EEF2FA]'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            {showPosters ? 'Back to Scorecards' : 'View Original Posters'}
          </button>
        </div>

        {/* Consistent Mentorship Spotlight */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-[#1E2B58]/15 bg-gradient-to-br from-[#1E2B58] via-[#1E2B58] to-[#26366B] p-5 text-white shadow-md sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAB308]/20 text-amber-300">
                <TrendingUp className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold sm:text-lg">
                  Consistent Mentorship Spotlight
                </h3>
                <p className="text-xs text-slate-300">
                  How Class XI toppers carried their foundation straight into 90%+ Class XII board scores
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-200 ring-1 ring-white/15">
              <Sparkles className="h-3 w-3" />
              Class XI → Class XII
            </span>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {mentorshipSpotlight.map((m) => (
              <div
                key={m.name}
                className="flex items-start gap-3 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/12 backdrop-blur-xs"
              >
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[#EAB308]/80">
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
                  <p className="font-display text-sm font-bold text-white truncate">
                    {m.name} <span className="font-medium text-slate-300">({m.school})</span>
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-200 tabular-nums">
                    {m.xiLabel}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold leading-snug text-amber-300 tabular-nums">
                    → {m.xiiLabel}
                  </p>
                  <p className="mt-1 inline-block rounded bg-[#EAB308]/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-200 tabular-nums">
                    {m.highlight}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Toggle between Interactive Scorecards & Original Posters Grid */}
        {showPosters ? (
          <div className="mt-8 animate-fade-slide-up">
            <div className="grid gap-6 md:grid-cols-3">
              {originalPosters.map((poster, idx) => (
                <button
                  key={poster.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
                >
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={poster.src}
                      alt={poster.title}
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                      fallbackTitle={poster.title}
                    />
                    <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/75 text-white opacity-90 transition group-hover:bg-[#9B1C2E]">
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
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{poster.caption}</p>
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">
              Click any poster to zoom in. Original contact footers are trimmed to keep enquiries routed exclusively to 076939 38898. Official 2025–26 poster can be added anytime.
            </p>
          </div>
        ) : (
          <div className="mt-8">
            {/* Year Filter Tabs */}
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
                        ? 'border-[#9B1C2E] bg-[#9B1C2E] text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-[#1E2B58]/40 hover:text-[#1E2B58]'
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
            <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-[#1E2B58]">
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
                  className="mt-2 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#9B1C2E] underline decoration-[#9B1C2E]/40 underline-offset-4 hover:decoration-[#9B1C2E] sm:mt-0 cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  Open Original {activeCohort.key} Poster
                </button>
              )}
            </div>

            {/* Student Cards Grid */}
            <div
              key={activeCohort.key}
              className={`mt-5 grid gap-4 animate-fade-slide-up ${
                activeCohort.students.length === 1
                  ? 'max-w-md grid-cols-1'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {activeCohort.students.map((student) => (
                <StudentCard
                  key={`${activeCohort.key}-${student.name}`}
                  student={student}
                />
              ))}
            </div>
          </div>
        )}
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
