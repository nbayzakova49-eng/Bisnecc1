import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';

interface NavbarProps {
  onOpenMembership: () => void;
}

export function Navbar({ onOpenMembership }: NavbarProps) {
  const { lang } = useLanguage();
  const t = SITE_TRANSLATIONS[lang];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#sectors', label: t.nav.sectors },
    { href: '#directory', label: t.nav.directory },
    { href: '#initiatives', label: t.nav.initiatives },
    { href: '#events', label: t.nav.events },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-150 backdrop-blur-md border-b ${
        scrolled
          ? 'bg-white/95 border-slate-200 shadow-xs'
          : 'bg-[#F6F7F8]/95 border-slate-200/80'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          className="text-base sm:text-lg font-semibold tracking-tight text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D5C46]"
        >
          {t.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label={t.nav.navAria}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#111827] border-b border-transparent hover:border-[#0D5C46] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D5C46]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMembership}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#0D5C46] hover:bg-[#094433] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C46]"
          >
            {t.nav.joinShort}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 bg-white text-[#111827] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-5">
          <nav className="flex flex-col gap-3" aria-label={t.nav.mobileNavAria}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-base font-medium text-[#111827] border-b border-slate-100 hover:text-[#0D5C46] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenMembership();
              }}
              className="mt-2 w-full py-3 px-5 text-sm font-medium text-white bg-[#0D5C46] hover:bg-[#094433] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.nav.joinFull}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
