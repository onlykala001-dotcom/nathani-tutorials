import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/faqs';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section id="faqs" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9B1C2E]">
            Common Questions
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E2B58] sm:text-3xl lg:text-[36px]">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-600">
            Quick answers for parents and students planning admission for Session 2027–28.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#F8FAFC] sm:px-6 cursor-pointer"
                  >
                    <span className="font-display text-sm font-bold text-[#1E2B58] sm:text-[15px]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9B1C2E] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 animate-fade-slide-up"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
