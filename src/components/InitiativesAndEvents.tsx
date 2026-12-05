import { FormEvent, useState } from 'react';
import { Calendar, Check, MapPin, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_TRANSLATIONS } from '../i18n/translations';
import { AssociationEvent } from '../types';

export function InitiativesAndEvents() {
  const { lang } = useLanguage();
  const initT = SITE_TRANSLATIONS[lang].initiatives;
  const evT = SITE_TRANSLATIONS[lang].events;

  const [registeredIds, setRegisteredIds] = useState<string[]>([]);
  const [activeEvent, setActiveEvent] = useState<AssociationEvent | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestOrg, setGuestOrg] = useState('');
  const [rsvpError, setRsvpError] = useState('');

  const openRsvp = (event: AssociationEvent) => {
    setActiveEvent(event);
    setRsvpError('');
  };

  const handleRsvpSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeEvent) return;
    if (!guestName.trim() || guestPhone.trim().length < 7) {
      setRsvpError(evT.validationError);
      return;
    }
    setRegisteredIds((prev) =>
      prev.includes(activeEvent.id) ? prev : [...prev, activeEvent.id]
    );
    setActiveEvent(null);
    setGuestName('');
    setGuestPhone('');
    setGuestOrg('');
    setRsvpError('');
  };

  return (
    <>
      {/* Dark Alpine Slate Section: Flagship Proof Projects */}
      <section id="initiatives" className="py-16 lg:py-24 bg-[#0B192C] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#D1A85C] mb-3">{initT.eyebrow}</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white leading-[1.12] tracking-tight">
                {initT.title}
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">{initT.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {initT.items.map((item) => (
              <article
                key={item.index}
                className="bg-[#112238] border border-white/10 rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-slate-300 mb-5 tabular-nums">
                    {item.index} · {item.sector}
                  </p>
                  <div className="mb-5 pb-5 border-b border-white/10">
                    <p className="font-serif text-4xl font-semibold text-white tabular-nums">
                      {item.metric}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                      {item.metricLabel}
                    </p>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-white mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.summary}</p>
                </div>

                <p className="mt-6 pt-4 border-t border-white/10 text-xs font-medium text-[#D1A85C]">
                  {initT.statusPrefix} {item.status}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events & Business Calendar */}
      <section id="events" className="py-16 lg:py-24 bg-[#F6F7F8] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-medium text-[#0D5C46] mb-3">{evT.eyebrow}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827] leading-[1.15] tracking-tight">
              {evT.title}
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-lg border-x">
            {evT.items.map((ev) => {
              const isRegistered = registeredIds.includes(ev.id);
              const seatsAvailable = isRegistered ? ev.seatsLeft - 1 : ev.seatsLeft;

              return (
                <div
                  key={ev.id}
                  className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5 lg:gap-8 max-w-3xl">
                    <div className="sm:w-44 shrink-0">
                      <p className="text-sm font-semibold text-[#111827] tabular-nums flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-[#0D5C46] shrink-0" aria-hidden="true" />
                        <span>{ev.date}</span>
                      </p>
                      <p className="text-xs text-[#4B5563] mt-1 pl-6 tabular-nums">{ev.time}</p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-medium text-[#4B5563]">{ev.format}</p>
                      <h3 className="font-serif text-2xl font-semibold text-[#111827]">
                        {ev.title}
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">{ev.description}</p>
                      <p className="text-xs text-[#4B5563] flex items-center gap-1.5 pt-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        <span>{ev.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0 pt-2 lg:pt-0">
                    <span className="text-xs text-[#4B5563] tabular-nums">
                      {evT.seatsPrefix} {seatsAvailable} {evT.seatsMiddle} {ev.seatsTotal}
                    </span>

                    {isRegistered ? (
                      <div className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0D5C46] bg-[#0D5C46]/10 rounded-md whitespace-nowrap shrink-0">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>{evT.registered}</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openRsvp(ev)}
                        className="px-5 py-2.5 text-sm font-medium text-white bg-[#0D5C46] hover:bg-[#094433] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {evT.registerBtn}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Event RSVP Modal */}
      {activeEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-modal-title"
        >
          <div className="bg-white rounded-lg border border-slate-200 w-full max-w-md shadow-xl">
            <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-[#0D5C46] tabular-nums mb-1">
                  {activeEvent.date} · {activeEvent.time}
                </p>
                <h3 id="rsvp-modal-title" className="font-serif text-xl font-semibold text-[#111827]">
                  {evT.modalTitlePrefix} {activeEvent.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveEvent(null)}
                aria-label={evT.closeAria}
                className="p-2 rounded-md text-[#4B5563] hover:text-[#111827] hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleRsvpSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#4B5563] mb-1.5">
                  {evT.nameLabel}
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={evT.namePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0D5C46]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4B5563] mb-1.5">
                  {evT.orgLabel}
                </label>
                <input
                  type="text"
                  value={guestOrg}
                  onChange={(e) => setGuestOrg(e.target.value)}
                  placeholder={evT.orgPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0D5C46]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4B5563] mb-1.5">
                  {evT.phoneLabel}
                </label>
                <input
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder={evT.phonePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0D5C46]"
                />
              </div>

              {rsvpError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {rsvpError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  className="px-4 py-2.5 text-sm font-medium text-[#4B5563] hover:text-[#111827] cursor-pointer"
                >
                  {evT.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#0D5C46] hover:bg-[#094433] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  {evT.confirmBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
