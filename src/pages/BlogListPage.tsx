import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { SectionWave } from '../components/SectionWaves';
import { BLOG_ARTICLES } from '../data/blogs';
import { UI } from '../data/i18n';
import { CATEGORIES } from '../data/regionsAndCategories';
import type { CategoryId, Language } from '../types/content';

interface BlogListPageProps {
  lang: Language;
  onNavigate: (subpath: string) => void;
}

export function BlogListPage({ lang, onNavigate }: BlogListPageProps) {
  const t = UI[lang];
  const [selectedCat, setSelectedCat] = useState<CategoryId | 'all'>('all');

  const usedCategories = Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)));
  const filtered =
    selectedCat === 'all' ? BLOG_ARTICLES : BLOG_ARTICLES.filter((a) => a.category === selectedCat);

  const lead = filtered[0];
  const rest = filtered.slice(1);

  const go = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.blog },
  ];

  return (
    <div className="bg-white">
      {/* Monsoon Teal Travel Magazine Masthead */}
      <section className="bg-monsoon-950 bg-topo-dark text-white pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>{t.sections.blogsKicker}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">
              {t.nav.blog}
            </h1>
            <p className="text-base text-white/85 leading-relaxed">{t.welcome.body1}</p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                selectedCat === 'all'
                  ? 'bg-terracotta-600 text-white'
                  : 'bg-white/10 text-white/85 hover:bg-white/20'
              }`}
            >
              {t.common.all}
            </button>
            {usedCategories.map((cid) => (
              <button
                key={cid}
                type="button"
                onClick={() => setSelectedCat(cid)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  selectedCat === cid
                    ? 'bg-terracotta-600 text-white'
                    : 'bg-white/10 text-white/85 hover:bg-white/20'
                }`}
              >
                {CATEGORIES.find((c) => c.id === cid)?.name[lang]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-monsoon-950" variant="curve" className="-mt-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
        {/* Panoramic Lead Broadsheet Story */}
        {lead && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-paper-200 group">
            <a
              href={`/${lang}/blog/${lead.slug}`}
              onClick={go(`/blog/${lead.slug}`)}
              className="lg:col-span-7 block rounded-2xl overflow-hidden shadow-md border border-paper-200"
            >
              <EditorialImage
                src={lead.coverImage}
                alt={lead.title[lang]}
                aspectClass="aspect-[16/10]"
                className="group-hover:[&_img]:scale-[1.03]"
                priority
              />
            </a>
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-terracotta-600">
                <span>{CATEGORIES.find((c) => c.id === lead.category)?.name[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-ink-600">
                  {lead.readTimeMinutes} {t.common.minRead}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-ink-500">{lead.publishedDate}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-ink-900 leading-tight">
                <a
                  href={`/${lang}/blog/${lead.slug}`}
                  onClick={go(`/blog/${lead.slug}`)}
                  className="hover:text-sahyadri-800 transition-colors"
                >
                  {lead.title[lang]}
                </a>
              </h2>
              <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{lead.deck[lang]}</p>
              <a
                href={`/${lang}/blog/${lead.slug}`}
                onClick={go(`/blog/${lead.slug}`)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sahyadri-800 text-white text-sm font-semibold hover:bg-sahyadri-900 transition-colors"
              >
                <span>{t.common.readArticle}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </article>
        )}

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {rest.map((article) => (
            <article
              key={article.slug}
              className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs card-hover-lift flex flex-col justify-between"
            >
              <div>
                <a
                  href={`/${lang}/blog/${article.slug}`}
                  onClick={go(`/blog/${article.slug}`)}
                  className="block overflow-hidden"
                >
                  <EditorialImage
                    src={article.coverImage}
                    alt={article.title[lang]}
                    aspectClass="aspect-[16/10]"
                    className="group-hover:[&_img]:scale-[1.04]"
                  />
                </a>
                <div className="p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
                    <span className="font-semibold text-terracotta-600">
                      {CATEGORIES.find((c) => c.id === article.category)?.name[lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {article.readTimeMinutes} {t.common.minRead}
                    </span>
                  </div>
                  <h2 className="text-xl font-editorial font-bold text-ink-900 leading-snug">
                    <a
                      href={`/${lang}/blog/${article.slug}`}
                      onClick={go(`/blog/${article.slug}`)}
                      className="hover:text-sahyadri-800 transition-colors"
                    >
                      {article.title[lang]}
                    </a>
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-600 leading-relaxed line-clamp-3">
                    {article.deck[lang]}
                  </p>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-paper-200 bg-paper-50/50 flex items-center justify-between text-xs">
                <span className="text-ink-500 tabular-nums">{article.publishedDate}</span>
                <a
                  href={`/${lang}/blog/${article.slug}`}
                  onClick={go(`/blog/${article.slug}`)}
                  className="inline-flex items-center gap-1 font-semibold text-sahyadri-800 hover:text-terracotta-600 transition-colors"
                >
                  <span>{t.common.readArticle}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
