import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import {
  inquiryBoardOptions,
  inquiryCourseOptions,
  inquiryTimingOptions,
} from '../data/courses';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { getIstOpenStatus } from '../utils/istStatus';

interface InquirySectionProps {
  preselectedCourse: string;
  onCourseConsumed?: () => void;
}

interface FormState {
  studentName: string;
  phone: string;
  course: string;
  board: string;
  timing: string;
  message: string;
}

interface SubmittedData extends FormState {
  mode: 'formspree' | 'demo';
  note?: string;
}

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export function InquirySection({ preselectedCourse, onCourseConsumed }: InquirySectionProps) {
  const [status, setStatus] = useState(() => getIstOpenStatus());
  const [form, setForm] = useState<FormState>({
    studentName: '',
    phone: '',
    course: inquiryCourseOptions[0],
    board: inquiryBoardOptions[0],
    timing: inquiryTimingOptions[2],
    message: '',
  });
  const [errors, setErrors] = useState<{ studentName?: string; phone?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getIstOpenStatus()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!preselectedCourse) return;
    setForm((prev) => ({ ...prev, course: preselectedCourse }));
    setSubmitted(null);
    onCourseConsumed?.();
  }, [preselectedCourse, onCourseConsumed]);

  const validate = (): boolean => {
    const next: { studentName?: string; phone?: string } = {};
    if (form.studentName.trim().length < 2) {
      next.studentName = 'Please enter the student’s full name.';
    }
    const cleanPhone = normalizeIndianPhone(form.phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanPhone = normalizeIndianPhone(form.phone);
    const payload: FormState = {
      ...form,
      studentName: form.studentName.trim(),
      phone: cleanPhone,
      message: form.message.trim(),
    };

    setSubmitting(true);

    try {
      if (siteConfig.formspreeEndpoint) {
        const res = await fetch(siteConfig.formspreeEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            studentName: payload.studentName,
            phone: `+91 ${payload.phone}`,
            course: payload.course,
            board: payload.board,
            preferredTiming: payload.timing,
            message: payload.message || 'No additional message',
            session: '2027–28',
            _subject: `New Demo Class Enquiry — ${payload.studentName} (${payload.course})`,
          }),
        });

        if (res.ok) {
          setSubmitted({ ...payload, mode: 'formspree' });
        } else {
          setSubmitted({
            ...payload,
            mode: 'demo',
            note: 'Could not reach the email endpoint right now. Please tap WhatsApp below to send your enquiry instantly.',
          });
        }
      } else {
        // Brief realistic delay for smooth UX in prototype mode
        await new Promise((r) => window.setTimeout(r, 350));
        setSubmitted({
          ...payload,
          mode: 'demo',
          note: 'Demo preview saved locally (Formspree endpoint not connected yet). Tap below to send directly on WhatsApp!',
        });
      }
    } catch {
      setSubmitted({
        ...payload,
        mode: 'demo',
        note: 'Network unavailable for form endpoint. Please tap WhatsApp below to send your details directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const buildSubmittedWhatsApp = (data: SubmittedData) => {
    const lines = [
      'Hello Nathani Tutorials! I would like to book a Free Demo Class (Session 2027–28).',
      '',
      `Student Name: ${data.studentName}`,
      `Phone: +91 ${data.phone}`,
      `Class / Course: ${data.course}`,
      `Board / University: ${data.board}`,
      `Preferred Timing: ${data.timing}`,
    ];
    if (data.message) {
      lines.push(`Message: ${data.message}`);
    }
    return buildWhatsAppUrl(lines.join('\n'));
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B1C2E]">
            Admissions &amp; Free Demo
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E2B58] sm:text-3xl lg:text-[36px]">
            Book a Free Demo Class for Session 2027–28
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Submit your details for an instant callback or send your enquiry straight to our official WhatsApp in one tap.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Live IST Status & Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-3xl bg-[#1E2B58] p-6 text-white shadow-lg sm:p-7">
              {/* Live IST Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                    status.isOpen
                      ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
                      : 'bg-amber-400/15 text-amber-200 ring-1 ring-amber-300/35'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status.isOpen ? 'bg-emerald-400' : 'bg-amber-300'
                    }`}
                  />
                  {status.label}
                </span>
                <span className="text-[11px] font-medium text-slate-300 tabular-nums">
                  {status.currentTimeLabel}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-300">{status.detail}</p>

              <div className="mt-6 space-y-4 border-t border-white/12 pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Institute Address
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-white">
                      {siteConfig.address.line1}
                      <br />
                      {siteConfig.address.line2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Official Phone &amp; WhatsApp
                    </p>
                    <a
                      href={siteConfig.phone.telHref}
                      className="mt-0.5 inline-block font-display text-lg font-bold text-white underline-offset-4 hover:underline tabular-nums"
                    >
                      {siteConfig.phone.display}
                    </a>
                    <p className="text-xs text-slate-300 tabular-nums">
                      ({siteConfig.phone.international})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Email
                    </p>
                    <a
                      href={siteConfig.emailHref}
                      className="mt-0.5 block break-all text-sm font-medium text-white underline-offset-4 hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Working Hours
                    </p>
                    <p className="mt-0.5 text-sm text-white">{siteConfig.timings.weekdays}</p>
                    <p className="text-xs text-slate-300">{siteConfig.timings.sunday}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/12 pt-5">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-3.5 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
                >
                  <InstagramIcon className="h-4 w-4 text-amber-300" />
                  Instagram
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-3.5 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
                >
                  <FacebookIcon className="h-4 w-4 text-amber-300" />
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Dual-Submission Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {submitted ? (
                <div className="animate-fade-slide-up py-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#15803D] ring-1 ring-emerald-200">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#1E2B58]">
                    Enquiry Received, {submitted.studentName}!
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {submitted.mode === 'formspree'
                      ? 'Your demo class request has been submitted to Nathani Tutorials. For the fastest batch slot confirmation, send your summary on WhatsApp right now.'
                      : 'Your request is ready to send! Tap the green button below to share your filled details directly with Nathani Tutorials on WhatsApp.'}
                  </p>

                  {submitted.note && (
                    <p className="mt-3 rounded-xl border border-amber-300/60 bg-amber-50 px-3.5 py-2.5 text-xs text-[#854D0E]">
                      {submitted.note}
                    </p>
                  )}

                  <dl className="mt-5 grid gap-2.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs sm:grid-cols-2 sm:text-sm">
                    <div>
                      <dt className="text-slate-500">Phone</dt>
                      <dd className="font-semibold text-[#1E2B58] tabular-nums">+91 {submitted.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Class / Course</dt>
                      <dd className="font-semibold text-[#1E2B58]">{submitted.course}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Board / University</dt>
                      <dd className="font-semibold text-[#1E2B58]">{submitted.board}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Preferred Batch</dt>
                      <dd className="font-semibold text-[#1E2B58]">{submitted.timing}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildSubmittedWhatsApp(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-5 w-5" />
                      Send Details on WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setForm((prev) => ({ ...prev, studentName: '', phone: '', message: '' }));
                      }}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="studentName"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Student Name <span className="text-[#9B1C2E]">*</span>
                      </label>
                      <input
                        id="studentName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Aarav Agrawal"
                        value={form.studentName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, studentName: e.target.value }));
                          if (errors.studentName) setErrors((prev) => ({ ...prev, studentName: undefined }));
                        }}
                        className={`min-h-[46px] w-full rounded-xl border px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.studentName
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#1E2B58] focus:ring-[#1E2B58]/15'
                        }`}
                      />
                      {errors.studentName && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.studentName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Mobile Number <span className="text-[#9B1C2E]">*</span>
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500">
                          +91
                        </span>
                        <input
                          id="phone"
                          type="tel"
                          required
                          inputMode="numeric"
                          autoComplete="tel"
                          placeholder="10-digit number"
                          value={form.phone}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          className={`min-h-[46px] w-full rounded-xl border pl-12 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 tabular-nums ${
                            errors.phone
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-slate-300 focus:border-[#1E2B58] focus:ring-[#1E2B58]/15'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="course"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Class / Course
                      </label>
                      <select
                        id="course"
                        value={form.course}
                        onChange={(e) => setForm((prev) => ({ ...prev, course: e.target.value }))}
                        className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1E2B58] focus:outline-none focus:ring-2 focus:ring-[#1E2B58]/15"
                      >
                        {inquiryCourseOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="board"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Board / University
                      </label>
                      <select
                        id="board"
                        value={form.board}
                        onChange={(e) => setForm((prev) => ({ ...prev, board: e.target.value }))}
                        className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1E2B58] focus:outline-none focus:ring-2 focus:ring-[#1E2B58]/15"
                      >
                        {inquiryBoardOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Preferred Batch Timing
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {inquiryTimingOptions.map((slot) => {
                        const active = form.timing === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, timing: slot }))}
                            className={`min-h-[44px] rounded-xl border text-xs font-semibold transition sm:text-sm cursor-pointer ${
                              active
                                ? 'border-[#1E2B58] bg-[#1E2B58] text-white'
                                : 'border-slate-300 bg-white text-slate-700 hover:bg-[#F8FAFC]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      School / Questions <span className="font-normal text-slate-400">(Optional)</span>
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Share your school name, elective subjects (Maths / IP / Legal Studies), or preferred demo day..."
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      className="w-full resize-none rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E2B58] focus:outline-none focus:ring-2 focus:ring-[#1E2B58]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#9B1C2E] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7E1524] disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Submitting Request...' : 'Request Free Demo Class'}
                  </button>

                  <p className="text-center text-xs text-slate-500">
                    After submitting, you&apos;ll also get a one-click option to send your details directly to{' '}
                    <span className="font-semibold text-[#1E2B58] tabular-nums">{siteConfig.phone.display}</span> on WhatsApp.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
