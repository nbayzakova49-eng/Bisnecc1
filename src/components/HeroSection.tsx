import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/associationData';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';
import { SiteLanguage } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenMembership: () => void;
}

const LANGUAGE_OPTIONS: { code: SiteLanguage; label: string }[] = [
  { code: 'ky', label: 'Кыргызча' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
];

export function HeroSection({ onOpenMembership }: HeroSectionProps) {
  const { lang, setLang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang].hero;

  return (
    <section id="top" className="pt-8 pb-14 lg:pt-12 lg:pb-20 border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Regional Strip + Trilingual Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <p className="text-xs sm:text-sm font-medium text-[#4B5563] tracking-wide">
            {t.kicker}
          </p>

          <div
            role="group"
            aria-label="Выбор языка сайта / Тил тандоо / Site Language"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start sm:self-auto"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0D5C46] text-white'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <h1
                className="font-serif font-semibold text-[#111827] tracking-[-0.02em] leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.4rem, 4vw, 3.75rem)' }}
              >
                {t.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-xl mb-8">
                {t.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={onOpenMembership}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#0D5C46] hover:bg-[#094433] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C46]"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#directory"
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#111827] border-b border-slate-300 hover:border-[#0D5C46] hover:text-[#0D5C46] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>{t.secondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-lg overflow-hidden border border-slate-200 bg-slate-100 min-h-[280px] lg:min-h-[450px]">
            <ResilientImage
              src={HERO_IMAGE}
              alt={t.imageAlt}
              fallbackTitle={t.imageFallback}
              className="w-full h-full object-cover lg:h-full"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6"
              aria-hidden="true"
            >
              <div className="text-white">
                <p className="text-xs font-medium text-white/85">{t.imageCaptionMeta}</p>
                <p className="font-serif text-xl font-medium mt-0.5">{t.imageCaptionTitle}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional Metrics Strip */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.metrics.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827] tabular-nums tracking-tight">
                {item.value}
              </span>
              <span className="mt-2 text-sm font-semibold text-[#111827]">{item.label}</span>
              <span className="mt-1 text-xs text-[#4B5563] leading-relaxed">{item.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
