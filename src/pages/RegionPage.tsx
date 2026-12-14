import { ArrowRight, Building2, Compass, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MaharashtraRegionMap } from '../components/HeritageIcons';
import { SectionWave } from '../components/SectionWaves';
import { BLOG_ARTICLES } from '../data/blogs';
import { DEMO_BUSINESSES } from '../data/businesses';
import { DESTINATIONS } from '../data/destinations';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { REGIONS } from '../data/regionsAndCategories';
import type { Language, RegionId } from '../types/content';

interface RegionPageProps {
  lang: Language;
  regionSlug: string;
  onNavigate: (subpath: string) => void;
}

const REGION_HERO_IMAGES: Record<RegionId, string> = {
  'north-maharashtra': IMAGES.panchavatiGhats,
  konkan: IMAGES.konkanCoast,
  'western-maharashtra': IMAGES.sahyadriFort,
  'pune-region': IMAGES.sahyadriWaterfall,
  'mumbai-region': IMAGES.myanmarGate,
  marathwada: IMAGES.pandavleniCaves,
  vidarbha: IMAGES.nandurMadhmeshwar,
};

const LABELS = {
  mr: {
    kicker: 'महाराष्ट्र प्रादेशिक दर्शन',
    hubCities: 'प्रमुख शहरे व जिल्हे',
    publishedGuides: 'या विभागातील प्रकाशित मार्गदर्शक',
    expandingTitle: 'या विभागातील सखोल प्रवास लेख लवकरच येत आहेत',
    expandingBody:
      'भटकंती एक्सप्रेस सध्या नाशिक व उत्तर महाराष्ट्रापासून सुरुवात करून टप्प्याटप्प्याने महाराष्ट्राच्या सातही विभागांत पडताळलेले प्रवास लेख जोडत आहे. तोपर्यंत आमचे लोकप्रिय नाशिक व कोकण मार्गदर्शक वाचा.',
    exploreOtherRegions: 'नकाशावर इतर विभाग निवडा',
    relatedBlogs: 'या विभागातील प्रवास लेख',
    regionalDemoPreview: 'या विभागातील नमुना व्यवसाय प्रोफाइल्स (Demo)',
    viewAllDestinations: 'सर्व प्रकाशित स्थळे पहा',
  },
  hi: {
    kicker: 'महाराष्ट्र क्षेत्रीय गाइड',
    hubCities: 'प्रमुख शहर व जिले',
    publishedGuides: 'इस क्षेत्र के प्रकाशित स्थल गाइड',
    expandingTitle: 'इस क्षेत्र के विस्तृत यात्रा लेख शीघ्र प्रकाशित होंगे',
    expandingBody:
      'भटकंती एक्सप्रेस नाशिक व उत्तर महाराष्ट्र से शुरुआत कर चरणबद्ध रूप से महाराष्ट्र के सभी सात क्षेत्रों के सत्यापित लेख जोड़ रहा है। तब तक हमारे लोकप्रिय नाशिक व कोंकण गाइड पढ़ें।',
    exploreOtherRegions: 'मानचित्र पर अन्य क्षेत्र चुनें',
    relatedBlogs: 'इस क्षेत्र के यात्रा लेख',
    regionalDemoPreview: 'इस क्षेत्र के नमूना व्यवसाय प्रोफाइल (Demo)',
    viewAllDestinations: 'सभी प्रकाशित स्थल देखें',
  },
  en: {
    kicker: 'Maharashtra Regional Atlas',
    hubCities: 'Key Cities & Districts',
    publishedGuides: 'Published Guides in This Region',
    expandingTitle: 'In-depth Guides for This Region Are Expanding Next',
    expandingBody:
      'Bhatkanti Express starts with verified Nashik, North Maharashtra, and Konkan guides while expanding across all seven regions without fabricating facts. Explore our published Maharashtra guides below.',
    exploreOtherRegions: 'Switch Region on the Map',
    relatedBlogs: 'Regional Travel Stories',
    regionalDemoPreview: 'Sample Business Profiles in This Region (Demo)',
    viewAllDestinations: 'Explore All Published Guides',
  },
};

