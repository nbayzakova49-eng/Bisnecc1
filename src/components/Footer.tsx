import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';
import { SiteLanguage } from '../types';

const LANGUAGE_OPTIONS: { code: SiteLanguage; label: string }[] = [
  { code: 'ky', label: 'Кыргызча' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
];

export function Footer() {
  const { lang, setLang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang];

  return (
    <footer className="bg-[#F6F7F8] py-12 lg:py-16 text-sm text-[#4B5563]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              className="font-serif text-2xl font-semibold text-[#111827] inline-block"
            >
              {t.brandName}
            </a>
            <p className="text-sm text-[#4B5563] max-w-sm leading-relaxed">
              {t.footer.description}
            </p>
            <div className="pt-1">
              <p className="text-xs font-semibold text-[#111827] mb-2">{t.footer.languageLabel}</p>
              <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-md">
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = lang === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#0D5C46] text-white'
                          : 'text-[#4B5563] hover:text-[#111827]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-[#111827]">{t.footer.sectionsTitle}</p>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="hover:text-[#0D5C46] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#sectors" className="hover:text-[#0D5C46] transition-colors">
                  {t.nav.sectors}
                </a>
              </li>
              <li>
                <a href="#directory" className="hover:text-[#0D5C46] transition-colors">
                  {t.nav.directory}
                </a>
              </li>
              <li>
                <a href="#initiatives" className="hover:text-[#0D5C46] transition-colors">
                  {t.nav.initiatives}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#111827]">{t.footer.contactsTitle}</p>
            <p>{t.footer.address}</p>
            <p className="tabular-nums">+996 (3535) 5-12-40 · +996 (702) 55-12-40</p>
            <p>info@kochkorbusiness.kg</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#4B5563]">
          <p className="tabular-nums">{t.footer.copyright}</p>
          <p>{t.footer.regionLine}</p>
        </div>
      </div>
    </footer>
  );
}
