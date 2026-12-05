import { FormEvent, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';
import { ResidentCompany } from '../types';

interface ResidentModalProps {
  company: ResidentCompany | null;
  onClose: () => void;
}

export function ResidentModal({ company, onClose }: ResidentModalProps) {
  const { lang } = useLanguage();
  const m = SITE_TRANSLATIONS[lang].residentModal;
  const sectorLabels = SITE_TRANSLATIONS[lang].directory.sectorLabels;

  const [senderName, setSenderName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  if (!company) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !contactEmail.includes('@') || !message.trim()) {
      setError(m.validationError);
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resident-modal-title"
    >
      <div className="bg-white rounded-lg border border-slate-200 w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#0D5C46] mb-1 tabular-nums">
              {sectorLabels[company.sector]} · {company.location} · {m.memberSince}{' '}
              {company.joinedYear}
            </p>
            <h3 id="resident-modal-title" className="font-serif text-2xl font-semibold text-[#111827]">
              {company.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={m.closeAria}
            className="p-2 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
            {company.description}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-t border-b border-slate-200 text-sm">
            <div>
              <dt className="text-xs text-[#4B5563]">{m.directorLabel}</dt>
              <dd className="font-medium text-[#111827] mt-0.5">{company.director}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#4B5563]">{m.staffLabel}</dt>
              <dd className="font-medium text-[#111827] mt-0.5 tabular-nums">
                {company.employees} {m.staffUnit}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#4B5563]">{m.marketsLabel}</dt>
              <dd className="font-medium text-[#111827] mt-0.5">{company.markets}</dd>
            </div>
          </dl>

          {sent ? (
            <div className="bg-[#F6F7F8] border border-slate-200 rounded-md p-5 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#0D5C46] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#111827]">{m.sentTitle}</p>
                <p className="text-sm text-[#4B5563] mt-1">
                  {m.sentBodyPrefix} {company.name} {m.sentBodySuffix}
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm font-semibold text-[#111827]">{m.formTitle}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#4B5563] mb-1.5">
                    {m.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={m.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0D5C46]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4B5563] mb-1.5">
                    {m.emailLabel}
                  </label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder={m.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0D5C46]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4B5563] mb-1.5">
                  {m.msgLabel}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={m.msgPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0D5C46]"
                />
              </div>
              {error && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {error}
                </p>
              )}
              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors cursor-pointer"
                >
                  {m.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#0D5C46] hover:bg-[#094433] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  {m.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
