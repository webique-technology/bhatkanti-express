import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BedDouble,
  Car,
  CheckCircle2,
  Clock,
  Crown,
  Eye,
  Facebook,
  Gift,
  Instagram,
  Layers,
  Luggage,
  MapPin,
  MessageSquare,
  Phone,
  Play,
  Send,
  Users,
  Utensils,
  Wind,
  Youtube,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BusinessQrCard } from '../components/BusinessQrCard';
import { LeadEnquiryForm } from '../components/LeadEnquiryForm';
import { PhotoGallery } from '../components/PhotoGallery';
import { ShareBar } from '../components/ShareBar';
import {
  INSTAGRAM_REELS,
  SUBSCRIPTION_TIER_LABELS,
  getBusinessDiscountPercent,
  getDiscountScopeLabel,
} from '../data/businesses';
import { UI } from '../data/i18n';
import type { BusinessListing, Language } from '../types/content';
import { trackQrListingVisit, trackWhatsAppClick } from '../utils/analytics';
import {
  buildDirectConnectLinks,
  recordDirectConnectClick,
  subscribeBusinessEnquiryStats,
} from '../utils/enquiries';
import { buildBusinessProfilePath } from '../utils/router';
import { buildBusinessSharePayload } from '../utils/shareMeta';
import { recordAndSubscribeBusinessVisits } from '../utils/visitors';

interface BusinessDetailPageProps {
  lang: Language;
  business: BusinessListing;
  onNavigate: (subpath: string) => void;
  isModalPreview?: boolean;
}

