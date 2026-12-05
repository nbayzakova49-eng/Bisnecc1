import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';
import { MembershipForm } from './MembershipForm';

export function MembershipSection() {
  const { lang } = useLanguage();
  const m = SITE_TRANSLATIONS[lang].membership;

  return (
    <section id="join" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#0D5C46] mb-3">{m.eyebrow}</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827] leading-[1.15] tracking-tight">
                {m.title}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">{m.subtitle}</p>

            <div className="pt-4 border-t border-slate-200 space-y-4 text-sm">
              <div>
                <p className="font-semibold text-[#111827]">{m.officeTitle}</p>
                <p className="text-[#4B5563] mt-0.5">{m.officeAddress}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <p className="font-semibold text-[#111827]">{m.receptionLabel}</p>
                  <p className="text-[#4B5563] mt-0.5 tabular-nums">+996 (3535) 5-12-40</p>
                </div>
                <div>
                  <p className="font-semibold text-[#111827]">{m.hoursLabel}</p>
                  <p className="text-[#4B5563] mt-0.5 tabular-nums">{m.hoursValue}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F6F7F8] border border-slate-200 rounded-lg p-6 sm:p-8">
            <MembershipForm />
          </div>
        </div>
      </div>
    </section>
  );
}
