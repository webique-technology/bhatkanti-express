import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Award, BedDouble, CheckCircle2, Crown, Layers, MapPin, Utensils } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import { DEMO_BUSINESSES, SUBSCRIPTION_TIER_LABELS, SUBSCRIPTION_TIER_RANK } from '../data/businesses';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { REGIONS } from '../data/regionsAndCategories';
import type { Language, RegionId, StaySubCategory } from '../types/content';

interface HotelsStaysPageProps {
  lang: Language;
  initialSub?: string;
  onNavigate: (subpath: string) => void;
}

type StayFilter = 'all' | StaySubCategory;

export const HOTELS_SEO_FAQS = {
  mr: [
    {
      q: 'भटकंती एक्सप्रेस स्वतः हॉटेल किंवा रिसॉर्ट बुकिंग करते का?',
      a: 'नाही. भटकंती एक्सप्रेस ही प्रवास माहिती आणि स्वतंत्र व्यवसाय शोध निर्देशिका आहे. प्रवासी थेट संबंधित हॉटेल, रिसॉर्ट, होमस्टे किंवा रेस्टॉरंटशी संपर्क साधतात.',
    },
    {
      q: 'हॉटेलच्या प्रोफाइलवर कोणकोणत्या खोल्यांची माहिती दिसते?',
      a: 'प्रत्येक हॉटेल पृष्ठावर उपलब्ध खोल्यांचे प्रकार (डीलक्स, फॅमिली रूम, कॉटेज), सुविधा आणि थेट चौकशी फॉर्म दिसतो.',
    },
  ],
  hi: [
    {
      q: 'क्या भटकंती एक्सप्रेस स्वयं होटल या रिसॉर्ट बुकिंग करता है?',
      a: 'नहीं। भटकंती एक्सप्रेस एक महाराष्ट्र यात्रा जानकारी और स्वतंत्र व्यवसाय खोज मंच है। यात्री सीधे होटल, रिसॉर्ट, होमस्टे या रेस्तरां से संपर्क करते हैं।',
    },
    {
      q: 'होटल प्रोफाइल पर कमरों की कौन-सी जानकारी दिखाई जाती है?',
      a: 'प्रत्येक होटल पेज पर सभी कमरों के प्रकार, सुविधाएँ और विस्तृत पूछताछ फॉर्म मिलता है।',
    },
  ],
  en: [
    {
      q: 'Does Bhatkanti Express take hotel bookings or charge commissions?',
      a: 'No. Bhatkanti Express is a Maharashtra travel information and independent business discovery platform with zero booking commission.',
    },
    {
      q: 'What room and stay details are shown on hotel listing pages?',
      a: 'Hotel pages showcase room categories, amenities, locations, photo galleries, and structured stay enquiry forms.',
    },
  ],
};

const COPY = {
  mr: {
    kicker: 'हॉटेल्स, होमस्टे आणि रेस्टॉरंट्स',
    title: 'महाराष्ट्रातील हॉटेल्स, रिसॉर्ट्स, होमस्टे आणि रेस्टॉरंट्स',
    subtitle: 'खोलीचे प्रकार, सुविधा आणि लोकेशननुसार स्वतंत्र निवासस्थळे व भोजनालये शोधा.',
    tabs: {
      all: 'सर्व हॉटेल्स व रेस्टॉरंट्स',
      'heritage-hotel': 'हॉटेल्स',
      'sahyadri-resort': 'रिसॉर्ट्स',
      homestay: 'होमस्टे',
      restaurant: 'रेस्टॉरंट्स',
      'pilgrim-stay': 'तीर्थक्षेत्र निवास',
    } as Record<StayFilter, string>,
    regionFilter: 'विभाग',
    allRegions: 'सर्व विभाग',
    viewDetails: 'तपशील पहा',
  },
  hi: {
    kicker: 'होटल, होमस्टे और रेस्तरां',
    title: 'महाराष्ट्र के होटल, रिसॉर्ट्स, होमस्टे और रेस्तरां',
    subtitle: 'कमरे के प्रकार, सुविधाएँ और लोकेशन के अनुसार स्वतंत्र होटल व रेस्तरां खोजें।',
    tabs: {
      all: 'सभी होटल व रेस्तरां',
      'heritage-hotel': 'होटल',
      'sahyadri-resort': 'रिसॉर्ट्स',
      homestay: 'होमस्टे',
      restaurant: 'रेस्तरां',
      'pilgrim-stay': 'तीर्थ निवास',
    } as Record<StayFilter, string>,
    regionFilter: 'क्षेत्र',
    allRegions: 'सभी क्षेत्र',
    viewDetails: 'विवरण देखें',
  },
  en: {
    kicker: 'Hotels, Homestays & Restaurants',
    title: 'Maharashtra Hotels, Resorts, Homestays & Restaurants',
    subtitle: 'Browse independent stays and regional restaurants by room types, amenities, and location.',
    tabs: {
      all: 'All Stays & Dining',
      'heritage-hotel': 'Hotels',
      'sahyadri-resort': 'Resorts',
      homestay: 'Homestays',
      restaurant: 'Restaurants',
      'pilgrim-stay': 'Pilgrim Stays',
    } as Record<StayFilter, string>,
    regionFilter: 'Region',
    allRegions: 'All Regions',
    viewDetails: 'View Details',
  },
};

