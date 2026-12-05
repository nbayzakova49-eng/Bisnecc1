import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';
import { MembershipTierKey } from '../types';

interface MembershipFormProps {
  compact?: boolean;
  onComplete?: () => void;
}

export function MembershipForm({ compact = false, onComplete }: MembershipFormProps) {
  const { lang } = useLanguage();
  const f = SITE_TRANSLATIONS[lang].membership.form;

  const [tierKey, setTierKey] = useState<MembershipTierKey>('small');
  const [companyName, setCompanyName] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState(f.sectors[0]);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setSector(f.sectors[0]);
    setError('');
  }, [lang, f.sectors]);

  const activeTierLabel = f.tiers.find((t) => t.key === tierKey)?.label ?? f.tiers[0].label;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (!companyName.trim() || !fullName.trim()) {
      setError(f.errCompanyOrName);
      return;
    }
    if (cleanPhone.length < 9) {
      setError(f.errPhone);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(f.errEmail);
      return;
    }

    setError('');
    const refNumber = `${f.refPrefix}${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refNumber);
  };

  if (submittedRef) {
    return (
      <div className="bg-[#F6F7F8] border border-slate-200 rounded-lg p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-[#0D5C46] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-[#0D5C46] tabular-nums">{submittedRef}</p>
            <h3 className="font-serif text-2xl font-semibold text-[#111827] mt-1">
              {f.thanksPrefix} {fullName}
            </h3>
            <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
              {f.receivedPrefix}
              {companyName}
              {f.receivedMiddle}
              {activeTierLabel}
              {f.receivedSuffix} ({phone})
            </p>
          </div>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setCompanyName('');
              setFullName('');
              setPhone('');
              setEmail('');
            }}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-[#111827] border border-slate-300 bg-white hover:bg-slate-50 rounded-md transition-colors cursor-pointer"
          >
            {f.submitAnother}
          </button>
          {onComplete && (
            <button
              type="button"
              onClick={onComplete}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#0D5C46] hover:bg-[#094433] rounded-md transition-colors cursor-pointer"
            >
              {f.closeModal}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <span className="block text-xs font-medium text-[#4B5563] mb-2">{f.tierHeading}</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {f.tiers.map((item) => {
            const active = tierKey === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTierKey(item.key)}
                className={`p-3 text-left rounded-md border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0D5C46] bg-[#0D5C46]/5 text-[#111827]'
                    : 'border-slate-200 bg-white text-[#4B5563] hover:border-slate-300'
                }`}
              >
                <span className="block text-xs font-semibold text-[#111827]">{item.label}</span>
                <span className="block text-xs text-[#0D5C46] mt-0.5 tabular-nums">{item.fee}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`company-${compact}`}
            className="block text-xs font-medium text-[#4B5563] mb-1.5"
          >
            {f.companyLabel}
          </label>
          <input
            id={`company-${compact}`}
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder={f.companyPlaceholder}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#111827] focus:outline-none focus:border-[#0D5C46]"
          />
        </div>

        <div>
          <label
            htmlFor={`sector-${compact}`}
            className="block text-xs font-medium text-[#4B5563] mb-1.5"
          >
            {f.sectorLabel}
          </label>
          <select
            id={`sector-${compact}`}
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#111827] focus:outline-none focus:border-[#0D5C46]"
          >
            {f.sectors.map((sec) => (
              <option key={sec}>{sec}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor={`name-${compact}`}
            className="block text-xs font-medium text-[#4B5563] mb-1.5"
          >
            {f.directorLabel}
          </label>
          <input
            id={`name-${compact}`}
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={f.directorPlaceholder}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#111827] focus:outline-none focus:border-[#0D5C46]"
          />
        </div>

        <div>
          <label
            htmlFor={`phone-${compact}`}
            className="block text-xs font-medium text-[#4B5563] mb-1.5"
          >
            {f.phoneLabel}
          </label>
          <input
            id={`phone-${compact}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={f.phonePlaceholder}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#111827] focus:outline-none focus:border-[#0D5C46]"
          />
        </div>

        <div>
          <label
            htmlFor={`email-${compact}`}
            className="block text-xs font-medium text-[#4B5563] mb-1.5"
          >
            {f.emailLabel}
          </label>
          <input
            id={`email-${compact}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={f.emailPlaceholder}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#111827] focus:outline-none focus:border-[#0D5C46]"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#4B5563]">{f.reviewNote}</p>
        <button
          type="submit"
          className="px-6 py-3 text-sm font-medium text-white bg-[#0D5C46] hover:bg-[#094433] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C46]"
        >
          {f.submitBtn}
        </button>
      </div>
    </form>
  );
}
