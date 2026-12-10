import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  Tent,
  Train,
  Utensils,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DestinationReelsSection } from '../components/DestinationReelsSection';
import { LocationMapCard } from '../components/LocationMapCard';
import { PhotoGallery } from '../components/PhotoGallery';
import { RecommendedPremiumStrip } from '../components/RecommendedPremiumStrip';
import { SectionWave } from '../components/SectionWaves';
import { ShareBar } from '../components/ShareBar';
import { BLOG_ARTICLES } from '../data/blogs';
import { DEMO_BUSINESSES, getReelsForDestination } from '../data/businesses';
import { DESTINATIONS } from '../data/destinations';
import { UI } from '../data/i18n';
import { KUMBH_SUBPATH } from '../data/kumbhMela2027';
import { CATEGORIES, REGIONS } from '../data/regionsAndCategories';
import type { Destination, DestinationLayoutType, Language } from '../types/content';
import {
  buildDestinationBusinessUrl,
  getRecommendedPremiumNearPlace,
  getTalukaDisplayLabel,
  resolveDestinationLocationContext,
} from '../utils/localBusinessPriority';

interface DestinationDetailPageProps {
  lang: Language;
  slug: string;
  onNavigate: (subpath: string) => void;
}

const EXTRA_LABELS = {
  mr: {
    timingsFeesHeading: 'भेटीची वेळ आणि प्रवेश माहिती',
    visitorTipsHeading: 'प्रवाशांसाठी व्यावहारिक टिप्स',
    kumbhSignificanceHeading: 'सिंहस्थ कुंभमेळ्यातील महत्त्व',
    quickPlan: 'प्रवास नियोजन सहाय्य',
    staysNearby: 'या विभागातील नमुना निवास पर्याय',
    travelNearby: 'स्थानिक प्रवास सेवा (नमुना)',
    platformNote:
      'भटकंती एक्सप्रेस ही स्वतंत्र माहिती वेबसाइट आहे; आम्ही स्वतः सहली किंवा बुकिंग चालवत नाही.',
    archetypeTag: {
      fort: 'सह्याद्री गड-किल्ला मार्गदर्शक',
      temple: 'मंदिर व सांस्कृतिक वारसा मार्गदर्शक',
      nature: 'निसर्ग व अभयारण्य मार्गदर्शक',
      coastal: 'कोकण किनारा व जलदुर्ग मार्गदर्शक',
    } as Record<DestinationLayoutType, string>,
  },
  hi: {
    timingsFeesHeading: 'समय और प्रवेश जानकारी',
    visitorTipsHeading: 'यात्रियों के लिए व्यावहारिक सुझाव',
    kumbhSignificanceHeading: 'सिंहस्थ कुंभ मेले के दौरान महत्व',
    quickPlan: 'यात्रा नियोजन सहायता',
    staysNearby: 'इस क्षेत्र में नमूना निवास विकल्प',
    travelNearby: 'स्थानीय यात्रा सेवाएँ (नमूना)',
    platformNote:
      'भटकंती एक्सप्रेस एक स्वतंत्र सूचना मंच है; हम स्वयं टूर या बुकिंग संचालित नहीं करते।',
    archetypeTag: {
      fort: 'सह्याद्रि किला एवं इतिहास गाइड',
      temple: 'मंदिर एवं सांस्कृतिक विरासत गाइड',
      nature: 'प्रकृति एवं वन्यजीव गाइड',
      coastal: 'कोंकण तट एवं जलदुर्ग गाइड',
    } as Record<DestinationLayoutType, string>,
  },
  en: {
    timingsFeesHeading: 'Timings & Entry Guidance',
    visitorTipsHeading: 'Practical Visitor Tips',
    kumbhSignificanceHeading: 'Significance During Simhastha Kumbh Mela',
    quickPlan: 'Independent Directory Links',
    staysNearby: 'Sample Stays in This Region',
    travelNearby: 'Sample Regional Travel Services',
    platformNote:
      'Bhatkanti Express is an independent travel information platform; we do not operate tours or take bookings.',
    archetypeTag: {
      fort: 'Sahyadri Fort & Heritage Guide',
      temple: 'Temple & Sacred Architecture Guide',
      nature: 'Nature & Sanctuary Field Guide',
      coastal: 'Konkan Coast & Sea-Fort Guide',
    } as Record<DestinationLayoutType, string>,
  },
};

