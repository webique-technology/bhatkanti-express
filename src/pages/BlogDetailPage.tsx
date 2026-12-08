import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DestinationReelsSection } from '../components/DestinationReelsSection';
import { EditorialImage } from '../components/EditorialImage';
import { SectionWave } from '../components/SectionWaves';
import { ShareBar } from '../components/ShareBar';
import { BLOG_ARTICLES } from '../data/blogs';
import { getReelsForDestination } from '../data/businesses';
import { getDestinationBySlug } from '../data/destinations';
import { UI } from '../data/i18n';
import { KUMBH_SUBPATH } from '../data/kumbhMela2027';
import { CATEGORIES, REGIONS } from '../data/regionsAndCategories';
import type { BlogArticle, Language } from '../types/content';

interface BlogDetailPageProps {
  lang: Language;
  article: BlogArticle;
  onNavigate: (subpath: string) => void;
}

export function BlogDetailPage({ lang, article, onNavigate }: BlogDetailPageProps) {
  const t = UI[lang];
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkedDestination = getDestinationBySlug(article.relatedDestinationSlug);
  const relatedStories = BLOG_ARTICLES.filter((b) => b.slug !== article.slug).slice(0, 3);
  const categoryObj = CATEGORIES.find((c) => c.id === article.category);
  const regionObj = REGIONS.find((r) => r.id === article.region);
  const relatedReels = getReelsForDestination(article.relatedDestinationSlug);

  const go = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.blog, subpath: '/blog' },
    { label: article.title[lang] },
  ];

  return (
    <div className="bg-white">
      {/* Thin Editorial Reading Progress Bar */}
      <div className="fixed top-18 left-0 right-0 h-1 bg-paper-200 z-30 pointer-events-none">
        <div
          className="h-full bg-terracotta-600 transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      {/* Warm Editorial Masthead */}
      <section className="bg-paper-100 bg-topo-light pt-8 sm:pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="light" />

          <header className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              {categoryObj && (
                <a
                  href={`/${lang}/category/${categoryObj.id}`}
                  onClick={go(`/category/${categoryObj.id}`)}
                  className="text-terracotta-600 hover:underline uppercase tracking-wider"
                >
                  {categoryObj.name[lang]}
                </a>
              )}
              {regionObj && (
                <>
                  <span aria-hidden="true" className="text-ink-500">·</span>
                  <a
                    href={`/${lang}/region/${regionObj.id}`}
                    onClick={go(`/region/${regionObj.id}`)}
                    className="text-sahyadri-800 hover:underline"
                  >
                    {regionObj.name[lang]}
                  </a>
                </>
              )}
              <span aria-hidden="true" className="text-ink-500">·</span>
              <span className="tabular-nums text-ink-600">
                {article.readTimeMinutes} {t.common.minRead}
              </span>
              <span aria-hidden="true" className="text-ink-500">·</span>
              <span className="tabular-nums text-ink-500">{article.publishedDate}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-900 leading-[1.12]">
              {article.title[lang]}
            </h1>
            <p className="text-base sm:text-lg text-ink-700 leading-relaxed max-w-3xl">
              {article.deck[lang]}
            </p>
          </header>

          {/* Hero Photograph */}
          <div className="rounded-2xl overflow-hidden border border-paper-200 shadow-lg max-w-5xl">
            <EditorialImage
              src={article.coverImage}
              alt={article.title[lang]}
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-paper-100" variant="swell" className="-mt-1" />

      {/* Asymmetric Reading Canvas + Right Rail */}
      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-10">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900">
                  {section.heading[lang]}
                </h2>
                <p className="text-base sm:text-[17px] text-ink-800 leading-[1.9] max-w-prose">
                  {section.body[lang]}
                </p>
                {section.marginNote && (
                  <aside className="bg-sahyadri-50 border border-sahyadri-800/15 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-ink-700 max-w-prose">
                    <span className="font-semibold text-sahyadri-900">{t.blogDetail.marginNote}: </span>
                    {section.marginNote[lang]}
                  </aside>
                )}
              </section>
            ))}

            {/* Practical Checklist */}
            <section className="bg-paper-50 border border-paper-200 rounded-2xl p-6 sm:p-8 space-y-4 max-w-prose">
              <h2 className="text-xl font-editorial font-bold text-ink-900">
                {t.blogDetail.practicalChecklist}
              </h2>
              <ul className="space-y-3 text-sm text-ink-700">
                {article.practicalChecklist.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{tip[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="max-w-prose">
              <ShareBar lang={lang} title={article.title[lang]} path={`/${lang}/blog/${article.slug}`} />
            </div>
          </div>

          {/* Right Rail: Linked Destination Guide + Related Stories */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            {linkedDestination && (
              <div className="bg-paper-50 border border-paper-200 rounded-2xl overflow-hidden shadow-xs card-hover-lift">
                <EditorialImage
                  src={linkedDestination.coverImage}
                  alt={linkedDestination.name[lang]}
                  aspectClass="aspect-[16/10]"
                />
                <div className="p-6 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600">
                    {t.blogDetail.linkedDestination}
                  </p>
                  <h3 className="text-2xl font-editorial font-bold text-ink-900">
                    {linkedDestination.name[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {linkedDestination.tagline[lang]}
                  </p>
                  <a
                    href={`/${lang}/destinations/${linkedDestination.slug}`}
                    onClick={go(`/destinations/${linkedDestination.slug}`)}
                    className="inline-flex items-center justify-center gap-2 w-full mt-2 px-4 py-2.5 rounded-lg bg-sahyadri-800 text-white text-xs sm:text-sm font-semibold hover:bg-sahyadri-900 transition-colors"
                  >
                    <span>{t.blogDetail.visitDestinationGuide}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {linkedDestination?.region === 'north-maharashtra' && (
              <a
                href={`/${lang}${KUMBH_SUBPATH}`}
                onClick={go(KUMBH_SUBPATH)}
                className="block rounded-2xl bg-sahyadri-950 text-white p-5 space-y-2 hover:bg-sahyadri-900 transition-colors shadow-xs"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ochre-400">
                  {lang === 'mr'
                    ? 'अधिकृत कुंभमेळा मार्गदर्शिका'
                    : lang === 'hi'
                      ? 'आधिकारिक कुंभ मेला गाइड'
                      : 'Verified Pilgrimage Guide'}
                </p>
                <h3 className="font-editorial text-lg font-bold leading-snug">
                  {lang === 'mr'
                    ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभमेळा २०२७'
                    : lang === 'hi'
                      ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला २०२७'
                      : 'Nashik–Trimbakeshwar Simhastha Kumbh 2027'}
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  {lang === 'mr'
                    ? 'अधिकृत अमृत स्नान तारखा, तीर्थस्थळे, प्रवास व शासकीय पोर्टल पहा.'
                    : lang === 'hi'
                      ? 'आधिकारिक अमृत स्नान तिथियाँ, तीर्थस्थल, यात्रा व सरकारी पोर्टल देखें।'
                      : 'Official Amrit Snan dates, sacred sites, travel info & government portals.'}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ochre-400 pt-1">
                  <span>
                    {lang === 'mr' ? 'संपूर्ण माहिती पहा' : lang === 'hi' ? 'पूरी जानकारी देखें' : 'Read Official Guide'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            )}

            <div className="border border-paper-200 rounded-2xl p-6 space-y-4 bg-white">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                {t.blogDetail.relatedStories}
              </h2>
              <div className="divide-y divide-paper-200">
                {relatedStories.map((story) => (
                  <a
                    key={story.slug}
                    href={`/${lang}/blog/${story.slug}`}
                    onClick={go(`/blog/${story.slug}`)}
                    className="py-4 first:pt-0 last:pb-0 block group space-y-1"
                  >
                    <p className="text-sm font-editorial font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors leading-snug">
                      {story.title[lang]}
                    </p>
                    <p className="text-xs text-ink-500 tabular-nums">
                      {story.readTimeMinutes} {t.common.minRead} · {story.publishedDate}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Connected Instagram Reels for this Blog's Destination */}
      {relatedReels.length > 0 && linkedDestination && (
        <>
          <SectionWave fillClass="fill-sahyadri-900" bgClass="bg-white" variant="double" />
          <section className="bg-sahyadri-900 bg-topo-dark text-white py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <DestinationReelsSection
                reels={relatedReels}
                lang={lang}
                destinationName={linkedDestination.name[lang]}
                onNavigate={onNavigate}
                showDestinationLink
                tone="dark"
              />
            </div>
          </section>
          <SectionWave fillClass="fill-sahyadri-900" bgClass="bg-white" variant="curve" flipY />
        </>
      )}
    </div>
  );
}
