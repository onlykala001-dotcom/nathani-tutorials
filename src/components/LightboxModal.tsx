import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export interface LightboxSlide {
  src: string;
  title: string;
  subtitle?: string;
  caption?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && slides.length > 0;
  const current = isOpen ? slides[activeIndex] : null;
  const canNavigate = slides.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (canNavigate && e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
      if (canNavigate && e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, canNavigate, slides.length, onClose, onChangeIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/88 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-slate-900 shadow-2xl ring-1 ring-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h3 className="truncate font-display text-sm sm:text-base font-bold text-white">
              {current.title}
            </h3>
            {current.subtitle && (
              <p className="truncate text-xs text-slate-300">{current.subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {canNavigate && (
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200 tabular-nums">
                {activeIndex + 1} / {slides.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Image viewport */}
        <div className="relative flex flex-1 items-center justify-center bg-slate-950 p-2 sm:p-4 overflow-auto min-h-[260px]">
          {canNavigate && (
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/80 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-[#9B1C2E] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          <ImageWithFallback
            src={current.src}
            alt={current.title}
            className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
            fallbackTitle={current.title}
            fallbackSubtitle={current.caption}
          />

          {canNavigate && (
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/80 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-[#9B1C2E] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Caption footer */}
        {current.caption && (
          <div className="border-t border-white/10 bg-slate-900 px-4 py-3 sm:px-5">
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{current.caption}</p>
          </div>
        )}
      </div>
    </div>
  );
}
