import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon, MaharashtraRegionMap } from '../components/HeritageIcons';
import { SectionWave } from '../components/SectionWaves';
import { DESTINATIONS } from '../data/destinations';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { CATEGORIES, REGIONS } from '../data/regionsAndCategories';
import type { CategoryId, Language, RegionId } from '../types/content';

interface ExplorePageProps {
  lang: Language;
  initialRegion?: RegionId | 'all';
  initialCategory?: CategoryId | 'all';
  onNavigate: (subpath: string) => void;
}

const REGION_SPOTLIGHT_IMG: Record<RegionId, string> = {
  'north-maharashtra': IMAGES.trimbakeshwarBrahmagiri,
  konkan: IMAGES.konkanCoast,
  'western-maharashtra': IMAGES.sahyadriFort,
  'pune-region': IMAGES.anjaneriPlateau,
  'mumbai-region': IMAGES.sahyadriWaterfall,
  marathwada: IMAGES.pandavleniCaves,
  vidarbha: IMAGES.nandurMadhmeshwar,
};

const CATEGORY_IMG: Record<string, string> = {
  'forts-history': IMAGES.sahyadriFort,
  'temples-heritage': IMAGES.gondeshwarTemple,
  'sahyadri-nature': IMAGES.anjaneriPlateau,
  waterfalls: IMAGES.sahyadriWaterfall,
  'konkan-beaches': IMAGES.konkanCoast,
  'caves-architecture': IMAGES.pandavleniCaves,
  wildlife: IMAGES.nandurMadhmeshwar,
  'lakes-dams': IMAGES.panchavatiGhats,
  'weekend-getaways': IMAGES.myanmarGate,
};

const TRENDING_CHIPS = [
  { query: 'Nashik', label: { mr: 'नाशिक परिसर', hi: 'नाशिक क्षेत्र', en: 'Nashik' } },
  { query: 'Raigad', label: { mr: 'रायगड किल्ला', hi: 'रायगढ़ दुर्ग', en: 'Raigad Fort' } },
  { query: 'Trimbak', label: { mr: 'त्र्यंबकेश्वर', hi: 'त्र्यंबकेश्वर', en: 'Trimbakeshwar' } },
  { query: 'Tarkarli', label: { mr: 'कोकण / तारकर्ली', hi: 'कोंकण / तारकर्ली', en: 'Tarkarli Konkan' } },
  { query: 'Anjaneri', label: { mr: 'अंजनेरी ट्रेक', hi: 'अंजनेरी ट्रेक', en: 'Anjaneri' } },
];

