import { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { SectionWave } from '../components/SectionWaves';
import { DESTINATIONS } from '../data/destinations';
import { UI } from '../data/i18n';
import { CATEGORIES, REGIONS } from '../data/regionsAndCategories';
import type { CategoryId, Language } from '../types/content';

interface DestinationsPageProps {
  lang: Language;
  initialNearNashik?: boolean;
  onNavigate: (subpath: string) => void;
}

export function DestinationsPage({ lang, initialNearNashik = false, onNavigate }: DestinationsPageProps) {
  const t = UI[lang];
  const [scope, setScope] = useState<'all' | 'nashik' | 'weekend'>(initialNearNashik ? 'nashik' : 'all');
  const [category, setCategory] = useState<CategoryId | 'all'>('all');

  const filtered = DESTINATIONS.filter((dest) => {
    if (scope === 'nashik' && !dest.nearNashik) return false;
    if (scope === 'weekend' && !dest.weekendPick) return false;
    if (category !== 'all' && !dest.categories.includes(category)) return false;
    return true;
  });

  const lead = filtered[0];
  const rest = filtered.slice(1);

  const go = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.destinations },
  ];

  return (
    <div className="bg-white">
      {/* Sahyadri Emerald Waved Masthead */}
      <section className="bg-sahyadri-900 bg-topo-dark text-white pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>{t.sections.featuredDestinationsKicker}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">
              {t.nav.destinations}
            </h1>
            <p className="text-base text-white/85 leading-relaxed">{t.sections.nashikSubtitle}</p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <div className="inline-flex flex-wrap p-1 bg-white/10 rounded-lg gap-1">
              {[
                { id: 'all' as const, label: t.common.all },
                { id: 'nashik' as const, label: t.sections.nashikTitle },
                { id: 'weekend' as const, label: t.sections.weekendKicker },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScope(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    scope === tab.id ? 'bg-terracotta-600 text-white' : 'text-white/85 hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              aria-label={t.destinationDetail.categoryLabel}
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryId | 'all')}
              className="px-4 py-2.5 text-xs sm:text-sm font-medium bg-white text-ink-900 rounded-md"
            >
              <option value="all">{t.common.all}</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-900" variant="ridge" className="-mt-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
        {filtered.length === 0 ? (
          <div className="bg-paper-50 border border-paper-200 rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm text-ink-700">{t.common.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setScope('all');
                setCategory('all');
              }}
              className="px-4 py-2 text-xs font-semibold text-sahyadri-800 border border-sahyadri-800 rounded-md cursor-pointer"
            >
              {t.common.resetFilters}
            </button>
          </div>
        ) : (
          <>
            {/* Editorial Lead Feature */}
            {lead && (
              <a
                href={`/${lang}/destinations/${lead.slug}`}
                onClick={go(`/destinations/${lead.slug}`)}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-paper-200"
              >
                <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-paper-200 shadow-md">
                  <EditorialImage
                    src={lead.coverImage}
                    alt={lead.name[lang]}
                    aspectClass="aspect-[16/10]"
                    className="group-hover:[&_img]:scale-[1.03]"
                    priority
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600">
                    {lead.district[lang]} · {REGIONS.find((r) => r.id === lead.region)?.name[lang]}
                    {lead.distanceFromNashikKm ? ` · ~${lead.distanceFromNashikKm} ${t.common.km}` : ''}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors">
                    {lead.name[lang]}
                  </h2>
                  <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{lead.introduction[lang]}</p>
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sahyadri-800 text-white text-sm font-semibold group-hover:bg-terracotta-600 transition-colors">
                    <span>{t.hero.readGuide}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </a>
            )}

            {/* Editorial Magazine Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {rest.map((dest) => (
                <article
                  key={dest.slug}
                  className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs card-hover-lift flex flex-col justify-between"
                >
                  <div>
                    <a
                      href={`/${lang}/destinations/${dest.slug}`}
                      onClick={go(`/destinations/${dest.slug}`)}
                      className="block overflow-hidden"
                    >
                      <EditorialImage
                        src={dest.coverImage}
                        alt={dest.name[lang]}
                        aspectClass="aspect-[16/10]"
                        className="group-hover:[&_img]:scale-[1.04]"
                      />
                    </a>
                    <div className="p-6 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
                        <span className="font-semibold text-terracotta-600">{dest.district[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{REGIONS.find((r) => r.id === dest.region)?.name[lang]}</span>
                        {dest.distanceFromNashikKm && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              ~{dest.distanceFromNashikKm} {t.common.km}
                            </span>
                          </>
                        )}
                      </div>
                      <h2 className="text-2xl font-editorial font-bold text-ink-900 leading-snug">
                        <a
                          href={`/${lang}/destinations/${dest.slug}`}
                          onClick={go(`/destinations/${dest.slug}`)}
                          className="hover:text-sahyadri-800 transition-colors"
                        >
                          {dest.name[lang]}
                        </a>
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-600 leading-relaxed line-clamp-3">
                        {dest.tagline[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-paper-200 bg-paper-50/50 flex items-center justify-between text-xs">
                    <span className="text-ink-500 truncate pr-2">
                      {dest.categories
                        .slice(0, 2)
                        .map((cid) => CATEGORIES.find((c) => c.id === cid)?.name[lang])
                        .join(' · ')}
                    </span>
                    <a
                      href={`/${lang}/destinations/${dest.slug}`}
                      onClick={go(`/destinations/${dest.slug}`)}
                      className="inline-flex items-center gap-1 font-semibold text-sahyadri-800 hover:text-terracotta-600 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.common.viewDetails}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
