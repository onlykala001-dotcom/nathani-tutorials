import { Award, Clock, Star, Users } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const metrics = [
  {
    icon: Star,
    value: `${siteConfig.ratings.score} ★ Rating`,
    detail: `${siteConfig.ratings.justdialCount} Justdial • ${siteConfig.ratings.magicpinCount} magicpin`,
    accent: 'text-[#854D0E] bg-[#FEF9C3]',
  },
  {
    icon: Award,
    value: '100% Board Results',
    detail: 'Every single year across CBSE & CG',
    accent: 'text-[#9B1C2E] bg-[#FDF2F4]',
  },
  {
    icon: Clock,
    value: '10+ Years Experience',
    detail: 'Concept-first commerce mentoring',
    accent: 'text-[#1E2B58] bg-[#EEF2FA]',
  },
  {
    icon: Users,
    value: 'Small Focused Batches',
    detail: 'Personal attention & doubt clearing',
    accent: 'text-[#1E2B58] bg-[#EEF2FA]',
  },
];

export function TrustMetricsStrip() {
  return (
    <section aria-label="Key achievements" className="bg-[#1E2B58] py-7 sm:py-9">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-2 sm:divide-y-0 sm:gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.value}
                className="flex items-center gap-3.5 py-3.5 first:pt-0 last:pb-0 sm:py-0 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-white tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300 leading-snug">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
