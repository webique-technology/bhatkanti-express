import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/HeritageIcons';
import { SectionWave } from '../components/SectionWaves';
import { BLOG_ARTICLES } from '../data/blogs';
import { DESTINATIONS, NASHIK_FAMOUS_SPOT_SLUGS } from '../data/destinations';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { CATEGORIES, REGIONS } from '../data/regionsAndCategories';
import type { CategoryId, Language } from '../types/content';

interface CategoryPageProps {
  lang: Language;
  categorySlug: string;
  onNavigate: (subpath: string) => void;
}

const CATEGORY_HERO_IMAGES: Record<CategoryId, string> = {
  'nashik-famous-spots': IMAGES.panchavatiGhats,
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

const LABELS = {
  mr: {
    kicker: 'प्रकारानुसार महाराष्ट्र दर्शन',
    placesCount: 'निवडक स्थळे',
    otherCategories: 'इतर प्रमुख प्रकार पहा',
    relatedStories: 'या विषयावरील प्रवास लेख',
    expandingNote: 'या प्रकारातील आणखी पडताळलेली महाराष्ट्रातील ठिकाणे लवकरच जोडली जातील.',
    browseAll: 'सर्व पर्यटन स्थळे पहा',
  },
  hi: {
    kicker: 'श्रेणी के अनुसार महाराष्ट्र',
    placesCount: 'प्रमुख स्थल',
    otherCategories: 'अन्य श्रेणियाँ देखें',
    relatedStories: 'इस विषय पर यात्रा लेख',
    expandingNote: 'इस श्रेणी में महाराष्ट्र के और सत्यापित स्थल शीघ्र ही जोड़े जाएंगे।',
    browseAll: 'सभी पर्यटन स्थल देखें',
  },
  en: {
    kicker: 'Maharashtra by Category',
    placesCount: 'Curated Guides',
    otherCategories: 'Explore Other Categories',
    relatedStories: 'Related Travel Articles',
    expandingNote: 'More verified Maharashtra guides in this category are being researched and added.',
    browseAll: 'Browse All Destinations',
  },
};

export function CategoryPage({ lang, categorySlug, onNavigate }: CategoryPageProps) {
  const t = UI[lang];
  const copy = LABELS[lang];
  const category = CATEGORIES.find((c) => c.id === categorySlug);

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600">404</p>
        <h1 className="font-editorial text-3xl font-bold text-ink-900">{t.common.noResults}</h1>
        <button
          type="button"
          onClick={() => onNavigate('/destinations')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-sahyadri-800 text-white text-sm font-medium cursor-pointer"
        >
          {copy.browseAll}
        </button>
      </div>
    );
  }

  const heroImage = CATEGORY_HERO_IMAGES[category.id];
  const rawMatchingDestinations = DESTINATIONS.filter((d) => d.categories.includes(category.id));
  const matchingDestinations =
    category.id === 'nashik-famous-spots'
      ? [...rawMatchingDestinations].sort((a, b) => {
          const ia = NASHIK_FAMOUS_SPOT_SLUGS.indexOf(a.slug);
          const ib = NASHIK_FAMOUS_SPOT_SLUGS.indexOf(b.slug);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        })
      : rawMatchingDestinations;
  const matchingBlogs = BLOG_ARTICLES.filter((b) => b.category === category.id);

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.destinations, subpath: '/destinations' },
    { label: category.name[lang] },
  ];

  return (
    <div className="bg-white">
      {/* Immersive Category Hero */}
      <section className="relative min-h-[380px] sm:min-h-[430px] flex items-end bg-sahyadri-950 overflow-hidden">
        <img
          src={heroImage}
          alt={category.name[lang]}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sahyadri-950/92 via-sahyadri-950/55 to-black/35" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-14">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" className="mb-6" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
                <CategoryIcon id={category.id} className="w-5 h-5 text-ochre-400" />
                <span>{copy.kicker}</span>
              </div>
              <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-white leading-tight">
                {category.name[lang]}
              </h1>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed">
                {category.shortDesc[lang]}
              </p>
            </div>

            <div className="text-white/90 text-sm font-semibold tabular-nums shrink-0">
              {String(matchingDestinations.length).padStart(2, '0')} {copy.placesCount}
            </div>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-950" variant="ridge" className="-mt-1" />

      {/* Category Switcher Strip */}
      <section className="py-5 border-b border-paper-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {CATEGORIES.map((cat) => {
              const active = cat.id === category.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onNavigate(`/category/${cat.id}`)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                    active
                      ? 'bg-sahyadri-800 text-white'
                      : 'bg-paper-50 text-ink-700 border border-paper-200 hover:border-sahyadri-800 hover:text-sahyadri-900'
                  }`}
                >
                  <CategoryIcon
                    id={cat.id}
                    className={`w-4 h-4 ${active ? 'text-ochre-400' : 'text-sahyadri-700'}`}
                  />
                  <span>{cat.name[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Destinations Editorial Showcase */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {matchingDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {matchingDestinations.map((dest, idx) => {
                const regionObj = REGIONS.find((r) => r.id === dest.region);
                const isLead = idx === 0 && matchingDestinations.length >= 3;

                return (
                  <a
                    key={dest.slug}
                    href={`/${lang}/destinations/${dest.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/destinations/${dest.slug}`);
                    }}
                    className={`group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs card-hover-lift flex flex-col ${
                      isLead ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`overflow-hidden bg-paper-200 ${
                        isLead ? 'aspect-[16/9]' : 'aspect-[16/11]'
                      }`}
                    >
                      <img
                        src={dest.coverImage}
                        alt={dest.name[lang]}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {dest.district[lang]}
                            {regionObj ? ` · ${regionObj.name[lang]}` : ''}
                          </span>
                        </p>
                        <h2 className="font-editorial text-2xl font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors">
                          {dest.name[lang]}
                        </h2>
                        <p className="text-sm text-ink-600 leading-relaxed line-clamp-2">
                          {dest.tagline[lang]}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-paper-200 text-sm font-semibold text-sahyadri-800 group-hover:text-terracotta-600">
                        <span>{t.common.viewDetails}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="p-10 rounded-2xl bg-paper-50 border border-paper-200 text-center space-y-4">
              <Compass className="w-8 h-8 text-sahyadri-800 mx-auto" />
              <p className="text-base text-ink-700 max-w-xl mx-auto">{copy.expandingNote}</p>
              <button
                type="button"
                onClick={() => onNavigate('/destinations')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-sahyadri-800 text-white text-sm font-semibold cursor-pointer"
              >
                {copy.browseAll}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Related Blogs in this category */}
          {matchingBlogs.length > 0 && (
            <div className="pt-10 border-t border-paper-200">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900 mb-6">
                {copy.relatedStories}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {matchingBlogs.map((blog) => (
                  <a
                    key={blog.slug}
                    href={`/${lang}/blog/${blog.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${blog.slug}`);
                    }}
                    className="group grid grid-cols-1 sm:grid-cols-12 rounded-2xl overflow-hidden border border-paper-200 bg-paper-50 hover:bg-white card-hover-lift transition-colors"
                  >
                    <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden bg-paper-200">
                      <img
                        src={blog.coverImage}
                        alt={blog.title[lang]}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-sahyadri-800 tabular-nums">
                          {blog.publishedDate} · {blog.readTimeMinutes} {t.common.minRead}
                        </p>
                        <h3 className="font-editorial text-lg font-bold text-ink-900 group-hover:text-terracotta-600">
                          {blog.title[lang]}
                        </h3>
                        <p className="text-xs sm:text-sm text-ink-600 line-clamp-2">{blog.deck[lang]}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sahyadri-800">
                        {t.common.readArticle}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
