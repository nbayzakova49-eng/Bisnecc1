import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { SiteLanguage } from '../types';

interface LanguageContextValue {
  lang: SiteLanguage;
  setLang: (lang: SiteLanguage) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'kba_site_lang';

const DOC_TITLES: Record<SiteLanguage, string> = {
  ky: 'Кочкор Бизнес Ассоциациясы — Кочкор өрөөнүнүн ишкердик борбору',
  ru: 'Кочкор Бизнес Ассоциация — Деловой центр Кочкорской долины',
  en: 'Kochkor Business Association — Business Hub of the Kochkor Valley',
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SiteLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ky' || saved === 'ru' || saved === 'en') {
        return saved;
      }
    } catch {
      // ignore storage access issues
    }
    return 'ru';
  });

  const setLang = (next: SiteLanguage) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage access issues
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = DOC_TITLES[lang];
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
