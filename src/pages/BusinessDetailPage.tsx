import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BedDouble,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Crown,
  ExternalLink,
  Eye,
  Gift,
  IndianRupee,
  Instagram,
  Layers,
  Luggage,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Tent,
  Users,
  Utensils,
  Video,
  Wind,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BusinessQrCard } from '../components/BusinessQrCard';
import { LeadEnquiryForm } from '../components/LeadEnquiryForm';
import { PhotoGallery } from '../components/PhotoGallery';
import { ShareBar } from '../components/ShareBar';
import {
  FOOD_TYPE_LABELS,
  INSTAGRAM_REELS,
  SUBSCRIPTION_TIER_LABELS,
  getBusinessDiscountPercent,
  getDiscountScopeLabel,
  isAdventureBusiness,
  isDiningBusiness,
  isStayBusiness,
  isTravelBusiness,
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
    diningTitle: 'विशेष पदार्थ',
    selectRoomBtn: 'खोली निवडा',
    selectVehicleBtn: 'वाहन निवडा',
    selectActivityBtn: 'अ‍ॅक्टिव्हिटी निवडा',
    selectedBtn: 'निवडले',
    guestsLabel: 'व्यक्ती',
    bestForLabel: 'उपयुक्त मार्ग',
    essentialsTitle: 'सुविधा व महत्त्वाची माहिती',
    checkInOutLabel: 'चेक-इन / चेक-आउट',
    amenitiesLabel: 'सुविधा',
    pickupHubsLabel: 'पिकअप ठिकाणे',
    tollNoteLabel: 'टोल व चालक भत्ता',
    hoursLabel: 'उघडण्याची वेळ',
    weeklyOffLabel: 'साप्ताहिक सुट्टी',
    policyLabel: 'नियम',
    // Dining-specific
    diningHighlightsTitle: 'खाद्य व रेस्टॉरंट माहिती',
    foodTypeLabel: 'भोजन प्रकार',
    cuisineLabel: 'पाककृती प्रकार',
    approxCostLabel: 'अंदाजे खर्च (प्रति व्यक्ती)',
    diningFacilitiesTitle: 'उपलब्ध सुविधा',
    menuPhotosKicker: 'मेनू व खाद्यपदार्थ',
    menuPhotosHeading: 'मेनू फोटो',
    specialMenusTitle: 'स्पेशल मेनू कार्ड',
    menuItemPhotoCol: 'फोटो',
    menuItemNameCol: 'स्पेशल मेनू नाव',
    menuItemTypeCol: 'प्रकार',
    tableBookingKicker: 'टेबल बुकिंग व बैठक व्यवस्था',
    tableBookingHeading: 'टेबल बुकिंग छायाचित्रे',
    bookTableBtn: 'टेबल बुक करा',
    foodPhotosHeading: 'पदार्थ व परिसर छायाचित्रे',
    // Adventure-specific
    activitiesTitle: 'उपलब्ध अनुभव व अ‍ॅक्टिव्हिटीज',
    activitySafetyNoteLabel: 'सुरक्षा सूचना',
    adventureDetailsTitle: 'अनुभवाचा तपशील व वेळापत्रक',
    durationLabel: 'कालावधी',
    approxPricingLabel: 'अंदाजे दर',
    datesTimingsLabel: 'उपलब्ध तारखा व वेळा',
    ageFitnessLabel: 'वय व फिटनेस आवश्यकता',
    inclusionsTitle: 'सुविधा व पॅकेजमध्ये समाविष्ट',
    safetyTitle: 'सुरक्षा माहिती व मार्गदर्शक तत्त्वे',
    activityPhotosHeading: 'अ‍ॅक्टिव्हिटी छायाचित्रे',
    activityVideoTitle: 'अ‍ॅक्टिव्हिटी व्हिडिओ',
    watchVideoBtn: 'व्हिडिओ पहा',
    // Location / Maps
    locationTitle: 'ठिकाण व गुगल मॅप',
    openInMapsBtn: 'Google Maps वर पहा',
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
    diningTitle: 'विशेष व्यंजन',
    selectRoomBtn: 'कमरा चुनें',
    selectVehicleBtn: 'वाहन चुनें',
    selectActivityBtn: 'गतिविधि चुनें',
    selectedBtn: 'चयनित',
    guestsLabel: 'मेहमान',
    bestForLabel: 'उपयुक्त मार्ग',
    essentialsTitle: 'सुविधाएँ एवं महत्वपूर्ण जानकारी',
    checkInOutLabel: 'चेक-इन / चेक-आउट',
    amenitiesLabel: 'सुविधाएँ',
    pickupHubsLabel: 'पिकअप केंद्र',
    tollNoteLabel: 'टोल व ड्राइवर भत्ता',
    hoursLabel: 'खुलने का समय',
    weeklyOffLabel: 'साप्ताहिक अवकाश',
    policyLabel: 'नीतियाँ',
    // Dining-specific
    diningHighlightsTitle: 'भोजन व रेस्तरां विवरण',
    foodTypeLabel: 'भोजन प्रकार',
    cuisineLabel: 'व्यंजन शैली (Cuisine)',
    approxCostLabel: 'अनुमानित खर्च (प्रति व्यक्ति)',
    diningFacilitiesTitle: 'उपलब्ध सुविधाएँ',
    menuPhotosKicker: 'मेनू व व्यंजन',
    menuPhotosHeading: 'मेनू फोटो',
    specialMenusTitle: 'स्पेशल मेनू कार्ड',
    menuItemPhotoCol: 'फोटो',
    menuItemNameCol: 'स्पेशल मेनू नाम',
    menuItemTypeCol: 'प्रकार',
    tableBookingKicker: 'टेबल बुकिंग व बैठक',
    tableBookingHeading: 'टेबल बुकिंग तस्वीरें',
    bookTableBtn: 'टेबल बुक करें',
    foodPhotosHeading: 'व्यंजन एवं परिसर तस्वीरें',
    // Adventure-specific
    activitiesTitle: 'उपलब्ध अनुभव एवं गतिविधियाँ',
    activitySafetyNoteLabel: 'सुरक्षा निर्देश',
    adventureDetailsTitle: 'अवधि, शुल्क व समय जानकारी',
    durationLabel: 'अवधि',
    approxPricingLabel: 'अनुमानित शुल्क',
    datesTimingsLabel: 'उपलब्ध तिथियाँ व समय',
    ageFitnessLabel: 'आयु व फिटनेस आवश्यकता',
    inclusionsTitle: 'सुविधाएँ व शामिल सेवाएँ',
    safetyTitle: 'सुरक्षा जानकारी व निर्देश',
    activityPhotosHeading: 'गतिविधि तस्वीरें',
    activityVideoTitle: 'गतिविधि वीडियो',
    watchVideoBtn: 'वीडियो देखें',
    // Location / Maps
    locationTitle: 'लोकेशन व गूगल मैप्स',
    openInMapsBtn: 'Google Maps पर देखें',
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
    diningTitle: 'Special Dishes',
    selectRoomBtn: 'Select Room',
    selectVehicleBtn: 'Select Vehicle',
    selectActivityBtn: 'Enquire Activity',
    selectedBtn: 'Selected',
    guestsLabel: 'Guests',
    bestForLabel: 'Best Suited For',
    essentialsTitle: 'Amenities & Key Information',
    checkInOutLabel: 'Check-in / Check-out',
    amenitiesLabel: 'Amenities',
    pickupHubsLabel: 'Pickup Hubs',
    tollNoteLabel: 'Toll & Driver Allowance',
    hoursLabel: 'Opening Hours',
    weeklyOffLabel: 'Weekly Off',
    policyLabel: 'Policies',
    // Dining-specific
    diningHighlightsTitle: 'Dining & Kitchen Details',
    foodTypeLabel: 'Food Type',
    cuisineLabel: 'Cuisine Types',
    approxCostLabel: 'Approx. Cost Per Person',
    diningFacilitiesTitle: 'Dining Facilities',
    menuPhotosKicker: 'Menu & Kitchen',
    menuPhotosHeading: 'Menu Photos',
    specialMenusTitle: 'Special Menu Card',
    menuItemPhotoCol: 'Photo',
    menuItemNameCol: 'Special Menu Item',
    menuItemTypeCol: 'Type',
    tableBookingKicker: 'Table Booking & Seating',
    tableBookingHeading: 'Table Booking Photos',
    bookTableBtn: 'Book a Table',
    foodPhotosHeading: 'Food & Ambience Photos',
    // Adventure-specific
    activitiesTitle: 'Activities & Experiences',
    activitySafetyNoteLabel: 'Safety Notes',
    adventureDetailsTitle: 'Schedule, Duration & Requirements',
    durationLabel: 'Duration',
    approxPricingLabel: 'Approximate Pricing',
    datesTimingsLabel: 'Available Dates & Timings',
    ageFitnessLabel: 'Age & Fitness Requirements',
    inclusionsTitle: 'Facilities & Inclusions',
    safetyTitle: 'Safety Information',
    activityPhotosHeading: 'Activity Photos',
    activityVideoTitle: 'Activity Video',
    watchVideoBtn: 'Watch Video',
    // Location / Maps
    locationTitle: 'Location & Google Maps',
    openInMapsBtn: 'Open in Google Maps',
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
  const [selectedActivity, setSelectedActivity] = useState<string>('');
  const [showStickyContact, setShowStickyContact] = useState(false);
  const [zoomedMenuPhoto, setZoomedMenuPhoto] = useState<{
    src: string;
    name: string;
    safetyNote?: string;
  } | null>(null);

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
    setSelectedActivity('');
    setZoomedMenuPhoto(null);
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
  const isDining = isDiningBusiness(business);
  const isAdventure = isAdventureBusiness(business);
  const isStay = isStayBusiness(business);
  const isTravel = isTravelBusiness(business);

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

  const parentSubpath = isDining
    ? '/restaurants-cafes'
    : isAdventure
      ? '/adventure-experiences'
      : isStay
        ? '/hotels-resorts'
        : '/travel-services';
  const parentLabel = isDining
    ? lang === 'mr'
      ? 'रेस्टॉरंट्स व कॅफे'
      : lang === 'hi'
        ? 'रेस्तरां व कैफ़े'
        : 'Restaurants & Cafes'
    : isAdventure
      ? lang === 'mr'
        ? 'ॲडव्हेंचर व अनुभव'
        : lang === 'hi'
          ? 'एडवेंचर व अनुभव'
          : 'Adventure & Experiences'
      : isStay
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

  // Derived category data presence flags (render ONLY sections with real provided data)
  const diningFacilitiesList =
    business.diningFacilities && business.diningFacilities.length > 0
      ? business.diningFacilities
      : isDining && business.propertyAmenities && business.propertyAmenities.length > 0
        ? business.propertyAmenities
        : [];
  const hasDiningHighlights =
    isDining &&
    Boolean(
      business.foodType ||
        (business.cuisineTypes && business.cuisineTypes.length > 0) ||
        business.approxCostPerPerson ||
        business.operatingHours ||
        business.weeklyOff,
    );

  const adventureInclusionsList =
    business.adventureInclusions && business.adventureInclusions.length > 0
      ? business.adventureInclusions
      : isAdventure && business.propertyAmenities && business.propertyAmenities.length > 0
        ? business.propertyAmenities
        : [];
  const hasAdventureDetails =
    isAdventure &&
    Boolean(
      business.activityDuration ||
        business.approxPricing ||
        business.availableDatesAndTimings ||
        business.ageAndFitnessRequirements ||
        business.operatingHours,
    );

  const hasStayOrTravelEssentials =
    (isStay || isTravel) &&
    hasAdvanced &&
    Boolean(
      business.checkInOut ||
        business.operatingHours ||
        business.pickupHubs ||
        business.inclusionsAndTollNote ||
        (business.propertyAmenities && business.propertyAmenities.length > 0) ||
        business.policiesNote,
    );

  // Select 1 relevant Instagram Reel for Premium profiles (only when business doesn't provide its own activity video)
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
    <div className={`bg-white overflow-x-hidden ${!isModalPreview ? 'pb-20 lg:pb-0' : ''}`}>
      {/* =====================================================================
          1. FULL-BLEED HERO IMAGE WITH TITLE, TWO-LINE DESCRIPTION & PACKAGE LABEL
      ====================================================================== */}
      <section className="relative w-full min-h-[300px] sm:min-h-[460px] lg:min-h-[520px] flex items-end bg-sahyadri-950 overflow-hidden">
        <img
          src={business.coverImage}
          alt={business.name[lang]}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/50 to-black/25" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 pb-7 sm:pt-10 sm:pb-14 space-y-3.5 sm:space-y-5 text-white">
          <div className="overflow-x-auto no-scrollbar">
            <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          </div>

          <div className="max-w-4xl space-y-3 sm:space-y-4">
            <div className="flex items-start sm:items-center gap-3 sm:gap-5">
              {/* Dedicated Business Logo Space */}
              <div className="w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-xl sm:rounded-2xl bg-white/95 border-2 border-white/60 shadow-xl overflow-hidden flex items-center justify-center shrink-0">
                {business.logo ? (
                  <img
                    src={business.logo}
                    alt={`${business.name[lang]} logo`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-1.5"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-paper-50 text-sahyadri-900 select-none px-1 text-center">
                    <span className="font-editorial text-lg sm:text-2xl font-bold leading-none tracking-tight">
                      {business.name.en
                        .replace(/\(.*?\)/g, '')
                        .trim()
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')
                        .toUpperCase()}
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.16em] text-ink-500 mt-0.5 sm:mt-1">
                      LOGO
                    </span>
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-1 sm:space-y-2">
                {/* Chosen Package Label (No Tabs / No Switcher) */}
                <p
                  className={`inline-flex items-center gap-1.5 text-[11px] sm:text-sm font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] ${
                    planTier === 'premium'
                      ? 'text-ochre-400'
                      : planTier === 'standard'
                        ? 'text-sahyadri-100'
                        : 'text-white/80'
                  }`}
                >
                  <PlanIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{planLabel}</span>
                </p>

                <h1 className="font-editorial text-xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight drop-shadow-sm break-words">
                  {business.name[lang]}
                </h1>
              </div>
            </div>

            {/* Two-Line Description Overlaid on Full Image */}
            <p className="text-sm sm:text-lg text-white/90 leading-relaxed line-clamp-2 max-w-2xl">
              {business.shortSummary[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-x-3.5 sm:gap-x-5 gap-y-1.5 pt-0.5 text-xs sm:text-sm">
              <p className="font-semibold text-ochre-400 flex items-center gap-1.5 min-w-0">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span className="break-words">{business.location[lang]}</span>
              </p>

              <span aria-hidden="true" className="text-white/40 hidden sm:inline">
                ·
              </span>

              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                <p className="inline-flex items-center gap-1.5 font-bold text-white tabular-nums" aria-live="polite">
                  <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-ochre-400 shrink-0" aria-hidden="true" />
                  <span>{liveVisitCount === null ? '--' : animatedVisitCount.toLocaleString('en-IN')}</span>
                  <span className="font-medium text-white/85">{C.visitedLabel}</span>
                </p>

                <span aria-hidden="true" className="text-white/40">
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
        </div>
      </section>

      {/* =====================================================================
          2. MIDDLE OF PAGE: TIER-BASED DETAILS (LEFT) + STICKY SIDEBAR FORM (RIGHT)
      ====================================================================== */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-start">
          {/* LEFT MAIN COLUMN — FEATURES RENDERED BY OWNER'S CHOSEN PACKAGE */}
          <div className="lg:col-span-8 min-w-0 space-y-7 sm:space-y-10">
            {/* Full Overview & Services (All Packages: Basic, Standard, Premium) */}
            <section className="space-y-4 sm:space-y-5">
              <div className="pb-3 sm:pb-4 border-b border-paper-200">
                <h2 className="text-xl sm:text-3xl font-editorial font-bold text-ink-900">
                  {C.overviewTitle}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-ink-700 leading-[1.75] sm:leading-[1.85]">
                {business.description[lang]}
              </p>

              {business.services && business.services.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                  {business.services.map((svc, i) => (
                    <li
                      key={i}
                      className="p-3 sm:p-3.5 rounded-xl bg-paper-50 border border-paper-200 flex items-start gap-2.5 text-[13px] sm:text-sm text-ink-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="min-w-0 break-words">{svc[lang]}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* HOTEL / RESORT / HOMESTAY ROOM DETAILS
                - Basic: Hidden
                - Standard (Medium): Compact Summary Table with Quick Select
                - Premium (Advanced): Full Interactive Room Showcase Cards */}
            {hasMedium && isStay && business.roomTypes && business.roomTypes.length > 0 && (
              <section className="space-y-4 sm:space-y-5 pt-6 sm:pt-8 border-t border-paper-200">
                <h2 className="text-xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                  <BedDouble className="w-5 h-5 sm:w-6 sm:h-6 text-terracotta-600 shrink-0" />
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

                            <div className="flex-1 min-w-0 p-4 sm:p-6 space-y-3.5 sm:space-y-4">
                              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-3">
                                <div className="min-w-0">
                                  <h3 className="text-lg sm:text-xl font-editorial font-bold text-ink-900">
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
                                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-xl sm:rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                                    isPicked
                                      ? 'bg-sahyadri-800 text-white'
                                      : 'bg-terracotta-600 text-white hover:bg-terracotta-700'
                                  }`}
                                >
                                  {isPicked ? C.selectedBtn : C.selectRoomBtn}
                                </button>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs bg-paper-50 rounded-xl p-3 sm:p-3.5 border border-paper-200">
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

                              <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs text-ink-700">
                                {room.amenities.map((am, idx) => (
                                  <span key={idx} className="inline-flex items-center gap-1.5">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" />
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
                  <>
                    {/* Mobile App-Style Stacked Room Cards */}
                    <div className="sm:hidden space-y-3">
                      {business.roomTypes.map((room) => {
                        const isPicked = selectedRoom === room.name[lang];
                        return (
                          <div
                            key={room.id}
                            className={`rounded-xl border p-3.5 space-y-3 ${
                              isPicked ? 'border-terracotta-600 bg-terracotta-50/40' : 'border-paper-200 bg-white'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              {room.image && (
                                <img
                                  src={room.image}
                                  alt={room.name[lang]}
                                  loading="lazy"
                                  className="w-16 h-14 rounded-lg object-cover shrink-0 bg-paper-100"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <h3 className="text-sm font-bold text-ink-900 leading-snug">{room.name[lang]}</h3>
                                <p className="text-xs text-ink-600 mt-0.5">{room.maxGuests[lang]}</p>
                                <p className="text-[11px] text-ink-500">{room.acType[lang]} · {room.bedType[lang]}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedRoom(room.name[lang]);
                                scrollToEnquiry();
                              }}
                              className={`w-full py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                                isPicked
                                  ? 'bg-sahyadri-800 text-white'
                                  : 'bg-terracotta-600 text-white hover:bg-terracotta-700'
                              }`}
                            >
                              {isPicked ? C.selectedBtn : C.selectRoomBtn}
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Tablet / Desktop Summary Table */}
                    <div className="hidden sm:block overflow-x-auto rounded-xl border border-paper-200">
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
                  </>
                )}
              </section>
            )}

            {/* TOURS & TRAVELS AVAILABLE VEHICLES
                - Basic: Hidden
                - Standard (Medium): Compact Vehicle Table / Mobile Cards with Quick Select
                - Premium (Advanced): Full Interactive Fleet Showcase Cards */}
            {hasMedium && isTravel && business.availableVehicles && business.availableVehicles.length > 0 && (
              <section className="space-y-4 sm:space-y-5 pt-6 sm:pt-8 border-t border-paper-200">
                <h2 className="text-xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                  <Car className="w-5 h-5 sm:w-6 sm:h-6 text-sahyadri-800 shrink-0" />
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

                            <div className="flex-1 min-w-0 p-4 sm:p-6 space-y-3.5 sm:space-y-4">
                              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-3">
                                <div className="min-w-0">
                                  <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta-600">
                                    {vehicle.category[lang]}
                                  </p>
                                  <h3 className="text-lg sm:text-xl font-editorial font-bold text-ink-900">
                                    {vehicle.name[lang]}
                                  </h3>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedVehicle(vehicle.name[lang]);
                                    scrollToEnquiry();
                                  }}
                                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-xl sm:rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                                    isPicked
                                      ? 'bg-terracotta-600 text-white'
                                      : 'bg-sahyadri-800 text-white hover:bg-sahyadri-900'
                                  }`}
                                >
                                  {isPicked ? C.selectedBtn : C.selectVehicleBtn}
                                </button>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs bg-paper-50 rounded-xl p-3 sm:p-3.5 border border-paper-200">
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
                  <>
                    {/* Mobile App-Style Stacked Vehicle Cards */}
                    <div className="sm:hidden space-y-3">
                      {business.availableVehicles.map((vehicle) => {
                        const isPicked = selectedVehicle === vehicle.name[lang];
                        return (
                          <div
                            key={vehicle.id}
                            className={`rounded-xl border p-3.5 space-y-3 ${
                              isPicked ? 'border-sahyadri-800 bg-sahyadri-50/50' : 'border-paper-200 bg-white'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              {vehicle.image && (
                                <img
                                  src={vehicle.image}
                                  alt={vehicle.name[lang]}
                                  loading="lazy"
                                  className="w-16 h-14 rounded-lg object-cover shrink-0 bg-paper-100"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-terracotta-600">
                                  {vehicle.category[lang]}
                                </p>
                                <h3 className="text-sm font-bold text-ink-900 leading-snug">{vehicle.name[lang]}</h3>
                                <p className="text-xs text-ink-600 mt-0.5">
                                  {vehicle.seating[lang]} · {vehicle.acType[lang]}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedVehicle(vehicle.name[lang]);
                                scrollToEnquiry();
                              }}
                              className={`w-full py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                                isPicked
                                  ? 'bg-terracotta-600 text-white'
                                  : 'bg-sahyadri-800 text-white hover:bg-sahyadri-900'
                              }`}
                            >
                              {isPicked ? C.selectedBtn : C.selectVehicleBtn}
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Tablet / Desktop Summary Table */}
                    <div className="hidden sm:block overflow-x-auto rounded-xl border border-paper-200">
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
                  </>
                )}
              </section>
            )}

            {/* ================================================================
                RESTAURANTS & CAFES DEDICATED PROFILE SECTIONS
                Only sections with provided data are rendered.
            ================================================================= */}
            {hasDiningHighlights && (
              <section className="rounded-2xl bg-paper-50 border border-paper-200 p-4 sm:p-6 space-y-4 sm:space-y-5">
                <h2 className="text-lg sm:text-2xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                  <Utensils className="w-5 h-5 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.diningHighlightsTitle}</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                  {business.foodType && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                        {C.foodTypeLabel}
                      </p>
                      <div className="inline-flex items-center gap-2 font-bold text-ink-900">
                        <span
                          aria-hidden="true"
                          className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center shrink-0 ${
                            business.foodType === 'veg'
                              ? 'border-emerald-700'
                              : business.foodType === 'non-veg'
                                ? 'border-red-700'
                                : 'border-amber-700'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              business.foodType === 'veg'
                                ? 'bg-emerald-700'
                                : business.foodType === 'non-veg'
                                  ? 'bg-red-700'
                                  : 'bg-amber-700'
                            }`}
                          />
                        </span>
                        <span>{FOOD_TYPE_LABELS[business.foodType][lang]}</span>
                      </div>
                    </div>
                  )}

                  {business.approxCostPerPerson && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
                        <IndianRupee className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                        <span>{C.approxCostLabel}</span>
                      </p>
                      <p className="font-semibold text-ink-900">{business.approxCostPerPerson[lang]}</p>
                    </div>
                  )}

                  {business.operatingHours && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                        <span>{C.hoursLabel}</span>
                      </p>
                      <p className="font-medium text-ink-800">{business.operatingHours[lang]}</p>
                    </div>
                  )}

                  {business.weeklyOff && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
                        <span>{C.weeklyOffLabel}</span>
                      </p>
                      <p className="font-medium text-ink-800">{business.weeklyOff[lang]}</p>
                    </div>
                  )}

                  {business.cuisineTypes && business.cuisineTypes.length > 0 && (
                    <div className="sm:col-span-2 bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
                        {C.cuisineLabel}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {business.cuisineTypes.map((cuisine, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center px-3 py-1 rounded-lg bg-terracotta-50 border border-terracotta-600/15 text-xs font-semibold text-terracotta-800"
                          >
                            {cuisine[lang]}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* RESTAURANT SPECIAL MENU CARD (Table Design: Photo + Name Only, No Description or Pricing) */}
            {isDining && business.specialMenuItems && business.specialMenuItems.length > 0 && (
              <section className="space-y-4 pt-6 sm:pt-8 border-t border-paper-200">
                <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.specialMenusTitle}</span>
                </h2>
                <div className="rounded-2xl border border-paper-200 overflow-hidden bg-white shadow-xs">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-sahyadri-900 text-white text-[11px] sm:text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-3.5 sm:px-5 py-3 font-semibold w-24 sm:w-32">
                          {C.menuItemPhotoCol}
                        </th>
                        <th className="px-3.5 sm:px-5 py-3 font-semibold">
                          {C.menuItemNameCol}
                        </th>
                        {business.specialMenuItems.some((item) => Boolean(item.foodTag)) && (
                          <th className="hidden sm:table-cell px-5 py-3 font-semibold text-right whitespace-nowrap">
                            {C.menuItemTypeCol}
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-paper-200">
                      {business.specialMenuItems.map((item) => (
                        <tr
                          key={item.id}
                          className="hover:bg-paper-50/80 transition-colors"
                        >
                          <td className="px-3.5 sm:px-5 py-3 align-middle">
                            <button
                              type="button"
                              onClick={() =>
                                setZoomedMenuPhoto({
                                  src: item.image,
                                  name: item.name[lang],
                                })
                              }
                              className="block w-20 h-16 sm:w-28 sm:h-20 rounded-xl overflow-hidden bg-paper-100 border border-paper-200 group cursor-pointer shrink-0"
                            >
                              <img
                                src={item.image}
                                alt={item.name[lang]}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </button>
                          </td>
                          <td className="px-3.5 sm:px-5 py-3 align-middle">
                            <div className="space-y-1.5">
                              <p className="font-editorial text-sm sm:text-base font-bold text-ink-900 leading-snug">
                                {item.name[lang]}
                              </p>
                              {item.foodTag && (
                                <span className="sm:hidden inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-700">
                                  <span
                                    className={`w-3.5 h-3.5 rounded-xs border-2 flex items-center justify-center shrink-0 ${
                                      item.foodTag === 'veg'
                                        ? 'border-emerald-700'
                                        : item.foodTag === 'non-veg'
                                          ? 'border-red-700'
                                          : 'border-amber-700'
                                    }`}
                                  >
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full ${
                                        item.foodTag === 'veg'
                                          ? 'bg-emerald-700'
                                          : item.foodTag === 'non-veg'
                                            ? 'bg-red-700'
                                            : 'bg-amber-700'
                                      }`}
                                    />
                                  </span>
                                  <span>{FOOD_TYPE_LABELS[item.foodTag][lang]}</span>
                                </span>
                              )}
                            </div>
                          </td>
                          {business.specialMenuItems!.some((entry) => Boolean(entry.foodTag)) && (
                            <td className="hidden sm:table-cell px-5 py-3 align-middle text-right whitespace-nowrap">
                              {item.foodTag && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-paper-50 border border-paper-200 text-xs font-semibold text-ink-800">
                                  <span
                                    className={`w-3.5 h-3.5 rounded-xs border-2 flex items-center justify-center shrink-0 ${
                                      item.foodTag === 'veg'
                                        ? 'border-emerald-700'
                                        : item.foodTag === 'non-veg'
                                          ? 'border-red-700'
                                          : 'border-amber-700'
                                    }`}
                                  >
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full ${
                                        item.foodTag === 'veg'
                                          ? 'bg-emerald-700'
                                          : item.foodTag === 'non-veg'
                                            ? 'bg-red-700'
                                            : 'bg-amber-700'
                                      }`}
                                    />
                                  </span>
                                  <span>{FOOD_TYPE_LABELS[item.foodTag][lang]}</span>
                                </span>
                              )}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* RESTAURANT SPECIAL DISHES */}
            {isDining && business.diningSpecialties && business.diningSpecialties.length > 0 && (
              <section className="space-y-4 pt-6 sm:pt-8 border-t border-paper-200">
                <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.diningTitle}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {business.diningSpecialties.map((dish, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-4 rounded-xl bg-terracotta-50/50 border border-terracotta-600/15 text-[13px] sm:text-sm font-medium text-ink-900 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{dish[lang]}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* RESTAURANT TABLE BOOKING & DINING SEATING IMAGES (Only when provided) */}
            {isDining && business.tableBookingImages && business.tableBookingImages.length > 0 && (
              <section className="pt-6 sm:pt-8 border-t border-paper-200 space-y-4">
                <PhotoGallery
                  photos={business.tableBookingImages}
                  lang={lang}
                  subjectName={business.name[lang]}
                  kicker={C.tableBookingKicker}
                  heading={C.tableBookingHeading}
                />
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-paper-50 border border-paper-200 px-4 py-3">
                  <p className="text-xs sm:text-sm text-ink-700">
                    {lang === 'mr'
                      ? 'कुटुंब व समूहासाठी आगाऊ टेबल आरक्षणाकरिता थेट चौकशी पाठवा.'
                      : lang === 'hi'
                        ? 'परिवार या समूह के लिए पहले से टेबल बुक करने हेतु सीधे पूछताछ भेजें।'
                        : 'Reserve a table in advance for family or group dining directly with the restaurant.'}
                  </p>
                  <button
                    type="button"
                    onClick={scrollToEnquiry}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{C.bookTableBtn}</span>
                  </button>
                </div>
              </section>
            )}

            {/* RESTAURANT FACILITIES (Parking, Family Dining, Outdoor Seating, etc.) */}
            {isDining && diningFacilitiesList.length > 0 && (
              <section className="space-y-3.5 pt-6 sm:pt-8 border-t border-paper-200">
                <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900">
                  {C.diningFacilitiesTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  {diningFacilitiesList.map((fac, idx) => (
                    <div
                      key={idx}
                      className="p-3 sm:p-3.5 rounded-xl bg-paper-50 border border-paper-200 flex items-start gap-2.5 text-[13px] sm:text-sm text-ink-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{fac[lang]}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* RESTAURANT MENU PHOTOS */}
            {isDining && business.menuPhotos && business.menuPhotos.length > 0 && (
              <section className="pt-6 sm:pt-8 border-t border-paper-200">
                <PhotoGallery
                  photos={business.menuPhotos}
                  lang={lang}
                  subjectName={business.name[lang]}
                  kicker={C.menuPhotosKicker}
                  heading={C.menuPhotosHeading}
                />
              </section>
            )}

            {/* ================================================================
                ADVENTURE & EXPERIENCES DEDICATED PROFILE SECTIONS
                Only sections with provided data are rendered.
            ================================================================= */}
            {isAdventure &&
              business.adventureActivities &&
              business.adventureActivities.length > 0 && (
                <section className="space-y-4 pt-6 sm:pt-8 border-t border-paper-200">
                  <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                    <Tent className="w-5 h-5 sm:w-6 sm:h-6 text-sahyadri-800 shrink-0" aria-hidden="true" />
                    <span>{C.activitiesTitle}</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {business.adventureActivities.map((activity) => {
                      const titleText = activity.title[lang];
                      const isPicked = selectedActivity === titleText;
                      return (
                        <article
                          key={activity.id}
                          className={`rounded-2xl overflow-hidden bg-white border transition-all flex flex-col ${
                            isPicked
                              ? 'border-sahyadri-800 ring-1 ring-sahyadri-800/30 shadow-md'
                              : 'border-paper-200 shadow-xs hover:shadow-md'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setZoomedMenuPhoto({
                                src: activity.image,
                                name: titleText,
                                safetyNote: activity.safetyNote
                                  ? activity.safetyNote[lang]
                                  : undefined,
                              })
                            }
                            className="relative aspect-[4/3] w-full overflow-hidden bg-paper-100 group cursor-pointer text-left"
                          >
                            <img
                              src={activity.image}
                              alt={titleText}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </button>

                          <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
                            <div className="space-y-3">
                              <h3 className="font-editorial text-base sm:text-lg font-bold text-ink-900 leading-snug">
                                {titleText}
                              </h3>

                              {activity.safetyNote && (
                                <div className="rounded-xl bg-sahyadri-50/70 border border-sahyadri-800/15 p-3 space-y-1">
                                  <p className="text-[11px] font-bold uppercase tracking-wider text-sahyadri-800 flex items-center gap-1.5">
                                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>{C.activitySafetyNoteLabel}</span>
                                  </p>
                                  <p className="text-xs sm:text-[13px] text-ink-700 leading-relaxed">
                                    {activity.safetyNote[lang]}
                                  </p>
                                </div>
                              )}
                            </div>

                            {hasMedium && (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedActivity(titleText);
                                  scrollToEnquiry();
                                }}
                                className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                                  isPicked
                                    ? 'bg-terracotta-600 text-white'
                                    : 'bg-sahyadri-800 text-white hover:bg-sahyadri-900'
                                }`}
                              >
                                {isPicked ? C.selectedBtn : C.selectActivityBtn}
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

            {isAdventure &&
              (!business.adventureActivities || business.adventureActivities.length === 0) &&
              business.activityTypes &&
              business.activityTypes.length > 0 && (
                <section className="space-y-4 pt-6 sm:pt-8 border-t border-paper-200">
                  <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                    <Tent className="w-5 h-5 sm:w-6 sm:h-6 text-sahyadri-800 shrink-0" aria-hidden="true" />
                    <span>{C.activitiesTitle}</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {business.activityTypes.map((activity, idx) => {
                      const label = activity[lang];
                      const isPicked = selectedActivity === label;
                      return (
                        <div
                          key={idx}
                          className={`p-3.5 sm:p-4 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                            isPicked
                              ? 'border-sahyadri-800 bg-sahyadri-50/60 shadow-xs'
                              : 'border-paper-200 bg-paper-50/70 hover:border-sahyadri-800/40'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <Compass className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="text-[13px] sm:text-sm font-semibold text-ink-900 break-words">
                              {label}
                            </span>
                          </div>
                          {hasMedium && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedActivity(label);
                                scrollToEnquiry();
                              }}
                              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0 cursor-pointer transition-colors ${
                                isPicked
                                  ? 'bg-terracotta-600 text-white'
                                  : 'bg-sahyadri-800 text-white hover:bg-sahyadri-900'
                              }`}
                            >
                              {isPicked ? C.selectedBtn : C.selectActivityBtn}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

            {/* ADVENTURE SCHEDULE, DURATION, PRICING & AGE/FITNESS REQUIREMENTS */}
            {hasAdventureDetails && (
              <section className="rounded-2xl bg-paper-50 border border-paper-200 p-4 sm:p-6 space-y-4 sm:space-y-5">
                <h2 className="text-lg sm:text-2xl font-editorial font-bold text-ink-900">
                  {C.adventureDetailsTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                  {business.activityDuration && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                        <span>{C.durationLabel}</span>
                      </p>
                      <p className="font-semibold text-ink-900">{business.activityDuration[lang]}</p>
                    </div>
                  )}

                  {business.approxPricing && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
                        <IndianRupee className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
                        <span>{C.approxPricingLabel}</span>
                      </p>
                      <p className="font-semibold text-ink-900">{business.approxPricing[lang]}</p>
                    </div>
                  )}

                  {business.availableDatesAndTimings && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                        <span>{C.datesTimingsLabel}</span>
                      </p>
                      <p className="font-medium text-ink-800">{business.availableDatesAndTimings[lang]}</p>
                    </div>
                  )}

                  {business.ageAndFitnessRequirements && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
                        <span>{C.ageFitnessLabel}</span>
                      </p>
                      <p className="font-medium text-ink-800">{business.ageAndFitnessRequirements[lang]}</p>
                    </div>
                  )}

                  {!business.availableDatesAndTimings && business.operatingHours && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                        <span>{C.hoursLabel}</span>
                      </p>
                      <p className="font-medium text-ink-800">{business.operatingHours[lang]}</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* ADVENTURE FACILITIES & INCLUSIONS */}
            {isAdventure && adventureInclusionsList.length > 0 && (
              <section className="space-y-3.5 pt-6 sm:pt-8 border-t border-paper-200">
                <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900">
                  {C.inclusionsTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  {adventureInclusionsList.map((inc, idx) => (
                    <div
                      key={idx}
                      className="p-3 sm:p-3.5 rounded-xl bg-paper-50 border border-paper-200 flex items-start gap-2.5 text-[13px] sm:text-sm text-ink-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc[lang]}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ADVENTURE SAFETY INFORMATION */}
            {isAdventure && business.safetyInformation?.[lang]?.trim() && (
              <section className="rounded-2xl bg-sahyadri-50/70 border border-sahyadri-800/20 p-4 sm:p-6 space-y-3">
                <h2 className="text-lg sm:text-xl font-editorial font-bold text-sahyadri-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                  <span>{C.safetyTitle}</span>
                </h2>
                <p className="text-[13px] sm:text-sm text-ink-800 leading-relaxed">
                  {business.safetyInformation[lang]}
                </p>
              </section>
            )}

            {/* ADVENTURE ACTIVITY VIDEO (Only when business provides videoUrl) */}
            {isAdventure && business.videoUrl && (
              <section className="pt-6 sm:pt-8 border-t border-paper-200 space-y-4">
                <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900 flex items-center gap-2">
                  <Video className="w-5 h-5 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.activityVideoTitle}</span>
                </h2>
                <a
                  href={business.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col sm:flex-row items-stretch rounded-2xl overflow-hidden bg-sahyadri-950 text-white border border-paper-200 shadow-md hover:shadow-xl transition-all"
                >
                  <div className="sm:w-56 relative aspect-[16/10] sm:aspect-auto shrink-0 overflow-hidden bg-black">
                    <img
                      src={business.coverImage}
                      alt={business.videoTitle ? business.videoTitle[lang] : business.name[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center group-hover:bg-terracotta-600 group-hover:scale-110 transition-all">
                        <Play className="w-5 h-5 text-white fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 p-4 sm:p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-ochre-400">
                        {C.activityVideoTitle}
                      </p>
                      <h3 className="font-editorial text-lg sm:text-xl font-bold leading-snug group-hover:text-ochre-400 transition-colors">
                        {business.videoTitle ? business.videoTitle[lang] : business.name[lang]}
                      </h3>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta-600 text-white text-xs sm:text-sm font-bold">
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{C.watchVideoBtn}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </a>
              </section>
            )}

            {/* DINING / ADVENTURE POLICIES NOTE (Only if provided) */}
            {(isDining || isAdventure) && business.policiesNote && (
              <section className="rounded-xl bg-paper-50 border border-paper-200 p-4 space-y-1 text-xs sm:text-sm">
                <p className="font-bold text-sahyadri-800">{C.policyLabel}</p>
                <p className="text-ink-700 leading-relaxed">{business.policiesNote[lang]}</p>
              </section>
            )}

            {/* PREMIUM ADVANCED ESSENTIALS: AMENITIES / CHECK-IN / PICKUP HUBS / POLICIES (Stay & Travel) */}
            {hasStayOrTravelEssentials && (
              <section className="rounded-2xl bg-paper-50 border border-paper-200 p-4 sm:p-6 space-y-4 sm:space-y-5">
                <h2 className="text-lg sm:text-xl font-editorial font-bold text-ink-900">{C.essentialsTitle}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                  {business.checkInOut && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 shrink-0" />
                        <span>{C.checkInOutLabel}</span>
                      </p>
                      <p className="text-ink-700">{business.checkInOut[lang]}</p>
                    </div>
                  )}

                  {business.operatingHours && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 shrink-0" />
                        <span>{C.hoursLabel}</span>
                      </p>
                      <p className="text-ink-700">{business.operatingHours[lang]}</p>
                    </div>
                  )}

                  {business.pickupHubs && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span>{C.pickupHubsLabel}</span>
                      </p>
                      <p className="text-ink-700">{business.pickupHubs[lang]}</p>
                    </div>
                  )}

                  {business.inclusionsAndTollNote && (
                    <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800">{C.tollNoteLabel}</p>
                      <p className="text-ink-700">{business.inclusionsAndTollNote[lang]}</p>
                    </div>
                  )}

                  {business.propertyAmenities && business.propertyAmenities.length > 0 && (
                    <div className="sm:col-span-2 bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-2">
                      <p className="font-bold text-sahyadri-800">{C.amenitiesLabel}</p>
                      <div className="flex flex-wrap gap-x-4 sm:gap-x-5 gap-y-2 text-ink-700">
                        {business.propertyAmenities.map((am, idx) => (
                          <span key={idx} className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" />
                            <span>{am[lang]}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {business.policiesNote && (
                    <div className="sm:col-span-2 bg-white rounded-xl p-3.5 sm:p-4 border border-paper-200 space-y-1">
                      <p className="font-bold text-sahyadri-800">{C.policyLabel}</p>
                      <p className="text-ink-700">{business.policiesNote[lang]}</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* GOOGLE MAPS LOCATION & ADDRESS (Only when provided) */}
            {(business.googleMapsUrl || business.address) && (
              <section className="rounded-2xl bg-paper-50 border border-paper-200 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <h2 className="text-base sm:text-lg font-editorial font-bold text-ink-900 flex items-center gap-2">
                    <Navigation className="w-4 h-4 sm:w-5 sm:h-5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                    <span>{C.locationTitle}</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {business.address ? business.address[lang] : business.location[lang]}
                  </p>
                </div>
                {business.googleMapsUrl && (
                  <a
                    href={business.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sahyadri-800 hover:bg-sahyadri-900 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
                  >
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{C.openInMapsBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </section>
            )}

            {/* PHOTO GALLERY LIGHTBOX */}
            {((isDining || isAdventure) || hasMedium) && business.galleryImages.length > 0 && (
              <section className="pt-6 sm:pt-8 border-t border-paper-200">
                <PhotoGallery
                  photos={business.galleryImages}
                  lang={lang}
                  subjectName={business.name[lang]}
                  heading={
                    isDining
                      ? C.foodPhotosHeading
                      : isAdventure
                        ? C.activityPhotosHeading
                        : undefined
                  }
                />
              </section>
            )}

            {/* FEATURED INSTAGRAM REEL SHOWCASE (Premium Advanced Feature Only) */}
            {hasAdvanced && featuredReel && !business.videoUrl && (
              <section className="pt-6 sm:pt-8 border-t border-paper-200 space-y-4 sm:space-y-5">
                <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900 flex items-center gap-2">
                  <Instagram className="w-5 h-5 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.reelTitle}</span>
                </h2>

                <a
                  href={featuredReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 sm:grid-cols-12 rounded-2xl overflow-hidden bg-sahyadri-950 text-white border border-paper-200 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:min-h-[280px] overflow-hidden">
                    <img
                      src={featuredReel.thumbnail}
                      alt={featuredReel.title[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center group-hover:bg-terracotta-600 group-hover:scale-110 transition-all">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-7 p-4 sm:p-8 flex flex-col justify-between space-y-4 sm:space-y-5 bg-gradient-to-br from-sahyadri-950 via-monsoon-950 to-sahyadri-900">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-ochre-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{featuredReel.location[lang]}</span>
                        <span>· {featuredReel.duration}</span>
                      </span>
                      <h3 className="font-editorial text-lg sm:text-2xl lg:text-3xl font-bold leading-snug group-hover:text-ochre-400 transition-colors">
                        {featuredReel.title[lang]}
                      </h3>
                      {business.contactDisplay.instagramHandle && (
                        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                          {business.contactDisplay.instagramHandle}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#E1306C] to-[#F77737] text-white text-xs sm:text-sm font-bold shadow-md">
                        <Instagram className="w-4 h-4 shrink-0" />
                        <span>{C.watchReel}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </span>
                    </div>
                  </div>
                </a>
              </section>
            )}

            {/* CONTACT & SHARE CONNECTIVITY (Business's Own Direct Contact Only — Never Main Brand Social Links) */}
            <section className="pt-6 sm:pt-8 border-t border-paper-200 space-y-4">
              {discountPercent > 0 && (
                <p
                  title={C.discountOfferLine(discountPercent, discountScope)}
                  className="flex items-start sm:items-center gap-2 px-3.5 py-2.5 rounded-xl bg-terracotta-50 border border-terracotta-600/20 text-xs sm:text-sm font-semibold text-terracotta-800 leading-snug"
                >
                  <Gift className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                  <span>{C.discountOfferLine(discountPercent, discountScope)}</span>
                </p>
              )}

              <h2 className="text-lg sm:text-2xl font-editorial font-bold text-ink-900">
                {hasAdvanced
                  ? C.connectTitlePremium
                  : hasMedium
                    ? C.connectTitleStandard
                    : C.connectTitleBasic}
              </h2>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                {hasMedium && (
                  <a
                    href={directLinks.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackWhatsAppClick(business.id, currentPath);
                      void recordDirectConnectClick(business.slug, 'whatsapp');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl bg-[#25D366] text-white text-xs sm:text-sm font-bold hover:brightness-95 transition-all shadow-xs"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                )}

                <a
                  href={directLinks.telUrl}
                  onClick={() => {
                    void recordDirectConnectClick(business.slug, 'call');
                  }}
                  className={`${hasMedium ? '' : 'col-span-2 sm:col-span-1'} inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl bg-sahyadri-800 text-white text-xs sm:text-sm font-bold hover:bg-sahyadri-900 transition-colors shadow-xs`}
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{dt.callPreview}</span>
                </a>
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
          <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-24 space-y-5">
            <LeadEnquiryForm
              lang={lang}
              business={business}
              sourcePage={currentPath}
              preselectedRoom={selectedRoom}
              preselectedVehicle={selectedVehicle}
              preselectedActivity={selectedActivity}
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
      {/* PHOTO ZOOM LIGHTBOX (Special Menu & Adventure Activity Photos) */}
      {zoomedMenuPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedMenuPhoto.name}
          onClick={() => setZoomedMenuPhoto(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomedMenuPhoto(null)}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-[4/3] w-full bg-paper-100">
              <img
                src={zoomedMenuPhoto.src}
                alt={zoomedMenuPhoto.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 sm:p-5 space-y-2">
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-ink-900">
                {zoomedMenuPhoto.name}
              </h3>
              {zoomedMenuPhoto.safetyNote && (
                <div className="rounded-xl bg-sahyadri-50/70 border border-sahyadri-800/15 p-3 space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sahyadri-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{C.activitySafetyNoteLabel}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {zoomedMenuPhoto.safetyNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
