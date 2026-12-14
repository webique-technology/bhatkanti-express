import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Backpack,
  BedDouble,
  Building2,
  Calendar,
  Camera,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Crown,
  Eye,
  FileText,
  Gift,
  Globe2,
  IndianRupee,
  Info,
  Layers,
  Luggage,
  MapPin,
  MessageSquare,
  Moon,
  Navigation,
  Phone,
  Plane,
  Route,
  Send,
  ShieldAlert,
  Users,
  Utensils,
  Wind,
  X,
  XCircle,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BusinessQrCard } from '../components/BusinessQrCard';
import { LeadEnquiryForm } from '../components/LeadEnquiryForm';
import { PhotoGallery } from '../components/PhotoGallery';
import { ShareBar } from '../components/ShareBar';
import {
  DEMO_BUSINESSES,
  SUBSCRIPTION_TIER_LABELS,
  getBusinessDiscountPercent,
  getDiscountScopeLabel,
} from '../data/businesses';
import { UI } from '../data/i18n';
import type {
  BusinessListing,
  Language,
  LocalizedText,
  TourPriceUnit,
  TourScope,
} from '../types/content';
import { trackQrListingVisit, trackWhatsAppClick } from '../utils/analytics';
import {
  buildDirectConnectLinks,
  recordDirectConnectClick,
  subscribeBusinessEnquiryStats,
} from '../utils/enquiries';
import { buildBusinessProfilePath } from '../utils/router';
import { buildBusinessSharePayload } from '../utils/shareMeta';
import { recordAndSubscribeBusinessVisits } from '../utils/visitors';

interface TravelPackageDetailPageProps {
  lang: Language;
  business: BusinessListing;
  onNavigate: (subpath: string) => void;
  isModalPreview?: boolean;
}

