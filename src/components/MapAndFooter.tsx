import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

export function MapAndFooter() {
  const floatingWaHref = buildWhatsAppUrl(
    'Hello Nathani Tutorials! I have a question regarding courses and admissions for Session 2027–28.'
  );

  return (
    <>
      {/* Location Map Band */}
      <section aria-label="Campus location map" className="border-t border-slate-200/80 bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B1C2E]">
                Visit Our Centre
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#1E2B58] sm:text-3xl">
                Find Us at Ganesh Chowk, Bilaspur
              </h2>
              <p className="mt-1.5 flex items-start gap-1.5 text-sm text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9B1C2E]" />
                <span>{siteConfig.address.full}</span>
              </p>
            </div>
            <a
              href={siteConfig.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1E2B58] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#141D3D]"
            >
              Get Directions
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
            <iframe
              title="Nathani Tutorials location map — SB Avenues, Ganesh Chowk, Bilaspur"
              src={siteConfig.maps.embedUrl}
              className="h-[300px] w-full border-0 sm:h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Navy Footer */}
      <footer className="bg-[#141D3D] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <BrandLogo variant="dark" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                Bilaspur’s 5.0★ rated Commerce &amp; Humanities coaching institute delivering concept-first mentoring and 100% board results every year.
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nathani Tutorials on Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-[#9B1C2E]"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nathani Tutorials on Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-[#9B1C2E]"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a
                  href={floatingWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#15803D] text-white transition hover:bg-[#166534]"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-300 transition hover:text-amber-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Contact Details
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <span>{siteConfig.address.full}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-amber-300" />
                  <a
                    href={siteConfig.phone.telHref}
                    className="font-semibold text-white hover:text-amber-300 tabular-nums"
                  >
                    {siteConfig.phone.display}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-amber-300" />
                  <a
                    href={siteConfig.emailHref}
                    className="break-all hover:text-amber-300"
                  >
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-xs text-slate-400">
                {siteConfig.timings.weekdays} | {siteConfig.timings.sunday}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
            <p>{siteConfig.tagline} • Bilaspur, Chhattisgarh</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={floatingWaHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nathani Tutorials on WhatsApp"
        className="group fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#15803D] text-white shadow-xl ring-2 ring-white transition hover:scale-105 hover:bg-[#166534] sm:w-auto sm:gap-2 sm:px-4"
      >
        <MessageCircle className="h-6 w-6 shrink-0" />
        <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
