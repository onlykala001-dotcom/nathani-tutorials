interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Crisp NT emblem inspired by Nathani Tutorials' fountain-pen identity */}
      <svg
        viewBox="0 0 56 44"
        className="h-9 w-11 shrink-0"
        aria-hidden="true"
        role="img"
      >
        <rect
          x="1"
          y="1"
          width="54"
          height="42"
          rx="10"
          fill={isDark ? '#FFFFFF' : '#F8FAFC'}
          stroke={isDark ? 'rgba(255,255,255,0.2)' : '#E2E8F0'}
          strokeWidth="1.5"
        />
        {/* Crimson N */}
        <path
          d="M9 34V10h5.4l10.6 15.2V10H30v24h-5.2L14 18.6V34H9z"
          fill="#9B1C2E"
        />
        {/* Navy T crossbar + fountain pen nib stem */}
        <path d="M31 10h16.5v5.2H42v1.6h-5.5v-1.6H31V10z" fill="#1E2B58" />
        <path
          d="M39.25 18.2L43.2 27.6c-.9 1.6-2 3.1-3.95 4.1-1.95-1-3.05-2.5-3.95-4.1l3.95-9.4z"
          fill="#1E2B58"
        />
        <line x1="39.25" y1="21.5" x2="39.25" y2="27.2" stroke="#FFFFFF" strokeWidth="1.1" />
        <circle cx="39.25" cy="27.4" r="1.2" fill="#FFFFFF" />
        <circle cx="39.25" cy="34.2" r="2.3" fill="#9B1C2E" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-[#1E2B58]'
          }`}
        >
          NATHANI <span className={isDark ? 'text-amber-300' : 'text-[#9B1C2E]'}>TUTORIALS</span>
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-semibold tracking-[0.06em] uppercase ${
              isDark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Excellence in Commerce Education
          </span>
        )}
      </span>
    </span>
  );
}