const COPY = {
  mr: {
    overviewTitle: 'संपूर्ण माहिती',
    roomsTitle: 'उपलब्ध खोल्यांचे प्रकार व तपशील',
    vehiclesTitle: 'उपलब्ध वाहने व आसन क्षमता',
    diningTitle: 'मुख्य महाराष्ट्रीयन पदार्थ',
    selectRoomBtn: 'खोली निवडा',
    selectVehicleBtn: 'वाहन निवडा',
    selectedBtn: 'निवडले',
    guestsLabel: 'व्यक्ती',
    bestForLabel: 'उपयुक्त मार्ग',
    essentialsTitle: 'सुविधा व महत्त्वाची माहिती',
    checkInOutLabel: 'चेक-इन / चेक-आउट',
    amenitiesLabel: 'सुविधा',
    pickupHubsLabel: 'पिकअप ठिकाणे',
    tollNoteLabel: 'टोल व चालक भत्ता',
    hoursLabel: 'वेळ',
    policyLabel: 'नियम',
    reelKicker: 'इंस्टाग्राम रील',
    reelTitle: 'या परिसरातील खास रील पहा',
    watchReel: 'इंस्टाग्रामवर पहा',
    connectTitleBasic: 'संपर्क आणि शेअर करा',
    connectTitleStandard: 'थेट संपर्क आणि शेअर करा',
    connectTitlePremium: 'सोशल मीडिया संपर्क व शेअर करा',
    visitedLabel: 'लोकांनी भेट दिली',
    enquiriesLabel: 'चौकश्या पाठवल्या',
    contactNowLabel: 'थेट कॉल करा',
    whatsappLabel: 'व्हॉट्सॲप',
    discountOfferLine: (pct: number, scope: string) =>
      `भटकंती एक्सप्रेसद्वारे संपर्कावर ${scope} ${pct}% ऐच्छिक सूट (व्यवसाय पुष्टीनुसार लागू).`,
  },
  hi: {
    overviewTitle: 'संपूर्ण विवरण',
    roomsTitle: 'उपलब्ध कमरों के प्रकार एवं विवरण',
    vehiclesTitle: 'उपलब्ध वाहन और सीटिंग क्षमता',
    diningTitle: 'मुख्य महाराष्ट्रीयन व्यंजन',
    selectRoomBtn: 'कमरा चुनें',
    selectVehicleBtn: 'वाहन चुनें',
    selectedBtn: 'चयनित',
    guestsLabel: 'मेहमान',
    bestForLabel: 'उपयुक्त मार्ग',
    essentialsTitle: 'सुविधाएँ एवं महत्वपूर्ण जानकारी',
    checkInOutLabel: 'चेक-इन / चेक-आउट',
    amenitiesLabel: 'सुविधाएँ',
    pickupHubsLabel: 'पिकअप केंद्र',
    tollNoteLabel: 'टोल व ड्राइवर भत्ता',
    hoursLabel: 'समय',
    policyLabel: 'नीतियाँ',
    reelKicker: 'इंस्टाग्राम रील',
    reelTitle: 'इस स्थान की झलक रील में देखें',
    watchReel: 'इंस्टाग्राम पर देखें',
    connectTitleBasic: 'संपर्क एवं शेयर करें',
    connectTitleStandard: 'सीधा संपर्क एवं शेयर करें',
    connectTitlePremium: 'सोशल मीडिया संपर्क एवं शेयर करें',
    visitedLabel: 'लोगों ने विज़िट किया',
    enquiriesLabel: 'पूछताछ भेजी गई',
    contactNowLabel: 'सीधे कॉल करें',
    whatsappLabel: 'व्हाट्सऐप',
    discountOfferLine: (pct: number, scope: string) =>
      `भटकंती एक्सप्रेस के माध्यम से संपर्क पर ${scope} ${pct}% वैकल्पिक छूट (व्यवसाय पुष्टि के अधीन)।`,
  },
  en: {
    overviewTitle: 'Complete Details',
    roomsTitle: 'Available Room Types & Details',
    vehiclesTitle: 'Available Vehicles & Seating',
    diningTitle: 'Signature Dining Specialties',
    selectRoomBtn: 'Select Room',
    selectVehicleBtn: 'Select Vehicle',
    selectedBtn: 'Selected',
    guestsLabel: 'Guests',
    bestForLabel: 'Best Suited For',
    essentialsTitle: 'Amenities & Key Information',
    checkInOutLabel: 'Check-in / Check-out',
    amenitiesLabel: 'Amenities',
    pickupHubsLabel: 'Pickup Hubs',
    tollNoteLabel: 'Toll & Driver Allowance',
    hoursLabel: 'Operating Hours',
    policyLabel: 'Policies',
    reelKicker: 'Instagram Reel',
    reelTitle: 'Featured Reel Showcase',
    watchReel: 'Watch on Instagram',
    connectTitleBasic: 'Contact & Share',
    connectTitleStandard: 'Direct Connect & Share',
    connectTitlePremium: 'Social Media Connect & Share',
    visitedLabel: 'People Visited',
    enquiriesLabel: 'Enquiries Sent',
    contactNowLabel: 'Call Now',
    whatsappLabel: 'WhatsApp',
    discountOfferLine: (pct: number, scope: string) =>
      `Optional ${pct}% discount on ${scope} via Bhatkanti Express (subject to business confirmation).`,
  },
};

