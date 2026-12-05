import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { SectionWave } from '../components/SectionWaves';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import type { Language } from '../types/content';

interface AboutPageProps {
  lang: Language;
  onNavigate: (subpath: string) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const t = UI[lang];
  const at = t.about;

  const go = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.about },
  ];

  return (
    <div className="bg-white">
      {/* Warm Heritage Masthead */}
      <section className="bg-paper-100 bg-topo-light pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="light" />
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
                {at.kicker}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-ink-900 leading-tight">
                {at.title}
              </h1>
              <p className="text-base sm:text-lg text-ink-700 leading-relaxed">{at.intro}</p>
            </div>
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-paper-200 shadow-lg">
              <EditorialImage
                src={IMAGES.sahyadriFort}
                alt={at.title}
                aspectClass="aspect-[16/10]"
                priority
              />
            </div>
          </header>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-paper-100" variant="swell" className="-mt-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* What We Are vs What We Are Not */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-sahyadri-50 border border-sahyadri-800/15 rounded-2xl p-7 sm:p-8 space-y-4">
            <h2 className="text-2xl font-editorial font-bold text-sahyadri-950">{at.whatWeAreTitle}</h2>
            <ul className="space-y-3 text-sm sm:text-base text-ink-800 leading-relaxed">
              {at.whatWeAre.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-xs font-bold text-sahyadri-800 tabular-nums pt-1">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-paper-50 border border-paper-200 rounded-2xl p-7 sm:p-8 space-y-4">
            <h2 className="text-2xl font-editorial font-bold text-terracotta-700">{at.whatWeAreNotTitle}</h2>
            <ul className="space-y-3 text-sm sm:text-base text-ink-800 leading-relaxed">
              {at.whatWeAreNot.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-xs font-bold text-terracotta-600 tabular-nums pt-1">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Two-Stage Roadmap */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900">{at.roadmapTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-7 rounded-2xl bg-white border border-paper-200 border-t-4 border-t-sahyadri-800 space-y-2.5 shadow-xs">
              <h3 className="text-xl font-editorial font-bold text-ink-900">{at.phase1Title}</h3>
              <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{at.phase1Desc}</p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-paper-200 border-t-4 border-t-terracotta-600 space-y-2.5 shadow-xs">
              <h3 className="text-xl font-editorial font-bold text-ink-900">{at.phase2Title}</h3>
              <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{at.phase2Desc}</p>
            </div>
          </div>
        </section>

        {/* Editorial Integrity */}
        <section className="bg-sahyadri-900 bg-topo-dark text-white rounded-3xl p-8 sm:p-12 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-editorial font-bold">{at.editorialStandardsTitle}</h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-3xl">
            {at.editorialStandards}
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href={`/${lang}/destinations`}
              onClick={go('/destinations')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-terracotta-600 text-white text-sm font-semibold rounded-lg hover:bg-terracotta-700 transition-colors"
            >
              <span>{t.nav.destinations}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`/${lang}/list-your-business`}
              onClick={go('/list-your-business')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-white text-sahyadri-950 text-sm font-semibold rounded-lg hover:bg-paper-100 transition-colors"
            >
              <span>{t.nav.listBusiness}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