const COPY = {
  mr: {
    parentLabel: 'टूर पॅकेजेस',
    scopeLabels: {
      national: 'राष्ट्रीय सहल (National Tour)',
      international: 'आंतरराष्ट्रीय सहल (International Tour)',
    } as Record<TourScope, string>,
    priceUnitLabels: {
      'per-person': 'प्रति व्यक्ती',
      'per-couple': 'प्रति जोडपे',
      'per-group': 'प्रति गट',
    } as Record<TourPriceUnit, string>,
    navOverview: 'आढावा',
    navTransport: 'वाहने व प्रवास',
    navItinerary: 'वेळापत्रक',
    navGallery: 'फोटो गॅलरी',
    navStay: 'निवास',
    navInclusions: 'समाविष्ट / वगळलेले',
    navAdditional: 'माहिती',
    navBusiness: 'ट्रॅव्हल व्यवसाय',
    // Section headings & accessible titles
    overviewTitle: 'पॅकेज आढावा',
    scopeAria: 'सहल प्रकार',
    destinationAria: 'पर्यटन ठिकाण',
    durationAria: 'कालावधी',
    tourTypeAria: 'सहल श्रेणी',
    priceAria: 'पॅकेज दर',
    routeAria: 'प्रस्थान व परतीचे ठिकाण',
    highlightsLabel: 'प्रमुख वैशिष्ट्ये',
    // Transport & Vehicle Table
    transportTitle: 'उपलब्ध वाहने व प्रवास व्यवस्था',
    transportIncluded: 'पॅकेजमध्ये वाहतूक समाविष्ट',
    transportExcluded: 'वाहतूक पॅकेजमध्ये समाविष्ट नाही',
    colVehicle: 'वाहन',
    colSeating: 'आसन क्षमता',
    colAc: 'एसी प्रकार',
    colLuggage: 'सामान',
    colAction: 'निवडा',
    selectVehicleBtn: 'निवडा',
    selectedBtn: 'निवडले',
    pickupDropAria: 'पिकअप व ड्रॉप ठिकाण',
    localTransportAria: 'स्थानिक पर्यटन वाहतूक',
    flightTrainAria: 'विमान / रेल्वे / क्रूझ तपशील',
    // Itinerary
    itineraryTitle: 'दिवसनिहाय प्रवास वेळापत्रक',
    dayPrefix: 'दिवस',
    expandAll: 'सर्व उघडा',
    collapseAll: 'सर्व बंद करा',
    // Gallery
    galleryKicker: 'सहल छायाचित्रे',
    galleryHeading: 'पॅकेज फोटो गॅलरी',
    // Stay
    stayTitle: 'निवास व्यवस्था',
    stayPhotosLabel: 'निवास छायाचित्रे',
    // Inclusions & Exclusions
    inclusionsExclusionsTitle: 'पॅकेजमध्ये समाविष्ट व वगळलेले',
    includedHeading: 'समाविष्ट (Included)',
    excludedHeading: 'वगळलेले (Excluded)',
    // Additional Info
    additionalTitle: 'अतिरिक्त प्रवास माहिती',
    departureDatesLabel: 'उपलब्ध तारखा',
    bookingReqLabel: 'बुकिंग व आगाऊ रक्कम',
    cancellationLabel: 'रद्द करणे व परतावा धोरण',
    thingsToCarryLabel: 'सोबत आणण्याच्या वस्तू',
    instructionsLabel: 'महत्त्वाच्या सूचना',
    termsLabel: 'अटी व शर्ती',
    // Business Details
    businessSectionTitle: 'ट्रॅव्हल व्यवसाय तपशील',
    viewBusinessProfileBtn: 'व्यवसाय प्रोफाइल पहा',
    allTravelServicesBtn: 'सर्व ट्रॅव्हल सेवा पहा',
    callNowBtn: 'थेट कॉल करा',
    whatsappBtn: 'व्हॉट्सॲप',
    directEnquiryBtn: 'थेट चौकशी पाठवा',
    quickEnquireBtn: 'पॅकेज चौकशी करा',
    visitedLabel: 'भेटी',
    enquiriesLabel: 'चौकश्या',
    discountOfferLine: (pct: number, scope: string) =>
      `भटकंती एक्सप्रेसद्वारे संपर्कावर ${scope} ${pct}% ऐच्छिक सूट (व्यवसाय पुष्टीनुसार लागू).`,
    closeLabel: 'बंद करा',
  },
  hi: {
    parentLabel: 'टूर पैकेज',
    scopeLabels: {
      national: 'राष्ट्रीय यात्रा (National Tour)',
      international: 'अंतर्राष्ट्रीय यात्रा (International Tour)',
    } as Record<TourScope, string>,
    priceUnitLabels: {
      'per-person': 'प्रति व्यक्ति',
      'per-couple': 'प्रति युगल',
      'per-group': 'प्रति समूह',
    } as Record<TourPriceUnit, string>,
    navOverview: 'सारांश',
    navTransport: 'वाहन व परिवहन',
    navItinerary: 'कार्यक्रम',
    navGallery: 'फोटो गैलरी',
    navStay: 'आवास',
    navInclusions: 'शामिल / बाहर',
    navAdditional: 'जानकारी',
    navBusiness: 'ट्रैवल व्यवसाय',
    // Section headings & accessible titles
    overviewTitle: 'पैकेज सारांश',
    scopeAria: 'यात्रा श्रेणी',
    destinationAria: 'गंतव्य स्थान',
    durationAria: 'अवधि',
    tourTypeAria: 'टूर प्रकार',
    priceAria: 'पैकेज मूल्य',
    routeAria: 'प्रस्थान एवं वापसी स्थान',
    highlightsLabel: 'प्रमुख विशेषताएँ',
    // Transport & Vehicle Table
    transportTitle: 'उपलब्ध वाहन एवं परिवहन विवरण',
    transportIncluded: 'परिवहन पैकेज में शामिल है',
    transportExcluded: 'परिवहन पैकेज में शामिल नहीं है',
    colVehicle: 'वाहन',
    colSeating: 'सीटिंग',
    colAc: 'एसी प्रकार',
    colLuggage: 'लगेज',
    colAction: 'चुनें',
    selectVehicleBtn: 'चुनें',
    selectedBtn: 'चयनित',
    pickupDropAria: 'पिकअप एवं ड्रॉप स्थान',
    localTransportAria: 'स्थानीय दर्शनीय परिवहन',
    flightTrainAria: 'फ्लाइट / ट्रेन / क्रूज़ विवरण',
    // Itinerary
    itineraryTitle: 'दिन-वार यात्रा कार्यक्रम',
    dayPrefix: 'दिन',
    expandAll: 'सभी खोलें',
    collapseAll: 'सभी बंद करें',
    // Gallery
    galleryKicker: 'यात्रा तस्वीरें',
    galleryHeading: 'पैकेज फोटो गैलरी',
    // Stay
    stayTitle: 'आवास व्यवस्था',
    stayPhotosLabel: 'होटल तस्वीरें',
    // Inclusions & Exclusions
    inclusionsExclusionsTitle: 'शामिल एवं अस्वीकृत सेवाएँ',
    includedHeading: 'शामिल (Included)',
    excludedHeading: 'शामिल नहीं (Excluded)',
    // Additional Info
    additionalTitle: 'अतिरिक्त यात्रा जानकारी',
    departureDatesLabel: 'उपलब्ध तिथियाँ',
    bookingReqLabel: 'बुकिंग व अग्रिम राशि',
    cancellationLabel: 'रद्दीकरण व रिफंड नीति',
    thingsToCarryLabel: 'साथ ले जाने योग्य वस्तुएँ',
    instructionsLabel: 'महत्वपूर्ण निर्देश',
    termsLabel: 'नियम एवं शर्तें',
    // Business Details
    businessSectionTitle: 'ट्रैवल व्यवसाय विवरण',
    viewBusinessProfileBtn: 'व्यवसाय प्रोफाइल देखें',
    allTravelServicesBtn: 'सभी ट्रैवल सेवाएँ देखें',
    callNowBtn: 'सीधे कॉल करें',
    whatsappBtn: 'व्हाट्सऐप',
    directEnquiryBtn: 'सीधी पूछताछ भेजें',
    quickEnquireBtn: 'पैकेज पूछताछ करें',
    visitedLabel: 'विज़िट',
    enquiriesLabel: 'पूछताछ',
    discountOfferLine: (pct: number, scope: string) =>
      `भटकंती एक्सप्रेस के माध्यम से संपर्क पर ${scope} ${pct}% वैकल्पिक छूट (व्यवसाय पुष्टि के अधीन)।`,
    closeLabel: 'बंद करें',
  },
  en: {
    parentLabel: 'Tour Packages',
    scopeLabels: {
      national: 'National Tour',
      international: 'International Tour',
    } as Record<TourScope, string>,
    priceUnitLabels: {
      'per-person': 'Per Person',
      'per-couple': 'Per Couple',
      'per-group': 'Per Group',
    } as Record<TourPriceUnit, string>,
    navOverview: 'Overview',
    navTransport: 'Vehicles',
    navItinerary: 'Itinerary',
    navGallery: 'Gallery',
    navStay: 'Stay',
    navInclusions: 'Inclusions',
    navAdditional: 'Info',
    navBusiness: 'Operator',
    // Section headings & accessible titles
    overviewTitle: 'Package Overview',
    scopeAria: 'Tour Scope',
    destinationAria: 'Destination',
    durationAria: 'Duration',
    tourTypeAria: 'Tour Type',
    priceAria: 'Package Price',
    routeAria: 'Departure & Return',
    highlightsLabel: 'Highlights',
    // Transport & Vehicle Table
    transportTitle: 'Available Vehicles & Transportation',
    transportIncluded: 'Transportation Included',
    transportExcluded: 'Transportation Excluded',
    colVehicle: 'Vehicle',
    colSeating: 'Capacity',
    colAc: 'Cooling',
    colLuggage: 'Luggage',
    colAction: 'Select',
    selectVehicleBtn: 'Select',
    selectedBtn: 'Selected',
    pickupDropAria: 'Pickup & Drop Location',
    localTransportAria: 'Local Sightseeing Transport',
    flightTrainAria: 'Flight / Train / Cruise Details',
    // Itinerary
    itineraryTitle: 'Day-wise Itinerary',
    dayPrefix: 'Day',
    expandAll: 'Expand All',
    collapseAll: 'Collapse All',
    // Gallery
    galleryKicker: 'Tour Photography',
    galleryHeading: 'Package Photo Gallery',
    // Stay
    stayTitle: 'Accommodation & Stay',
    stayPhotosLabel: 'Property Photos',
    // Inclusions & Exclusions
    inclusionsExclusionsTitle: 'Inclusions & Exclusions',
    includedHeading: 'Included',
    excludedHeading: 'Excluded',
    // Additional Info
    additionalTitle: 'Additional Travel Information',
    departureDatesLabel: 'Departure Dates',
    bookingReqLabel: 'Booking & Advance Payment',
    cancellationLabel: 'Cancellation & Refund Policy',
    thingsToCarryLabel: 'Things to Carry',
    instructionsLabel: 'Important Instructions',
    termsLabel: 'Terms & Conditions',
    // Business Details
    businessSectionTitle: 'Travel Business Details',
    viewBusinessProfileBtn: 'View Business Profile',
    allTravelServicesBtn: 'Browse Travel Services',
    callNowBtn: 'Call Now',
    whatsappBtn: 'WhatsApp',
    directEnquiryBtn: 'Send Enquiry',
    quickEnquireBtn: 'Enquire Now',
    visitedLabel: 'Visits',
    enquiriesLabel: 'Enquiries',
    discountOfferLine: (pct: number, scope: string) =>
      `Optional ${pct}% discount on ${scope} via Bhatkanti Express (subject to business confirmation).`,
    closeLabel: 'Close',
  },
};

function getText(value: LocalizedText | undefined, lang: Language): string {
  if (!value) return '';
  return (value[lang] || value.en || value.mr || value.hi || '').trim();
}

function filterNonEmptyTexts(items: LocalizedText[] | undefined, lang: Language): string[] {
  if (!items || items.length === 0) return [];
  return items.map((item) => getText(item, lang)).filter(Boolean);
}

