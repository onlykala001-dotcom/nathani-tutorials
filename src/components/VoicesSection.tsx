import { CheckCircle2, MessageSquareQuote, Star } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const reviewThemes = [
  {
    title: 'Friendly & Approachable Faculty',
    detail: 'Teachers make students comfortable asking questions until every core idea clicks.',
  },
  {
    title: 'Clear, Concept-First Explanations',
    detail: 'Focus on true understanding of Accountancy, Economics, and Business Studies over memorisation.',
  },
  {
    title: 'Timely Doubt Resolution',
    detail: 'Dedicated doubt-clearing and steady test feedback before school and board exams.',
  },
];

export function VoicesSection() {
  return (
    <section aria-label="Student and parent voices" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Verified Rating Summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B1C2E]">
              Verified Reputation
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E2B58] sm:text-3xl">
              Student &amp; Parent Voices
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Rated a perfect 5.0 out of 5 across verified public listing platforms in Bilaspur.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-amber-300/70 bg-[#FEF9C3]/45 p-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#EAB308] text-[#EAB308]" />
                  ))}
                </div>
                <p className="mt-2 font-display text-2xl font-extrabold text-[#1E2B58] tabular-nums">
                  {siteConfig.ratings.score} ★
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-700 tabular-nums">
                  Justdial ({siteConfig.ratings.justdialCount} ratings)
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#EAB308] text-[#EAB308]" />
                  ))}
                </div>
                <p className="mt-2 font-display text-2xl font-extrabold text-[#1E2B58] tabular-nums">
                  {siteConfig.ratings.score} ★
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-700 tabular-nums">
                  magicpin ({siteConfig.ratings.magicpinCount} ratings)
                </p>
              </div>
            </div>
          </div>

          {/* Right Verified Quote + Recurring Review Themes */}
          <div className="lg:col-span-7 space-y-4">
            <blockquote className="relative rounded-3xl border border-[#1E2B58]/15 bg-gradient-to-br from-[#EEF2FA]/80 via-white to-white p-6 shadow-xs sm:p-8">
              <MessageSquareQuote className="h-8 w-8 text-[#9B1C2E]/25" aria-hidden="true" />
              <p className="mt-3 font-display text-lg font-bold leading-snug text-[#1E2B58] sm:text-xl">
                “Five stars for the amazing faculty! The teachers here don&apos;t just teach, they make sure you understand the concepts...”
              </p>
              <footer className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <span className="font-bold text-slate-900">— Nishi Singh</span>
                <span className="text-slate-400">•</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#854D0E] ring-1 ring-amber-300/70">
                  <Star className="h-3 w-3 fill-[#EAB308] text-[#EAB308]" />
                  Verified Justdial Review
                </span>
              </footer>
            </blockquote>

            <div className="grid gap-3 sm:grid-cols-3">
              {reviewThemes.map((theme) => (
                <div
                  key={theme.title}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                  <h3 className="mt-2 font-display text-xs font-bold text-[#1E2B58] sm:text-sm">
                    {theme.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {theme.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