export function BusinessDetailPage({
  lang,
  business,
  onNavigate,
  isModalPreview = false,
}: BusinessDetailPageProps) {
  const t = UI[lang];
  const dt = t.directory;
  const C = COPY[lang];

  const [selectedRoom, setSelectedRoom] = useState<string>('');
  const [selectedVehicle, setSelectedVehicle] = useState<string>('');
  const [showStickyContact, setShowStickyContact] = useState(false);

  // Track QR-code UTM landings cleanly in Google Analytics
  useEffect(() => {
    trackQrListingVisit(business.slug, business.name[lang], lang);
  }, [business.slug, business.name, lang]);

  // Show sticky bottom Call & WhatsApp bar on mobile after scrolling 30% of the page
  useEffect(() => {
    if (isModalPreview || typeof window === 'undefined') {
      setShowStickyContact(false);
      return;
    }
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setShowStickyContact(maxScroll > 200 && window.scrollY >= maxScroll * 0.3);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isModalPreview, business.slug]);

  const [liveVisitCount, setLiveVisitCount] = useState<number | null>(null);
  const [liveLeadCount, setLiveLeadCount] = useState<number | null>(null);
  const [animatedVisitCount, setAnimatedVisitCount] = useState<number>(0);
  const displayedVisitsRef = useRef<number>(0);

  useEffect(() => {
    setSelectedRoom('');
    setSelectedVehicle('');
    setLiveVisitCount(null);
    setLiveLeadCount(null);
    setAnimatedVisitCount(0);
    displayedVisitsRef.current = 0;

    const unsubVisits = recordAndSubscribeBusinessVisits(business.slug, (snapshot) => {
      if (snapshot.views !== null) {
        setLiveVisitCount(snapshot.views);
      }
    });

    const unsubLeads = subscribeBusinessEnquiryStats(business.slug, (stats) => {
      setLiveLeadCount(stats.totalLeads);
    });

    return () => {
      unsubVisits();
      unsubLeads();
    };
  }, [business.slug]);

  useEffect(() => {
    if (liveVisitCount === null) return;
    const target = liveVisitCount;
    const startVal = displayedVisitsRef.current;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || startVal === target) {
      displayedVisitsRef.current = target;
      setAnimatedVisitCount(target);
      return;
    }

    let rafId = 0;
    const durationMs = startVal === 0 ? 900 : 500;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(startVal + (target - startVal) * eased);
      displayedVisitsRef.current = nextVal;
      setAnimatedVisitCount(nextVal);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [liveVisitCount]);

  const currentPath = buildBusinessProfilePath(lang, business.slug);
  const sharePath = `/${business.slug}`;
  const isRestaurant = business.subCategory === 'restaurant';
  const isStay = business.domain === 'stay';
  const isTravel = business.domain === 'travel';

  // Owner's chosen subscription package strictly governs which profile features are shown:
  // basic -> Basic features | standard -> Medium features | premium -> Advanced features
  const planTier = business.planTier;
  const hasMedium = planTier === 'standard' || planTier === 'premium';
  const hasAdvanced = planTier === 'premium';
  const planLabel = SUBSCRIPTION_TIER_LABELS[planTier][lang];
  const discountPercent = getBusinessDiscountPercent(business);
  const discountScope = getDiscountScopeLabel(business, lang);
  const directLinks = buildDirectConnectLinks(business, lang);
  const sharePayload = buildBusinessSharePayload(business, lang);

  const PlanIcon = planTier === 'premium' ? Crown : planTier === 'standard' ? Award : Layers;

  const parentSubpath = isStay ? '/hotels-resorts' : '/travel-services';
  const parentLabel = isStay
    ? lang === 'mr'
      ? 'हॉटेल्स'
      : lang === 'hi'
        ? 'होटल्स'
        : 'Hotels'
    : lang === 'mr'
      ? 'टूर्स आणि ट्रॅव्हल्स'
      : lang === 'hi'
        ? 'टूर्स और ट्रैवल्स'
        : 'Tours & Travels';

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: parentLabel, subpath: parentSubpath },
    { label: business.name[lang] },
  ];

  // Select 1 relevant Instagram Reel for Premium profiles
  const featuredReel =
    INSTAGRAM_REELS.find((r) =>
      business.region === 'konkan'
        ? r.destinationSlug.includes('tarkarli')
        : r.destinationSlug.includes('trimbak') || r.destinationSlug.includes('panchavati'),
    ) || INSTAGRAM_REELS[0];

  const scrollToEnquiry = () => {
    const el = document.getElementById('business-enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="bg-white">
      {/* =====================================================================
          1. FULL-BLEED HERO IMAGE WITH TITLE, TWO-LINE DESCRIPTION & PACKAGE LABEL
      ====================================================================== */}
      <section className="relative w-full min-h-[420px] sm:min-h-[500px] lg:min-h-[540px] flex items-end bg-sahyadri-950 overflow-hidden">
        <img
          src={business.coverImage}
          alt={business.name[lang]}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/25" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pb-14 space-y-5 text-white">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />

          <div className="max-w-4xl space-y-4">
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              {/* Dedicated Business Logo Space */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl bg-white/95 border-2 border-white/60 shadow-xl overflow-hidden flex items-center justify-center shrink-0">
                {business.logo ? (
                  <img
                    src={business.logo}
                    alt={`${business.name[lang]} logo`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-1.5"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-paper-50 text-sahyadri-900 select-none px-1 text-center">
                    <span className="font-editorial text-xl sm:text-2xl font-bold leading-none tracking-tight">
                      {business.name.en
                        .replace(/\(.*?\)/g, '')
                        .trim()
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')
                        .toUpperCase()}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink-500 mt-1">
                      LOGO
                    </span>
                  </div>
                )}
              </div>

              <div className="min-w-0 space-y-2">
                {/* Chosen Package Label (No Tabs / No Switcher) */}
                <p
                  className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] ${
                    planTier === 'premium'
                      ? 'text-ochre-400'
                      : planTier === 'standard'
                        ? 'text-sahyadri-100'
                        : 'text-white/80'
                  }`}
                >
                  <PlanIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{planLabel}</span>
                </p>

                <h1 className="font-editorial text-2xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight drop-shadow-sm">
                  {business.name[lang]}
                </h1>
              </div>
            </div>

            {/* Two-Line Description Overlaid on Full Image */}
            <p className="text-base sm:text-lg text-white/90 leading-relaxed line-clamp-2 max-w-2xl">
              {business.shortSummary[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm">
              <p className="font-semibold text-ochre-400 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{business.location[lang]}</span>
              </p>

              <span aria-hidden="true" className="text-white/40 hidden sm:inline">
                ·
              </span>

              <p className="inline-flex items-center gap-1.5 font-bold text-white tabular-nums" aria-live="polite">
                <Eye className="w-4 h-4 text-ochre-400 shrink-0" aria-hidden="true" />
                <span>{liveVisitCount === null ? '--' : animatedVisitCount.toLocaleString('en-IN')}</span>
                <span className="font-medium text-white/85">{C.visitedLabel}</span>
              </p>

              <span aria-hidden="true" className="text-white/40 hidden sm:inline">
                ·
              </span>

              <p className="inline-flex items-center gap-1.5 font-bold text-white tabular-nums" aria-live="polite">
                <Send className="w-3.5 h-3.5 text-ochre-400 shrink-0" aria-hidden="true" />
                <span>{liveLeadCount === null ? '--' : liveLeadCount.toLocaleString('en-IN')}</span>
                <span className="font-medium text-white/85">{C.enquiriesLabel}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. MIDDLE OF PAGE: TIER-BASED DETAILS (LEFT) + STICKY SIDEBAR FORM (RIGHT)
      ====================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT MAIN COLUMN — FEATURES RENDERED BY OWNER'S CHOSEN PACKAGE */}
          <div className="lg:col-span-8 space-y-10">
            {/* Full Overview & Services (All Packages: Basic, Standard, Premium) */}
            <section className="space-y-5">
              <div className="pb-4 border-b border-paper-200">
                <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900">
                  {C.overviewTitle}
                </h2>
              </div>

              <p className="text-base text-ink-700 leading-[1.85]">{business.description[lang]}</p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {business.services.map((svc, i) => (
                  <li
                    key={i}
                    className="p-3.5 rounded-xl bg-paper-50 border border-paper-200 flex items-start gap-2.5 text-sm text-ink-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{svc[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* HOTEL / RESORT / HOMESTAY ROOM DETAILS
                - Basic: Hidden
                - Standard (Medium): Compact Summary Table with Quick Select
                - Premium (Advanced): Full Interactive Room Showcase Cards */}
            {hasMedium && isStay && !isRestaurant && business.roomTypes && business.roomTypes.length > 0 && (
              <section className="space-y-5 pt-8 border-t border-paper-200">
                <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                  <BedDouble className="w-6 h-6 text-terracotta-600" />
                  <span>{C.roomsTitle}</span>
                </h2>

                {hasAdvanced ? (
                  <div className="space-y-4">
                    {business.roomTypes.map((room) => {
                      const isPicked = selectedRoom === room.name[lang];
                      return (
                        <div
                          key={room.id}
                          className={`rounded-2xl border overflow-hidden transition-all ${
                            isPicked
                              ? 'border-terracotta-600 bg-terracotta-50/40 shadow-sm'
                              : 'border-paper-200 bg-white hover:border-sahyadri-800/40'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row">
                            {room.image && (
                              <div className="sm:w-52 md:w-56 shrink-0 aspect-[16/10] sm:aspect-auto bg-paper-100 overflow-hidden">
                                <img
                                  src={room.image}
                                  alt={room.name[lang]}
                                  loading="lazy"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}

                            <div className="flex-1 p-5 sm:p-6 space-y-4">
                              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                <div>
                                  <h3 className="text-xl font-editorial font-bold text-ink-900">
                                    {room.name[lang]}
                                  </h3>
                                  <p className="text-xs sm:text-sm text-ink-600">
                                    {room.bedType[lang]} · {room.viewOrSize[lang]}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedRoom(room.name[lang]);
                                    scrollToEnquiry();
                                  }}
                                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                                    isPicked
                                      ? 'bg-sahyadri-800 text-white'
                                      : 'bg-terracotta-600 text-white hover:bg-terracotta-700'
                                  }`}
                                >
                                  {isPicked ? C.selectedBtn : C.selectRoomBtn}
                                </button>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-paper-50 rounded-xl p-3.5 border border-paper-200">
                                <div className="flex items-center gap-2 text-ink-800 font-medium">
                                  <Users className="w-4 h-4 text-sahyadri-800 shrink-0" />
                                  <span>{room.maxGuests[lang]}</span>
                                </div>
                                <div className="flex items-center gap-2 text-ink-800 font-medium">
                                  <Wind className="w-4 h-4 text-sahyadri-800 shrink-0" />
                                  <span>{room.acType[lang]}</span>
                                </div>
                                <div className="flex items-center gap-2 text-ink-800 font-medium">
                                  <Utensils className="w-4 h-4 text-terracotta-600 shrink-0" />
                                  <span>{room.mealPlan[lang]}</span>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink-700">
                                {room.amenities.map((am, idx) => (
                                  <span key={idx} className="inline-flex items-center gap-1.5">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-sahyadri-800" />
                                    <span>{am[lang]}</span>
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-paper-200">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-paper-50 border-b border-paper-200 text-ink-700">
                        <tr>
                          <th className="px-4 py-3 font-semibold">{C.roomsTitle}</th>
                          <th className="px-4 py-3 font-semibold">{C.guestsLabel}</th>
                          <th className="px-4 py-3 font-semibold">AC / Bed</th>
                          <th className="px-4 py-3 font-semibold text-right" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-paper-200 bg-white">
                        {business.roomTypes.map((room) => (
                          <tr key={room.id} className="hover:bg-paper-50/70">
                            <td className="px-4 py-3.5 font-semibold text-ink-900">
                              <div className="flex items-center gap-3">
                                {room.image && (
                                  <img
                                    src={room.image}
                                    alt={room.name[lang]}
                                    loading="lazy"
                                    className="w-16 h-12 rounded-lg object-cover shrink-0 bg-paper-100"
                                  />
                                )}
                                <span>{room.name[lang]}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3.5 text-ink-700">{room.maxGuests[lang]}</td>
                            <td className="px-4 py-3.5 text-ink-700">
                              {room.acType[lang]} · {room.bedType[lang]}
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedRoom(room.name[lang]);
                                  scrollToEnquiry();
                                }}
                                className="text-xs font-bold text-terracotta-700 hover:underline cursor-pointer"
                              >
                                {C.selectRoomBtn}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* TOURS & TRAVELS AVAILABLE VEHICLES
                - Basic: Hidden
                - Standard (Medium): Compact Vehicle Table with Quick Select
                - Premium (Advanced): Full Interactive Fleet Showcase Cards */}
            {hasMedium && isTravel && business.availableVehicles && business.availableVehicles.length > 0 && (
              <section className="space-y-5 pt-8 border-t border-paper-200">
                <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                  <Car className="w-6 h-6 text-sahyadri-800" />
                  <span>{C.vehiclesTitle}</span>
                </h2>

                {hasAdvanced ? (
                  <div className="space-y-4">
                    {business.availableVehicles.map((vehicle) => {
                      const isPicked = selectedVehicle === vehicle.name[lang];
                      return (
                        <div
                          key={vehicle.id}
                          className={`rounded-2xl border overflow-hidden transition-all ${
                            isPicked
                              ? 'border-sahyadri-800 bg-sahyadri-50/50 shadow-sm'
                              : 'border-paper-200 bg-white hover:border-sahyadri-800/40'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row">
                            {vehicle.image && (
                              <div className="sm:w-52 md:w-56 shrink-0 aspect-[16/10] sm:aspect-auto bg-paper-100 overflow-hidden">
                                <img
                                  src={vehicle.image}
                                  alt={vehicle.name[lang]}
                                  loading="lazy"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}

                            <div className="flex-1 p-5 sm:p-6 space-y-4">
                              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                <div>
                                  <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta-600">
                                    {vehicle.category[lang]}
                                  </p>
                                  <h3 className="text-xl font-editorial font-bold text-ink-900">
                                    {vehicle.name[lang]}
                                  </h3>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedVehicle(vehicle.name[lang]);
                                    scrollToEnquiry();
                                  }}
                                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                                    isPicked
                                      ? 'bg-terracotta-600 text-white'
                                      : 'bg-sahyadri-800 text-white hover:bg-sahyadri-900'
                                  }`}
                                >
                                  {isPicked ? C.selectedBtn : C.selectVehicleBtn}
                                </button>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-paper-50 rounded-xl p-3.5 border border-paper-200">
                                <div className="flex items-center gap-2 text-ink-800 font-medium">
                                  <Users className="w-4 h-4 text-sahyadri-800 shrink-0" />
                                  <span>{vehicle.seating[lang]}</span>
                                </div>
                                <div className="flex items-center gap-2 text-ink-800 font-medium">
                                  <Wind className="w-4 h-4 text-sahyadri-800 shrink-0" />
                                  <span>{vehicle.acType[lang]}</span>
                                </div>
                                <div className="flex items-center gap-2 text-ink-800 font-medium">
                                  <Luggage className="w-4 h-4 text-terracotta-600 shrink-0" />
                                  <span>{vehicle.luggageNote[lang]}</span>
                                </div>
                              </div>

                              <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                                <span className="font-semibold text-ink-900">{C.bestForLabel}: </span>
                                {vehicle.bestFor[lang]}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-paper-200">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-paper-50 border-b border-paper-200 text-ink-700">
                        <tr>
                          <th className="px-4 py-3 font-semibold">{C.vehiclesTitle}</th>
                          <th className="px-4 py-3 font-semibold">Seating</th>
                          <th className="px-4 py-3 font-semibold">AC</th>
                          <th className="px-4 py-3 font-semibold text-right" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-paper-200 bg-white">
                        {business.availableVehicles.map((vehicle) => (
                          <tr key={vehicle.id} className="hover:bg-paper-50/70">
                            <td className="px-4 py-3.5 font-semibold text-ink-900">
                              <div className="flex items-center gap-3">
                                {vehicle.image && (
                                  <img
                                    src={vehicle.image}
                                    alt={vehicle.name[lang]}
                                    loading="lazy"
                                    className="w-16 h-12 rounded-lg object-cover shrink-0 bg-paper-100"
                                  />
                                )}
                                <div>
                                  <span>{vehicle.name[lang]}</span>
                                  <span className="block text-[11px] font-normal text-ink-500">
                                    {vehicle.category[lang]}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3.5 text-ink-700">{vehicle.seating[lang]}</td>
                            <td className="px-4 py-3.5 text-ink-700">{vehicle.acType[lang]}</td>
                            <td className="px-4 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedVehicle(vehicle.name[lang]);
                                  scrollToEnquiry();
                                }}
                                className="text-xs font-bold text-sahyadri-800 hover:underline cursor-pointer"
                              >
                                {C.selectVehicleBtn}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* RESTAURANT DINING SPECIALTIES (Standard & Premium) */}
            {hasMedium && isRestaurant && business.diningSpecialties && business.diningSpecialties.length > 0 && (
              <section className="space-y-4 pt-8 border-t border-paper-200">
                <h2 className="text-2xl font-editorial font-bold text-ink-900 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-terracotta-600" />
                  <span>{C.diningTitle}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {business.diningSpecialties.map((dish, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-terracotta-50/50 border border-terracotta-600/15 text-sm font-medium text-ink-900 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                      <span>{dish[lang]}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* PREMIUM ADVANCED ESSENTIALS: AMENITIES / CHECK-IN / PICKUP HUBS / POLICIES */}
            {hasAdvanced && (
              <section className="rounded-2xl bg-paper-50 border border-paper-200 p-6 space-y-5">
                <h2 className="text-xl font-editorial font-bold text-ink-900">{C.essentialsTitle}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  {business.checkInOut && (
                    <div className="bg-white rounded-xl p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800 flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{C.checkInOutLabel}</span>
                      </p>
                      <p className="text-ink-700">{business.checkInOut[lang]}</p>
                    </div>
                  )}

                  {business.operatingHours && (
                    <div className="bg-white rounded-xl p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800 flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{C.hoursLabel}</span>
                      </p>
                      <p className="text-ink-700">{business.operatingHours[lang]}</p>
                    </div>
                  )}

                  {business.pickupHubs && (
                    <div className="bg-white rounded-xl p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        <span>{C.pickupHubsLabel}</span>
                      </p>
                      <p className="text-ink-700">{business.pickupHubs[lang]}</p>
                    </div>
                  )}

                  {business.inclusionsAndTollNote && (
                    <div className="bg-white rounded-xl p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800">{C.tollNoteLabel}</p>
                      <p className="text-ink-700">{business.inclusionsAndTollNote[lang]}</p>
                    </div>
                  )}

                  {business.propertyAmenities && business.propertyAmenities.length > 0 && (
                    <div className="sm:col-span-2 bg-white rounded-xl p-4 border border-paper-200 space-y-2">
                      <p className="font-bold text-sahyadri-800">{C.amenitiesLabel}</p>
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-ink-700">
                        {business.propertyAmenities.map((am, idx) => (
                          <span key={idx} className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-sahyadri-800" />
                            <span>{am[lang]}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {business.policiesNote && (
                    <div className="sm:col-span-2 bg-white rounded-xl p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800">{C.policyLabel}</p>
                      <p className="text-ink-700">{business.policiesNote[lang]}</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* PHOTO GALLERY LIGHTBOX (Standard & Premium) */}
            {hasMedium && business.galleryImages.length > 0 && (
              <section className="pt-8 border-t border-paper-200">
                <PhotoGallery
                  photos={business.galleryImages}
                  lang={lang}
                  subjectName={business.name[lang]}
                />
              </section>
            )}

            {/* FEATURED INSTAGRAM REEL SHOWCASE (Premium Advanced Feature Only) */}
            {hasAdvanced && featuredReel && (
              <section className="pt-8 border-t border-paper-200 space-y-5">
                <h2 className="text-2xl font-editorial font-bold text-ink-900 flex items-center gap-2">
                  <Instagram className="w-5 h-5 text-terracotta-600" aria-hidden="true" />
                  <span>{C.reelTitle}</span>
                </h2>

                <a
                  href={featuredReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 sm:grid-cols-12 rounded-2xl overflow-hidden bg-sahyadri-950 text-white border border-paper-200 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="sm:col-span-5 relative aspect-[9/12] sm:aspect-auto sm:min-h-[280px] overflow-hidden">
                    <img
                      src={featuredReel.thumbnail}
                      alt={featuredReel.title[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center group-hover:bg-terracotta-600 group-hover:scale-110 transition-all">
                        <Play className="w-6 h-6 text-white fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5 bg-gradient-to-br from-sahyadri-950 via-monsoon-950 to-sahyadri-900">
                    <div className="space-y-2.5">
                      <span className="text-xs font-bold text-ochre-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{featuredReel.location[lang]}</span>
                        <span>· {featuredReel.duration}</span>
                      </span>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug group-hover:text-ochre-400 transition-colors">
                        {featuredReel.title[lang]}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                        {business.contactDisplay.instagramHandle}
                      </p>
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E1306C] to-[#F77737] text-white text-xs sm:text-sm font-bold shadow-md">
                        <Instagram className="w-4 h-4" />
                        <span>{C.watchReel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </a>
              </section>
            )}

            {/* CONTACT & SOCIAL MEDIA CONNECTIVITY (Direct Actions — No Popups) */}
            <section className="pt-8 border-t border-paper-200 space-y-4">
              {discountPercent > 0 && (
                <p
                  title={C.discountOfferLine(discountPercent, discountScope)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-terracotta-50 border border-terracotta-600/20 text-xs sm:text-sm font-semibold text-terracotta-800 max-w-full"
                >
                  <Gift className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span className="truncate">{C.discountOfferLine(discountPercent, discountScope)}</span>
                </p>
              )}

              <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900">
                {hasAdvanced
                  ? C.connectTitlePremium
                  : hasMedium
                    ? C.connectTitleStandard
                    : C.connectTitleBasic}
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                {hasMedium && (
                  <a
                    href={directLinks.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackWhatsAppClick(business.id, currentPath);
                      void recordDirectConnectClick(business.slug, 'whatsapp');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-white text-xs sm:text-sm font-bold hover:brightness-95 transition-all shadow-xs"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                )}

                <a
                  href={directLinks.telUrl}
                  onClick={() => {
                    void recordDirectConnectClick(business.slug, 'call');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sahyadri-800 text-white text-xs sm:text-sm font-bold hover:bg-sahyadri-900 transition-colors shadow-xs"
                >
                  <Phone className="w-4 h-4" />
                  <span>{dt.callPreview}</span>
                </a>

                {hasAdvanced && (
                  <>
                    <a
                      href="https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#E1306C] to-[#F77737] text-white text-xs sm:text-sm font-bold hover:brightness-105 transition-all shadow-xs"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Instagram</span>
                    </a>

                    <a
                      href="https://www.facebook.com/share/1A1vj2ryKD/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#1877F2] text-white text-xs sm:text-sm font-bold hover:brightness-105 transition-all shadow-xs"
                    >
                      <Facebook className="w-4 h-4" />
                      <span>Facebook</span>
                    </a>

                    <a
                      href="https://youtube.com/@bhatkantiexpress-ak?si=N6bIAALhNvuesWIe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#FF0000] text-white text-xs sm:text-sm font-bold hover:brightness-105 transition-all shadow-xs"
                    >
                      <Youtube className="w-4 h-4" />
                      <span>YouTube</span>
                    </a>
                  </>
                )}
              </div>

              <ShareBar
                lang={lang}
                title={business.name[lang]}
                path={sharePath}
                description={business.shortSummary[lang]}
                coverImage={business.coverImage}
                location={business.location[lang]}
                discountPercent={discountPercent}
                bookNowLabel={sharePayload.bookNowLabel}
                discountBadge={sharePayload.discountBadge}
                buildCustomShareText={sharePayload.buildShareMessage}
                onBookNowClick={scrollToEnquiry}
              />
            </section>
          </div>

          {/* RIGHT STICKY SIDEBAR: ENQUIRY FORM + SIMPLE QR CODE WITH DOWNLOAD */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <LeadEnquiryForm
              lang={lang}
              business={business}
              sourcePage={currentPath}
              preselectedRoom={selectedRoom}
              preselectedVehicle={selectedVehicle}
            />

            <BusinessQrCard
              lang={lang}
              business={business}
              discountPercent={discountPercent}
              variant="sidebar"
            />
          </aside>
        </div>
      </div>

      {/* MOBILE-ONLY STICKY BOTTOM CALL & WHATSAPP BAR (Appears after 30% scroll) */}
      {!isModalPreview && showStickyContact && (
        <div className="lg:hidden fixed bottom-[68px] inset-x-0 z-40 px-3 sm:px-4 pointer-events-none">
          <div className="pointer-events-auto max-w-md mx-auto rounded-2xl bg-white/95 backdrop-blur-md border border-paper-200 shadow-[0_12px_32px_rgba(16,56,43,0.18)] p-2.5 flex items-center gap-2.5">
            <a
              href={directLinks.telUrl}
              onClick={() => {
                void recordDirectConnectClick(business.slug, 'call');
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sahyadri-800 hover:bg-sahyadri-900 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{C.contactNowLabel}</span>
            </a>

            <a
              href={directLinks.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick(business.id, currentPath);
                void recordDirectConnectClick(business.slug, 'whatsapp');
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:brightness-95 text-white text-xs sm:text-sm font-bold transition-all"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{C.whatsappLabel}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