export function TravelPackageDetailPage({
  lang,
  business,
  onNavigate,
  isModalPreview = false,
}: TravelPackageDetailPageProps) {
  const t = UI[lang];
  const C = COPY[lang];
  const pkg = business.tourPackageDetails;

  const [selectedVehicle, setSelectedVehicle] = useState<string>('');
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [zoomedPhoto, setZoomedPhoto] = useState<{
    src: string;
    title: string;
    caption?: string;
  } | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Track expanded days in itinerary (all expanded by default for immediate reading)
  const itineraryDays = useMemo(() => pkg?.itinerary || [], [pkg]);
  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const initial: Record<number, boolean> = {};
    for (const day of itineraryDays) {
      initial[day.dayNumber] = true;
    }
    setExpandedDays(initial);
  }, [business.slug, itineraryDays]);

  // Analytics & live counters (preserving exact existing behavior)
  useEffect(() => {
    trackQrListingVisit(business.slug, business.name[lang], lang);
  }, [business.slug, business.name, lang]);

  useEffect(() => {
    if (isModalPreview || typeof window === 'undefined') {
      setShowStickyBar(false);
      return;
    }
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setShowStickyBar(maxScroll > 180 && window.scrollY >= Math.min(280, maxScroll * 0.2));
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
    setSelectedVehicle('');
    setZoomedPhoto(null);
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
    const durationMs = startVal === 0 ? 800 : 450;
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

  // Derived data & strict presence checks
  const currentPath = buildBusinessProfilePath(lang, business.slug);
  const sharePath = `/${business.slug}`;
  const planTier = business.planTier;
  const planLabel = SUBSCRIPTION_TIER_LABELS[planTier][lang];
  const PlanIcon = planTier === 'premium' ? Crown : planTier === 'standard' ? Award : Layers;
  const discountPercent = getBusinessDiscountPercent(business);
  const discountScope = getDiscountScopeLabel(business, lang);
  const directLinks = buildDirectConnectLinks(business, lang);
  const sharePayload = buildBusinessSharePayload(business, lang);

  // Overview fields
  const tourScopeText = pkg?.tourScope ? C.scopeLabels[pkg.tourScope] : '';
  const destinationLine = useMemo(() => {
    const parts = [
      getText(pkg?.destinationCity, lang),
      getText(pkg?.destinationState, lang),
      getText(pkg?.destinationCountry, lang),
    ].filter(Boolean);
    return parts.length > 0 ? parts.join(', ') : getText(business.location, lang);
  }, [pkg, business.location, lang]);

  const durationText = getText(pkg?.duration, lang);
  const tourTypeLabels = filterNonEmptyTexts(pkg?.tourTypes, lang);
  const priceAmountText = getText(pkg?.priceAmount, lang);
  const priceUnitText = pkg?.priceUnit ? C.priceUnitLabels[pkg.priceUnit] : '';
  const priceNoteText = getText(pkg?.priceNote, lang);
  const departureText = getText(pkg?.departureLocation, lang) || getText(business.pickupHubs, lang);
  const returnText = getText(pkg?.returnLocation, lang);
  const descriptionText = getText(business.description, lang);
  const shortSummaryText = getText(business.shortSummary, lang);
  const packageHighlights = filterNonEmptyTexts(business.highlights, lang);
  const packageServices = filterNonEmptyTexts(business.services, lang);

  const routeSummary = useMemo(() => {
    if (!departureText && !returnText) return '';
    if (departureText && returnText && departureText === returnText) return departureText;
    return [departureText, returnText].filter(Boolean).join(' → ');
  }, [departureText, returnText]);

  const overviewIconFacts = useMemo(() => {
    const facts: Array<{
      id: string;
      ariaLabel: string;
      value: string;
      sub?: string;
      icon: typeof Globe2;
    }> = [];
    if (tourScopeText) {
      facts.push({ id: 'scope', ariaLabel: C.scopeAria, value: tourScopeText, icon: Globe2 });
    }
    if (destinationLine) {
      facts.push({ id: 'dest', ariaLabel: C.destinationAria, value: destinationLine, icon: MapPin });
    }
    if (durationText) {
      facts.push({ id: 'duration', ariaLabel: C.durationAria, value: durationText, icon: Clock });
    }
    if (tourTypeLabels.length > 0) {
      facts.push({
        id: 'type',
        ariaLabel: C.tourTypeAria,
        value: tourTypeLabels.join(' · '),
        icon: Users,
      });
    }
    if (priceAmountText) {
      facts.push({
        id: 'price',
        ariaLabel: C.priceAria,
        value: priceAmountText,
        sub: priceUnitText || undefined,
        icon: IndianRupee,
      });
    }
    if (routeSummary) {
      facts.push({ id: 'route', ariaLabel: C.routeAria, value: routeSummary, icon: Route });
    }
    return facts;
  }, [C, tourScopeText, destinationLine, durationText, tourTypeLabels, priceAmountText, priceUnitText, routeSummary]);

  // Transport & Available Vehicles (shown ABOVE Itinerary)
  const transport = pkg?.transportation;
  const transportIconFacts = useMemo(() => {
    if (!transport) return [];
    const items: Array<{ id: string; ariaLabel: string; value: string; icon: typeof Car; wide?: boolean }> = [];
    const vType = getText(transport.vehicleType, lang);
    const vCap = getText(transport.vehicleModelOrCapacity, lang);
    const ac = getText(transport.acType, lang);
    const pickup = getText(transport.pickupLocation, lang);
    const drop = getText(transport.dropLocation, lang);
    const local = getText(transport.localSightseeingTransport, lang);
    const flightTrain = getText(transport.flightTrainCruiseDetails, lang);

    if (vType) items.push({ id: 'vtype', ariaLabel: C.colVehicle, value: vType, icon: Car });
    if (vCap) items.push({ id: 'vcap', ariaLabel: C.colSeating, value: vCap, icon: Users });
    if (ac) items.push({ id: 'ac', ariaLabel: C.colAc, value: ac, icon: Wind });
    if (pickup || drop) {
      const pickupDropStr =
        pickup && drop && pickup === drop ? pickup : [pickup, drop].filter(Boolean).join(' → ');
      items.push({
        id: 'pickupDrop',
        ariaLabel: C.pickupDropAria,
        value: pickupDropStr,
        icon: Navigation,
      });
    }
    if (local) {
      items.push({
        id: 'local',
        ariaLabel: C.localTransportAria,
        value: local,
        icon: Compass,
        wide: true,
      });
    }
    if (flightTrain) {
      items.push({
        id: 'flightTrain',
        ariaLabel: C.flightTrainAria,
        value: flightTrain,
        icon: Plane,
        wide: true,
      });
    }
    return items;
  }, [transport, lang, C]);

  const availableVehicles = business.availableVehicles || [];
  const hasTransportation =
    transport?.included !== undefined ||
    Boolean(getText(transport?.includedNote, lang)) ||
    transportIconFacts.length > 0 ||
    availableVehicles.length > 0;

  // Itinerary
  const hasItinerary = itineraryDays.length > 0;
  const allDaysExpanded =
    hasItinerary && itineraryDays.every((d) => expandedDays[d.dayNumber] !== false);

  // Gallery (shown directly BELOW Itinerary)
  const hasGallery = Boolean(business.galleryImages && business.galleryImages.length > 0);

  // Accommodations
  const validAccommodations = useMemo(() => {
    if (!pkg?.accommodations) return [];
    return pkg.accommodations.filter(
      (acc) =>
        Boolean(getText(acc.name, lang)) ||
        Boolean(getText(acc.location, lang)) ||
        Boolean(getText(acc.nights, lang)) ||
        Boolean(getText(acc.roomType, lang)) ||
        Boolean(getText(acc.mealPlan, lang)) ||
        filterNonEmptyTexts(acc.facilities, lang).length > 0 ||
        (acc.photos && acc.photos.length > 0),
    );
  }, [pkg, lang]);
  const hasAccommodations = validAccommodations.length > 0;

  // Inclusions & Exclusions
  const inclusionsList = filterNonEmptyTexts(pkg?.inclusions, lang);
  const exclusionsList = filterNonEmptyTexts(pkg?.exclusions, lang);
  const hasInclusionsSection = inclusionsList.length > 0 || exclusionsList.length > 0;

  // Additional Information
  const departureDatesList = filterNonEmptyTexts(pkg?.departureDates, lang);
  const bookingReqText = getText(pkg?.bookingRequirements, lang);
  const cancellationText = getText(pkg?.cancellationPolicy, lang);
  const thingsToCarryList = filterNonEmptyTexts(pkg?.thingsToCarry, lang);
  const instructionsList = filterNonEmptyTexts(pkg?.importantInstructions, lang);
  const termsList = filterNonEmptyTexts(pkg?.termsAndConditions, lang);
  const fallbackPolicyNote = getText(business.policiesNote, lang);
  const fallbackTollNote = getText(business.inclusionsAndTollNote, lang);

  const hasAdditionalInfo =
    departureDatesList.length > 0 ||
    Boolean(bookingReqText) ||
    Boolean(cancellationText) ||
    thingsToCarryList.length > 0 ||
    instructionsList.length > 0 ||
    termsList.length > 0 ||
    Boolean(fallbackPolicyNote) ||
    Boolean(fallbackTollNote);

  // Travel Business Details
  const operatorProfileMatch = useMemo(() => {
    if (!pkg?.operatorBusinessSlug) return undefined;
    return DEMO_BUSINESSES.find((b) => b.slug === pkg.operatorBusinessSlug);
  }, [pkg?.operatorBusinessSlug]);

  const operatorName =
    getText(pkg?.operatorBusinessName, lang) ||
    (operatorProfileMatch ? getText(operatorProfileMatch.name, lang) : '') ||
    getText(business.name, lang);
  const operatorTagline =
    getText(pkg?.operatorTagline, lang) ||
    (operatorProfileMatch ? getText(operatorProfileMatch.location, lang) : '') ||
    getText(business.location, lang);

  // In-page section nav aligned to exact display order:
  // Overview -> Vehicles/Transport -> Itinerary -> Gallery -> Stay -> Inclusions -> Info -> Operator
  const sectionNavItems = useMemo(() => {
    const items: Array<{ id: string; label: string; icon: typeof Compass }> = [
      { id: 'pkg-overview', label: C.navOverview, icon: Compass },
    ];
    if (hasTransportation) items.push({ id: 'pkg-transport', label: C.navTransport, icon: Car });
    if (hasItinerary) items.push({ id: 'pkg-itinerary', label: C.navItinerary, icon: Calendar });
    if (hasGallery) items.push({ id: 'pkg-gallery', label: C.navGallery, icon: Camera });
    if (hasAccommodations) items.push({ id: 'pkg-stay', label: C.navStay, icon: BedDouble });
    if (hasInclusionsSection) {
      items.push({ id: 'pkg-inclusions', label: C.navInclusions, icon: CheckCircle2 });
    }
    if (hasAdditionalInfo) items.push({ id: 'pkg-additional', label: C.navAdditional, icon: Info });
    items.push({ id: 'pkg-business', label: C.navBusiness, icon: Building2 });
    return items;
  }, [
    C,
    hasTransportation,
    hasItinerary,
    hasGallery,
    hasAccommodations,
    hasInclusionsSection,
    hasAdditionalInfo,
  ]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const jumpToItineraryDay = (dayNumber: number) => {
    setExpandedDays((prev) => ({ ...prev, [dayNumber]: true }));
    const el = document.getElementById(`itinerary-day-${dayNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToEnquiry = () => {
    const el = document.getElementById('business-enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: C.parentLabel, subpath: '/tour-packages' },
    { label: business.name[lang] },
  ];

  const markImageFailed = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <div className={`bg-white overflow-x-hidden ${!isModalPreview ? 'pb-24 lg:pb-0' : ''}`}>
      {/* =====================================================================
          HERO BANNER — PACKAGE COVER IMAGE & ICON-LED METADATA
      ====================================================================== */}
      <section className="relative w-full min-h-[300px] sm:min-h-[440px] lg:min-h-[500px] flex items-end bg-sahyadri-950 overflow-hidden">
        {!failedImages[business.coverImage] ? (
          <img
            src={business.coverImage}
            alt={business.name[lang]}
            referrerPolicy="no-referrer"
            onError={() => markImageFailed(business.coverImage)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-sahyadri-950 via-monsoon-950 to-sahyadri-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/55 to-black/25" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-10 sm:pb-12 space-y-4 text-white">
          <div className="overflow-x-auto no-scrollbar">
            <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          </div>

          <div className="max-w-4xl space-y-3">
            {/* Unboxed icon-led meta line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-ochre-400">
              {tourScopeText && (
                <span className="inline-flex items-center gap-1.5" title={C.scopeAria}>
                  <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tourScopeText}</span>
                </span>
              )}
              {tourScopeText && durationText && (
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
              )}
              {durationText && (
                <span
                  className="inline-flex items-center gap-1.5 text-white tabular-nums"
                  title={C.durationAria}
                >
                  <Clock className="w-4 h-4 text-ochre-400 shrink-0" aria-hidden="true" />
                  <span>{durationText}</span>
                </span>
              )}
              {(tourScopeText || durationText) && (
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1.5 ${
                  planTier === 'premium'
                    ? 'text-ochre-400'
                    : planTier === 'standard'
                      ? 'text-sahyadri-100'
                      : 'text-white/80'
                }`}
              >
                <PlanIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{planLabel}</span>
              </span>
            </div>

            <div className="flex items-start sm:items-center gap-3.5">
              {business.logo && !failedImages[business.logo] && (
                <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-xl sm:rounded-2xl bg-white/95 border border-white/60 shadow-lg overflow-hidden flex items-center justify-center shrink-0">
                  <img
                    src={business.logo}
                    alt={`${operatorName} logo`}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(business.logo!)}
                    className="w-full h-full object-contain p-1.5"
                  />
                </div>
              )}
              <h1 className="font-editorial text-2xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight drop-shadow-sm text-balance">
                {business.name[lang]}
              </h1>
            </div>

            {shortSummaryText && (
              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-3xl">
                {shortSummaryText}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5 text-xs sm:text-sm">
              {destinationLine && (
                <span
                  className="font-semibold text-ochre-400 inline-flex items-center gap-1.5 min-w-0"
                  title={C.destinationAria}
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="break-words">{destinationLine}</span>
                </span>
              )}

              {destinationLine && (
                <span aria-hidden="true" className="text-white/40 hidden sm:inline">
                  ·
                </span>
              )}

              <div className="flex items-center gap-x-3.5 tabular-nums">
                <span
                  className="inline-flex items-center gap-1.5 font-semibold text-white"
                  title={C.visitedLabel}
                  aria-live="polite"
                >
                  <Eye className="w-4 h-4 text-ochre-400 shrink-0" aria-hidden="true" />
                  <span>{liveVisitCount === null ? '--' : animatedVisitCount.toLocaleString('en-IN')}</span>
                </span>

                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>

                <span
                  className="inline-flex items-center gap-1.5 font-semibold text-white"
                  title={C.enquiriesLabel}
                  aria-live="polite"
                >
                  <Send className="w-3.5 h-3.5 text-ochre-400 shrink-0" aria-hidden="true" />
                  <span>{liveLeadCount === null ? '--' : liveLeadCount.toLocaleString('en-IN')}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          IN-PAGE ICON SECTION NAVIGATION BAR
      ====================================================================== */}
      <div className="border-b border-paper-200 bg-paper-50/90">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label={C.overviewTitle}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2.5"
          >
            {sectionNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-ink-700 hover:text-sahyadri-900 hover:bg-white border border-transparent hover:border-paper-200 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* =====================================================================
          MAIN TWO-COLUMN LAYOUT: PACKAGE CONTENT (LEFT) + ENQUIRY SIDEBAR (RIGHT)
      ====================================================================== */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-7 sm:py-11 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* LEFT MAIN COLUMN */}
          <div className="lg:col-span-8 min-w-0 space-y-10 sm:space-y-12">
            {/* ===============================================================
                1. PACKAGE OVERVIEW (ICON-LED KEY FACTS — NO VERBOSE LABELS)
            ================================================================ */}
            <section id="pkg-overview" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5 pb-3 border-b border-paper-200">
                <Compass className="w-6 h-6 text-terracotta-600 shrink-0" aria-hidden="true" />
                <span>{C.overviewTitle}</span>
              </h2>

              {overviewIconFacts.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {overviewIconFacts.map((fact) => {
                    const Icon = fact.icon;
                    return (
                      <div
                        key={fact.id}
                        title={fact.ariaLabel}
                        aria-label={`${fact.ariaLabel}: ${fact.value}`}
                        className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-paper-50/80 border border-paper-200"
                      >
                        <span className="w-9 h-9 rounded-lg bg-white border border-paper-200 flex items-center justify-center text-sahyadri-800 shrink-0">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 pt-0.5">
                          <p className="text-sm font-bold text-ink-900 leading-snug tabular-nums break-words">
                            {fact.value}
                          </p>
                          {fact.sub && (
                            <p className="text-xs font-medium text-sahyadri-800 mt-0.5">
                              {fact.sub}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {priceNoteText && (
                <p className="text-xs sm:text-sm text-ink-600 leading-relaxed flex items-start gap-2">
                  <Info className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{priceNoteText}</span>
                </p>
              )}

              {descriptionText && (
                <p className="text-sm sm:text-base text-ink-700 leading-[1.8] max-w-prose">
                  {descriptionText}
                </p>
              )}

              {packageHighlights.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {packageHighlights.map((hl, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-ink-800 py-1"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              )}

              {!hasItinerary && packageServices.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {packageServices.map((svc, idx) => (
                    <li
                      key={idx}
                      className="p-3.5 rounded-xl bg-paper-50 border border-paper-200 flex items-start gap-2.5 text-sm text-ink-800"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{svc}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* ===============================================================
                2. AVAILABLE VEHICLES & TRANSPORTATION (ABOVE ITINERARY — TABLE FORMAT)
            ================================================================ */}
            {hasTransportation && (
              <section
                id="pkg-transport"
                className="scroll-mt-24 pt-8 border-t border-paper-200 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                    <Car className="w-6 h-6 text-terracotta-600 shrink-0" aria-hidden="true" />
                    <span>{C.transportTitle}</span>
                  </h2>

                  {transport?.included !== undefined && (
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold shrink-0 ${
                        transport.included === false ? 'text-terracotta-700' : 'text-sahyadri-800'
                      }`}
                    >
                      {transport.included === false ? (
                        <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {transport.included === false
                          ? C.transportExcluded
                          : C.transportIncluded}
                      </span>
                    </span>
                  )}
                </div>

                {/* User-Friendly Available Vehicles Table */}
                {availableVehicles.length > 0 && (
                  <div className="rounded-2xl border border-paper-200 bg-white overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[580px]">
                        <thead>
                          <tr className="bg-sahyadri-950 text-white text-xs font-semibold">
                            <th scope="col" className="py-3.5 pl-4 pr-3">
                              <span className="inline-flex items-center gap-1.5">
                                <Car className="w-3.5 h-3.5 text-ochre-400 shrink-0" aria-hidden="true" />
                                <span>{C.colVehicle}</span>
                              </span>
                            </th>
                            <th scope="col" className="py-3.5 px-3 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5">
                                <Users className="w-3.5 h-3.5 text-ochre-400 shrink-0" aria-hidden="true" />
                                <span>{C.colSeating}</span>
                              </span>
                            </th>
                            <th scope="col" className="py-3.5 px-3 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5">
                                <Wind className="w-3.5 h-3.5 text-ochre-400 shrink-0" aria-hidden="true" />
                                <span>{C.colAc}</span>
                              </span>
                            </th>
                            <th scope="col" className="py-3.5 px-3 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5">
                                <Luggage className="w-3.5 h-3.5 text-ochre-400 shrink-0" aria-hidden="true" />
                                <span>{C.colLuggage}</span>
                              </span>
                            </th>
                            <th scope="col" className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                              {C.colAction}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-paper-200 text-sm">
                          {availableVehicles.map((veh) => {
                            const vehName = getText(veh.name, lang);
                            const vehCat = getText(veh.category, lang);
                            const vehSeating = getText(veh.seating, lang);
                            const vehAc = getText(veh.acType, lang);
                            const vehLuggage = getText(veh.luggageNote, lang);
                            const isPicked = selectedVehicle === vehName;

                            return (
                              <tr
                                key={veh.id}
                                className={`transition-colors ${
                                  isPicked
                                    ? 'bg-terracotta-50/55'
                                    : 'hover:bg-paper-50/80'
                                }`}
                              >
                                <td className="py-3.5 pl-4 pr-3">
                                  <div className="flex items-center gap-3 min-w-[200px]">
                                    {veh.image && !failedImages[veh.image] && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setZoomedPhoto({
                                            src: veh.image!,
                                            title: vehName,
                                            caption: `${vehSeating} · ${vehAc}`,
                                          })
                                        }
                                        className="w-16 h-12 rounded-lg overflow-hidden bg-paper-100 border border-paper-200 shrink-0 cursor-pointer block"
                                      >
                                        <img
                                          src={veh.image}
                                          alt={vehName}
                                          loading="lazy"
                                          referrerPolicy="no-referrer"
                                          onError={() => markImageFailed(veh.image!)}
                                          className="w-full h-full object-cover"
                                        />
                                      </button>
                                    )}
                                    <div className="min-w-0">
                                      <p className="font-bold text-ink-900 leading-snug">
                                        {vehName}
                                      </p>
                                      {vehCat && (
                                        <p className="text-xs text-ink-500 mt-0.5">{vehCat}</p>
                                      )}
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3.5 px-3 text-xs sm:text-sm font-medium text-ink-800 whitespace-nowrap tabular-nums">
                                  {vehSeating}
                                </td>
                                <td className="py-3.5 px-3 text-xs sm:text-sm font-medium text-ink-800 whitespace-nowrap">
                                  {vehAc}
                                </td>
                                <td className="py-3.5 px-3 text-xs text-ink-600 whitespace-nowrap">
                                  {vehLuggage}
                                </td>
                                <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedVehicle(vehName);
                                      scrollToEnquiry();
                                    }}
                                    className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                                      isPicked
                                        ? 'bg-sahyadri-800 text-white'
                                        : 'bg-terracotta-600 text-white hover:bg-terracotta-700'
                                    }`}
                                  >
                                    {isPicked && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                                    <span>{isPicked ? C.selectedBtn : C.selectVehicleBtn}</span>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Compact Icon-Led Transport Specs (Pickup/Drop, Local Sightseeing, Flight/Train) */}
                {transportIconFacts.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {transportIconFacts.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.id}
                          title={item.ariaLabel}
                          aria-label={`${item.ariaLabel}: ${item.value}`}
                          className={`flex items-start gap-3 p-3.5 rounded-xl bg-paper-50/75 border border-paper-200 ${
                            item.wide ? 'sm:col-span-2' : ''
                          }`}
                        >
                          <span className="w-8 h-8 rounded-lg bg-white border border-paper-200 flex items-center justify-center text-sahyadri-800 shrink-0">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <p className="text-xs sm:text-sm font-medium text-ink-800 leading-relaxed pt-1">
                            {item.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* ===============================================================
                3. DAY-WISE ITINERARY (PRESENTABLE TIMELINE UI)
            ================================================================ */}
            {hasItinerary && (
              <section
                id="pkg-itinerary"
                className="scroll-mt-24 pt-8 border-t border-paper-200 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                    <Calendar className="w-6 h-6 text-terracotta-600 shrink-0" aria-hidden="true" />
                    <span>{C.itineraryTitle}</span>
                  </h2>

                  {itineraryDays.length > 1 && (
                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Quick Day Jump Switcher */}
                      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-paper-50 border border-paper-200">
                        {itineraryDays.map((day) => (
                          <button
                            key={day.dayNumber}
                            type="button"
                            onClick={() => jumpToItineraryDay(day.dayNumber)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-ink-700 hover:bg-white hover:text-sahyadri-900 hover:shadow-xs whitespace-nowrap transition-all tabular-nums cursor-pointer"
                          >
                            {C.dayPrefix} {day.dayNumber}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const next: Record<number, boolean> = {};
                          for (const d of itineraryDays) {
                            next[d.dayNumber] = !allDaysExpanded;
                          }
                          setExpandedDays(next);
                        }}
                        className="px-3 py-2 rounded-xl border border-paper-200 bg-white hover:border-sahyadri-800 text-xs font-semibold text-ink-700 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                      >
                        {allDaysExpanded ? C.collapseAll : C.expandAll}
                      </button>
                    </div>
                  )}
                </div>

                {/* Vertical Timeline Layout */}
                <div className="relative space-y-5 sm:pl-14">
                  {/* Vertical connecting spine (tablet/desktop) */}
                  {itineraryDays.length > 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute left-5 top-8 bottom-8 w-px bg-paper-200"
                    />
                  )}

                  {itineraryDays.map((day) => {
                    const isOpen = expandedDays[day.dayNumber] !== false;
                    const dayTitle = getText(day.title, lang);
                    const rawSummary = getText(day.summary, lang);
                    const fallbackFromActivities = (day.activities || [])
                      .map((a) => getText(a.activity, lang))
                      .filter(Boolean)
                      .join('. ');
                    const fallbackFromPlaces = filterNonEmptyTexts(day.placesCovered, lang).join(', ');
                    const dayDescription =
                      rawSummary || fallbackFromActivities || fallbackFromPlaces;
                    const dayStay = getText(day.stayDetails, lang);

                    return (
                      <article
                        key={day.dayNumber}
                        id={`itinerary-day-${day.dayNumber}`}
                        className="relative scroll-mt-24 rounded-2xl border border-paper-200 bg-white overflow-hidden shadow-xs"
                      >
                        {/* Timeline Day Node (Desktop/Tablet) */}
                        <div
                          aria-hidden="true"
                          className="hidden sm:flex absolute -left-14 top-5 w-10 h-10 rounded-full bg-sahyadri-900 text-ochre-400 font-editorial font-bold text-sm items-center justify-center ring-4 ring-white tabular-nums"
                        >
                          {String(day.dayNumber).padStart(2, '0')}
                        </div>

                        {/* Day Header */}
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedDays((prev) => ({
                              ...prev,
                              [day.dayNumber]: !isOpen,
                            }))
                          }
                          aria-expanded={isOpen}
                          className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-paper-50/70 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="sm:hidden w-10 h-10 rounded-xl bg-sahyadri-900 text-ochre-400 font-editorial font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                              {String(day.dayNumber).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-terracotta-700 tabular-nums">
                                {C.dayPrefix} {String(day.dayNumber).padStart(2, '0')}
                              </p>
                              <h3 className="font-editorial text-lg sm:text-xl font-bold text-ink-900 leading-snug mt-0.5">
                                {dayTitle}
                              </h3>
                            </div>
                          </div>

                          <ChevronDown
                            className={`w-5 h-5 text-ink-500 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-sahyadri-800' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (dayDescription || dayStay) && (
                          <div className="border-t border-paper-200/80">
                            {dayDescription && (
                              <div className="px-4 sm:px-6 py-4 sm:py-5">
                                <p className="text-sm sm:text-[15px] text-ink-700 leading-[1.8]">
                                  {dayDescription}
                                </p>
                              </div>
                            )}

                            {/* Overnight Stay Footer Strip (Icon Instead of Label) */}
                            {dayStay && (
                              <div className="px-4 sm:px-6 py-3.5 bg-sahyadri-50/55 border-t border-paper-200 flex items-start gap-2.5 text-xs sm:text-sm text-sahyadri-950 font-medium">
                                <BedDouble
                                  className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{dayStay}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {/* ===============================================================
                4. PHOTO GALLERY (DIRECTLY BELOW ITINERARY)
            ================================================================ */}
            {hasGallery && (
              <section
                id="pkg-gallery"
                className="scroll-mt-24 pt-8 border-t border-paper-200"
              >
                <PhotoGallery
                  photos={business.galleryImages}
                  lang={lang}
                  subjectName={business.name[lang]}
                  kicker={C.galleryKicker}
                  heading={C.galleryHeading}
                />
              </section>
            )}

            {/* ===============================================================
                5. ACCOMMODATION / STAY DETAILS (ICON-LED)
            ================================================================ */}
            {hasAccommodations && (
              <section
                id="pkg-stay"
                className="scroll-mt-24 pt-8 border-t border-paper-200 space-y-5"
              >
                <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                  <BedDouble className="w-6 h-6 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.stayTitle}</span>
                </h2>

                <div className="space-y-5">
                  {validAccommodations.map((stay) => {
                    const stayName = getText(stay.name, lang);
                    const stayPropType = getText(stay.propertyType, lang);
                    const stayLoc = getText(stay.location, lang);
                    const stayNights = getText(stay.nights, lang);
                    const stayRoomType = getText(stay.roomType, lang);
                    const stayMealPlan = getText(stay.mealPlan, lang);
                    const stayFacilities = filterNonEmptyTexts(stay.facilities, lang);
                    const stayPhotos = stay.photos || [];

                    return (
                      <article
                        key={stay.id}
                        className="rounded-2xl border border-paper-200 bg-paper-50/50 p-5 sm:p-6 space-y-5"
                      >
                        {(stayName || stayPropType || stayNights) && (
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 border-b border-paper-200">
                            <div className="space-y-1">
                              {stayPropType && (
                                <p className="text-xs font-bold text-terracotta-700">
                                  {stayPropType}
                                </p>
                              )}
                              {stayName && (
                                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-ink-900">
                                  {stayName}
                                </h3>
                              )}
                              {stayLoc && (
                                <p className="text-xs sm:text-sm text-ink-600 inline-flex items-center gap-1.5">
                                  <MapPin
                                    className="w-3.5 h-3.5 text-terracotta-600 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{stayLoc}</span>
                                </p>
                              )}
                            </div>

                            {stayNights && (
                              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-sahyadri-900 tabular-nums shrink-0">
                                <Moon className="w-4 h-4 text-sahyadri-800 shrink-0" aria-hidden="true" />
                                <span>{stayNights}</span>
                              </span>
                            )}
                          </div>
                        )}

                        {/* Icon-led room & meal specs */}
                        {(stayRoomType || stayMealPlan) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                            {stayRoomType && (
                              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-paper-200 font-semibold text-ink-900">
                                <BedDouble
                                  className="w-4 h-4 text-sahyadri-800 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{stayRoomType}</span>
                              </div>
                            )}
                            {stayMealPlan && (
                              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-paper-200 font-semibold text-ink-900">
                                <Utensils
                                  className="w-4 h-4 text-sahyadri-800 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{stayMealPlan}</span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Included facilities */}
                        {stayFacilities.length > 0 && (
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-ink-800">
                            {stayFacilities.map((fac, idx) => (
                              <li key={idx} className="inline-flex items-start gap-2">
                                <CheckCircle2
                                  className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{fac}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Hotel Photos */}
                        {stayPhotos.length > 0 && (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                            {stayPhotos.map((photo, idx) => {
                              const cap = getText(photo.caption, lang);
                              return (
                                <button
                                  key={`${photo.src}-${idx}`}
                                  type="button"
                                  onClick={() =>
                                    setZoomedPhoto({
                                      src: photo.src,
                                      title: stayName || C.stayTitle,
                                      caption: cap,
                                    })
                                  }
                                  aria-label={cap || C.stayPhotosLabel}
                                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-paper-200 border border-paper-200 text-left cursor-pointer"
                                >
                                  {!failedImages[photo.src] ? (
                                    <img
                                      src={photo.src}
                                      alt={cap || stayName || C.stayTitle}
                                      loading="lazy"
                                      referrerPolicy="no-referrer"
                                      onError={() => markImageFailed(photo.src)}
                                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-paper-100 text-ink-500 p-2 text-center text-xs">
                                      {cap || stayName}
                                    </div>
                                  )}
                                  {cap && (
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-2.5 pt-6">
                                      <p className="text-[11px] font-medium text-white line-clamp-1">
                                        {cap}
                                      </p>
                                    </div>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {/* ===============================================================
                6. PACKAGE INCLUSIONS & EXCLUSIONS
            ================================================================ */}
            {hasInclusionsSection && (
              <section
                id="pkg-inclusions"
                className="scroll-mt-24 pt-8 border-t border-paper-200 space-y-5"
              >
                <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900">
                  {C.inclusionsExclusionsTitle}
                </h2>

                <div
                  className={`grid grid-cols-1 ${
                    inclusionsList.length > 0 && exclusionsList.length > 0
                      ? 'md:grid-cols-2'
                      : ''
                  } gap-5`}
                >
                  {inclusionsList.length > 0 && (
                    <div className="rounded-2xl border border-sahyadri-800/20 bg-sahyadri-50/45 p-5 sm:p-6 space-y-3.5">
                      <h3 className="font-editorial text-lg font-bold text-sahyadri-950 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                        <span>{C.includedHeading}</span>
                      </h3>
                      <ul className="space-y-2.5 text-sm text-ink-800">
                        {inclusionsList.map((inc, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                            <CheckCircle2
                              className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exclusionsList.length > 0 && (
                    <div className="rounded-2xl border border-paper-200 bg-paper-50/80 p-5 sm:p-6 space-y-3.5">
                      <h3 className="font-editorial text-lg font-bold text-ink-900 flex items-center gap-2">
                        <XCircle className="w-5 h-5 text-terracotta-600 shrink-0" aria-hidden="true" />
                        <span>{C.excludedHeading}</span>
                      </h3>
                      <ul className="space-y-2.5 text-sm text-ink-700">
                        {exclusionsList.map((exc, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                            <XCircle
                              className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{exc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* ===============================================================
                8. ADDITIONAL TRAVEL INFORMATION
            ================================================================ */}
            {hasAdditionalInfo && (
              <section
                id="pkg-additional"
                className="scroll-mt-24 pt-8 border-t border-paper-200 space-y-5"
              >
                <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                  <Info className="w-6 h-6 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.additionalTitle}</span>
                </h2>

                <div className="space-y-4">
                  {departureDatesList.length > 0 && (
                    <div className="rounded-2xl border border-paper-200 bg-paper-50/60 p-5 space-y-2.5">
                      <h3 className="text-sm font-bold text-sahyadri-900 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                        <span>{C.departureDatesLabel}</span>
                      </h3>
                      <ul className="space-y-1.5 text-sm text-ink-800 tabular-nums">
                        {departureDatesList.map((dtItem, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-terracotta-600 font-bold">
                              ·
                            </span>
                            <span>{dtItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(bookingReqText || cancellationText) && (
                    <div
                      className={`grid grid-cols-1 ${
                        bookingReqText && cancellationText ? 'md:grid-cols-2' : ''
                      } gap-4`}
                    >
                      {bookingReqText && (
                        <div className="rounded-2xl border border-paper-200 bg-white p-5 space-y-2">
                          <h3 className="text-sm font-bold text-ink-900 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-sahyadri-800 shrink-0" aria-hidden="true" />
                            <span>{C.bookingReqLabel}</span>
                          </h3>
                          <p className="text-sm text-ink-700 leading-relaxed">{bookingReqText}</p>
                        </div>
                      )}

                      {cancellationText && (
                        <div className="rounded-2xl border border-paper-200 bg-white p-5 space-y-2">
                          <h3 className="text-sm font-bold text-ink-900 flex items-center gap-2">
                            <ShieldAlert className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                            <span>{C.cancellationLabel}</span>
                          </h3>
                          <p className="text-sm text-ink-700 leading-relaxed">{cancellationText}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {thingsToCarryList.length > 0 && (
                    <div className="rounded-2xl border border-paper-200 bg-white p-5 space-y-3">
                      <h3 className="text-sm font-bold text-ink-900 flex items-center gap-2">
                        <Backpack className="w-4 h-4 text-sahyadri-800 shrink-0" aria-hidden="true" />
                        <span>{C.thingsToCarryLabel}</span>
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-ink-700">
                        {thingsToCarryList.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {instructionsList.length > 0 && (
                    <div className="rounded-2xl border border-paper-200 bg-paper-50/60 p-5 space-y-2.5">
                      <h3 className="text-sm font-bold text-ink-900 flex items-center gap-2">
                        <Info className="w-4 h-4 text-sahyadri-800 shrink-0" aria-hidden="true" />
                        <span>{C.instructionsLabel}</span>
                      </h3>
                      <ul className="space-y-2 text-sm text-ink-700">
                        {instructionsList.map((inst, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed">
                            <span aria-hidden="true" className="text-sahyadri-800 font-bold">
                              ·
                            </span>
                            <span>{inst}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(termsList.length > 0 || fallbackPolicyNote || fallbackTollNote) && (
                    <div className="rounded-2xl border border-paper-200 bg-white p-5 space-y-2.5">
                      <h3 className="text-sm font-bold text-ink-900">{C.termsLabel}</h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-ink-600 leading-relaxed">
                        {termsList.map((term, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-ink-400">
                              ·
                            </span>
                            <span>{term}</span>
                          </li>
                        ))}
                        {fallbackPolicyNote && (
                          <li className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-ink-400">
                              ·
                            </span>
                            <span>{fallbackPolicyNote}</span>
                          </li>
                        )}
                        {fallbackTollNote && (
                          <li className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-ink-400">
                              ·
                            </span>
                            <span>{fallbackTollNote}</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* ===============================================================
                9. TRAVEL BUSINESS DETAILS
            ================================================================ */}
            <section
              id="pkg-business"
              className="scroll-mt-24 pt-8 border-t border-paper-200 space-y-5"
            >
              <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900 flex items-center gap-2.5">
                <Building2 className="w-6 h-6 text-terracotta-600 shrink-0" aria-hidden="true" />
                <span>{C.businessSectionTitle}</span>
              </h2>

              <div className="rounded-2xl border border-paper-200 bg-paper-50/70 p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <p
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        planTier === 'premium'
                          ? 'text-terracotta-700'
                          : planTier === 'standard'
                            ? 'text-sahyadri-800'
                            : 'text-ink-600'
                      }`}
                    >
                      <PlanIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{planLabel}</span>
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-ink-900">
                      {operatorName}
                    </h3>
                    {operatorTagline && (
                      <p className="text-xs sm:text-sm text-ink-600">{operatorTagline}</p>
                    )}
                  </div>

                  {operatorProfileMatch ? (
                    <a
                      href={buildBusinessProfilePath(lang, operatorProfileMatch.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/businesses/${operatorProfileMatch.slug}`);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-sahyadri-800/30 bg-white hover:bg-sahyadri-800 hover:text-white text-sahyadri-900 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>{C.viewBusinessProfileBtn}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={`/${lang}/travel-services`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/travel-services');
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-sahyadri-800/30 bg-white hover:bg-sahyadri-800 hover:text-white text-sahyadri-900 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>{C.allTravelServicesBtn}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {discountPercent > 0 && (
                  <p className="flex items-start sm:items-center gap-2 px-3.5 py-2.5 rounded-xl bg-terracotta-50 border border-terracotta-600/20 text-xs sm:text-sm font-semibold text-terracotta-800 leading-snug">
                    <Gift className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                    <span>{C.discountOfferLine(discountPercent, discountScope)}</span>
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={scrollToEnquiry}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{C.directEnquiryBtn}</span>
                  </button>

                  {business.contactDisplay.whatsappAvailable && (
                    <a
                      href={directLinks.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        trackWhatsAppClick(business.id, currentPath);
                        void recordDirectConnectClick(business.slug, 'whatsapp');
                      }}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:brightness-95 text-white text-xs sm:text-sm font-bold transition-all"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{C.whatsappBtn}</span>
                    </a>
                  )}

                  <a
                    href={directLinks.telUrl}
                    onClick={() => {
                      void recordDirectConnectClick(business.slug, 'call');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sahyadri-800 hover:bg-sahyadri-900 text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{C.callNowBtn}</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-paper-200">
                  <ShareBar
                    lang={lang}
                    title={business.name[lang]}
                    path={sharePath}
                    description={shortSummaryText}
                    coverImage={business.coverImage}
                    location={destinationLine}
                    discountPercent={discountPercent}
                    bookNowLabel={sharePayload.bookNowLabel}
                    discountBadge={sharePayload.discountBadge}
                    buildCustomShareText={sharePayload.buildShareMessage}
                    onBookNowClick={scrollToEnquiry}
                  />
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT STICKY SIDEBAR: PRICE SUMMARY + ENQUIRY FORM + QR CARD */}
          <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-24 space-y-5">
            {(priceAmountText || durationText) && (
              <div className="rounded-2xl border border-sahyadri-800/20 bg-sahyadri-950 text-white p-5 sm:p-6 space-y-4">
                <div className="space-y-1.5">
                  {durationText && (
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ochre-400 tabular-nums">
                      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{durationText}</span>
                      {tourScopeText && (
                        <>
                          <span aria-hidden="true" className="text-white/40">
                            ·
                          </span>
                          <span>{tourScopeText}</span>
                        </>
                      )}
                    </p>
                  )}
                  {priceAmountText && (
                    <p className="font-editorial text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {priceAmountText}
                    </p>
                  )}
                  {priceUnitText && (
                    <p className="text-xs text-white/75">{priceUnitText}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={scrollToEnquiry}
                    className={`${
                      business.contactDisplay.whatsappAvailable ? '' : 'col-span-2 lg:col-span-1'
                    } w-full inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3 rounded-xl bg-terracotta-600 hover:bg-terracotta-500 text-white text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer`}
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{C.quickEnquireBtn}</span>
                  </button>

                  {business.contactDisplay.whatsappAvailable && (
                    <a
                      href={directLinks.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        trackWhatsAppClick(business.id, currentPath);
                        void recordDirectConnectClick(business.slug, 'whatsapp');
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                      <span>{C.whatsappBtn}</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            <LeadEnquiryForm
              lang={lang}
              business={business}
              sourcePage={currentPath}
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

      {/* =====================================================================
          MOBILE-ONLY STICKY ENQUIRY BAR
      ====================================================================== */}
      {!isModalPreview && showStickyBar && (
        <div className="lg:hidden fixed bottom-[68px] inset-x-0 z-40 px-3 pointer-events-none">
          <div className="pointer-events-auto max-w-md mx-auto rounded-2xl bg-white/95 backdrop-blur-md border border-paper-200 shadow-[0_12px_32px_rgba(16,56,43,0.18)] p-2 flex items-center gap-2">
            <a
              href={directLinks.telUrl}
              onClick={() => {
                void recordDirectConnectClick(business.slug, 'call');
              }}
              aria-label={C.callNowBtn}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-sahyadri-800 hover:bg-sahyadri-900 text-white shrink-0 transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>

            {business.contactDisplay.whatsappAvailable && (
              <a
                href={directLinks.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackWhatsAppClick(business.id, currentPath);
                  void recordDirectConnectClick(business.slug, 'whatsapp');
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-xl bg-[#25D366] hover:brightness-95 text-white text-xs font-bold whitespace-nowrap transition-all"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{C.whatsappBtn}</span>
              </a>
            )}

            <button
              type="button"
              onClick={scrollToEnquiry}
              className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-xl bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs font-bold whitespace-nowrap transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{C.quickEnquireBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* =====================================================================
          PHOTO ZOOM LIGHTBOX (Vehicles, Stay & Places Covered Photos)
      ====================================================================== */}
      {zoomedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedPhoto.title}
          onClick={() => setZoomedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomedPhoto(null)}
              aria-label={C.closeLabel}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-[4/3] w-full bg-paper-100">
              <img
                src={zoomedPhoto.src}
                alt={zoomedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 sm:p-5 space-y-1">
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-ink-900">
                {zoomedPhoto.title}
              </h3>
              {zoomedPhoto.caption && (
                <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                  {zoomedPhoto.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