const VALID_STAY_SUBS: StayFilter[] = ['all', 'heritage-hotel', 'sahyadri-resort', 'homestay', 'restaurant'];

export function HotelsStaysPage({ lang, initialSub, onNavigate }: HotelsStaysPageProps) {
  const t = UI[lang];
  const copy = COPY[lang];

  const resolveInitial = (): StayFilter => {
    if (initialSub && VALID_STAY_SUBS.includes(initialSub as StayFilter)) {
      return initialSub as StayFilter;
    }
    return 'all';
  };

  const [activeSub, setActiveSub] = useState<StayFilter>(resolveInitial);
  const [selectedRegion, setSelectedRegion] = useState<'all' | RegionId>('all');

  useEffect(() => {
    setActiveSub(resolveInitial());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSub]);

  const stayListings = useMemo(
    () =>
      DEMO_BUSINESSES.filter((b) => b.domain === 'stay').sort(
        (a, b) => SUBSCRIPTION_TIER_RANK[b.planTier] - SUBSCRIPTION_TIER_RANK[a.planTier],
      ),
    [],
  );

  const filtered = useMemo(() => {
    return stayListings.filter((item) => {
      const subOk = activeSub === 'all' || item.subCategory === activeSub;
      const regOk = selectedRegion === 'all' || item.region === selectedRegion;
      return subOk && regOk;
    });
  }, [stayListings, activeSub, selectedRegion]);

  const availableRegions = useMemo(() => {
    const ids = new Set(stayListings.map((s) => s.region));
    return REGIONS.filter((r) => ids.has(r.id));
  }, [stayListings]);

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: copy.kicker },
  ];

  return (
    <div className="bg-white">
      {/* Warm Hospitality Terracotta Hero */}
      <section className="relative bg-terracotta-700 text-white overflow-hidden">
        <img
          src={IMAGES.anjaneriPlateau}
          alt={copy.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-22 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-terracotta-700/95 via-terracotta-600/85 to-sahyadri-950/92" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 space-y-5">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ochre-400">
              <BedDouble className="w-4 h-4" aria-hidden="true" />
              <span>{copy.kicker}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">{copy.title}</h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">{copy.subtitle}</p>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-terracotta-700" variant="curve" className="-mt-1" />

      {/* Main Content */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Sub-Category & Region Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-paper-200">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={copy.title}>
              {VALID_STAY_SUBS.map((sub) => {
                const active = activeSub === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSub(sub)}
                    className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-terracotta-600 text-white shadow-xs'
                        : 'bg-paper-50 text-ink-700 border border-paper-200 hover:border-terracotta-600 hover:text-terracotta-700'
                    }`}
                  >
                    {copy.tabs[sub]}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="stay-region-filter" className="text-xs font-semibold text-ink-600 whitespace-nowrap">
                {copy.regionFilter}:
              </label>
              <select
                id="stay-region-filter"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value as 'all' | RegionId)}
                className="px-3.5 py-2 rounded-lg border border-paper-200 bg-white text-sm text-ink-900 focus:outline-none focus:border-sahyadri-800"
              >
                <option value="all">{copy.allRegions}</option>
                {availableRegions.map((reg) => (
                  <option key={reg.id} value={reg.id}>
                    {reg.name[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Streamlined Hotel Cards: Image, Title, Room Type, Amenities, Location, Detail Btn */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((stay) => {
                const isRest = stay.subCategory === 'restaurant';
                return (
                  <article
                    key={stay.id}
                    className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs hover:shadow-xl card-hover-lift flex flex-col justify-between"
                  >
                    <div>
                      {/* 1. Clean Image (No overlays/badges) */}
                      <a
                        href={`/${lang}/businesses/${stay.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/businesses/${stay.slug}`);
                        }}
                        className="relative aspect-[16/10] overflow-hidden bg-paper-200 block"
                      >
                        <img
                          src={stay.coverImage}
                          alt={stay.name[lang]}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                        />
                      </a>

                      <div className="p-6 space-y-3.5">
                        {/* Chosen Subscription Package Label */}
                        <p
                          className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                            stay.planTier === 'premium'
                              ? 'text-terracotta-700'
                              : stay.planTier === 'standard'
                                ? 'text-sahyadri-800'
                                : 'text-ink-500'
                          }`}
                        >
                          {stay.planTier === 'premium' ? (
                            <Crown className="w-3.5 h-3.5 text-ochre-500" aria-hidden="true" />
                          ) : stay.planTier === 'standard' ? (
                            <Award className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
                          ) : (
                            <Layers className="w-3.5 h-3.5 text-ink-500" aria-hidden="true" />
                          )}
                          <span>{SUBSCRIPTION_TIER_LABELS[stay.planTier][lang]}</span>
                        </p>

                        {/* 2. Title */}
                        <h2 className="font-editorial text-2xl font-bold text-ink-900 group-hover:text-terracotta-700 transition-colors leading-snug">
                          <a
                            href={`/${lang}/businesses/${stay.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/businesses/${stay.slug}`);
                            }}
                          >
                            {stay.name[lang]}
                          </a>
                        </h2>

                        {/* 3. Room Type (or Dining Type) */}
                        <p className="text-xs sm:text-sm font-semibold text-sahyadri-900 flex items-start gap-2">
                          {isRest ? (
                            <Utensils className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
                          ) : (
                            <BedDouble className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
                          )}
                          <span>
                            {isRest
                              ? stay.diningSpecialties?.slice(0, 2).map((d) => d[lang]).join(' · ')
                              : stay.roomTypes?.map((r) => r.name[lang]).join(' · ')}
                          </span>
                        </p>

                        {/* 4. Amenities */}
                        {stay.propertyAmenities && stay.propertyAmenities.length > 0 && (
                          <p className="text-xs text-ink-600 leading-relaxed flex items-start gap-2 line-clamp-2">
                            <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{stay.propertyAmenities.slice(0, 4).map((a) => a[lang]).join(' · ')}</span>
                          </p>
                        )}

                        {/* 5. Location */}
                        <p className="text-xs font-medium text-ink-500 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
                          <span>{stay.location[lang]}</span>
                        </p>
                      </div>
                    </div>

                    {/* 6. Detail Button */}
                    <div className="px-6 pb-6">
                      <a
                        href={`/${lang}/businesses/${stay.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/businesses/${stay.slug}`);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-terracotta-600 text-white text-sm font-bold hover:bg-sahyadri-800 transition-colors"
                      >
                        <span>{copy.viewDetails}</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="p-10 rounded-2xl bg-paper-50 border border-paper-200 text-center space-y-3">
              <p className="text-ink-700">{t.common.noResults}</p>
              <button
                type="button"
                onClick={() => {
                  setActiveSub('all');
                  setSelectedRegion('all');
                }}
                className="text-sm font-semibold text-sahyadri-800 underline cursor-pointer"
              >
                {t.common.resetFilters}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
