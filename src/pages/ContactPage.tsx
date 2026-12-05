import { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import { UI } from '../data/i18n';
import type { Language } from '../types/content';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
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
              <p>
                <a
                  href="https://instagram.com/bhatkantiexpress"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sahyadri-800 font-semibold hover:underline"
                >
                  @bhatkantiexpress
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-paper-50 border border-paper-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-editorial font-bold text-ink-900 mb-5">{ct.formTitle}</h2>

            {sent ? (
              <div className="bg-white border border-paper-200 rounded-xl p-6 text-sm text-sahyadri-900 space-y-3">
                <p className="font-semibold">{ct.successMessage}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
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

                <button
                  type="submit"
                  className="px-6 py-3 bg-sahyadri-800 text-white text-sm font-semibold rounded-lg hover:bg-sahyadri-900 transition-colors cursor-pointer"
                >
                  {ct.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