export function RegionPage({ lang, regionSlug, onNavigate }: RegionPageProps) {
  const t = UI[lang];
  const copy = LABELS[lang];
  const region = REGIONS.find((r) => r.id === regionSlug);

  if (!region) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600">404</p>
        <h1 className="font-editorial text-3xl font-bold text-ink-900">{t.common.noResults}</h1>
        <button
          type="button"
          onClick={() => onNavigate('/maharashtra-regions')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-sahyadri-800 text-white text-sm font-medium cursor-pointer"
        >
          {copy.viewAllDestinations}
        </button>
      </div>
    );
  }

  const regionalDestinations = DESTINATIONS.filter((d) => d.region === region.id);
  const regionalBlogs = BLOG_ARTICLES.filter((b) => b.region === region.id);
  const regionalDemos = DEMO_BUSINESSES.filter((b) => b.region === region.id);
  const fallbackDestinations = DESTINATIONS.filter((d) => d.featured).slice(0, 3);

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    {
      label: lang === 'mr' ? 'महाराष्ट्र' : lang === 'hi' ? 'महाराष्ट्र' : 'Maharashtra',
      subpath: '/maharashtra-regions',
    },
    { label: region.name[lang] },
  ];

  return (
    <div className="bg-white">
      {/* Regional Terracotta + Photography Split Hero */}
      <section className="relative bg-monsoon-950 bg-topo-dark text-white overflow-hidden">
        <img
          src={REGION_HERO_IMAGES[region.id]}
          alt={region.name[lang]}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-monsoon-950/95 via-monsoon-950/85 to-monsoon-950/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" className="mb-8" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ochre-400">
                {copy.kicker}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {region.name[lang]}
              </h1>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
                {region.summary[lang]}
              </p>

              <div className="pt-3 border-t border-white/15">
                <p className="text-xs uppercase tracking-wider text-ochre-400 font-semibold mb-1">
                  {copy.hubCities}
                </p>
                <p className="text-sm sm:text-base text-white/90 font-medium">
                  {region.hubCities[lang]}
                </p>
              </div>

              {/* Region Quick Switcher */}
              <div className="flex flex-wrap gap-2 pt-2">
                {REGIONS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onNavigate(`/region/${r.id}`)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      r.id === region.id
                        ? 'bg-terracotta-600 text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    {r.name[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white/95 rounded-2xl p-5 shadow-xl text-ink-900">
                <p className="text-xs font-semibold uppercase tracking-wider text-sahyadri-800 mb-3 text-center">
                  {copy.exploreOtherRegions}
                </p>
                <MaharashtraRegionMap
                  activeRegion={region.id}
                  onSelectRegion={(nextId) => onNavigate(`/region/${nextId}`)}
                  lang={lang}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-monsoon-950" variant="swell" className="-mt-1" />

      {/* Regional Destinations */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600 mb-2">
              {region.name[lang]}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink-900">
              {copy.publishedGuides}
            </h2>
          </div>

          {regionalDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {regionalDestinations.map((dest) => (
                <a
                  key={dest.slug}
                  href={`/${lang}/destinations/${dest.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/destinations/${dest.slug}`);
                  }}
                  className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs card-hover-lift flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-paper-200">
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
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{dest.district[lang]}</span>
                      </p>
                      <h3 className="font-editorial text-2xl font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors">
                        {dest.name[lang]}
                      </h3>
                      <p className="text-sm text-ink-600 line-clamp-2">{dest.tagline[lang]}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sahyadri-800 group-hover:text-terracotta-600">
                      {t.common.viewDetails}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="space-y-10">
              <div className="p-8 rounded-2xl bg-paper-50 border border-paper-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sahyadri-800">
                    <Compass className="w-4 h-4 text-terracotta-600" />
                    <span>{region.name[lang]}</span>
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-ink-900">
                    {copy.expandingTitle}
                  </h3>
                  <p className="text-sm text-ink-600 leading-relaxed">{copy.expandingBody}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/destinations')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sahyadri-800 text-white text-sm font-semibold hover:bg-sahyadri-900 transition-colors cursor-pointer shrink-0"
                >
                  {copy.viewAllDestinations}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {fallbackDestinations.map((dest) => (
                  <a
                    key={dest.slug}
                    href={`/${lang}/destinations/${dest.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/destinations/${dest.slug}`);
                    }}
                    className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs card-hover-lift block"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-paper-200">
                      <img
                        src={dest.coverImage}
                        alt={dest.name[lang]}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600">
                        {dest.district[lang]}
                      </p>
                      <h4 className="font-editorial text-xl font-bold text-ink-900 group-hover:text-sahyadri-800">
                        {dest.name[lang]}
                      </h4>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Regional Blogs */}
          {regionalBlogs.length > 0 && (
            <div className="pt-10 border-t border-paper-200">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900 mb-6">
                {copy.relatedBlogs}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {regionalBlogs.map((blog) => (
                  <a
                    key={blog.slug}
                    href={`/${lang}/blog/${blog.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${blog.slug}`);
                    }}
                    className="group p-5 rounded-2xl border border-paper-200 bg-paper-50 hover:bg-white transition-colors card-hover-lift flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-sahyadri-800 tabular-nums">
                        {blog.publishedDate} · {blog.readTimeMinutes} {t.common.minRead}
                      </p>
                      <h3 className="font-editorial text-xl font-bold text-ink-900 group-hover:text-terracotta-600">
                        {blog.title[lang]}
                      </h3>
                      <p className="text-sm text-ink-600 line-clamp-2">{blog.deck[lang]}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sahyadri-800">
                      {t.common.readArticle}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Regional Demo Business Profiles (clearly marked Demo) */}
          {regionalDemos.length > 0 && (
            <div className="pt-10 border-t border-paper-200 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 mb-1">
                    {t.common.demoLabel}
                  </p>
                  <h2 className="font-editorial text-2xl font-bold text-ink-900">
                    {copy.regionalDemoPreview}
                  </h2>
                </div>
                <a
                  href={`/${lang}/businesses`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/businesses');
                  }}
                  className="text-sm font-semibold text-sahyadri-800 hover:text-terracotta-600"
                >
                  {t.sections.viewDirectoryCta}
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {regionalDemos.map((biz) => (
                  <a
                    key={biz.id}
                    href={`/${lang}/businesses/${biz.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/businesses/${biz.slug}`);
                    }}
                    className="group p-5 rounded-2xl border border-paper-200 bg-paper-50 hover:bg-white card-hover-lift space-y-3 block"
                  >
                    <div className="flex items-center justify-between text-xs text-terracotta-600 font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5" />
                        {t.common.demoLabel}
                      </span>
                    </div>
                    <h3 className="font-editorial text-lg font-bold leading-[1.2] text-ink-900 group-hover:text-sahyadri-800">
                      {biz.name[lang]}
                    </h3>
                    <p className="text-xs text-ink-600 line-clamp-2">{biz.shortSummary[lang]}</p>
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
