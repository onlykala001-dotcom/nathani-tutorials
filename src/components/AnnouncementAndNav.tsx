import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

interface AnnouncementAndNavProps {
  onBookDemo: (course?: string) => void;
}

export function AnnouncementAndNav({ onBookDemo }: AnnouncementAndNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Crimson Announcement Bar */}
      <div className="bg-[#9B1C2E] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-3 py-2 text-center text-[11px] font-medium tracking-wide sm:text-xs">
          <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-amber-300 sm:block" />
          <span className="leading-snug">
            <span className="font-semibold text-amber-200">{siteConfig.sessionBanner}</span>
            <span className="mx-1.5 text-white/50">|</span>
            <span className="hidden md:inline">Early Admission Enquiries Open</span>
            <span className="hidden md:inline mx-1.5 text-white/50">|</span>
            <a
              href={siteConfig.phone.telHref}
              className="whitespace-nowrap font-semibold underline decoration-white/50 underline-offset-2 transition hover:decoration-white"
            >
              Call {siteConfig.phone.display}
            </a>
          </span>
        </div>
      </div>

      {/* Main Sticky Glassmorphic Navbar */}
      <nav
        aria-label="Primary navigation"
        className={`border-b transition-all duration-200 ${
          scrolled
            ? 'border-slate-200/90 bg-white/92 shadow-sm backdrop-blur-md'
            : 'border-slate-200/60 bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2B58] rounded-lg"
            aria-label="Nathani Tutorials Home"
          >
            <span className="hidden sm:inline-flex">
              <BrandLogo />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandLogo compact />
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[#1E2B58]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={siteConfig.phone.telHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-semibold text-[#1E2B58] transition hover:border-[#1E2B58]/30 hover:bg-[#EEF2FA] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#9B1C2E]" />
              {siteConfig.phone.display}
            </a>
            <button
              type="button"
              onClick={() => onBookDemo()}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#9B1C2E] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7E1524] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B1C2E] focus-visible:ring-offset-2 cursor-pointer"
            >
              Book Free Demo
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={siteConfig.phone.telHref}
              aria-label={`Call ${siteConfig.phone.display}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1E2B58] transition hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 text-[#9B1C2E]" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E2B58] text-white transition hover:bg-[#141D3D] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <BrandLogo compact />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Explore
              </p>
              <div className="flex flex-col gap-1">
                {siteConfig.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-[15px] font-semibold text-slate-800 transition hover:bg-[#EEF2FA] hover:text-[#1E2B58]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9B1C2E]">
                  {siteConfig.sessionBanner}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {siteConfig.address.full}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-700">
                  {siteConfig.timings.short}
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 p-4 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onBookDemo();
                }}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#9B1C2E] px-4 text-sm font-semibold text-white transition hover:bg-[#7E1524] cursor-pointer"
              >
                Book Free Demo Class
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={siteConfig.phone.telHref}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#1E2B58] transition hover:bg-slate-50 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#9B1C2E]" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Nathani Tutorials, I would like to enquire about admissions for Session 2027–28.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#15803D] text-xs font-semibold text-white transition hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
