import { useState, type ImgHTMLAttributes } from 'react';
import { GraduationCap } from 'lucide-react';

interface ImageWithFallbackProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  initials?: string;
  fallbackClassName?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  initials,
  fallbackClassName = '',
  ...props
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    if (initials) {
      const styleClass = fallbackClassName || 'bg-[#1E2B58] text-white';
      return (
        <div
          className={`flex items-center justify-center font-display font-bold tracking-tight select-none ${styleClass}`}
          aria-label={alt}
        >
          <span>{initials}</span>
        </div>
      );
    }

    const cardStyle =
      fallbackClassName ||
      'bg-gradient-to-br from-[#1E2B58] via-[#26366B] to-[#9B1C2E]/85 text-white';

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${cardStyle}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
          <GraduationCap className="h-6 w-6 text-amber-300" />
        </div>
        <p className="font-display text-sm font-bold leading-snug">
          {fallbackTitle || 'Nathani Tutorials'}
        </p>
        {fallbackSubtitle && (
          <p className="max-w-[220px] text-xs text-slate-200">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
