import { useState } from 'react';
import { ArrowRight, BookOpen, Check, MessageCircle } from 'lucide-react';
import {
  coursePrograms,
  courseTabs,
  type CourseCategory,
  type CourseProgram,
} from '../data/courses';
import { buildWhatsAppUrl } from '../data/siteConfig';

interface CoursesSectionProps {
  onSelectForDemo: (courseLabel: string) => void;
}

function mapCourseToInquiryOption(program: CourseProgram): string {
  switch (program.id) {
    case 'xi-xii-commerce':
      return 'Class XII Commerce';
    case 'xi-xii-humanities':
    case 'xi-xii-electives':
      return 'Humanities (Class XI / XII)';
    case 'ug-commerce-management':
      return 'B.Com / BBA';
    case 'pg-commerce-management':
      return 'M.Com / MBA';
    default:
      return 'CA / CS / CMA Foundation';
  }
}

export function CoursesSection({ onSelectForDemo }: CoursesSectionProps) {
  const [activeTab, setActiveTab] = useState<CourseCategory>('school');
  const filtered = coursePrograms.filter((c) => c.category === activeTab);

  return (
    <section id="courses" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B1C2E]">
              Academic Programs
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E2B58] sm:text-3xl lg:text-[36px]">
              Structured Coaching From Boards to Professional Foundations
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Choose your academic level to explore subjects covered, preparation highlights, and direct WhatsApp admission support.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Course categories"
            className="flex gap-1.5 overflow-x-auto no-scrollbar rounded-2xl border border-slate-200 bg-[#F8FAFC] p-1.5"
          >
            {courseTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                    isActive
                      ? 'bg-[#1E2B58] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white hover:text-[#1E2B58]'
                  }`}
                >
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Cards */}
        <div
          key={activeTab}
          className={`mt-8 grid gap-6 animate-fade-slide-up ${
            filtered.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filtered.map((program) => {
            const waUrl = buildWhatsAppUrl(
              `Hello Nathani Tutorials! I would like to enquire about ${program.whatsappLabel} for Session 2027–28. Please share batch timings and demo class details.`
            );

            return (
              <article
                key={program.id}
                className={`group flex h-full flex-col rounded-3xl border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                  program.featured
                    ? 'border-[#1E2B58]/25 shadow-sm ring-1 ring-[#1E2B58]/10'
                    : 'border-slate-200 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      program.featured
                        ? 'bg-[#FDF2F4] text-[#9B1C2E]'
                        : 'bg-[#EEF2FA] text-[#1E2B58]'
                    }`}
                  >
                    {program.badge}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#1E2B58] ring-1 ring-slate-200/80">
                    <BookOpen className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#1E2B58] leading-snug">
                  {program.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {program.levelLabel}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {program.description}
                </p>

                {/* Subjects */}
                <div className="mt-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Subjects Covered
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {program.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-5 flex-1 space-y-2 border-t border-slate-100 pt-4">
                  {program.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                {/* Card CTAs */}
                <div className="mt-6 flex flex-col gap-2 pt-2 sm:flex-row">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1E2B58] px-3.5 text-xs font-semibold text-white transition hover:bg-[#141D3D] sm:text-[13px]"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-300" />
                    Enquire on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectForDemo(mapCourseToInquiryOption(program))}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-[#1E2B58] transition hover:border-[#9B1C2E]/40 hover:bg-[#FDF2F4] hover:text-[#9B1C2E] cursor-pointer"
                  >
                    Free Demo
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Batch timings &amp; admission guidance are shared directly upon enquiry for each class and board.
        </p>
      </div>
    </section>
  );
}
