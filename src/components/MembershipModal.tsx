import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';
import { MembershipForm } from './MembershipForm';

interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MembershipModal({ isOpen, onClose }: MembershipModalProps) {
  const { lang } = useLanguage();
  const m = SITE_TRANSLATIONS[lang].membership;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="membership-modal-title"
    >
      <div className="bg-white rounded-lg border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#0D5C46] mb-1">{m.modalEyebrow}</p>
            <h3
              id="membership-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827]"
            >
              {m.modalTitle}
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

        <div className="p-6">
          <MembershipForm compact onComplete={onClose} />
        </div>
      </div>
    </div>
  );
}
