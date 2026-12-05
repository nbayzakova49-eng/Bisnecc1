import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SiteLanguage } from '../types';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface LocalizedStrings {
  launcher: string;
  title: string;
  subtitle: string;
  greeting: string;
  placeholder: string;
  thinking: string;
  resetLabel: string;
  closeLabel: string;
  sendLabel: string;
  errorPrefix: string;
  prompts: string[];
}

const COPY: Record<SiteLanguage, LocalizedStrings> = {
  ky: {
    launcher: 'Кеңешчи · KG/RU/EN',
    title: 'Бизнес-кеңешчи',
    subtitle: 'Кочкор Бизнес Ассоциациясы',
    greeting:
      'Саламатсызбы! Мен Кочкор Бизнес Ассоциациясынын кеңешчисимин. Мүчөлүк шарттары, резиденттер, гранттар, экспорт жана алдыдагы форумдар боюнча кыргыз, орус же англис тилдеринде жооп берем.',
    placeholder: 'Сурооңузду жазыңыз...',
    thinking: 'Жооп даярдалууда...',
    resetLabel: 'Маекти тазалоо',
    closeLabel: 'Терезени жабуу',
    sendLabel: 'Жөнөтүү',
    errorPrefix: 'Байланыш катасы:',
    prompts: [
      'Мүчөлүк шарттары жана төлөмдөр кандай?',
      'Агробизнес жана экспорт боюнча колдоо барбы?',
      'Жакынкы бизнес-форум качан өтөт?',
    ],
  },
  ru: {
    launcher: 'Консультант · KG/RU/EN',
    title: 'Деловой консультант',
    subtitle: 'Кочкор Бизнес Ассоциация',
    greeting:
      'Здравствуйте! Я консультант Кочкор Бизнес Ассоциации. Подскажу по условиям вступления, реестру резидентов, программам финансирования, экспорту и ближайшим форумам на кыргызском, русском или английском языке.',
    placeholder: 'Задайте вопрос об ассоциации...',
    thinking: 'Формирую ответ...',
    resetLabel: 'Очистить диалог',
    closeLabel: 'Закрыть чат',
    sendLabel: 'Отправить',
    errorPrefix: 'Ошибка запроса:',
    prompts: [
      'Какие условия и взносы для вступления?',
      'Какие компании входят в агрокластер?',
      'Когда пройдёт ближайший форум в Кочкоре?',
    ],
  },
  en: {
    launcher: 'Advisor · KG/RU/EN',
    title: 'Business Advisor',
    subtitle: 'Kochkor Business Association',
    greeting:
      'Hello! I am the advisor for Kochkor Business Association. Ask me about membership tiers, resident enterprises, export logistics, financing support, or upcoming forums in Kyrgyz, Russian, or English.',
    placeholder: 'Ask a question...',
    thinking: 'Preparing response...',
    resetLabel: 'Clear chat',
    closeLabel: 'Close chat',
    sendLabel: 'Send',
    errorPrefix: 'Request error:',
    prompts: [
      'What are the membership tiers and annual fees?',
      'How do you support exporters and crafts?',
      'Which events are scheduled for 2026–2027?',
    ],
  },
};

const LANG_OPTIONS: { code: SiteLanguage; label: string }[] = [
  { code: 'ky', label: 'Кыргызча' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
];

export function AssistantWidget() {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  const t = COPY[lang];

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, isOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: lang,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      const botMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      setError(`${t.errorPrefix} ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([]);
    setError('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={t.launcher}
          className="inline-flex items-center gap-2.5 px-4 py-3 text-xs sm:text-sm font-medium text-white bg-[#0B192C] hover:bg-[#132946] border border-white/15 rounded-lg shadow-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C46]"
        >
          <MessageSquare className="h-4 w-4 text-[#D1A85C] shrink-0" aria-hidden="true" />
          <span>{t.launcher}</span>
        </button>
      ) : (
        <section
          aria-label={t.title}
          className="w-[calc(100vw-2rem)] sm:w-[410px] h-[540px] max-h-[82vh] bg-white border border-slate-200 rounded-lg shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="bg-[#0B192C] text-white px-4 py-3.5 border-b border-white/10 shrink-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium text-[#D1A85C]">{t.subtitle}</p>
                <h3 className="font-serif text-xl font-semibold text-white leading-tight mt-0.5">
                  {t.title}
                </h3>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title={t.resetLabel}
                  aria-label={t.resetLabel}
                  className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label={t.closeLabel}
                  className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              role="group"
              aria-label="Выбор языка / Тил тандоо / Language"
              className="mt-3 grid grid-cols-3 gap-1 p-1 bg-white/10 rounded-md"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      setLang(opt.code);
                      setError('');
                    }}
                    className={`py-1.5 px-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0B192C]'
                        : 'text-slate-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F6F7F8]">
            <div className="bg-white border border-slate-200 rounded-lg p-3.5 text-sm text-[#111827] leading-relaxed max-w-[92%]">
              {t.greeting}
            </div>

            {messages.length === 0 && (
              <div className="space-y-1.5 pt-1">
                {t.prompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(prompt)}
                    className="block w-full text-left px-3.5 py-2 text-xs font-medium text-[#0D5C46] bg-white border border-slate-200 hover:border-[#0D5C46] rounded-md transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`rounded-lg px-3.5 py-2.5 text-sm leading-relaxed max-w-[88%] whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#0D5C46] text-white'
                      : 'bg-white border border-slate-200 text-[#111827]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs font-medium text-[#4B5563]">
                  {t.thinking}
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5 text-xs font-medium text-red-800"
              >
                {error}
              </div>
            )}

            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              disabled={loading}
              aria-label={t.placeholder}
              className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#F6F7F8] border border-slate-200 rounded-md text-[#111827] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0D5C46]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.sendLabel}
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#0D5C46] hover:bg-[#094433] disabled:opacity-40 text-white transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
