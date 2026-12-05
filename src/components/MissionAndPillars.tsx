import { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { FORUM_IMAGE } from '../data/associationData';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

export function MissionAndPillars() {
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].mission;
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = t.pillars[activeIndex] ?? t.pillars[0];

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-xs sm:text-sm font-medium text-[#0D5C46] mb-3">{t.eyebrow}</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#111827] leading-[1.12] tracking-tight">
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Interactive Numbered Editorial Pillars */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {t.pillars.map((pillar, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <div key={pillar.index} className="py-5">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-expanded={isSelected}
                      className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D5C46]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`text-sm font-semibold tabular-nums transition-colors ${
                            isSelected ? 'text-[#0D5C46]' : 'text-[#4B5563]'
                          }`}
                        >
                          {pillar.index}
                        </span>
                        <span
                          className={`text-lg font-semibold transition-colors ${
                            isSelected
                              ? 'text-[#111827]'
                              : 'text-[#374151] group-hover:text-[#111827]'
                          }`}
                        >
                          {pillar.title}
                        </span>
                      </div>
                      <ChevronRight
                        className={`h-5 w-5 shrink-0 mt-0.5 transition-transform duration-150 ${
                          isSelected
                            ? 'rotate-90 text-[#0D5C46]'
                            : 'text-slate-400 group-hover:text-[#111827]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isSelected && (
                      <div className="mt-3 pl-9 pr-2 space-y-4">
                        <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                          {pillar.summary}
                        </p>
                        <div className="bg-[#F6F7F8] border border-slate-200 rounded-md p-4">
                          <p className="text-xs font-medium text-[#0D5C46] mb-1">
                            {t.outcomeLabel}
                          </p>
                          <p className="text-sm font-semibold text-[#111827]">{pillar.outcome}</p>
                        </div>
                        <ul className="space-y-2 pt-1">
                          {pillar.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#374151]"
                            >
                              <Check
                                className="h-4 w-4 text-[#0D5C46] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Summit Visual & Attributable Chairman Pull-Quote */}
          <div className="lg:col-span-6 space-y-8">
            <figure>
              <div className="rounded-lg overflow-hidden border border-slate-200 aspect-[16/9] bg-slate-100">
                <ResilientImage
                  src={FORUM_IMAGE}
                  alt={t.imageAlt}
                  fallbackTitle={t.imageFallback}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#4B5563] font-serif italic">
                {t.imageCaptionPrefix} {activePillar.title}
              </figcaption>
            </figure>

            <blockquote className="py-7 border-t border-b border-slate-200">
              <p className="font-serif italic text-xl sm:text-2xl text-[#111827] leading-snug">
                {t.quote}
              </p>
              <footer className="mt-4 text-sm text-[#4B5563]">
                <span className="font-semibold text-[#111827]">{t.quoteAuthor}</span>
                <span aria-hidden="true"> · </span>
                <span>{t.quoteRole}</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