export function ExplorePage({
  lang,
  initialRegion = 'all',
  initialCategory = 'all',
  onNavigate,
}: ExplorePageProps) {
  const t = UI[lang];
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>(initialRegion);
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>(initialCategory);
  const [scope, setScope] = useState<'all' | 'nearNashik' | 'weekend'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setRegionFilter(initialRegion);
  }, [initialRegion]);

  useEffect(() => {
    setCategoryFilter(initialCategory);
  }, [initialCategory]);

  const filtered = DESTINATIONS.filter((dest) => {
    if (regionFilter !== 'all' && dest.region !== regionFilter) return false;
    if (categoryFilter !== 'all' && !dest.categories.includes(categoryFilter)) return false;
    if (scope === 'nearNashik' && !dest.nearNashik) return false;
    if (scope === 'weekend' && !dest.weekendPick) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay = `${dest.name.mr} ${dest.name.hi} ${dest.name.en} ${dest.district.en} ${dest.district.mr} ${dest.tagline[lang]}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const activeMapRegion: RegionId = regionFilter === 'all' ? 'north-maharashtra' : regionFilter;
  const spotlightRegion = REGIONS.find((r) => r.id === activeMapRegion) || REGIONS[0];
  const regionDestCount = DESTINATIONS.filter((d) => d.region === activeMapRegion).length;

  const go = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  const resetAll = () => {
    setRegionFilter('all');
    setCategoryFilter('all');
    setScope('all');
    setQuery('');
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.explore },
  ];

  return (
    <div className="bg-white overflow-x-clip">
      {/* =====================================================================
          1. ATMOSPHERIC PHOTO-BACKED DISCOVERY STUDIO HERO
      ====================================================================== */}
      <section className="relative bg-sahyadri-950 text-white pt-10 pb-16 sm:pb-20 overflow-hidden">
        <img
          src={IMAGES.sahyadriFort}
          alt={t.nav.explore}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-28 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sahyadri-950/88 via-sahyadri-950/78 to-sahyadri-950" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />

          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-ochre-400">
              <Compass className="w-4 h-4" />
              <span>{t.sections.regionsKicker}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
              {lang === 'mr'
                ? 'महाराष्ट्र इंटरॲक्टिव्ह प्रवास अ‍ॅटलास आणि शोध केंद्र'
                : lang === 'hi'
                  ? 'महाराष्ट्र इंटरैक्टिव यात्रा एटलस और खोज केंद्र'
                  : 'Interactive Maharashtra Atlas & Travel Discovery Studio'}
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              {t.sections.regionsSubtitle}
            </p>
          </div>

          {/* Elevated Glass Search Bar + Trending Chips + Quick Scope Switch */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
              <label className="lg:col-span-7 relative block">
                <Search className="w-5 h-5 text-sahyadri-800 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.common.searchPlaceholder}
                  className="w-full pl-12 pr-10 py-3.5 text-sm sm:text-base bg-white text-ink-900 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-ochre-400"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-500 hover:text-ink-900 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </label>

              {/* Quick Scope Buttons */}
              <div className="lg:col-span-5 flex flex-wrap gap-2">
                {[
                  { id: 'all', label: t.common.all },
                  { id: 'nearNashik', label: lang === 'mr' ? 'नाशिक जवळ' : lang === 'hi' ? 'नाशिक के पास' : 'Near Nashik' },
                  { id: 'weekend', label: lang === 'mr' ? 'वीकेंड सहल' : lang === 'hi' ? 'वीकेंड गेटअवे' : 'Weekend Picks' },
                ].map((s) => {
                  const active = scope === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setScope(s.id as 'all' | 'nearNashik' | 'weekend')}
                      className={`flex-1 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-terracotta-600 text-white shadow-md'
                          : 'bg-white/12 text-white hover:bg-white/22 border border-white/15'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Trending Quick Search Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="text-ochre-400 font-bold flex items-center gap-1 mr-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === 'mr' ? 'लोकप्रिय शोध:' : lang === 'hi' ? 'लोकप्रिय खोज:' : 'Quick Picks:'}</span>
              </span>
              {TRENDING_CHIPS.map((chip) => (
                <button
                  key={chip.query}
                  type="button"
                  onClick={() => setQuery(chip.query)}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-ochre-400 hover:text-sahyadri-950 text-white/90 font-semibold transition-colors cursor-pointer"
                >
                  {chip.label[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-950" variant="double" className="-mt-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
        {/* ===================================================================
            2. VISUAL PHOTO-BACKED THEME STRIP (9 MAHARASHTRA CATEGORIES)
        ==================================================================== */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-600">
                {t.sections.categoriesKicker}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                {t.sections.categoriesTitle}
              </h2>
            </div>
            {categoryFilter !== 'all' && (
              <div className="flex items-center gap-3">
                <a
                  href={`/${lang}/category/${categoryFilter}`}
                  onClick={go(`/category/${categoryFilter}`)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sahyadri-800 hover:text-terracotta-600"
                >
                  <span>
                    {lang === 'mr' ? 'पूर्ण श्रेणी पृष्ठ पहा' : lang === 'hi' ? 'पूर्ण श्रेणी पृष्ठ देखें' : 'Open Full Category Page'}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className="text-xs font-semibold text-ink-500 hover:text-terracotta-600 cursor-pointer underline"
                >
                  {t.common.all}
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-3 pt-1 snap-x">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`relative w-[170px] sm:w-[190px] h-[120px] shrink-0 snap-start rounded-2xl overflow-hidden text-left p-4 flex flex-col justify-between transition-all cursor-pointer border-2 ${
                categoryFilter === 'all'
                  ? 'border-terracotta-600 bg-sahyadri-900 text-white shadow-lg scale-[1.02]'
                  : 'border-paper-200 bg-paper-50 text-ink-900 hover:border-sahyadri-800'
              }`}
            >
              <Compass className={`w-6 h-6 ${categoryFilter === 'all' ? 'text-ochre-400' : 'text-sahyadri-800'}`} />
              <div>
                <p className="text-sm font-editorial font-bold">{t.common.all}</p>
                <p className={`text-[11px] ${categoryFilter === 'all' ? 'text-white/75' : 'text-ink-500'}`}>
                  {DESTINATIONS.length} {lang === 'mr' ? 'स्थळे' : lang === 'hi' ? 'स्थल' : 'places'}
                </p>
              </div>
            </button>

            {CATEGORIES.map((cat) => {
              const active = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(active ? 'all' : cat.id)}
                  className={`group relative w-[200px] sm:w-[220px] h-[120px] shrink-0 snap-start rounded-2xl overflow-hidden text-left transition-all cursor-pointer border-2 ${
                    active
                      ? 'border-ochre-400 shadow-lg scale-[1.02]'
                      : 'border-transparent hover:border-sahyadri-800/50'
                  }`}
                >
                  <img
                    src={CATEGORY_IMG[cat.id] || IMAGES.sahyadriFort}
                    alt={cat.name[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 transition-colors ${
                      active
                        ? 'bg-gradient-to-t from-terracotta-700/95 via-terracotta-700/55 to-black/25'
                        : 'bg-gradient-to-t from-sahyadri-950/92 via-sahyadri-950/45 to-black/20'
                    }`}
                  />
                  <div className="relative z-10 h-full p-4 flex flex-col justify-between text-white">
                    <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-xs flex items-center justify-center text-ochre-400">
                      <CategoryIcon id={cat.id} className="w-4 h-4" />
                    </div>
                    <p className="text-sm font-editorial font-bold leading-snug line-clamp-2">{cat.name[lang]}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            3. INTERACTIVE MAHARASHTRA ATLAS + LIVE VISUAL REGION SPOTLIGHT
        ==================================================================== */}
        <section className="rounded-3xl border border-paper-200 bg-paper-50/70 overflow-hidden shadow-sm">
          <div className="p-6 sm:p-8 border-b border-paper-200 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sahyadri-800">
                {lang === 'mr' ? 'विभागानुसार अ‍ॅटलास फिल्टर' : lang === 'hi' ? 'क्षेत्र-वार एटलस फ़िल्टर' : 'Interactive Regional Atlas'}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                {t.sections.regionsTitle}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRegionFilter('all')}
                className={`px-3.5 py-2 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                  regionFilter === 'all'
                    ? 'bg-sahyadri-800 text-white border-sahyadri-800'
                    : 'bg-paper-50 text-ink-700 border-paper-200 hover:border-sahyadri-800'
                }`}
              >
                {t.common.all}
              </button>
              {REGIONS.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setRegionFilter(region.id)}
                  className={`px-3.5 py-2 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                    regionFilter === region.id
                      ? 'bg-terracotta-600 text-white border-terracotta-600 shadow-xs'
                      : 'bg-paper-50 text-ink-700 border-paper-200 hover:border-terracotta-600'
                  }`}
                >
                  {region.name[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-6 sm:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-paper-200">
              <MaharashtraRegionMap
                activeRegion={activeMapRegion}
                onSelectRegion={(id) => setRegionFilter(id)}
                lang={lang}
              />
            </div>

            <motion.div
              key={activeMapRegion}
              initial={{ opacity: 0.7, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:col-span-6 relative min-h-[340px] flex flex-col justify-end overflow-hidden bg-sahyadri-950 text-white"
            >
              <img
                src={REGION_SPOTLIGHT_IMG[activeMapRegion]}
                alt={spotlightRegion.name[lang]}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sahyadri-950 via-sahyadri-950/60 to-transparent" />

              <div className="relative z-10 p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-ochre-400">
                  <span>{spotlightRegion.hubCities[lang]}</span>
                  <span className="tabular-nums">
                    {regionDestCount} {lang === 'mr' ? 'मार्गदर्शिका' : lang === 'hi' ? 'गाइड्स' : 'Guides Published'}
                  </span>
                </div>
                <h3 className="font-editorial text-3xl sm:text-4xl font-bold leading-tight">
                  {spotlightRegion.name[lang]}
                </h3>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {spotlightRegion.summary[lang]}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`/${lang}/region/${activeMapRegion}`}
                    onClick={go(`/region/${activeMapRegion}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-ochre-400 text-sahyadri-950 text-xs sm:text-sm font-bold rounded-full hover:bg-white transition-colors"
                  >
                    <span>{t.common.exploreRegion}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  {regionFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setRegionFilter('all')}
                      className="text-xs font-semibold text-white/80 hover:text-white underline cursor-pointer"
                    >
                      {lang === 'mr' ? 'सर्व महाराष्ट्र दाखवा' : lang === 'hi' ? 'पूरा महाराष्ट्र दिखाएँ' : 'Show All Maharashtra'}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===================================================================
            4. ASYMMETRIC MAGAZINE RESULTS SHOWCASE
        ==================================================================== */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-paper-200">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                {lang === 'mr'
                  ? 'शोध परिणाम — महाराष्ट्र पर्यटन स्थळे'
                  : lang === 'hi'
                    ? 'खोज परिणाम — महाराष्ट्र पर्यटन स्थल'
                    : 'Discovered Maharashtra Destinations'}
              </h2>
              <p className="text-xs sm:text-sm text-ink-500 tabular-nums">
                {filtered.length}{' '}
                {lang === 'mr' ? 'ठिकाणे सापडली' : lang === 'hi' ? 'स्थल मिले' : 'verified destination guides'}
              </p>
            </div>

            {(regionFilter !== 'all' || categoryFilter !== 'all' || scope !== 'all' || query) && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-terracotta-50 text-terracotta-700 text-xs font-bold hover:bg-terracotta-600 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{t.common.resetFilters}</span>
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-paper-50 border border-paper-200 rounded-3xl p-12 text-center space-y-4">
              <p className="text-base font-medium text-ink-700">{t.common.noResults}</p>
              <button
                type="button"
                onClick={resetAll}
                className="px-5 py-2.5 text-sm font-bold text-white bg-sahyadri-800 rounded-full hover:bg-sahyadri-900 transition-colors cursor-pointer"
              >
                {t.common.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((dest, idx) => {
                const isLead = idx === 0 && filtered.length >= 3;
                return (
                  <article
                    key={dest.slug}
                    className={`group relative rounded-3xl overflow-hidden border border-paper-200 bg-white shadow-xs hover:shadow-xl card-hover-lift flex flex-col justify-between ${
                      isLead ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <a
                      href={`/${lang}/destinations/${dest.slug}`}
                      onClick={go(`/destinations/${dest.slug}`)}
                      className={`relative block overflow-hidden bg-sahyadri-950 ${
                        isLead ? 'aspect-[16/9]' : 'aspect-[16/11]'
                      }`}
                    >
                      <img
                        src={dest.coverImage}
                        alt={dest.name[lang]}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-ochre-400 bg-black/55 backdrop-blur-xs px-3 py-1 rounded-full">
                        <span>{REGIONS.find((r) => r.id === dest.region)?.name[lang]}</span>
                      </div>
                      {dest.distanceFromNashikKm && (
                        <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white tabular-nums">
                          <MapPin className="w-3.5 h-3.5 text-ochre-400" />
                          <span>
                            ~{dest.distanceFromNashikKm} {t.common.km} · {t.common.fromNashik}
                          </span>
                        </div>
                      )}
                    </a>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-terracotta-600">{dest.district[lang]}</p>
                        <h3
                          className={`font-editorial font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors leading-snug ${
                            isLead ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                          }`}
                        >
                          <a
                            href={`/${lang}/destinations/${dest.slug}`}
                            onClick={go(`/destinations/${dest.slug}`)}
                          >
                            {dest.name[lang]}
                          </a>
                        </h3>
                        <p className="text-xs sm:text-sm text-ink-600 leading-relaxed line-clamp-2">
                          {dest.introduction[lang]}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-paper-200 flex items-center justify-between text-xs">
                        <span className="text-ink-500 truncate pr-3">{dest.bestTime[lang]}</span>
                        <a
                          href={`/${lang}/destinations/${dest.slug}`}
                          onClick={go(`/destinations/${dest.slug}`)}
                          className="inline-flex items-center gap-1.5 font-bold text-sahyadri-800 hover:text-terracotta-600 shrink-0"
                        >
                          <span>{t.common.viewDetails}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