export function DestinationDetailPage({ lang, slug, onNavigate }: DestinationDetailPageProps) {
  const t = UI[lang];
  const extra = EXTRA_LABELS[lang];
  const [showStickyNearby, setShowStickyNearby] = useState(false);

  // Show mobile-only sticky nearby Hotels & Travel bar after scrolling 30% of the page
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setShowStickyNearby(maxScroll > 200 && window.scrollY >= maxScroll * 0.3);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [slug]);

  const destination: Destination | undefined = DESTINATIONS.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600">404</p>
        <h1 className="font-editorial text-3xl font-bold text-ink-900">{t.common.noResults}</h1>
        <button
          type="button"
          onClick={() => onNavigate('/destinations')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-sahyadri-800 text-white text-sm font-medium cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.sections.viewAllDestinations}
        </button>
      </div>
    );
  }

  const region = REGIONS.find((r) => r.id === destination.region);
  const categoryObjs = destination.categories
    .map((cid) => CATEGORIES.find((c) => c.id === cid))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const nearby = destination.nearbySlugs
    .map((s) => DESTINATIONS.find((d) => d.slug === s))
    .filter((d): d is Destination => Boolean(d));

  const relatedBlogs = destination.relatedBlogSlugs
    .map((s) => BLOG_ARTICLES.find((b) => b.slug === s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const destinationReels = getReelsForDestination(destination.slug);

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.destinations, subpath: '/destinations' },
    ...(region ? [{ label: region.name[lang], subpath: `/region/${region.id}` }] : []),
    { label: destination.name[lang] },
  ];

  const locationCtx = resolveDestinationLocationContext(destination);
  const placeLabel =
    getTalukaDisplayLabel(locationCtx.talukaSlug, lang) || destination.district[lang];
  const staysUrl = buildDestinationBusinessUrl('/hotels-resorts', destination);
  const restaurantsUrl = buildDestinationBusinessUrl('/restaurants-cafes', destination);
  const travelUrl = buildDestinationBusinessUrl('/travel-services', destination);
  const adventureUrl = buildDestinationBusinessUrl('/adventure-experiences', destination);

  const recommendedPremiumNear = getRecommendedPremiumNearPlace(
    DEMO_BUSINESSES,
    {
      active: true,
      districtId: locationCtx.districtId,
      talukaSlug: locationCtx.talukaSlug,
      destinationSlug: destination.slug,
      nearbyDestinationSlugs: destination.nearbySlugs,
    },
    { limit: 3 },
  );

  const nearbyCtaCopy =
    lang === 'mr'
      ? {
          kicker: 'जवळील स्थानिक व्यवसाय',
          heading: `${placeLabel} जवळील हॉटेल्स, रेस्टॉरंट्स, ॲडव्हेंचर आणि प्रवास सेवा`,
          staysTitle: `${placeLabel} मधील हॉटेल्स व निवास`,
          staysSub: 'हॉटेल्स · रिसॉर्ट्स · होमस्टे',
          restTitle: `${placeLabel} मधील रेस्टॉरंट्स व कॅफे`,
          restSub: 'रेस्टॉरंट्स · कॅफे · ढाबे · फॅमिली डायनिंग',
          travelTitle: `${placeLabel} मधील कॅब व ट्रॅव्हल्स`,
          travelSub: 'लोकल टॅक्सी · टूर्स व ट्रॅव्हल्स',
          adventureTitle: `${placeLabel} मधील ॲडव्हेंचर व अनुभव`,
          adventureSub: 'कॅम्पिंग · ट्रेकिंग · वॉटर स्पोर्ट्स · ग्लाम्पिंग',
          stickyStays: `${placeLabel} हॉटेल्स`,
          stickyTravel: `${placeLabel} ट्रॅव्हल्स`,
          shareHeading: 'ही माहिती शेअर करा',
        }
      : lang === 'hi'
        ? {
            kicker: 'नजदीकी स्थानीय व्यवसाय',
            heading: `${placeLabel} के नजदीकी होटल, रेस्तरां, एडवेंचर और ट्रैवल सेवाएं`,
            staysTitle: `${placeLabel} के होटल व स्टे`,
            staysSub: 'होटल · रिसॉर्ट्स · होमस्टे',
            restTitle: `${placeLabel} के रेस्तरां व कैफ़े`,
            restSub: 'रेस्तरां · कैफ़े · ढाबे · फैमिली डाइनिंग',
            travelTitle: `${placeLabel} के कैब व ट्रैवल्स`,
            travelSub: 'लोकल टैक्सी · टूर्स व ट्रैवल्स',
            adventureTitle: `${placeLabel} के एडवेंचर व अनुभव`,
            adventureSub: 'कैंपिंग · ट्रेकिंग · वाटर स्पोर्ट्स · ग्लैंपिंग',
            stickyStays: `${placeLabel} होटल`,
            stickyTravel: `${placeLabel} ट्रैवल्स`,
            shareHeading: 'यह जानकारी शेयर करें',
          }
        : {
            kicker: 'Nearby Local Businesses',
            heading: `Hotels, Dining, Adventure & Travel Near ${placeLabel}`,
            staysTitle: `Hotels & Stays in ${placeLabel}`,
            staysSub: 'Hotels · Resorts · Homestays',
            restTitle: `Restaurants & Cafes Near ${placeLabel}`,
            restSub: 'Restaurants · Cafes · Dhabas · Family Dining',
            travelTitle: `Cabs & Travels in ${placeLabel}`,
            travelSub: 'Local Taxi · Tours & Cabs',
            adventureTitle: `Adventure & Experiences Near ${placeLabel}`,
            adventureSub: 'Camping · Trekking · Water Sports · Glamping',
            stickyStays: `${placeLabel} Hotels`,
            stickyTravel: `${placeLabel} Cabs`,
            shareHeading: 'Share This Destination Guide',
          };

  // Visual theme tokens tailored to each destination archetype
  const layout = destination.layoutType;
  const theme = {
    fort: {
      heroWave: 'ridge' as const,
      bandBg: 'bg-sahyadri-900 bg-topo-dark text-white',
      bandFill: 'fill-sahyadri-900',
      bandHeading: 'text-white',
      bandSubtext: 'text-white/80',
      bandKicker: 'text-ochre-400',
      bandCard: 'bg-white/6 border-white/12 text-white',
      bandDark: true,
      reelsBg: 'bg-paper-100',
      reelsFill: 'fill-paper-100',
      reelsTone: 'warm' as const,
    },
    temple: {
      heroWave: 'curve' as const,
      bandBg: 'bg-terracotta-700 text-white',
      bandFill: 'fill-terracotta-700',
      bandHeading: 'text-white',
      bandSubtext: 'text-white/85',
      bandKicker: 'text-ochre-400',
      bandCard: 'bg-white/10 border-white/18 text-white',
      bandDark: true,
      reelsBg: 'bg-paper-50',
      reelsFill: 'fill-paper-50',
      reelsTone: 'warm' as const,
    },
    nature: {
      heroWave: 'double' as const,
      bandBg: 'bg-sahyadri-50 bg-topo-light text-ink-900',
      bandFill: 'fill-sahyadri-50',
      bandHeading: 'text-sahyadri-950',
      bandSubtext: 'text-ink-700',
      bandKicker: 'text-terracotta-600',
      bandCard: 'bg-white border-paper-200 text-ink-900 shadow-xs',
      bandDark: false,
      reelsBg: 'bg-sahyadri-950 bg-topo-dark text-white',
      reelsFill: 'fill-sahyadri-950',
      reelsTone: 'dark' as const,
    },
    coastal: {
      heroWave: 'swell' as const,
      bandBg: 'bg-monsoon-950 bg-topo-dark text-white',
      bandFill: 'fill-monsoon-950',
      bandHeading: 'text-white',
      bandSubtext: 'text-white/80',
      bandKicker: 'text-ochre-400',
      bandCard: 'bg-white/6 border-white/14 text-white',
      bandDark: true,
      reelsBg: 'bg-paper-50',
      reelsFill: 'fill-paper-50',
      reelsTone: 'warm' as const,
    },
  }[layout];

  return (
    <article className="bg-white">
      {/* =====================================================================
          ADAPTIVE ARCHETYPE HERO
         ===================================================================== */}
      {layout === 'temple' ? (
        /* TEMPLE ARCHETYPE: Warm Sandstone Split Editorial Architectural Masthead */
        <section className="bg-paper-100 bg-topo-light pt-8 sm:pt-12 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="light" className="mb-6" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
                  {extra.archetypeTag[layout]} · {destination.district[lang]}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-bold text-ink-900 leading-[1.08] tracking-tight">
                  {destination.name[lang]}
                </h1>
                <p className="text-base sm:text-lg text-ink-700 leading-relaxed">
                  {destination.tagline[lang]}
                </p>

                {/* Unboxed metadata strip */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-ink-600 border-t border-paper-200">
                  <span className="inline-flex items-center gap-1.5 font-medium text-sahyadri-900">
                    <MapPin className="w-4 h-4 text-terracotta-600" aria-hidden="true" />
                    {destination.district[lang]}
                  </span>
                  {region && (
                    <a
                      href={`/${lang}/region/${region.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/region/${region.id}`);
                      }}
                      className="hover:text-terracotta-600 underline underline-offset-4 transition-colors"
                    >
                      {region.name[lang]}
                    </a>
                  )}
                  {destination.distanceFromNashikKm && (
                    <span className="tabular-nums font-medium text-ink-800">
                      {t.common.fromNashik}: ~{destination.distanceFromNashikKm} {t.common.km}
                    </span>
                  )}
                </div>

                {/* Category links */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold uppercase tracking-wider text-sahyadri-800">
                  {categoryObjs.map((cat) => (
                    <a
                      key={cat.id}
                      href={`/${lang}/category/${cat.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/category/${cat.id}`);
                      }}
                      className="hover:text-terracotta-600 transition-colors"
                    >
                      #{cat.name[lang]}
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <figure className="relative rounded-3xl overflow-hidden shadow-xl border border-paper-200">
                  <div className="aspect-[4/3] w-full bg-paper-200">
                    <img
                      src={destination.coverImage}
                      alt={destination.name[lang]}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="bg-white px-5 py-3 text-xs text-ink-600 border-t border-paper-200 flex items-center justify-between gap-3">
                    <span>{destination.galleryImages[0]?.caption[lang] || destination.tagline[lang]}</span>
                    <span className="text-terracotta-600 font-semibold shrink-0 tabular-nums">
                      {destination.coordinates.lat}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* FORT / NATURE / COASTAL ARCHETYPES: Full-Bleed Atmospheric Editorial Hero */
        <section
          className={`relative w-full min-h-[500px] sm:min-h-[560px] flex items-end overflow-hidden ${
            layout === 'coastal' ? 'bg-monsoon-950' : 'bg-sahyadri-950'
          }`}
        >
          <img
            src={destination.coverImage}
            alt={destination.name[lang]}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className={`absolute inset-0 ${
              layout === 'coastal'
                ? 'bg-gradient-to-t from-monsoon-950/92 via-monsoon-950/45 to-black/35'
                : layout === 'nature'
                  ? 'bg-gradient-to-t from-sahyadri-950/90 via-sahyadri-950/35 to-black/30'
                  : 'bg-gradient-to-t from-black/90 via-black/45 to-black/30'
            }`}
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pb-16">
            <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" className="mb-6" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ochre-400">
                  {extra.archetypeTag[layout]} · {destination.district[lang]}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.06] tracking-tight">
                  {destination.name[lang]}
                </h1>
                <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
                  {destination.tagline[lang]}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-white/85">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-ochre-400" aria-hidden="true" />
                    {destination.district[lang]}
                  </span>
                  {region && (
                    <a
                      href={`/${lang}/region/${region.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/region/${region.id}`);
                      }}
                      className="hover:text-ochre-400 underline underline-offset-4 transition-colors"
                    >
                      {region.name[lang]}
                    </a>
                  )}
                  {destination.distanceFromNashikKm && (
                    <span className="tabular-nums">
                      {t.common.fromNashik}: ~{destination.distanceFromNashikKm} {t.common.km}
                    </span>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col lg:items-end gap-3">
                <div className="flex flex-wrap lg:justify-end gap-x-4 gap-y-1.5 text-xs font-semibold uppercase tracking-wider text-ochre-400">
                  {categoryObjs.map((cat) => (
                    <a
                      key={cat.id}
                      href={`/${lang}/category/${cat.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/category/${cat.id}`);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      #{cat.name[lang]}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Organic Wave Transition from Hero into Main Editorial Canvas */}
      <SectionWave
        fillClass="fill-white"
        bgClass={
          layout === 'temple'
            ? 'bg-paper-100'
            : layout === 'coastal'
              ? 'bg-monsoon-950'
              : 'bg-sahyadri-950'
        }
        variant={theme.heroWave}
        className="-mt-1"
      />

      {/* =====================================================================
          SECTION 1: INTRODUCTION + LOCATION & MAP CARD
         ===================================================================== */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600 mb-2">
                01 · {t.destinationDetail.introduction}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink-900 leading-tight">
                {destination.name[lang]}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-ink-800 leading-[1.85]">
              {destination.introduction[lang]}
            </p>

            {/* Conditional History & Cultural Significance (only shown when relevant) */}
            {destination.historyAndSignificance && (
              <div className="pt-6 border-t border-paper-200 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sahyadri-800">
                  {t.destinationDetail.history}
                </p>
                <p className="text-base text-ink-700 leading-[1.85]">
                  {destination.historyAndSignificance[lang]}
                </p>
              </div>
            )}

            {/* Dedicated Section: Significance During Simhastha Kumbh Mela */}
            {destination.kumbhMelaSignificance && (
              <div className="pt-6 border-t border-paper-200 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
                  {extra.kumbhSignificanceHeading}
                </h3>
                <p className="text-base text-ink-700 leading-[1.85]">
                  {destination.kumbhMelaSignificance[lang]}
                </p>
              </div>
            )}

            {/* Quick Best Time & Timings Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-2xl bg-paper-50 border border-paper-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sahyadri-800">
                  <Calendar className="w-4 h-4 text-terracotta-600" aria-hidden="true" />
                  <span>{t.destinationDetail.bestTime}</span>
                </div>
                <p className="text-sm text-ink-700 leading-relaxed">{destination.bestTime[lang]}</p>
              </div>

              <div className="p-5 rounded-2xl bg-paper-50 border border-paper-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sahyadri-800">
                  <Clock className="w-4 h-4 text-terracotta-600" aria-hidden="true" />
                  <span>{extra.timingsFeesHeading}</span>
                </div>
                <p className="text-sm text-ink-700 leading-relaxed">
                  {destination.timingsAndFeesNote[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar Column: Nearby Businesses Focus -> Map -> Kumbh Guide -> Share Bar Last */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            {/* Primary Focus Card: Destination-Related Nearby Hotels & Travel Buttons */}
            <div className="p-5 sm:p-6 rounded-2xl bg-paper-50 border-2 border-sahyadri-800/20 shadow-sm space-y-4">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-600">
                  {nearbyCtaCopy.kicker}
                </p>
                <h3 className="font-editorial text-xl font-bold text-ink-900 leading-snug">
                  {nearbyCtaCopy.heading}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <a
                  href={`/${lang}${staysUrl}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(staysUrl);
                  }}
                  className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-terracotta-600 hover:bg-terracotta-700 text-white shadow-sm transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                      <BedDouble className="w-5 h-5 text-white" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-snug truncate">
                        {nearbyCtaCopy.staysTitle}
                      </span>
                      <span className="block text-[11px] text-white/85 truncate">
                        {nearbyCtaCopy.staysSub}
                      </span>
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/90 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                <a
                  href={`/${lang}${restaurantsUrl}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(restaurantsUrl);
                  }}
                  className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-white hover:bg-terracotta-50 text-ink-900 border border-terracotta-600/30 shadow-xs transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-terracotta-50 text-terracotta-700 flex items-center justify-center shrink-0">
                      <Utensils className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-snug truncate">
                        {nearbyCtaCopy.restTitle}
                      </span>
                      <span className="block text-[11px] text-ink-600 truncate">
                        {nearbyCtaCopy.restSub}
                      </span>
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-terracotta-600 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                <a
                  href={`/${lang}${travelUrl}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(travelUrl);
                  }}
                  className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-sahyadri-800 hover:bg-sahyadri-900 text-white shadow-sm transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                      <Car className="w-5 h-5 text-ochre-400" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-snug truncate">
                        {nearbyCtaCopy.travelTitle}
                      </span>
                      <span className="block text-[11px] text-white/85 truncate">
                        {nearbyCtaCopy.travelSub}
                      </span>
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-ochre-400 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                <a
                  href={`/${lang}${adventureUrl}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(adventureUrl);
                  }}
                  className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-white hover:bg-sahyadri-50 text-ink-900 border border-sahyadri-800/30 shadow-xs transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-sahyadri-50 text-sahyadri-800 flex items-center justify-center shrink-0">
                      <Tent className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-snug truncate">
                        {nearbyCtaCopy.adventureTitle}
                      </span>
                      <span className="block text-[11px] text-ink-600 truncate">
                        {nearbyCtaCopy.adventureSub}
                      </span>
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-sahyadri-800 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>

              <p className="text-[11px] text-ink-500 leading-relaxed">{extra.platformNote}</p>
            </div>

            <LocationMapCard
              lang={lang}
              placeName={destination.name[lang]}
              district={destination.district[lang]}
              regionName={region ? region.name[lang] : ''}
              locationNote={destination.locationNote[lang]}
              coordinates={destination.coordinates}
            />

            {destination.region === 'north-maharashtra' && (
              <a
                href={`/${lang}${KUMBH_SUBPATH}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(KUMBH_SUBPATH);
                }}
                className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-sahyadri-950 text-white hover:bg-sahyadri-900 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-ochre-400">
                    {lang === 'mr'
                      ? 'अधिकृत मार्गदर्शिका'
                      : lang === 'hi'
                        ? 'आधिकारिक गाइड'
                        : 'Official Guide'}
                  </p>
                  <p className="text-xs sm:text-sm font-bold leading-snug">
                    {lang === 'mr'
                      ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभमेळा २०२७'
                      : lang === 'hi'
                        ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला २०२७'
                        : 'Nashik–Trimbakeshwar Simhastha Kumbh 2027'}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-ochre-400 shrink-0" aria-hidden="true" />
              </a>
            )}

            {/* Share Bar placed last in sidebar */}
            <div className="p-5 rounded-2xl bg-white border border-paper-200 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
                {nearbyCtaCopy.shareHeading}
              </p>
              <ShareBar
                lang={lang}
                title={destination.name[lang]}
                path={`/${lang}/destinations/${destination.slug}`}
              />
            </div>
          </aside>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: ARCHETYPE COLOR BAND — ATTRACTIONS & VISITOR TIPS
         ===================================================================== */}
      <SectionWave fillClass={theme.bandFill} bgClass="bg-white" variant="double" />
      <section className={`${theme.bandBg} py-12 sm:py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Main Attractions & Things to Explore */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className={`text-xs font-semibold uppercase tracking-[0.2em] mb-2 ${theme.bandKicker}`}>
                  02 · {t.destinationDetail.attractions}
                </p>
                <h2 className={`font-editorial text-3xl sm:text-4xl font-bold ${theme.bandHeading}`}>
                  {t.destinationDetail.attractions}
                </h2>
              </div>
              <Sparkles
                className={`w-6 h-6 shrink-0 ${theme.bandDark ? 'text-ochre-400' : 'text-terracotta-600'}`}
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {destination.attractionsAndArchitecture.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border transition-all card-hover-lift ${theme.bandCard}`}
                >
                  <p
                    className={`font-editorial text-2xl font-bold tabular-nums mb-3 ${
                      theme.bandDark ? 'text-ochre-400' : 'text-terracotta-600'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <p className={`text-sm sm:text-[15px] leading-relaxed ${theme.bandSubtext}`}>
                    {item[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Visitor Info + Practical Visitor Tips */}
          <div
            className={`pt-10 border-t grid grid-cols-1 lg:grid-cols-12 gap-8 ${
              theme.bandDark ? 'border-white/15' : 'border-sahyadri-800/15'
            }`}
          >
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <Info
                  className={`w-5 h-5 ${theme.bandDark ? 'text-ochre-400' : 'text-terracotta-600'}`}
                  aria-hidden="true"
                />
                <h3 className={`font-editorial text-2xl font-bold ${theme.bandHeading}`}>
                  {t.destinationDetail.visitorInfo}
                </h3>
              </div>
              <p className={`text-sm sm:text-base leading-relaxed ${theme.bandSubtext}`}>
                {destination.visitorInfo[lang]}
              </p>
              <p
                className={`text-xs leading-relaxed pt-3 border-t ${
                  theme.bandDark
                    ? 'border-white/15 text-white/65'
                    : 'border-paper-200 text-ink-600'
                }`}
              >
                {t.destinationDetail.accuracyNote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <h3 className={`font-editorial text-xl font-bold mb-4 ${theme.bandHeading}`}>
                {extra.visitorTipsHeading}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {destination.visitorTips.map((tip, idx) => (
                  <li
                    key={idx}
                    className={`p-4 rounded-xl border flex items-start gap-3 ${theme.bandCard}`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        theme.bandDark ? 'text-ochre-400' : 'text-sahyadri-700'
                      }`}
                      aria-hidden="true"
                    />
                    <span className={`text-sm leading-relaxed ${theme.bandSubtext}`}>
                      {tip[lang]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <SectionWave fillClass={theme.bandFill} bgClass="bg-white" variant="swell" flipY />

      {/* =====================================================================
          SECTION 3: PHOTO GALLERY WITH LIGHTBOX & SWIPE
         ===================================================================== */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PhotoGallery
            photos={destination.galleryImages}
            lang={lang}
            subjectName={destination.name[lang]}
          />
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: HOW TO REACH & VERIFIED DISTANCE ROUTES
         ===================================================================== */}
      <section className="py-12 sm:py-16 bg-paper-50 border-y border-paper-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600 mb-2">
              03 · {t.destinationDetail.howToReach}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-ink-900">
              {t.destinationDetail.howToReach}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-white border border-paper-200 shadow-xs space-y-2.5 card-hover-lift">
              <div className="w-10 h-10 rounded-xl bg-sahyadri-100 text-sahyadri-800 flex items-center justify-center">
                <Car className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-ink-900">
                {t.destinationDetail.byRoad}
              </h3>
              <p className="text-sm text-ink-700 leading-relaxed">{destination.howToReach.road[lang]}</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-paper-200 shadow-xs space-y-2.5 card-hover-lift">
              <div className="w-10 h-10 rounded-xl bg-sahyadri-100 text-sahyadri-800 flex items-center justify-center">
                <Train className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-ink-900">
                {t.destinationDetail.byRail}
              </h3>
              <p className="text-sm text-ink-700 leading-relaxed">{destination.howToReach.rail[lang]}</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-paper-200 shadow-xs space-y-2.5 card-hover-lift">
              <div className="w-10 h-10 rounded-xl bg-sahyadri-100 text-sahyadri-800 flex items-center justify-center">
                <Plane className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-ink-900">
                {t.destinationDetail.byAir}
              </h3>
              <p className="text-sm text-ink-700 leading-relaxed">{destination.howToReach.air[lang]}</p>
            </div>
          </div>

          {/* Verified Distance Table */}
          <div className="rounded-2xl bg-white border border-paper-200 overflow-hidden shadow-xs">
            <div className="px-6 py-4 bg-sahyadri-900 text-white flex items-center justify-between gap-4">
              <h3 className="font-editorial text-lg font-bold">
                {t.destinationDetail.distancesAndRoutes}
              </h3>
              <Compass className="w-4 h-4 text-ochre-400 shrink-0" aria-hidden="true" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-paper-50 border-b border-paper-200 text-xs uppercase tracking-wider text-ink-600">
                    <th className="py-3.5 px-6 font-semibold">{t.destinationDetail.origin}</th>
                    <th className="py-3.5 px-6 font-semibold">{t.destinationDetail.approxDistance}</th>
                    <th className="py-3.5 px-6 font-semibold">{t.destinationDetail.route}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-paper-200">
                  {destination.distances.map((row, idx) => (
                    <tr key={idx} className="hover:bg-paper-50/70 transition-colors">
                      <td className="py-4 px-6 font-semibold text-ink-900 whitespace-nowrap">
                        {row.from[lang]}
                      </td>
                      <td className="py-4 px-6 font-semibold text-sahyadri-800 tabular-nums whitespace-nowrap">
                        {row.distanceKm} {t.common.km}
                      </td>
                      <td className="py-4 px-6 text-ink-700">{row.routeSummary[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: INTEGRATED INSTAGRAM REELS FOR THIS DESTINATION
         ===================================================================== */}
      {destinationReels.length > 0 && (
        <>
          <SectionWave fillClass={theme.reelsFill} bgClass="bg-paper-50" variant="curve" />
          <section className={`${theme.reelsBg} py-12 sm:py-16`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <DestinationReelsSection
                reels={destinationReels}
                lang={lang}
                destinationName={destination.name[lang]}
                tone={theme.reelsTone}
              />
            </div>
          </section>
          <SectionWave fillClass={theme.reelsFill} bgClass="bg-white" variant="swell" flipY />
        </>
      )}

      {/* =====================================================================
          SECTION 6: NEARBY PLACES & RELATED TRAVEL ARTICLES
         ===================================================================== */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {recommendedPremiumNear.length > 0 && (
            <RecommendedPremiumStrip
              lang={lang}
              placeLabel={placeLabel}
              businesses={recommendedPremiumNear}
              onNavigate={onNavigate}
            />
          )}

          {nearby.length > 0 && (
            <div>
              <div className="flex items-end justify-between gap-4 mb-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600 mb-2">
                    {t.destinationDetail.nearbyPlaces}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                    {t.destinationDetail.nearbyPlaces}
                  </h2>
                </div>
                <a
                  href={`/${lang}/destinations`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/destinations');
                  }}
                  className="text-sm font-semibold text-sahyadri-800 hover:text-terracotta-600 transition-colors"
                >
                  {t.sections.viewAllDestinations}
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {nearby.map((place) => (
                  <a
                    key={place.slug}
                    href={`/${lang}/destinations/${place.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/destinations/${place.slug}`);
                    }}
                    className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs card-hover-lift block"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-paper-200">
                      <img
                        src={place.coverImage}
                        alt={place.name[lang]}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta-600">
                        {place.district[lang]}
                        {place.distanceFromNashikKm
                          ? ` · ~${place.distanceFromNashikKm} ${t.common.km}`
                          : ''}
                      </p>
                      <h3 className="font-editorial text-xl font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors">
                        {place.name[lang]}
                      </h3>
                      <p className="text-sm text-ink-600 line-clamp-2">{place.tagline[lang]}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {relatedBlogs.length > 0 && (
            <div className="pt-10 border-t border-paper-200">
              <div className="flex items-end justify-between gap-4 mb-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600 mb-2">
                    {t.sections.blogsKicker}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                    {t.destinationDetail.relatedArticles}
                  </h2>
                </div>
                <a
                  href={`/${lang}/blog`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/blog');
                  }}
                  className="text-sm font-semibold text-sahyadri-800 hover:text-terracotta-600 transition-colors"
                >
                  {t.sections.viewAllBlogs}
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedBlogs.map((blog) => (
                  <a
                    key={blog.slug}
                    href={`/${lang}/blog/${blog.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${blog.slug}`);
                    }}
                    className="group grid grid-cols-1 sm:grid-cols-12 rounded-2xl overflow-hidden border border-paper-200 bg-paper-50 hover:bg-white shadow-xs card-hover-lift transition-colors"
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
                    <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-sahyadri-800 tabular-nums">
                          {blog.publishedDate} · {blog.readTimeMinutes} {t.common.minRead}
                        </p>
                        <h3 className="font-editorial text-xl font-bold text-ink-900 group-hover:text-terracotta-600 transition-colors leading-snug">
                          {blog.title[lang]}
                        </h3>
                        <p className="text-sm text-ink-600 line-clamp-2">{blog.deck[lang]}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sahyadri-800 group-hover:text-terracotta-600">
                        {t.common.readArticle}
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Editorial Integrity Footer Note */}
          <div className="p-5 rounded-2xl bg-paper-50 border border-paper-200 flex items-start gap-3 text-xs text-ink-600">
            <ShieldCheck className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              {t.destinationDetail.accuracyNote} {extra.platformNote}
            </p>
          </div>
        </div>
      </section>

      {/* MOBILE-ONLY STICKY BOTTOM NEARBY BUSINESS BAR (Appears after 30% scroll) */}
      {showStickyNearby && (
        <div className="lg:hidden fixed bottom-[68px] inset-x-0 z-40 px-3 sm:px-4 pointer-events-none">
          <div className="pointer-events-auto max-w-md mx-auto rounded-2xl bg-white/95 backdrop-blur-md border border-paper-200 shadow-[0_12px_32px_rgba(16,56,43,0.18)] p-2.5 flex items-center gap-2.5">
            <a
              href={`/${lang}${staysUrl}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(staysUrl);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs sm:text-sm font-bold transition-colors min-w-0"
            >
              <BedDouble className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{nearbyCtaCopy.stickyStays}</span>
            </a>

            <a
              href={`/${lang}${travelUrl}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(travelUrl);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl bg-sahyadri-800 hover:bg-sahyadri-900 text-white text-xs sm:text-sm font-bold transition-colors min-w-0"
            >
              <Car className="w-4 h-4 shrink-0 text-ochre-400" aria-hidden="true" />
              <span className="truncate">{nearbyCtaCopy.stickyTravel}</span>
            </a>
          </div>
        </div>
      )}
    </article>
  );
}
