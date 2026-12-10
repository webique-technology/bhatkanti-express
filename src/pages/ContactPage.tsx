import { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import { UI } from '../data/i18n';
import type { Language } from '../types/content';
import { submitContactMessage } from '../utils/enquiries';

interface ContactPageProps {
  lang: Language;
  onNavigate?: (subpath: string) => void;
}

export function ContactPage({ lang, onNavigate }: ContactPageProps) {
  const t = UI[lang];
  const ct = t.contact;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(ct.topics[0]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentRefId, setSentRefId] = useState<string | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || !name.trim() || !message.trim()) return;
    setSending(true);
    setSendError(null);
    try {
      const result = await submitContactMessage({
        name,
        email,
        topic,
        message,
        sourcePage: typeof window !== 'undefined' ? window.location.pathname : `/${lang}/contact`,
      });
      if (!result.savedToFirestore && !result.emailSent) {
        setSendError(
          lang === 'mr'
            ? 'संदेश पाठवताना अडचण आली. कृपया पुन्हा प्रयत्न करा.'
            : lang === 'hi'
              ? 'संदेश भेजने में समस्या आई। कृपया पुनः प्रयास करें।'
              : 'Could not send your message right now. Please try again.',
        );
        return;
      }
      setSentRefId(result.messageId);
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.contact },
  ];

  return (
    <div className="bg-white">
      <section className="bg-sahyadri-900 bg-topo-dark text-white pt-10 pb-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {onNavigate && (
            <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          )}
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
              {ct.kicker}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">{ct.title}</h1>
            <p className="text-base text-white/85 leading-relaxed">{ct.subtitle}</p>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-900" variant="curve" className="-mt-1" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-paper-50 border border-paper-200 rounded-2xl p-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600">
                {t.welcome.disclaimerTitle}
              </p>
              <p className="text-sm text-ink-700 leading-relaxed">{ct.editorialNote}</p>
            </div>

            <div className="border border-paper-200 rounded-2xl p-6 space-y-3 text-sm text-ink-700 bg-white">
              <p className="font-editorial text-lg font-bold text-ink-900">{t.brandName}</p>
              <p>Nashik, Maharashtra, India</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
                <a
                  href="https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sahyadri-800 font-semibold hover:underline"
                >
                  Instagram (@bhatkanti.express)
                </a>
                <a
                  href="https://www.facebook.com/share/1A1vj2ryKD/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sahyadri-800 font-semibold hover:underline"
                >
                  Facebook
                </a>
                <a
                  href="https://youtube.com/@bhatkantiexpress-ak?si=N6bIAALhNvuesWIe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sahyadri-800 font-semibold hover:underline"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-paper-50 border border-paper-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-editorial font-bold text-ink-900 mb-5">{ct.formTitle}</h2>

            {sent ? (
              <div className="bg-white border border-paper-200 rounded-xl p-6 text-sm text-sahyadri-900 space-y-3">
                <p className="font-semibold">{ct.successMessage}</p>
                {sentRefId && (
                  <p className="text-xs font-mono font-semibold text-sahyadri-800">
                    {lang === 'mr'
                      ? `संदर्भ क्रमांक: ${sentRefId}`
                      : lang === 'hi'
                        ? `संदर्भ संख्या: ${sentRefId}`
                        : `Reference ID: ${sentRefId}`}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setSentRefId(null);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="text-xs font-semibold text-sahyadri-800 underline cursor-pointer"
                >
                  {t.directory.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-ink-700">{t.directory.nameLabel} *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-ink-700">{t.directory.emailLabel}</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-ink-700">{ct.topicLabel}</span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                  >
                    {ct.topics.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-ink-700">{t.directory.messageLabel} *</span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                  />
                </label>

                {sendError && (
                  <p className="text-xs font-medium text-terracotta-700 bg-terracotta-50 border border-terracotta-200 rounded-lg px-3.5 py-2.5">
                    {sendError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="px-6 py-3 bg-sahyadri-800 text-white text-sm font-semibold rounded-lg hover:bg-sahyadri-900 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {sending
                    ? lang === 'mr'
                      ? 'पाठवत आहे...'
                      : lang === 'hi'
                        ? 'भेजा जा रहा है...'
                        : 'Sending...'
                    : ct.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
