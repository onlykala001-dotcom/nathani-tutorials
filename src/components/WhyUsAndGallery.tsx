import { useMemo, useState } from 'react';
import {
  BookMarked,
  ClipboardCheck,
  Compass,
  Handshake,
  HelpCircle,
  Laptop,
  ShieldCheck,
  Snowflake,
  Users,
  ZoomIn,
} from 'lucide-react';
import { galleryItems } from '../data/gallery';
import { ImageWithFallback } from './ImageWithFallback';
import { LightboxModal, type LightboxSlide } from './LightboxModal';

const benefits = [
  {
    icon: Users,
    title: 'Small Batch Attention',
    description:
      'Limited students per batch to avoid overcrowding and ensure every learner receives personal tracking and guidance.',
    accent: 'bg-[#EEF2FA] text-[#1E2B58]',
    featured: true,
  },
  {
    icon: Snowflake,
    title: 'Air-Conditioned Classrooms',
    description:
      'Comfortable, distraction-free AC classrooms designed for sharp focus across long board and foundation sessions.',
    accent: 'bg-sky-50 text-sky-700',
  },
  {
    icon: ClipboardCheck,
    title: 'Weekly & Mock Tests',
    description:
      'Regular tests, full-length mock exams, sample papers, and previous-year question (PYQ) practice to build exam confidence.',
    accent: 'bg-[#FDF2F4] text-[#9B1C2E]',
  },
  {
    icon: HelpCircle,
    title: 'Doubt-Clearing Sessions',
    description:
      'Dedicated one-on-one and group doubt support with friendly, approachable faculty holding 10+ years of experience.',
    accent: 'bg-[#FEF9C3] text-[#854D0E]',
  },
  {
    icon: BookMarked,
    title: 'Study Material & Library',
    description:
      'Comprehensive printed study notes paired with a well-stocked reference library for deeper concept mastery.',
    accent: 'bg-[#EEF2FA] text-[#1E2B58]',
  },
  {
    icon: Laptop,
    title: 'Online E-Learning Resources',
    description:
      'Supplemental digital resources to revise key topics and keep pace alongside classroom instruction.',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    icon: Compass,
    title: 'Career & Stress Counseling',
    description:
      'Thoughtful guidance to help students choose post-12th commerce pathways and stay calm under board exam pressure.',
    accent: 'bg-[#FDF2F4] text-[#9B1C2E]',
  },
  {
    icon: Handshake,
    title: 'Regular PTMs & Updates',
    description:
      'Structured Parent-Teacher Meetings and regular performance assessments so families stay informed at every step.',
    accent: 'bg-[#EEF2FA] text-[#1E2B58]',
    featured: true,
  },
];

const policies = [
  'Strict attendance & code of conduct',
  'Concept-first clarity over rote learning',
  'Regular performance assessments',
  'Safe, disciplined learning environment',
];

export function WhyUsAndGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const slides: LightboxSlide[] = useMemo(
    () =>
      galleryItems.map((item) => ({
        src: item.src,
        title: item.title,
        subtitle: item.category,
        caption: item.caption,
      })),
    []
  );

  return (
    <>
      {/* Why Nathani Tutorials Bento Grid */}
      <section id="why-us" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B1C2E]">
              Why Nathani Tutorials
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E2B58] sm:text-3xl lg:text-[36px]">
              Built for Real Conceptual Clarity, Not Crowded Lectures
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Every detail — from batch size and AC comfort to weekly tests, counseling, and PTMs — is structured around steady academic progress.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <article
                  key={b.title}
                  className={`flex flex-col rounded-2xl border p-5 transition hover:border-[#1E2B58]/30 hover:shadow-md ${
                    b.featured
                      ? 'border-[#1E2B58]/20 bg-gradient-to-br from-[#F8FAFC] to-white lg:col-span-2'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${b.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#1E2B58]">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {b.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Policies & Faculty Ethos Strip */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E2B58] text-white">
                  <ShieldCheck className="h-5 w-5 text-amber-300" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#1E2B58] sm:text-base">
                    10+ Years Experienced Faculty &amp; Institute Policies
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Approachable mentoring backed by structure, accountability, and parent partnership.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {policies.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E2B58]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classroom & Felicitation Gallery */}
      <section id="gallery" className="border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B1C2E]">
                Campus &amp; Celebrations
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E2B58] sm:text-3xl lg:text-[36px]">
                Inside Nathani Tutorials
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Real classroom sessions, topper felicitation moments, and institute highlights — tap any photo to zoom in.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg cursor-pointer ${
                  item.span === 'wide' && idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                } ${item.span === 'wide' && idx === galleryItems.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-slate-100 ${
                    item.span === 'wide' ? 'aspect-[16/9] sm:aspect-[16/8.2]' : 'aspect-[4/3]'
                  }`}
                >
                  <ImageWithFallback
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className={`h-full w-full transition duration-300 group-hover:scale-[1.03] ${
                      item.id === 'felicitation-vanshika' || item.id === 'poster-2024-25-gallery'
                        ? 'object-cover object-top'
                        : item.id === 'courses-overview-banner'
                          ? 'object-contain bg-white'
                          : 'object-cover object-center'
                    }`}
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.category}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-4">
                    <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-xs">
                      {item.category}
                    </span>
                    <p className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                      {item.title}
                    </p>
                  </div>
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/70 text-white opacity-90 transition group-hover:bg-[#9B1C2E]">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <LightboxModal
          slides={slides}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      </section>
    </>
  );
}
