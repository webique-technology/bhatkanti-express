import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgePercent,
  BedDouble,
  Briefcase,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Eye,
  Gift,
  Home,
  Layers,
  MapPin,
  Mountain,
  PhoneCall,
  Play,
  ShieldCheck,
  Sparkles,
  Trees,
  TrendingUp,
  Users,
  Utensils,
} from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogs';
import {
  DEMO_BUSINESSES,
  FOOD_TYPE_LABELS,
  INSTAGRAM_REELS,
  SUBSCRIPTION_TIER_LABELS,
  SUBSCRIPTION_TIER_RANK,
  isAdventureBusiness,
  isDiningBusiness,
  isStayBusiness,
  isTravelBusiness,
} from '../data/businesses';
import { DESTINATIONS, NASHIK_FAMOUS_SPOT_SLUGS } from '../data/destinations';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { KUMBH_SUBPATH } from '../data/kumbhMela2027';
import { CATEGORIES, REGIONS } from '../data/regionsAndCategories';
import type { Language } from '../types/content';
import { EditorialImage } from '../components/EditorialImage';
import { CategoryIcon, PlatformHeritageSeal } from '../components/HeritageIcons';
import { SectionWave } from '../components/SectionWaves';
import { buildBusinessProfilePath } from '../utils/router';
import { subscribeWebsiteVisits } from '../utils/visitors';

interface HomePageProps {
  lang: Language;
  onNavigate: (subpath: string) => void;
}

interface HeroSlide {
  slug: string;
  image: string;
  coords: string;
  isOfferSlide?: boolean;
  kicker: Record<Language, string>;
  shortLabel: Record<Language, string>;
  subtitle: Record<Language, string>;
  title: Record<Language, string>;
  termsNote?: Record<Language, string>;
  primaryCtaPath?: string;
  primaryCtaLabel?: Record<Language, string>;
  secondaryCtaPath?: string;
  secondaryCtaLabel?: Record<Language, string>;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    slug: 'first-20-business-free-offer',
    isOfferSlide: true,
    image: IMAGES.toptwentibanner,
    coords: 'FIRST 20 ONLY · 0% COMMISSION',
    kicker: {
      mr: 'मर्यादित लॉन्च ऑफर · घाई करा',
      hi: 'सीमित लॉन्च ऑफ़र · जल्दी करें',
      en: 'Limited Launch Offer · Hurry Up',
    },
    shortLabel: {
      mr: 'पहिल्या २० मोफत ऑफर',
      hi: 'पहले २० मुफ़्त ऑफ़र',
      en: 'First 20 Free Offer',
    },
    title: {
      mr: 'पहिल्या २० व्यवसायांसाठी मोफत लिस्टिंग!',
      hi: 'पहले २० व्यवसायों के लिए मुफ़्त लिस्टिंग!',
      en: 'First 20 Businesses Get Listed FREE!',
    },
    subtitle: {
      mr: 'टूर्स-ट्रॅव्हल्स, हॉटेल्स, रिसॉर्ट्स, होमस्टे आणि कॅब मालकांसाठी सुवर्णसंधी — ०% कमिशनवर थेट ग्राहक चौकशी मिळवा.',
      hi: 'टूर्स-ट्रैवल्स, होटल, रिसॉर्ट्स, होमस्टे और कैब मालिकों के लिए सुनहरा अवसर — ०% कमीशन पर सीधे ग्राहक पूछताछ पाएं।',
      en: 'Exclusive launch offer for Tours & Travels, Hotels, Resorts, Homestays & Cab owners — get direct customer leads with 0% commission.',
    },
    termsNote: {
      mr: '*अटी व शर्ती लागू · फक्त पहिल्या २० व्यवसाय मालकांसाठी वैध',
      hi: '*नियम एवं शर्तें लागू · केवल पहले २० व्यवसाय मालिकों के लिए मान्य',
      en: '*Terms & Conditions Apply · Valid exclusively for the first 20 business owners',
    },
    primaryCtaPath: '/list-your-business',
    primaryCtaLabel: {
      mr: 'मोफत लिस्टिंग मिळवा',
      hi: 'मुफ़्त लिस्टिंग पाएं',
      en: 'Claim Free Listing',
    },
    secondaryCtaPath: '/terms-disclaimer',
    secondaryCtaLabel: {
      mr: 'अटी व शर्ती पहा',
      hi: 'नियम व शर्तें देखें',
      en: 'Terms & Conditions',
    },
  },
  {
    slug: 'raigad-fort-maharashtra',
    image: IMAGES.sahyadriFort,
    coords: '18.2347° N · 73.4464° E',
    kicker: { mr: 'सह्याद्री · किल्ले रायगड', hi: 'सह्याद्रि · रायगढ़ किला', en: 'Sahyadri · Raigad Fort' },
    shortLabel: { mr: 'किल्ले रायगड', hi: 'रायगढ़ दुर्ग', en: 'Raigad Fort' },
    subtitle: {
      mr: 'शिवरायांची राजधानी, अभेद्य बुरूज आणि सह्याद्रीच्या धुक्यातील अस्सल प्रवास अनुभव.',
      hi: 'मराठा साम्राज्य की राजधानी, भव्य प्राचीर और सह्याद्रि के बादलों का रोमांच।',
      en: 'Historic hill ramparts, monsoon clouds, and verified heritage trails across the Sahyadri crest.',
    },
    title: {
      mr: 'धुक्यांत उभे सह्याद्रीचे अभेद्य गड-किल्ले',
      hi: 'कोहरे में लिपटे सह्याद्रि के ऐतिहासिक मराठा दुर्ग',
      en: 'Basalt ramparts rising above the Sahyadri mist',
    },
  },
  {
    slug: 'panchavati-nashik',
    image: IMAGES.panchavatiGhats,
    coords: '20.0080° N · 73.7924° E',
    kicker: { mr: 'नाशिक · पंचवटी व गोदावरी घाट', hi: 'नाशिक · पंचवटी और गोदावरी घाट', en: 'Nashik · Panchavati & Godavari' },
    shortLabel: { mr: 'पंचवटी घाट', hi: 'पंचवटी घाट', en: 'Panchavati' },
    subtitle: {
      mr: 'रामकुंड, काळाराम मंदिर आणि गोदावरीच्या शांत पाषाण घाटांची समृद्ध सांस्कृतिक सफर.',
      hi: 'रामकुंड, कालाराम मंदिर और गोदावरी के प्राचीन पाषाण घाटों की प्रामाणिक झलक।',
      en: 'Black-basalt temples, morning river rituals, and centuries of living riverfront heritage.',
    },
    title: {
      mr: 'गोदावरीच्या काठावरील पहाट आणि पाषाण घाट',
      hi: 'गोदावरी तट पर प्रातःकाल और प्राचीन मंदिर',
      en: 'First light across the stone ghats of Panchavati',
    },
  },
  {
    slug: 'trimbakeshwar-jyotirlinga',
    image: IMAGES.trimbakeshwarBrahmagiri,
    coords: '19.9322° N · 73.5307° E',
    kicker: { mr: 'नाशिक · त्र्यंबकेश्वर आणि ब्रह्मगिरी', hi: 'नाशिक · त्र्यंबकेश्वर और ब्रह्मगिरि', en: 'Nashik · Trimbakeshwar & Brahmagiri' },
    shortLabel: { mr: 'त्र्यंबकेश्वर', hi: 'त्र्यंबकेश्वर', en: 'Trimbakeshwar' },
    subtitle: {
      mr: 'ब्रह्मगिरीच्या डोंगररांगांखालील ज्योतिर्लिंग स्थापत्य आणि गोदावरी उगमस्थानाची माहिती.',
      hi: 'ब्रह्मगिरि पर्वत की तलहटी में ज्योतिर्लिंग स्थापत्य और गोदावरी उद्गम मार्गदर्शिका।',
      en: 'Intricate basalt temple spires framed by the vertical cliffs of the Brahmagiri range.',
    },
    title: {
      mr: 'ब्रह्मगिरीच्या कुशीत प्राचीन त्र्यंबकेश्वर',
      hi: 'ब्रह्मगिरि की तलहटी में प्राचीन त्र्यंबकेश्वर',
      en: 'Black-basalt spires beneath Brahmagiri cliffs',
    },
  },
  {
    slug: 'tarkarli-sindhudurg-konkan',
    image: IMAGES.konkanCoast,
    coords: '16.0124° N · 73.4890° E',
    kicker: { mr: 'कोकण · सिंधुदुर्ग आणि तारकर्ली', hi: 'कोंकण · सिंधुदुर्ग और तारकर्ली', en: 'Konkan · Sindhudurg & Tarkarli' },
    shortLabel: { mr: 'कोकण किनारा', hi: 'कोंकण तट', en: 'Konkan Coast' },
    subtitle: {
      mr: 'नारळीच्या बागा, स्वच्छ निळे किनारे आणि अरबी समुद्रातील ऐतिहासिक जलदुर्गांचा प्रवास.',
      hi: 'नारियल के बाग, स्वच्छ नीले तट और अरब सागर के ऐतिहासिक समुद्री दुर्ग।',
      en: 'Laterite headlands, calm Arabian Sea coves, and centuries-old Maratha island fortresses.',
    },
    title: {
      mr: 'जांभ्या दगडातील कोकण किनारा व जलदुर्ग',
      hi: 'कोंकण के शांत तट और समुद्री किले',
      en: 'Laterite headlands and sea forts of Konkan',
    },
  },
];

// Featured Offer Banners — 80% active banner + 20% visible next offer peek with auto-slide
const AD_BANNERS = [
  {
    id: 'ad-igatpuri-stay',
    slug: 'demo-sahyadri-courtyard-homestay-igatpuri',
    subpath: '/businesses/demo-sahyadri-courtyard-homestay-igatpuri',
    image: IMAGES.myanmarGate,
    overlay: 'from-sahyadri-950/92 via-sahyadri-950/55 to-black/15',
    title: {
      mr: 'इगतपुरी होमस्टे विशेष निवास ऑफर',
      hi: 'इगतपुरी होमस्टे विशेष निवास ऑफ़र',
      en: 'Igatpuri Homestay Family Stay Offer',
    },
    cta: { mr: 'ऑफर पहा', hi: 'ऑफ़र देखें', en: 'Explore Offer' },
  },
  {
    id: 'ad-nashik-cabs',
    slug: 'demo-nashik-sahyadri-cabs',
    subpath: '/businesses/demo-nashik-sahyadri-cabs',
    image: IMAGES.gondeshwarTemple,
    overlay: 'from-terracotta-700/92 via-terracotta-700/58 to-black/15',
    title: {
      mr: 'नाशिक–त्र्यंबकेश्वर एसी कॅब विशेष फेरी',
      hi: 'नाशिक–त्र्यंबकेश्वर एसी कैब विशेष यात्रा',
      en: 'Nashik–Trimbakeshwar AC Cab Circuit',
    },
    cta: { mr: 'वाहने पहा', hi: 'वाहन देखें', en: 'View Details' },
  },
  {
    id: 'ad-brahmagiri-resort',
    slug: 'demo-brahmagiri-valley-resort-trimbak',
    subpath: '/businesses/demo-brahmagiri-valley-resort-trimbak',
    image: IMAGES.anjaneriPlateau,
    overlay: 'from-monsoon-950/92 via-monsoon-950/55 to-black/15',
    title: {
      mr: 'ब्रह्मगिरी व्हॅली रिसॉर्ट वीकेंड कॉटेज ऑफर',
      hi: 'ब्रह्मगिरि वैली रिसॉर्ट वीकेंड कॉटेज ऑफ़र',
      en: 'Brahmagiri Valley Resort Weekend Escape',
    },
    cta: { mr: 'खोल्या पहा', hi: 'कमरे देखें', en: 'Explore Stay' },
  },
  {
    id: 'ad-sahyadri-thali',
    slug: 'demo-sahyadri-thali-bhojanalay-nashik',
    subpath: '/businesses/demo-sahyadri-thali-bhojanalay-nashik',
    image: IMAGES.panchavatiGhats,
    overlay: 'from-sahyadri-900/92 via-terracotta-700/55 to-black/15',
    title: {
      mr: 'अस्सल महाराष्ट्रीयन थाळी व कुटुंब भोजनालय',
      hi: 'पारंपरिक महाराष्ट्रीयन थाली एवं भोजनालय',
      en: 'Authentic Maharashtrian Thali & Dining',
    },
    cta: { mr: 'तपशील पहा', hi: 'विवरण देखें', en: 'Explore Now' },
  },
];

// Trailing clone keeps the 20% peek visibly filled on the last slide
const AD_SLIDER_ITEMS = [...AD_BANNERS, AD_BANNERS[0]];

// Clean Business Categories Grid (4 Cards per Row on Mobile & Tablet)
const BUSINESS_CATEGORIES = [
  {
    id: 'tours-travels',
    subpath: '/travel-services',
    icon: Compass,
    accent: 'bg-sahyadri-800 text-ochre-400 group-hover:bg-terracotta-600 group-hover:text-white',
    name: { mr: 'टूर्स ट्रॅव्हल्स', hi: 'टूर्स ट्रैवल्स', en: 'Tours & Travels' },
  },
  {
    id: 'hotels',
    subpath: '/hotels-resorts?sub=heritage-hotel',
    icon: Building2,
    accent: 'bg-terracotta-600 text-white group-hover:bg-sahyadri-800 group-hover:text-ochre-400',
    name: { mr: 'हॉटेल्स', hi: 'होटल्स', en: 'Hotels' },
  },
  {
    id: 'restaurants',
    subpath: '/restaurants-cafes',
    icon: Utensils,
    accent: 'bg-monsoon-900 text-ochre-400 group-hover:bg-terracotta-600 group-hover:text-white',
    name: { mr: 'रेस्टॉरंट्स व कॅफे', hi: 'रेस्तरां व कैफ़े', en: 'Dining & Cafes' },
  },
  {
    id: 'homestays',
    subpath: '/hotels-resorts?sub=homestay',
    icon: Home,
    accent: 'bg-sahyadri-900 text-ochre-400 group-hover:bg-terracotta-600 group-hover:text-white',
    name: { mr: 'होमस्टे', hi: 'होमस्टे', en: 'Homestays' },
  },
  {
    id: 'cab-services',
    subpath: '/travel-services?sub=local-taxi',
    icon: Car,
    accent: 'bg-terracotta-700 text-white group-hover:bg-sahyadri-800 group-hover:text-ochre-400',
    name: { mr: 'कॅब सेवा', hi: 'कैब सेवा', en: 'Cab Services' },
  },
  {
    id: 'tour-packages',
    subpath: '/tour-packages',
    icon: Briefcase,
    accent: 'bg-monsoon-950 text-ochre-400 group-hover:bg-terracotta-600 group-hover:text-white',
    name: { mr: 'टूर पॅकेज', hi: 'टूर पैकेज', en: 'Tour Packages' },
  },
  {
    id: 'resorts',
    subpath: '/hotels-resorts?sub=sahyadri-resort',
    icon: Trees,
    accent: 'bg-sahyadri-800 text-ochre-400 group-hover:bg-terracotta-600 group-hover:text-white',
    name: { mr: 'रिसॉर्ट्स', hi: 'रिसॉर्ट्स', en: 'Resorts' },
  },
  {
    id: 'adventure',
    subpath: '/adventure-experiences',
    icon: Mountain,
    accent: 'bg-terracotta-600 text-white group-hover:bg-sahyadri-800 group-hover:text-ochre-400',
    name: { mr: 'ॲडव्हेंचर', hi: 'एडवेंचर', en: 'Adventure' },
  },
];

// Welcome Section — 3 Core Travel Service Cards (Desktop 3-Card Showcase + Mobile Auto Carousel)
const WELCOME_SERVICE_CARDS = [
  {
    id: 'tours-travels',
    subpath: '/travel-services',
    image: IMAGES.vehicleAcSuv,
    icon: Car,
    title: {
      mr: 'Tours & Travels',
      hi: 'Tours & Travels',
      en: 'Tours & Travels',
    },
    subtitle: {
      mr: 'एसी कॅब, एसयूव्ही, टेम्पो ट्रॅव्हलर व महाराष्ट्र टूर पॅकेजेस',
      hi: 'एसी कैब, एसयूवी, टेम्पो ट्रैवलर और महाराष्ट्र टूर पैकेज',
      en: 'AC Cabs, SUVs, Tempo Travellers & Maharashtra Tour Packages',
    },
    cta: {
      mr: 'ट्रॅव्हल्स पहा',
      hi: 'ट्रैवल्स देखें',
      en: 'Explore Travels',
    },
  },
  {
    id: 'hotels-restaurants',
    subpath: '/hotels-resorts',
    image: IMAGES.roomDeluxeCourtyard,
    icon: BedDouble,
    title: {
      mr: 'Hotels & Restaurants',
      hi: 'Hotels & Restaurants',
      en: 'Hotels & Restaurants',
    },
    subtitle: {
      mr: 'हॉटेल्स, रिसॉर्ट्स, होमस्टे व अस्सल स्थानिक रेस्टॉरंट्स',
      hi: 'होटल, रिसॉर्ट्स, होमस्टे और पारंपरिक रेस्तरां',
      en: 'Hotels, Resorts, Homestays & Local Dining',
    },
    cta: {
      mr: 'हॉटेल्स पहा',
      hi: 'होटल देखें',
      en: 'Explore Stays',
    },
  },
  {
    id: 'camping-adventure',
    subpath: '/adventure-experiences',
    image: '/src/assets/images/sahyadri_camping_adventure_1796917115363.jpg',
    icon: Mountain,
    title: {
      mr: 'Camping & Adventure',
      hi: 'Camping & Adventure',
      en: 'Camping & Adventure',
    },
    subtitle: {
      mr: 'कॅम्पिंग साइट्स, ट्रेकिंग, जलक्रीडा व निसर्ग अनुभव',
      hi: 'कैंपिंग साइट्स, ट्रेकिंग, वाटर स्पोर्ट्स और नेचर अनुभव',
      en: 'Camping Sites, Trekking, Water Activities & Outdoor Experiences',
    },
    cta: {
      mr: 'ॲडव्हेंचर पहा',
      hi: 'एडवेंचर देखें',
      en: 'Explore Adventure',
    },
  },
] as const;

// Why List Your Business on Bhatkanti Express — 4 Concrete Benefits
const WHY_LIST_BENEFITS = [
  {
    num: '01',
    icon: BadgePercent,
    title: {
      mr: '०% बुकिंग कमिशन · निश्चित योजना',
      hi: '०% बुकिंग कमीशन · निश्चित योजना',
      en: '0% Booking Commission',
    },
    desc: {
      mr: 'प्रत्येक बुकिंगवर कोणतेही कमिशन नाही. फक्त पारदर्शक मासिक किंवा वार्षिक लिस्टिंग शुल्क आणि १००% उत्पन्न तुमचे.',
      hi: 'किसी भी बुकिंग पर कोई कमीशन नहीं। केवल पारदर्शी मासिक या वार्षिक लिस्टिंग शुल्क और १००% कमाई आपकी।',
      en: 'Keep 100% of every booking. Pay only a simple fixed monthly or yearly listing subscription with zero hidden cuts.',
    },
  },
  {
    num: '02',
    icon: PhoneCall,
    title: {
      mr: 'थेट ग्राहक व्हॉट्सॲप व कॉल लीड्स',
      hi: 'सीधे ग्राहक व्हाट्सऐप और कॉल लीड्स',
      en: 'Direct Customer Enquiries',
    },
    desc: {
      mr: 'प्रवासी थेट तुमच्या फोन, व्हॉट्सॲप आणि चौकशी फॉर्मद्वारे संपर्क साधतात — मध्यस्थांशिवाय त्वरित संवाद.',
      hi: 'यात्री सीधे आपके फोन, व्हाट्सऐप और पूछताछ फ़ॉर्म से संपर्क करते हैं — बिना किसी बिचौलिए के।',
      en: 'Travelers contact your business directly via WhatsApp, phone call, or your dedicated enquiry form with no middlemen.',
    },
  },
  {
    num: '03',
    icon: TrendingUp,
    title: {
      mr: 'महाराष्ट्र प्रवासी व रील्स प्रेक्षकवर्ग',
      hi: 'महाराष्ट्र यात्री और रील्स दर्शक वर्ग',
      en: 'Targeted Maharashtra Audience',
    },
    desc: {
      mr: 'नाशिक, कोकण, पुणे आणि सह्याद्री पर्यटन शोधणारे प्रवासी गुगल सर्च आणि इन्स्टाग्राम रील्समधून तुमच्या व्यवसायापर्यंत पोहोचतात.',
      hi: 'नाशिक, कोंकण, पुणे और सह्याद्रि घूमने वाले यात्री गूगल सर्च और इंस्टाग्राम रील्स से आपके व्यवसाय तक पहुंचते हैं।',
      en: 'Reach families, weekend travelers, and trekkers actively searching Maharashtra destination guides via Google SEO & Instagram Reels.',
    },
  },
  {
    num: '04',
    icon: Eye,
    title: {
      mr: 'स्वतंत्र एसईओ पेज व व्हिजिटर काउंटर',
      hi: 'समर्पित एसईओ पेज और विज़िटर काउंटर',
      en: 'Dedicated Profile & Visitor Counter',
    },
    desc: {
      mr: 'खोल्या, वाहने, फोटो गॅलरी, इन्स्टाग्राम रील आणि किती लोकांनी पेज पाहिले याची अचूक नोंद एकाच आकर्षक प्रोफाईलवर.',
      hi: 'कमरे, वाहन, फोटो गैलरी, इंस्टाग्राम रील और कितने लोगों ने आपका पेज देखा, सब कुछ एक समर्पित प्रोफ़ाइल पर।',
      en: 'Showcase rooms, vehicles, photo gallery, and Instagram Reels on your own SEO-indexed page with live visitor tracking.',
    },
  },
];

const CATEGORY_BACKDROP: Record<string, string> = {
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

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const t = UI[lang];
  const [slideIndex, setSlideIndex] = useState(0);
  const [adSlideIdx, setAdSlideIdx] = useState(0);
  const [adPaused, setAdPaused] = useState(false);
  const [expandedDestIdx, setExpandedDestIdx] = useState(0);
  const [activeBizTab, setActiveBizTab] = useState<'travel' | 'stay' | 'dining' | 'adventure'>('travel');
  const [welcomeSlideIdx, setWelcomeSlideIdx] = useState(0);
  const [welcomeSliderPaused, setWelcomeSliderPaused] = useState(false);
  const [liveMonthlyVisits, setLiveMonthlyVisits] = useState<number | null>(null);
  const [animatedVisitors, setAnimatedVisitors] = useState<number>(0);
  const displayedVisitorsRef = useRef<number>(0);

  const welcomeSliderRef = useRef<HTMLDivElement>(null);
  const welcomeScrollRafRef = useRef<number | null>(null);
  const categoryRailRef = useRef<HTMLDivElement>(null);
  const nashikRailRef = useRef<HTMLDivElement>(null);
  const reelsRailRef = useRef<HTMLDivElement>(null);

  // Subscribe to real-time Firestore website traffic counter
  useEffect(() => {
    const unsubscribe = subscribeWebsiteVisits((snapshot) => {
      if (snapshot.monthly !== null) {
        setLiveMonthlyVisits(snapshot.monthly);
      }
    });
    return unsubscribe;
  }, []);

  // Smoothly animate the website visitor counter whenever the live Firestore count loads or updates
  useEffect(() => {
    if (liveMonthlyVisits === null) return;
    const target = liveMonthlyVisits;
    const startVal = displayedVisitorsRef.current;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || startVal === target) {
      displayedVisitorsRef.current = target;
      setAnimatedVisitors(target);
      return;
    }

    let rafId = 0;
    const durationMs = startVal === 0 ? 1200 : 650;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(startVal + (target - startVal) * eased);
      displayedVisitorsRef.current = nextVal;
      setAnimatedVisitors(nextVal);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [liveMonthlyVisits]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (adPaused) return;
    const timer = window.setInterval(() => {
      setAdSlideIdx((prev) => (prev + 1) % AD_BANNERS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [adPaused]);

  const scrollWelcomeToIndex = (index: number) => {
    const container = welcomeSliderRef.current;
    if (!container || container.offsetWidth === 0) return;
    const cards = container.querySelectorAll<HTMLElement>('[data-welcome-slide]');
    const targetCard = cards[index];
    if (!targetCard) return;
    const targetLeft = targetCard.offsetLeft - (container.clientWidth - targetCard.clientWidth) / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  };

  // Automatic smooth horizontal slide for mobile Welcome service carousel
  useEffect(() => {
    if (welcomeSliderPaused) return;
    const timer = window.setInterval(() => {
      const container = welcomeSliderRef.current;
      if (!container || container.offsetWidth === 0) return;
      setWelcomeSlideIdx((prev) => {
        const next = (prev + 1) % WELCOME_SERVICE_CARDS.length;
        scrollWelcomeToIndex(next);
        return next;
      });
    }, 4000);
    return () => window.clearInterval(timer);
  }, [welcomeSliderPaused]);

  useEffect(() => {
    return () => {
      if (welcomeScrollRafRef.current !== null) {
        window.cancelAnimationFrame(welcomeScrollRafRef.current);
      }
    };
  }, []);

  const handleWelcomeSliderScroll = () => {
    const container = welcomeSliderRef.current;
    if (!container) return;
    if (welcomeScrollRafRef.current !== null) {
      window.cancelAnimationFrame(welcomeScrollRafRef.current);
    }
    welcomeScrollRafRef.current = window.requestAnimationFrame(() => {
      const cards = Array.from(container.querySelectorAll<HTMLElement>('[data-welcome-slide]'));
      if (cards.length === 0) return;
      const containerCenter = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Infinity;
      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(cardCenter - containerCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setWelcomeSlideIdx(closestIdx);
    });
  };

  const currentSlide = HERO_SLIDES[slideIndex];
  const nashikDistrictPriority = [
    'trimbakeshwar-jyotirlinga',
    'myanmar-gate-igatpuri',
    'anjaneri-hills-nashik',
    'gondeshwar-temple-sinnar',
    'saptashrungi',
    'nandur-madhmeshwar-bird-sanctuary',
    'upper-vaitarna',
  ];
  const nashikDistrictOutsideCity = DESTINATIONS.filter(
    (d) => d.district.en.trim().toLowerCase() === 'nashik' && !d.categories.includes('nashik-famous-spots'),
  ).sort((a, b) => {
    const rankOf = (slug: string) => {
      const idx = nashikDistrictPriority.findIndex((key) => slug.includes(key));
      return idx === -1 ? 999 : idx;
    };
    const featuredDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    if (featuredDiff !== 0) return featuredDiff;
    return rankOf(a.slug) - rankOf(b.slug);
  });
  const accordionDestinations = nashikDistrictOutsideCity.filter((d) => d.featured).length >= 5
    ? nashikDistrictOutsideCity.filter((d) => d.featured).slice(0, 7)
    : nashikDistrictOutsideCity.slice(0, 7);
  const nearNashikPlaces = DESTINATIONS.filter((d) => d.categories.includes('nashik-famous-spots')).sort((a, b) => {
    const ia = NASHIK_FAMOUS_SPOT_SLUGS.indexOf(a.slug);
    const ib = NASHIK_FAMOUS_SPOT_SLUGS.indexOf(b.slug);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });

  const recentThreeBlogs = [...BLOG_ARTICLES]
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
    .slice(0, 3);

  const travelBusinesses = DEMO_BUSINESSES.filter(isTravelBusiness)
    .sort((a, b) => SUBSCRIPTION_TIER_RANK[b.planTier] - SUBSCRIPTION_TIER_RANK[a.planTier])
    .slice(0, 3);
  const stayBusinesses = DEMO_BUSINESSES.filter(isStayBusiness)
    .sort((a, b) => SUBSCRIPTION_TIER_RANK[b.planTier] - SUBSCRIPTION_TIER_RANK[a.planTier])
    .slice(0, 3);
  const diningBusinesses = DEMO_BUSINESSES.filter(isDiningBusiness)
    .sort((a, b) => SUBSCRIPTION_TIER_RANK[b.planTier] - SUBSCRIPTION_TIER_RANK[a.planTier])
    .slice(0, 3);
  const adventureBusinesses = DEMO_BUSINESSES.filter(isAdventureBusiness)
    .sort((a, b) => SUBSCRIPTION_TIER_RANK[b.planTier] - SUBSCRIPTION_TIER_RANK[a.planTier])
    .slice(0, 3);

  const scrollRail = (ref: React.RefObject<HTMLDivElement | null>, dir: 'left' | 'right') => {
    if (!ref.current) return;
    const distance = Math.max(300, ref.current.clientWidth * 0.72);
    ref.current.scrollBy({ left: dir === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  const go = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  return (
    <div className="overflow-x-clip bg-white">
      {/* =====================================================================
          1. MONUMENTAL TALL ANIMATED HERO
      ====================================================================== */}
      <section
        aria-label="Featured Maharashtra landscapes"
        className="relative w-full min-h-[66svh] sm:min-h-[92vh] lg:min-h-screen flex flex-col justify-between bg-sahyadri-950 overflow-hidden"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.slug}
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <motion.img
              src={currentSlide.image}
              alt={currentSlide.title[lang]}
              referrerPolicy="no-referrer"
              initial={{ scale: 1.08 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 7.5, ease: 'easeOut' }}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sahyadri-950/92 via-black/42 to-black/45" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-4 text-white/60 pointer-events-none"
        >
          <span className="w-px h-16 bg-gradient-to-b from-transparent via-ochre-400/70 to-transparent" />
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.28em] tabular-nums"
            style={{ writingMode: 'vertical-rl' }}
          >
            {currentSlide.coords}
          </span>
          <span className="w-px h-16 bg-gradient-to-b from-transparent via-ochre-400/70 to-transparent" />
        </div>

        <div className="relative z-20 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pt-24 sm:pt-32 pb-16 sm:pb-28">
          <div className="max-w-5xl space-y-4 sm:space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-copy-${currentSlide.slug}`}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4 sm:space-y-6"
              >
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="hidden sm:inline-flex items-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-ochre-400"
                >
                  <span className="w-10 h-0.5 bg-ochre-400" aria-hidden="true" />
                  <span>{currentSlide.kicker[lang]}</span>
                </motion.div>

                <h1 className="font-editorial text-[32px] sm:text-6xl md:text-7xl lg:text-[80px] xl:text-[88px] font-bold text-white leading-[1.12] sm:leading-[1.05] tracking-tight drop-shadow-sm">
                  {currentSlide.title[lang]}
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.14 }}
                  className="hidden sm:block text-sm sm:text-xl text-white/88 leading-relaxed max-w-2xl font-normal"
                >
                  {currentSlide.subtitle[lang]}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="pt-1 sm:pt-2 space-y-3"
                >
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <a
                      href={`/${lang}${currentSlide.primaryCtaPath || `/destinations/${currentSlide.slug}`}`}
                      onClick={go(currentSlide.primaryCtaPath || `/destinations/${currentSlide.slug}`)}
                      className={`group inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-bold rounded-full hover:scale-[1.02] transition-all shadow-xl ${
                        currentSlide.isOfferSlide
                          ? 'bg-ochre-400 text-sahyadri-950 hover:bg-white'
                          : 'bg-terracotta-600 text-white hover:bg-terracotta-500'
                      }`}
                    >
                      {currentSlide.isOfferSlide && <Gift className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />}
                      <span>
                        {currentSlide.primaryCtaLabel ? currentSlide.primaryCtaLabel[lang] : t.hero.readGuide}
                      </span>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </a>
                    <a
                      href={`/${lang}${currentSlide.secondaryCtaPath || '/maharashtra-regions'}`}
                      onClick={go(currentSlide.secondaryCtaPath || '/maharashtra-regions')}
                      className="hidden sm:inline-flex group items-center gap-2 px-5 sm:px-7 py-3.5 sm:py-4 bg-white/12 text-white border border-white/35 text-sm sm:text-base font-semibold rounded-full hover:bg-white hover:text-sahyadri-950 backdrop-blur-md transition-all"
                    >
                      {!currentSlide.isOfferSlide && (
                        <Compass className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:rotate-45" />
                      )}
                      <span>
                        {currentSlide.secondaryCtaLabel ? currentSlide.secondaryCtaLabel[lang] : t.welcome.exploreCta}
                      </span>
                    </a>
                  </div>

                  {currentSlide.termsNote && (
                    <p className="hidden sm:block text-xs sm:text-sm font-medium text-ochre-400/95 tracking-wide">
                      {currentSlide.termsNote[lang]}
                    </p>
                  )}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Hero Bottom Row: Animated Website Visitor Counter + Minimal Slide Controls */}
            <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-end sm:justify-between gap-4">
              <div className="hidden sm:flex flex-wrap items-center gap-4 sm:gap-5">
                {/* Animated Website Visitor Counter */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.25 }}
                  aria-live="polite"
                  className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/20 shadow-lg"
                >
                  <div className="w-9 h-9 rounded-xl bg-ochre-400/20 border border-ochre-400/40 text-ochre-400 flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-editorial text-lg sm:text-2xl font-bold text-white tabular-nums tracking-tight">
                      {liveMonthlyVisits === null ? '--' : animatedVisitors.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-ochre-400">
                      {lang === 'mr'
                        ? 'मासिक वेबसाइट वाचक'
                        : lang === 'hi'
                          ? 'मासिक वेबसाइट विज़िटर'
                          : 'Monthly Website Visitors'}
                    </p>
                  </div>
                </motion.div>

                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = idx === slideIndex;
                    return (
                      <button
                        key={slide.slug}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`${t.hero.goToSlide} ${idx + 1}`}
                        aria-current={active}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          active ? 'w-8 bg-ochre-400' : 'w-2 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setSlideIndex((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label={t.hero.prevSlide}
                  className="w-10 h-10 sm:w-11 sm:h-11 inline-flex items-center justify-center rounded-full border border-white/30 bg-black/25 text-white hover:bg-ochre-400 hover:border-ochre-400 hover:text-sahyadri-950 backdrop-blur-sm transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIndex((p) => (p + 1) % HERO_SLIDES.length)}
                  aria-label={t.hero.nextSlide}
                  className="w-10 h-10 sm:w-11 sm:h-11 inline-flex items-center justify-center rounded-full border border-white/30 bg-black/25 text-white hover:bg-ochre-400 hover:border-ochre-400 hover:text-sahyadri-950 backdrop-blur-sm transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <motion.a
                  href="#welcome-bhatkanti"
                  aria-label="Scroll down"
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-ochre-400 hover:bg-white/15 transition-colors"
                >
                  <ArrowDown className="w-4 h-4" />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-20 -mb-px">
          <SectionWave fillClass="fill-white" variant="double" />
        </div>
      </section>

      {/* =====================================================================
          2. CLEAN WELCOME SECTION + 3-FRAME SHOWCASE (NUMBERS REMOVED)
      ====================================================================== */}
      <section id="welcome-bhatkanti" className="relative bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 md:space-y-12">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-3 text-xs font-semibold text-terracotta-600 tracking-wider">
              <span className="w-7 h-0.5 bg-terracotta-600" aria-hidden="true" />
              <span>{t.welcome.kicker}</span>
              <span className="w-7 h-0.5 bg-terracotta-600" aria-hidden="true" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-ink-900 leading-[1.15]">
              {t.welcome.title}
            </h2>

            <p className="text-base sm:text-lg text-ink-700 leading-relaxed max-w-3xl mx-auto">
              {t.welcome.body1}
            </p>
          </div>

          {/* Desktop: All 3 Service Cards Displayed Side by Side */}
          <div className="hidden md:grid relative grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {WELCOME_SERVICE_CARDS.map((card, idx) => {
              const IconComp = card.icon;
              const isCenter = idx === 1;
              return (
                <a
                  key={card.id}
                  href={`/${lang}${card.subpath}`}
                  onClick={go(card.subpath)}
                  className={`md:col-span-4 group relative overflow-hidden card-hover-lift block ${
                    isCenter
                      ? 'aspect-[4/5] md:aspect-[3/4] rounded-lg shadow-lg'
                      : 'aspect-[4/5] rounded-t-[130px] rounded-b-lg shadow-md'
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.title[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sahyadri-950/92 via-sahyadri-950/32 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white space-y-2.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/15 backdrop-blur-xs border border-white/25 text-ochre-400">
                      <IconComp className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <h3 className={`${isCenter ? 'text-2xl' : 'text-xl'} font-editorial font-semibold leading-snug`}>
                        {card.title[lang]}
                      </h3>
                      <p className="text-xs text-white/85 leading-relaxed line-clamp-2">
                        {card.subtitle[lang]}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-sahyadri-950 text-xs font-bold group-hover:bg-ochre-400 transition-colors shadow-sm">
                      <span>{card.cta[lang]}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            })}

            <div className="hidden lg:block absolute -top-12 right-6 z-10 drop-shadow-sm">
              <PlatformHeritageSeal lang={lang} className="w-26 h-26" />
            </div>
          </div>

          {/* Mobile: Automatic Horizontal Service Carousel with Touch/Swipe Support */}
          <div className="md:hidden space-y-4">
            <div
              ref={welcomeSliderRef}
              onScroll={handleWelcomeSliderScroll}
              onTouchStart={() => setWelcomeSliderPaused(true)}
              onTouchEnd={() => setWelcomeSliderPaused(false)}
              onTouchCancel={() => setWelcomeSliderPaused(false)}
              className="flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth -mx-4 px-4 pb-1"
              aria-label={
                lang === 'mr'
                  ? 'भटकंती एक्सप्रेस प्रमुख सेवा स्लायडर'
                  : lang === 'hi'
                    ? 'भटकंती एक्सप्रेस प्रमुख सेवा स्लाइडर'
                    : 'Bhatkanti Express Core Services Carousel'
              }
            >
              {WELCOME_SERVICE_CARDS.map((card) => {
                const IconComp = card.icon;
                return (
                  <a
                    key={card.id}
                    data-welcome-slide
                    href={`/${lang}${card.subpath}`}
                    onClick={go(card.subpath)}
                    className="group relative w-[84vw] max-w-[340px] shrink-0 snap-center aspect-[4/5] rounded-2xl overflow-hidden shadow-lg bg-sahyadri-950 block"
                  >
                    <img
                      src={card.image}
                      alt={card.title[lang]}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sahyadri-950/92 via-sahyadri-950/32 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white space-y-2.5">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/15 backdrop-blur-xs border border-white/25 text-ochre-400">
                        <IconComp className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-xl font-editorial font-semibold leading-snug">
                          {card.title[lang]}
                        </h3>
                        <p className="text-xs text-white/85 leading-relaxed line-clamp-2">
                          {card.subtitle[lang]}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-sahyadri-950 text-xs font-bold shadow-sm">
                        <span>{card.cta[lang]}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Mobile Carousel Indicator Dots */}
            <div className="flex items-center justify-center gap-2">
              {WELCOME_SERVICE_CARDS.map((card, idx) => {
                const active = idx === welcomeSlideIdx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      setWelcomeSlideIdx(idx);
                      scrollWelcomeToIndex(idx);
                    }}
                    aria-label={card.title[lang]}
                    aria-current={active}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      active ? 'w-8 bg-terracotta-600' : 'w-2.5 bg-paper-300'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <a
              href={`/${lang}/about`}
              onClick={go('/about')}
              className="group inline-flex items-center gap-2 px-6 py-3 bg-sahyadri-800 text-white text-sm font-semibold rounded-full hover:bg-terracotta-600 transition-colors shadow-sm"
            >
              <span>{t.welcome.aboutCta}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. DEEP SAHYADRI EMERALD WAVED SECTION — EXPLORE CATEGORIES CAROUSEL
      ====================================================================== */}
      <SectionWave fillClass="fill-sahyadri-900" bgClass="bg-white" variant="ridge" />
      <section className="bg-sahyadri-900 bg-topo-dark text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-ochre-400 tracking-wider">{t.sections.categoriesKicker}</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">{t.sections.categoriesTitle}</h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollRail(categoryRailRef, 'left')}
                aria-label="Scroll categories left"
                className="w-10 h-10 rounded-md border border-white/25 bg-white/5 hover:bg-ochre-400 hover:text-sahyadri-950 hover:border-ochre-400 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(categoryRailRef, 'right')}
                aria-label="Scroll categories right"
                className="w-10 h-10 rounded-md border border-white/25 bg-white/5 hover:bg-ochre-400 hover:text-sahyadri-950 hover:border-ochre-400 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={categoryRailRef}
            className="flex gap-5 overflow-x-auto no-scrollbar pb-4 pt-2 snap-x snap-mandatory"
          >
            {CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`/${lang}/category/${cat.id}`}
                onClick={go(`/category/${cat.id}`)}
                className="group relative w-[260px] sm:w-[285px] shrink-0 snap-start rounded-lg overflow-hidden bg-sahyadri-950 border border-white/15 hover:border-ochre-400/80 card-hover-lift block"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={CATEGORY_BACKDROP[cat.id] || IMAGES.sahyadriFort}
                    alt={cat.name[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sahyadri-950 via-sahyadri-950/35 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-md bg-sahyadri-950/70 backdrop-blur-xs border border-white/20 flex items-center justify-center text-ochre-400 group-hover:bg-ochre-400 group-hover:text-sahyadri-950 transition-colors">
                    <CategoryIcon id={cat.id} className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-5 space-y-1.5 relative">
                  <h3 className="text-lg font-editorial font-semibold text-white group-hover:text-ochre-400 transition-colors">
                    {cat.name[lang]}
                  </h3>
                  <p className="text-xs text-white/75 leading-relaxed line-clamp-2">{cat.shortDesc[lang]}</p>
                  <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-ochre-400">
                    <span>{t.common.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-ochre-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <SectionWave fillClass="fill-sahyadri-900" bgClass="bg-paper-50" variant="swell" flipY />

      {/* =====================================================================
          3B. FEATURED OFFERS BANNER SLIDER (80% ACTIVE + 20% VISIBLE NEXT PEEK)
      ====================================================================== */}
      <section
        aria-label="Featured Offers"
        onMouseEnter={() => setAdPaused(true)}
        onMouseLeave={() => setAdPaused(false)}
        className="bg-paper-50 pt-8 pb-14 border-b border-paper-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900">
              {lang === 'mr' ? 'विशेष ऑफर्स' : lang === 'hi' ? 'विशेष ऑफ़र' : 'Featured Offers'}
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAdSlideIdx((p) => (p - 1 + AD_BANNERS.length) % AD_BANNERS.length)}
                aria-label="Previous offer banner"
                className="w-10 h-10 rounded-full border border-paper-200 bg-white text-ink-900 hover:bg-terracotta-600 hover:text-white hover:border-terracotta-600 flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setAdSlideIdx((p) => (p + 1) % AD_BANNERS.length)}
                aria-label="Next offer banner"
                className="w-10 h-10 rounded-full border border-paper-200 bg-white text-ink-900 hover:bg-terracotta-600 hover:text-white hover:border-terracotta-600 flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 80% Active Offer + 20% Visible Next Offer Auto-Slide Track */}
          <div className="overflow-hidden rounded-2xl">
            <motion.div
              animate={{ x: `-${adSlideIdx * 80}%` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full"
            >
              {AD_SLIDER_ITEMS.map((banner, idx) => {
                const isActive = idx === adSlideIdx;
                const realIdx = idx % AD_BANNERS.length;
                return (
                  <div
                    key={`${banner.id}-${idx}`}
                    className="w-[80%] shrink-0 pr-3 sm:pr-5"
                  >
                    <a
                      href={buildBusinessProfilePath(lang, banner.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        if (!isActive) {
                          setAdSlideIdx(realIdx);
                          return;
                        }
                        onNavigate(banner.subpath);
                      }}
                      className={`group relative rounded-2xl overflow-hidden min-h-[300px] sm:min-h-[380px] lg:min-h-[450px] flex items-end bg-sahyadri-950 transition-all duration-300 ${
                        isActive
                          ? 'shadow-lg hover:shadow-xl opacity-100'
                          : 'opacity-90 hover:opacity-100 shadow-md'
                      }`}
                    >
                      <img
                        src={banner.image}
                        alt={banner.title[lang]}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${banner.overlay}`} />

                      <div className="relative z-10 p-6 sm:p-9 lg:p-10 max-w-xl space-y-4">
                        <h3 className="font-editorial text-xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug drop-shadow-xs">
                          {banner.title[lang]}
                        </h3>
                        <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-sahyadri-950 text-xs sm:text-sm font-bold rounded-full group-hover:bg-ochre-400 transition-colors shadow-md whitespace-nowrap">
                          <span>{banner.cta[lang]}</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </a>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-2 pt-1">
            {AD_BANNERS.map((banner, idx) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => setAdSlideIdx(idx)}
                aria-label={`Go to offer ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === adSlideIdx ? 'w-10 bg-terracotta-600' : 'w-2.5 bg-paper-200 hover:bg-sahyadri-800/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3B. SIMHASTHA KUMBH MELA 2027 — OFFICIAL INFORMATION SPOTLIGHT BANNER
      ====================================================================== */}
      <section className="bg-white pt-10 pb-2 sm:pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-sahyadri-950 text-white shadow-xl">
            <img
              src={IMAGES.panchavatiGhats}
              alt={
                lang === 'mr'
                  ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभमेळा २०२७'
                  : lang === 'hi'
                    ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला २०२७'
                    : 'Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027'
              }
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sahyadri-950/95 via-sahyadri-950/85 to-terracotta-700/65" />

            <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'mr'
                      ? 'अधिकृत माहिती मार्गदर्शिका · ३१ ऑक्टोबर २०२६ – २४ जुलै २०२८'
                      : lang === 'hi'
                        ? 'आधिकारिक सूचना मार्गदर्शिका · ३१ अक्टूबर २०२६ – २४ जुलाई २०२८'
                        : 'Verified Pilgrim Guide · 31 Oct 2026 – 24 Jul 2028'}
                  </span>
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  {lang === 'mr'
                    ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभमेळा २०२७'
                    : lang === 'hi'
                      ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला २०२७'
                      : 'Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027'}
                </h2>
                <p className="text-xs sm:text-sm lg:text-base text-white/85 leading-relaxed max-w-2xl">
                  {lang === 'mr'
                    ? 'महाराष्ट्र शासन व प्रशासनाच्या अधिकृत अमृत स्नान तारखा, रामकुंड व त्र्यंबकेश्वर तीर्थस्थळे, रेल्वे-विमान-रस्ते प्रवास माहिती, सुरक्षा व शासकीय पोर्टल लिंक एकाच ठिकाणी.'
                    : lang === 'hi'
                      ? 'महाराष्ट्र सरकार और प्रशासन की आधिकारिक अमृत स्नान तिथियाँ, रामकुंड व त्र्यंबकेश्वर तीर्थस्थल, यात्रा जानकारी, सुरक्षा व आधिकारिक पोर्टल एक ही स्थान पर।'
                      : 'Check verified Government of Maharashtra Amrit Snan dates, Ramkund & Trimbakeshwar sacred sites, rail/air/road connectivity, safety advisories, and official portal links.'}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl bg-white/10 border border-white/15 px-2.5 py-3">
                    <p className="text-[10px] uppercase tracking-wider text-ochre-400 font-semibold">
                      {lang === 'mr' ? 'प्रथम स्नान' : lang === 'hi' ? 'प्रथम स्नान' : '1st Snan'}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-1 tabular-nums">
                      {lang === 'mr' ? '२ ऑगस्ट २०२७' : lang === 'hi' ? '२ अगस्त २०२७' : '2 Aug 2027'}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 px-2.5 py-3">
                    <p className="text-[10px] uppercase tracking-wider text-ochre-400 font-semibold">
                      {lang === 'mr' ? 'द्वितीय स्नान' : lang === 'hi' ? 'द्वितीय स्नान' : '2nd Snan'}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-1 tabular-nums">
                      {lang === 'mr' ? '३१ ऑगस्ट २०२७' : lang === 'hi' ? '३१ अगस्त २०२७' : '31 Aug 2027'}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 px-2.5 py-3">
                    <p className="text-[10px] uppercase tracking-wider text-ochre-400 font-semibold">
                      {lang === 'mr' ? 'तृतीय स्नान' : lang === 'hi' ? 'तृतीय स्नान' : '3rd Snan'}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-1 tabular-nums">
                      {lang === 'mr'
                        ? '११–१२ सप्टें. २०२७'
                        : lang === 'hi'
                          ? '११–१२ सितं. २०२७'
                          : '11–12 Sep 2027'}
                    </p>
                  </div>
                </div>

                <a
                  href={`/${lang}${KUMBH_SUBPATH}`}
                  onClick={go(KUMBH_SUBPATH)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-ochre-400 hover:bg-white text-sahyadri-950 text-sm font-bold transition-colors shadow-md"
                >
                  <span>
                    {lang === 'mr'
                      ? 'संपूर्ण सिंहस्थ कुंभ २०२७ माहिती पहा'
                      : lang === 'hi'
                        ? 'संपूर्ण सिंहस्थ कुंभ २०२७ गाइड देखें'
                        : 'Read Complete Simhastha Kumbh 2027 Guide'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. FEATURED DESTINATIONS — FULL-WIDTH EXPANDABLE ACCORDION PANORAMA
      ====================================================================== */}
      <section className="bg-white py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-terracotta-600 tracking-wider">
                {t.sections.featuredDestinationsKicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink-900">
                {t.sections.featuredDestinationsTitle}
              </h2>
              <p className="text-sm sm:text-base text-ink-700">
                {t.sections.featuredDestinationsSubtitle}
              </p>
            </div>
            <a
              href={`/${lang}/destinations`}
              onClick={go('/destinations')}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-sahyadri-800 hover:text-terracotta-600 transition-colors whitespace-nowrap"
            >
              <span>{t.sections.viewAllDestinations}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="hidden lg:flex gap-3.5 h-[520px] w-full">
            {accordionDestinations.map((dest, idx) => {
              const isExpanded = idx === expandedDestIdx;
              return (
                <div
                  key={dest.slug}
                  onMouseEnter={() => setExpandedDestIdx(idx)}
                  onClick={() => {
                    if (isExpanded) {
                      onNavigate(`/destinations/${dest.slug}`);
                    } else {
                      setExpandedDestIdx(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isExpanded) onNavigate(`/destinations/${dest.slug}`);
                      else setExpandedDestIdx(idx);
                    }
                  }}
                  className={`relative rounded-xl overflow-hidden cursor-pointer transition-[flex-grow] duration-500 ease-out bg-sahyadri-950 ${
                    isExpanded ? 'flex-[3.4]' : 'flex-[1]'
                  }`}
                >
                  <img
                    src={dest.coverImage}
                    alt={dest.name[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                      isExpanded ? 'scale-103' : 'scale-100 brightness-80'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isExpanded
                        ? 'bg-gradient-to-t from-black/85 via-black/30 to-transparent'
                        : 'bg-gradient-to-t from-black/85 via-black/35 to-black/20'
                    }`}
                  />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    {isExpanded ? (
                      <div className="space-y-3 max-w-lg">
                        <p className="text-xs font-medium text-ochre-400">
                          {dest.district[lang]} · {REGIONS.find((r) => r.id === dest.region)?.name[lang]}
                        </p>
                        <h3 className="text-3xl font-editorial font-semibold leading-tight">{dest.name[lang]}</h3>
                        <p className="text-sm text-white/85 leading-relaxed line-clamp-2">{dest.introduction[lang]}</p>
                        <div className="pt-2">
                          <a
                            href={`/${lang}/destinations/${dest.slug}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                              onNavigate(`/destinations/${dest.slug}`);
                            }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-sahyadri-950 text-xs font-semibold rounded-md hover:bg-ochre-400 transition-colors"
                          >
                            <span>{t.hero.readGuide}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-[11px] text-white/75 truncate">{dest.district[lang]}</p>
                        <h3 className="text-lg font-editorial font-semibold leading-snug line-clamp-2">
                          {dest.name[lang]}
                        </h3>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:hidden flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory">
            {accordionDestinations.map((dest) => (
              <a
                key={dest.slug}
                href={`/${lang}/destinations/${dest.slug}`}
                onClick={go(`/destinations/${dest.slug}`)}
                className="relative w-[82vw] sm:w-[340px] shrink-0 snap-start aspect-[4/5] rounded-lg overflow-hidden bg-sahyadri-950 block"
              >
                <img
                  src={dest.coverImage}
                  alt={dest.name[lang]}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                  <p className="text-xs text-ochre-400">{dest.district[lang]}</p>
                  <h3 className="text-2xl font-editorial font-semibold">{dest.name[lang]}</h3>
                  <p className="text-xs text-white/80 line-clamp-2">{dest.tagline[lang]}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. BUSINESS CATEGORIES SECTION (ICON + CATEGORY NAME — REPLACES MAP)
      ====================================================================== */}
      <SectionWave fillClass="fill-terracotta-50" bgClass="bg-white" variant="swell" flipX />
      <section className="bg-terracotta-50 bg-topo-light py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-600">
              {lang === 'mr'
                ? 'व्यवसाय श्रेणीनुसार शोधा'
                : lang === 'hi'
                  ? 'व्यवसाय श्रेणी के अनुसार खोजें'
                  : 'Explore By Business Category'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-ink-900">
              {lang === 'mr'
                ? 'टूर्स, हॉटेल्स, रेस्टॉरंट्स व कॅफे, ॲडव्हेंचर आणि कॅब सेवा'
                : lang === 'hi'
                  ? 'टूर्स, होटल, रेस्तरां व कैफ़े, एडवेंचर और कैब सेवाएं'
                  : 'Tours, Hotels, Restaurants & Cafes, Adventure & Cab Services'}
            </h2>
          </div>

          {/* 4 Cards in 1 Row on Mobile & Tablet (App Launcher Style) */}
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-3.5 lg:gap-4">
            {BUSINESS_CATEGORIES.map((cat) => {
              const IconComp = cat.icon;
              return (
                <a
                  key={cat.id}
                  href={`/${lang}${cat.subpath}`}
                  onClick={go(cat.subpath)}
                  className="group rounded-xl sm:rounded-2xl bg-white border border-paper-200 hover:border-terracotta-600 p-2.5 sm:p-4 lg:p-5 flex flex-col items-center text-center gap-2 sm:gap-3 shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`w-10 h-10 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-110 ${cat.accent}`}
                  >
                    <IconComp className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-editorial text-[11px] sm:text-sm font-bold text-ink-900 group-hover:text-terracotta-700 transition-colors leading-tight">
                    {cat.name[lang]}
                  </h3>
                </a>
              );
            })}
          </div>
        </div>
      </section>
      <SectionWave fillClass="fill-sahyadri-950" bgClass="bg-terracotta-50" variant="ridge" />

      {/* =====================================================================
          5B. WHY LIST YOUR BUSINESS ON BHATKANTI EXPRESS + FIRST 20 FREE OFFER
      ====================================================================== */}
      <section className="bg-sahyadri-950 bg-topo-dark text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* LAUNCH OFFER BANNER: FIRST 20 BUSINESSES GET LISTED FREE */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-terracotta-700 via-terracotta-600 to-sahyadri-900 border border-ochre-400/45 p-6 sm:p-8 lg:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
                <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-sahyadri-950/55 border border-ochre-400/50 flex flex-col items-center justify-center text-center shadow-inner">
                  <span className="font-editorial text-3xl sm:text-4xl font-bold text-ochre-400 leading-none tabular-nums">
                    20
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-white mt-1">
                    {lang === 'mr' ? 'मोफत' : lang === 'hi' ? 'मुफ़्त' : 'FREE'}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ochre-400">
                    <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'mr'
                        ? 'लाँच विशेष ऑफर · घाई करा'
                        : lang === 'hi'
                          ? 'लॉन्च विशेष ऑफ़र · जल्दी करें'
                          : 'Limited Launch Offer · Hurry Up'}
                    </span>
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
                    {lang === 'mr'
                      ? 'पहिल्या २० व्यवसायांना वेबसाइटवर मोफत लिस्टिंग!'
                      : lang === 'hi'
                        ? 'पहले २० व्यवसायों को वेबसाइट पर मुफ़्त लिस्टिंग!'
                        : 'First 20 Businesses Get Listed FREE on Our Website!'}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/88 leading-relaxed max-w-2xl">
                    {lang === 'mr'
                      ? 'हॉटेल्स, रिसॉर्ट्स, होमस्टे, टूर्स अँड ट्रॅव्हल्स, कॅब सेवा आणि रेस्टॉरंट्ससाठी मर्यादित संधी — जागा भरण्यापूर्वी आजच नोंदणी करा.'
                      : lang === 'hi'
                        ? 'होटल, रिसॉर्ट्स, होमस्टे, टूर्स एंड ट्रैवल्स, कैब सेवाओं और रेस्तरां के लिए सीमित अवसर — स्लॉट भरने से पहले अभी आवेदन करें।'
                        : 'Hurry up! Hotels, Resorts, Homestays, Tours & Travels, Cab Services, and Restaurants across Maharashtra can claim a free launch listing before the first 20 slots fill up.'}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:items-start lg:items-end gap-2.5">
                <a
                  href={`/${lang}/list-your-business`}
                  onClick={go('/list-your-business')}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white text-sahyadri-950 text-sm sm:text-base font-bold rounded-full hover:bg-ochre-400 transition-all shadow-xl whitespace-nowrap"
                >
                  <span>
                    {lang === 'mr'
                      ? 'मोफत लिस्टिंग मिळवा'
                      : lang === 'hi'
                        ? 'मुफ़्त लिस्टिंग पाएं'
                        : 'Claim Free Listing'}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`/${lang}/terms-disclaimer`}
                  onClick={go('/terms-disclaimer')}
                  className="text-[11px] sm:text-xs font-medium text-white/80 hover:text-ochre-400 underline underline-offset-4 transition-colors"
                >
                  {lang === 'mr'
                    ? '*अटी व शर्ती लागू (Terms & Conditions Apply)'
                    : lang === 'hi'
                      ? '*नियम एवं शर्तें लागू (Terms & Conditions Apply)'
                      : '*Terms & Conditions Apply'}
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Pitch Column */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ochre-400">
                  {lang === 'mr'
                    ? 'हॉटेल्स · टूर्स · होमस्टे · कॅब · रेस्टॉरंट्ससाठी'
                    : lang === 'hi'
                      ? 'होटल · टूर्स · होमस्टे · कैब · रेस्तरां के लिए'
                      : 'For Independent Travel & Stay Providers'}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.12] [text-wrap:balance]">
                  {lang === 'mr'
                    ? 'तुमचा व्यवसाय भटकंती एक्सप्रेसवर का नोंदवावा?'
                    : lang === 'hi'
                      ? 'भटकंती एक्सप्रेस पर अपना व्यवसाय क्यों सूचीबद्ध करें?'
                      : 'Why List Your Business on Bhatkanti Express?'}
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {lang === 'mr'
                    ? 'भटकंती एक्सप्रेस ही प्रवास एजन्सी नसून महाराष्ट्रातील प्रवाशांना थेट स्थानिक व्यवसाय जोडणारा माहिती व शोध मंच आहे. कोणत्याही कमिशनशिवाय तुमच्या व्यवसायाची ओळख वाढवा.'
                    : lang === 'hi'
                      ? 'भटकंती एक्सप्रेस कोई ट्रैवल एजेंसी नहीं, बल्कि महाराष्ट्र के यात्रियों को सीधे स्थानीय व्यवसायों से जोड़ने वाला डिस्कवरी प्लेटफॉर्म है। बिना किसी कमीशन के अपनी पहुंच बढ़ाएं।'
                      : 'Bhatkanti Express is an independent Maharashtra travel discovery platform — not a tour operator or booking broker. Connect directly with travelers planning real trips across Maharashtra.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={`/${lang}/list-your-business`}
                  onClick={go('/list-your-business')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-terracotta-600 text-white text-sm font-bold rounded-full hover:bg-ochre-400 hover:text-sahyadri-950 transition-all shadow-lg whitespace-nowrap"
                >
                  <span>
                    {lang === 'mr'
                      ? 'तुमचा व्यवसाय नोंदवा'
                      : lang === 'hi'
                        ? 'अपना व्यवसाय सूचीबद्ध करें'
                        : 'List Your Business'}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`/${lang}/hotels-resorts`}
                  onClick={go('/hotels-resorts')}
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full border border-white/25 text-white/90 text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <span>
                    {lang === 'mr'
                      ? 'लिस्टिंग नमुने पहा'
                      : lang === 'hi'
                        ? 'लिस्टिंग उदाहरण देखें'
                        : 'View Sample Listings'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-ochre-400" />
                </a>
              </div>
            </div>

            {/* Right 2x2 Numbered Benefit Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {WHY_LIST_BENEFITS.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.num}
                    className="group rounded-2xl bg-sahyadri-900/75 border border-white/12 hover:border-ochre-400/70 p-6 space-y-4 transition-all duration-200 hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-white/8 border border-white/12 text-ochre-400 group-hover:bg-ochre-400 group-hover:text-sahyadri-950 flex items-center justify-center transition-colors">
                        <IconComp className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-editorial text-lg font-bold text-white/35 group-hover:text-ochre-400 tabular-nums transition-colors">
                        {item.num}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-white leading-snug">
                        {item.title[lang]}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                        {item.desc[lang]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <SectionWave fillClass="fill-sahyadri-950" bgClass="bg-sahyadri-50" variant="curve" flipY />

      {/* =====================================================================
          6. POPULAR PLACES NEAR NASHIK — 1-ROW STAGGERED PORTRAIT SLIDER
             (4 VISIBLE IN 1 ROW ON DESKTOP + SMOOTH SLIDER ON MOBILE & TABLET)
      ====================================================================== */}
      <section className="bg-sahyadri-50 bg-topo-light py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-sahyadri-800 tracking-wider">{t.sections.nashikKicker}</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink-900">{t.sections.nashikTitle}</h2>
              <p className="text-sm sm:text-base text-ink-700">{t.sections.nashikSubtitle}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={`/${lang}/category/nashik-famous-spots`}
                onClick={go('/category/nashik-famous-spots')}
                className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sahyadri-800 hover:text-terracotta-600 transition-colors"
              >
                <span>{t.sections.viewAllDestinations}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail(nashikRailRef, 'left')}
                  aria-label="Previous Nashik destinations"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-paper-300 bg-white text-ink-900 hover:bg-sahyadri-800 hover:text-white hover:border-sahyadri-800 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(nashikRailRef, 'right')}
                  aria-label="Next Nashik destinations"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-paper-300 bg-white text-ink-900 hover:bg-sahyadri-800 hover:text-white hover:border-sahyadri-800 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={nashikRailRef}
            className="flex gap-4 lg:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pt-2 pb-4 items-start"
          >
            {nearNashikPlaces.map((place, idx) => (
              <a
                key={place.slug}
                href={`/${lang}/destinations/${place.slug}`}
                onClick={go(`/destinations/${place.slug}`)}
                className={`group relative w-[74vw] sm:w-[44vw] md:w-[34vw] lg:w-[calc((100%-72px)/4)] shrink-0 snap-start rounded-2xl overflow-hidden aspect-[3/4] bg-sahyadri-950 shadow-md card-hover-lift block ${
                  idx % 2 === 1 ? 'lg:mt-10' : ''
                }`}
              >
                <img
                  src={place.coverImage}
                  alt={place.name[lang]}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-600 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sahyadri-950/90 via-sahyadri-950/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                  <p className="text-xs font-medium text-ochre-400 flex items-center gap-1.5 tabular-nums">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {place.distanceFromNashikKm
                        ? `~${place.distanceFromNashikKm} ${t.common.km} · ${place.district[lang]}`
                        : place.district[lang]}
                    </span>
                  </p>
                  <h3 className="text-xl font-editorial font-semibold leading-snug group-hover:text-ochre-400 transition-colors">
                    {place.name[lang]}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-2">{place.tagline[lang]}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. DEEP MONSOON TEAL WAVED SECTION — RECENT 3 TRAVEL BLOG CARDS
      ====================================================================== */}
      <SectionWave fillClass="fill-monsoon-950" bgClass="bg-sahyadri-50" variant="double" />
      <section className="bg-monsoon-950 bg-topo-dark text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-ochre-400 tracking-wider">{t.sections.blogsKicker}</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">{t.sections.blogsTitle}</h2>
            </div>
            <a
              href={`/${lang}/blog`}
              onClick={go('/blog')}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold text-ochre-400 hover:bg-ochre-400 hover:text-sahyadri-950 transition-all whitespace-nowrap"
            >
              <span>{t.sections.viewAllBlogs}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {recentThreeBlogs.map((article) => (
              <a
                key={article.slug}
                href={`/${lang}/blog/${article.slug}`}
                onClick={go(`/blog/${article.slug}`)}
                className="group rounded-2xl overflow-hidden bg-monsoon-900/95 border border-white/14 hover:border-ochre-400/80 card-hover-lift flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={article.coverImage}
                      alt={article.title[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-600 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-monsoon-950/60 via-transparent to-transparent" />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-ochre-400 font-medium">
                      <span>{CATEGORIES.find((c) => c.id === article.category)?.name[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {article.readTimeMinutes} {t.common.minRead}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-editorial font-bold text-white leading-snug group-hover:text-ochre-400 transition-colors">
                      {article.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/78 line-clamp-3 leading-relaxed">
                      {article.deck[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs text-white/75">
                  <span className="tabular-nums">{article.publishedDate}</span>
                  <span className="inline-flex items-center gap-1.5 font-bold text-ochre-400">
                    <span>{t.common.readArticle}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <SectionWave fillClass="fill-monsoon-950" bgClass="bg-white" variant="ridge" flipY />

      {/* =====================================================================
          9. CREATIVE 2-TAB BUSINESS SECTION
             TAB 1: TOURS & TRAVELS (Image, Title, Vehicle Type, Service, Location, Detail Btn)
             TAB 2: HOTELS & RESTAURANTS (Image, Title, Room Type, Amenities, Location, Detail Btn)
      ====================================================================== */}
      <section className="bg-white py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-terracotta-600 tracking-wider">
                {t.sections.businessPreviewKicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink-900">
                {lang === 'mr'
                  ? 'टूर्स · हॉटेल्स · रेस्टॉरंट्स · ॲडव्हेंचर'
                  : lang === 'hi'
                    ? 'टूर्स · होटल · रेस्तरां · एडवेंचर'
                    : 'Tours · Hotels · Dining · Adventure'}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Business discovery category tabs"
              className="inline-flex flex-wrap p-1.5 rounded-2xl bg-paper-100 border border-paper-200 self-start lg:self-end shadow-xs gap-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeBizTab === 'travel'}
                onClick={() => setActiveBizTab('travel')}
                className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeBizTab === 'travel' ? 'text-white' : 'text-ink-700 hover:text-ink-950'
                }`}
              >
                {activeBizTab === 'travel' && (
                  <motion.span
                    layoutId="home-biz-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-sahyadri-800 shadow-sm"
                  />
                )}
                <Car className="w-4 h-4 relative z-10" />
                <span className="relative z-10">
                  {lang === 'mr' ? 'टूर्स व ट्रॅव्हल्स' : lang === 'hi' ? 'टूर्स व ट्रैवल्स' : 'Tours & Travels'}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeBizTab === 'stay'}
                onClick={() => setActiveBizTab('stay')}
                className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeBizTab === 'stay' ? 'text-white' : 'text-ink-700 hover:text-ink-950'
                }`}
              >
                {activeBizTab === 'stay' && (
                  <motion.span
                    layoutId="home-biz-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-terracotta-600 shadow-sm"
                  />
                )}
                <BedDouble className="w-4 h-4 relative z-10" />
                <span className="relative z-10">
                  {lang === 'mr' ? 'हॉटेल्स व रिसॉर्ट्स' : lang === 'hi' ? 'होटल व रिसॉर्ट्स' : 'Hotels & Stays'}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeBizTab === 'dining'}
                onClick={() => setActiveBizTab('dining')}
                className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeBizTab === 'dining' ? 'text-white' : 'text-ink-700 hover:text-ink-950'
                }`}
              >
                {activeBizTab === 'dining' && (
                  <motion.span
                    layoutId="home-biz-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-terracotta-700 shadow-sm"
                  />
                )}
                <Utensils className="w-4 h-4 relative z-10" />
                <span className="relative z-10">
                  {lang === 'mr' ? 'रेस्टॉरंट्स व कॅफे' : lang === 'hi' ? 'रेस्तरां व कैफ़े' : 'Dining & Cafes'}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeBizTab === 'adventure'}
                onClick={() => setActiveBizTab('adventure')}
                className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeBizTab === 'adventure' ? 'text-white' : 'text-ink-700 hover:text-ink-950'
                }`}
              >
                {activeBizTab === 'adventure' && (
                  <motion.span
                    layoutId="home-biz-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-monsoon-950 shadow-sm"
                  />
                )}
                <Mountain className="w-4 h-4 relative z-10" />
                <span className="relative z-10">
                  {lang === 'mr' ? 'ॲडव्हेंचर व अनुभव' : lang === 'hi' ? 'एडवेंचर व अनुभव' : 'Adventure'}
                </span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeBizTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="space-y-8"
            >
              {activeBizTab === 'travel' ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {travelBusinesses.map((biz) => (
                    <article
                      key={biz.id}
                      className="group rounded-2xl overflow-hidden bg-white border border-paper-200 hover:border-sahyadri-800/50 hover:shadow-xl card-hover-lift flex flex-col justify-between"
                    >
                      <div>
                        <a
                          href={buildBusinessProfilePath(lang, biz.slug)}
                          onClick={go(`/businesses/${biz.slug}`)}
                          className="block aspect-[16/10] overflow-hidden"
                        >
                          <EditorialImage
                            src={biz.coverImage}
                            alt={biz.name[lang]}
                            aspectClass="aspect-[16/10]"
                            className="group-hover:[&_img]:scale-108"
                          />
                        </a>

                        <div className="p-6 space-y-3">
                          <p
                            className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                              biz.planTier === 'premium'
                                ? 'text-terracotta-700'
                                : biz.planTier === 'standard'
                                  ? 'text-sahyadri-800'
                                  : 'text-ink-500'
                            }`}
                          >
                            {biz.planTier === 'premium' ? (
                              <Crown className="w-3.5 h-3.5 text-ochre-500" aria-hidden="true" />
                            ) : biz.planTier === 'standard' ? (
                              <Award className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
                            ) : (
                              <Layers className="w-3.5 h-3.5 text-ink-500" aria-hidden="true" />
                            )}
                            <span>{SUBSCRIPTION_TIER_LABELS[biz.planTier][lang]}</span>
                          </p>

                          <h3 className="text-xl font-editorial font-bold leading-[1.2] text-ink-900 group-hover:text-sahyadri-800 transition-colors">
                            <a href={buildBusinessProfilePath(lang, biz.slug)} onClick={go(`/businesses/${biz.slug}`)}>
                              {biz.name[lang]}
                            </a>
                          </h3>

                          {biz.availableVehicles && biz.availableVehicles.length > 0 && (
                            <p className="text-xs sm:text-sm font-semibold text-sahyadri-900 flex items-start gap-2">
                              <Car className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" />
                              <span>{biz.availableVehicles.map((v) => v.category[lang]).join(' · ')}</span>
                            </p>
                          )}

                          {biz.services[0] && (
                            <p className="text-xs sm:text-sm text-ink-600 line-clamp-2 flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                              <span>{biz.services[0][lang]}</span>
                            </p>
                          )}

                          <p className="text-xs font-medium text-ink-500 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" />
                            <span>{biz.location[lang]}</span>
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6">
                        <a
                          href={buildBusinessProfilePath(lang, biz.slug)}
                          onClick={go(`/businesses/${biz.slug}`)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sahyadri-800 text-white text-xs sm:text-sm font-bold hover:bg-terracotta-600 transition-colors"
                        >
                          <span>{t.common.viewDetails}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ) : activeBizTab === 'stay' ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {stayBusinesses.map((biz) => (
                    <article
                      key={biz.id}
                      className="group rounded-2xl overflow-hidden bg-white border border-paper-200 hover:border-terracotta-600/50 hover:shadow-xl card-hover-lift flex flex-col justify-between"
                    >
                      <div>
                        <a
                          href={buildBusinessProfilePath(lang, biz.slug)}
                          onClick={go(`/businesses/${biz.slug}`)}
                          className="block aspect-[16/10] overflow-hidden"
                        >
                          <EditorialImage
                            src={biz.coverImage}
                            alt={biz.name[lang]}
                            aspectClass="aspect-[16/10]"
                            className="group-hover:[&_img]:scale-108"
                          />
                        </a>

                        <div className="p-6 space-y-3">
                          <p
                            className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                              biz.planTier === 'premium'
                                ? 'text-terracotta-700'
                                : biz.planTier === 'standard'
                                  ? 'text-sahyadri-800'
                                  : 'text-ink-500'
                            }`}
                          >
                            {biz.planTier === 'premium' ? (
                              <Crown className="w-3.5 h-3.5 text-ochre-500" aria-hidden="true" />
                            ) : biz.planTier === 'standard' ? (
                              <Award className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
                            ) : (
                              <Layers className="w-3.5 h-3.5 text-ink-500" aria-hidden="true" />
                            )}
                            <span>{SUBSCRIPTION_TIER_LABELS[biz.planTier][lang]}</span>
                          </p>

                          <h3 className="text-xl font-editorial font-bold leading-[1.2] text-ink-900 group-hover:text-terracotta-700 transition-colors">
                            <a href={buildBusinessProfilePath(lang, biz.slug)} onClick={go(`/businesses/${biz.slug}`)}>
                              {biz.name[lang]}
                            </a>
                          </h3>

                          {biz.roomTypes && biz.roomTypes.length > 0 && (
                            <p className="text-xs sm:text-sm font-semibold text-sahyadri-900 flex items-start gap-2">
                              <BedDouble className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                              <span>{biz.roomTypes.map((r) => r.name[lang]).join(' · ')}</span>
                            </p>
                          )}

                          {biz.propertyAmenities && biz.propertyAmenities.length > 0 && (
                            <p className="text-xs text-ink-600 line-clamp-2 flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" />
                              <span>{biz.propertyAmenities.slice(0, 4).map((a) => a[lang]).join(' · ')}</span>
                            </p>
                          )}

                          <p className="text-xs font-medium text-ink-500 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" />
                            <span>{biz.location[lang]}</span>
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6">
                        <a
                          href={buildBusinessProfilePath(lang, biz.slug)}
                          onClick={go(`/businesses/${biz.slug}`)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-terracotta-600 text-white text-xs sm:text-sm font-bold hover:bg-sahyadri-800 transition-colors"
                        >
                          <span>{t.common.viewDetails}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ) : activeBizTab === 'dining' ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {diningBusinesses.map((biz) => (
                    <article
                      key={biz.id}
                      className="group rounded-2xl overflow-hidden bg-white border border-paper-200 hover:border-terracotta-600/50 hover:shadow-xl card-hover-lift flex flex-col justify-between"
                    >
                      <div>
                        <a
                          href={buildBusinessProfilePath(lang, biz.slug)}
                          onClick={go(`/businesses/${biz.slug}`)}
                          className="block aspect-[16/10] overflow-hidden"
                        >
                          <EditorialImage
                            src={biz.coverImage}
                            alt={biz.name[lang]}
                            aspectClass="aspect-[16/10]"
                            className="group-hover:[&_img]:scale-108"
                          />
                        </a>

                        <div className="p-6 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                                biz.planTier === 'premium'
                                  ? 'text-terracotta-700'
                                  : biz.planTier === 'standard'
                                    ? 'text-sahyadri-800'
                                    : 'text-ink-500'
                              }`}
                            >
                              {biz.planTier === 'premium' ? (
                                <Crown className="w-3.5 h-3.5 text-ochre-500" aria-hidden="true" />
                              ) : biz.planTier === 'standard' ? (
                                <Award className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
                              ) : (
                                <Layers className="w-3.5 h-3.5 text-ink-500" aria-hidden="true" />
                              )}
                              <span>{SUBSCRIPTION_TIER_LABELS[biz.planTier][lang]}</span>
                            </p>
                            {biz.foodType && (
                              <span className="text-[11px] font-semibold text-sahyadri-800">
                                {FOOD_TYPE_LABELS[biz.foodType][lang]}
                              </span>
                            )}
                          </div>

                          <h3 className="text-xl font-editorial font-bold leading-[1.2] text-ink-900 group-hover:text-terracotta-700 transition-colors">
                            <a href={buildBusinessProfilePath(lang, biz.slug)} onClick={go(`/businesses/${biz.slug}`)}>
                              {biz.name[lang]}
                            </a>
                          </h3>

                          {biz.diningSpecialties && biz.diningSpecialties.length > 0 && (
                            <p className="text-xs sm:text-sm font-semibold text-sahyadri-900 flex items-start gap-2">
                              <Utensils className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                              <span>{biz.diningSpecialties.slice(0, 2).map((d) => d[lang]).join(' · ')}</span>
                            </p>
                          )}

                          {biz.approxCostPerPerson?.[lang] && (
                            <p className="text-xs text-ink-600 flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0" />
                              <span>{biz.approxCostPerPerson[lang]}</span>
                            </p>
                          )}

                          <p className="text-xs font-medium text-ink-500 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" />
                            <span>{biz.location[lang]}</span>
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6">
                        <a
                          href={buildBusinessProfilePath(lang, biz.slug)}
                          onClick={go(`/businesses/${biz.slug}`)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-terracotta-700 text-white text-xs sm:text-sm font-bold hover:bg-sahyadri-800 transition-colors"
                        >
                          <span>{t.common.viewDetails}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {adventureBusinesses.map((biz) => (
                    <article
                      key={biz.id}
                      className="group rounded-2xl overflow-hidden bg-white border border-paper-200 hover:border-monsoon-900/50 hover:shadow-xl card-hover-lift flex flex-col justify-between"
                    >
                      <div>
                        <a
                          href={buildBusinessProfilePath(lang, biz.slug)}
                          onClick={go(`/businesses/${biz.slug}`)}
                          className="block aspect-[16/10] overflow-hidden"
                        >
                          <EditorialImage
                            src={biz.coverImage}
                            alt={biz.name[lang]}
                            aspectClass="aspect-[16/10]"
                            className="group-hover:[&_img]:scale-108"
                          />
                        </a>

                        <div className="p-6 space-y-3">
                          <p
                            className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                              biz.planTier === 'premium'
                                ? 'text-terracotta-700'
                                : biz.planTier === 'standard'
                                  ? 'text-sahyadri-800'
                                  : 'text-ink-500'
                            }`}
                          >
                            {biz.planTier === 'premium' ? (
                              <Crown className="w-3.5 h-3.5 text-ochre-500" aria-hidden="true" />
                            ) : biz.planTier === 'standard' ? (
                              <Award className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
                            ) : (
                              <Layers className="w-3.5 h-3.5 text-ink-500" aria-hidden="true" />
                            )}
                            <span>{SUBSCRIPTION_TIER_LABELS[biz.planTier][lang]}</span>
                          </p>

                          <h3 className="text-xl font-editorial font-bold leading-[1.2] text-ink-900 group-hover:text-monsoon-900 transition-colors">
                            <a href={buildBusinessProfilePath(lang, biz.slug)} onClick={go(`/businesses/${biz.slug}`)}>
                              {biz.name[lang]}
                            </a>
                          </h3>

                          {biz.activityTypes && biz.activityTypes.length > 0 && (
                            <p className="text-xs sm:text-sm font-semibold text-sahyadri-900 flex items-start gap-2">
                              <Mountain className="w-4 h-4 text-monsoon-900 shrink-0 mt-0.5" />
                              <span>{biz.activityTypes.slice(0, 3).map((a) => a[lang]).join(' · ')}</span>
                            </p>
                          )}

                          {biz.approxPricing?.[lang] && (
                            <p className="text-xs text-ink-600 flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0" />
                              <span>
                                {biz.approxPricing[lang]}
                                {biz.activityDuration?.[lang] ? ` · ${biz.activityDuration[lang]}` : ''}
                              </span>
                            </p>
                          )}

                          <p className="text-xs font-medium text-ink-500 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" />
                            <span>{biz.location[lang]}</span>
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6">
                        <a
                          href={buildBusinessProfilePath(lang, biz.slug)}
                          onClick={go(`/businesses/${biz.slug}`)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-monsoon-950 text-white text-xs sm:text-sm font-bold hover:bg-terracotta-600 transition-colors"
                        >
                          <span>{t.common.viewDetails}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              <div className="flex justify-center pt-2">
                <a
                  href={`/${lang}${
                    activeBizTab === 'travel'
                      ? '/travel-services'
                      : activeBizTab === 'stay'
                        ? '/hotels-resorts'
                        : activeBizTab === 'dining'
                          ? '/restaurants-cafes'
                          : '/adventure-experiences'
                  }`}
                  onClick={go(
                    activeBizTab === 'travel'
                      ? '/travel-services'
                      : activeBizTab === 'stay'
                        ? '/hotels-resorts'
                        : activeBizTab === 'dining'
                          ? '/restaurants-cafes'
                          : '/adventure-experiences',
                  )}
                  className={`group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-white transition-all shadow-sm ${
                    activeBizTab === 'travel'
                      ? 'bg-sahyadri-800 hover:bg-sahyadri-900'
                      : activeBizTab === 'stay'
                        ? 'bg-terracotta-600 hover:bg-terracotta-700'
                        : activeBizTab === 'dining'
                          ? 'bg-terracotta-700 hover:bg-sahyadri-800'
                          : 'bg-monsoon-950 hover:bg-sahyadri-800'
                  }`}
                >
                  <span>
                    {activeBizTab === 'travel'
                      ? lang === 'mr'
                        ? 'सर्व टूर्स आणि ट्रॅव्हल्स पहा'
                        : lang === 'hi'
                          ? 'सभी टूर्स और ट्रैवल्स देखें'
                          : 'View All Tours & Travels'
                      : activeBizTab === 'stay'
                        ? lang === 'mr'
                          ? 'सर्व हॉटेल्स व रिसॉर्ट्स पहा'
                          : lang === 'hi'
                            ? 'सभी होटल और रिसॉर्ट्स देखें'
                            : 'View All Hotels & Resorts'
                        : activeBizTab === 'dining'
                          ? lang === 'mr'
                            ? 'सर्व रेस्टॉरंट्स व कॅफे पहा'
                            : lang === 'hi'
                              ? 'सभी रेस्तरां और कैफ़े देखें'
                              : 'View All Restaurants & Cafes'
                          : lang === 'mr'
                            ? 'सर्व ॲडव्हेंचर व अनुभव पहा'
                            : lang === 'hi'
                              ? 'सभी एडवेंचर और अनुभव देखें'
                              : 'View All Adventure & Experiences'}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* PARTNER CTA CENTERPIECE */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-terracotta-700 via-terracotta-600 to-sahyadri-950 text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
            <svg
              viewBox="0 0 800 420"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
            >
              <circle cx="720" cy="70" r="140" fill="none" stroke="#E8A849" strokeWidth="1.2" />
              <circle cx="720" cy="70" r="220" fill="none" stroke="#E8A849" strokeWidth="0.9" strokeDasharray="6 6" />
              <circle cx="720" cy="70" r="300" fill="none" stroke="#FFFFFF" strokeWidth="0.7" />
              <circle cx="80" cy="380" r="180" fill="none" stroke="#E8A849" strokeWidth="1" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-ochre-400">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>{t.listBusiness.kicker}</span>
                </div>
                <h3 className="font-editorial text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight">
                  {t.listBusiness.title}
                </h3>
                <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
                  {t.listBusiness.subtitle}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                  {[
                    { mr: '०% बुकिंग कमिशन', hi: '०% बुकिंग कमीशन', en: '0% Booking Commission' },
                    { mr: 'निश्चित मासिक / वार्षिक योजना', hi: 'निश्चित मासिक / वार्षिक योजना', en: 'Fixed Monthly / Yearly Plans' },
                    { mr: 'थेट ग्राहक व्हॉट्सॲप व कॉल', hi: 'सीधे व्हाट्सऐप और कॉल लीड्स', en: 'Direct WhatsApp & Call Leads' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 bg-white/10 backdrop-blur-xs border border-white/18 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold text-white"
                    >
                      <ShieldCheck className="w-4 h-4 text-ochre-400 shrink-0" aria-hidden="true" />
                      <span>{item[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-3.5">
                <a
                  href={`/${lang}/list-your-business`}
                  onClick={go('/list-your-business')}
                  className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-white text-sahyadri-950 text-base font-bold rounded-full hover:bg-ochre-400 hover:scale-[1.02] transition-all shadow-xl whitespace-nowrap"
                >
                  <span>{t.sections.listYourBusinessCta}</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
                <a
                  href={`/${lang}/travel-services`}
                  onClick={go('/travel-services')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-black/25 border border-white/30 text-white text-sm font-semibold rounded-full hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  <span>{t.nav.travelServices}</span>
                  <ArrowUpRight className="w-4 h-4 text-ochre-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. INSTAGRAM REELS — SLIDER ON MOBILE & TABLET, 4-ACROSS ON DESKTOP
      ====================================================================== */}
      <SectionWave fillClass="fill-paper-50" bgClass="bg-white" variant="curve" />
      <section className="bg-paper-50 pt-10 pb-14 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-terracotta-600 tracking-wider">{t.sections.instagramKicker}</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink-900">{t.sections.instagramTitle}</h2>
              <p className="text-sm sm:text-base text-ink-700">{t.sections.instagramSubtitle}</p>
            </div>
            <div className="flex items-center gap-2.5 self-start sm:self-end">
              <div className="flex lg:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail(reelsRailRef, 'left')}
                  aria-label="Previous reels"
                  className="w-9 h-9 rounded-full border border-paper-300 bg-white text-ink-900 hover:bg-terracotta-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(reelsRailRef, 'right')}
                  aria-label="Next reels"
                  className="w-9 h-9 rounded-full border border-paper-300 bg-white text-ink-900 hover:bg-terracotta-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <a
                href="https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-sahyadri-800 text-white text-xs sm:text-sm font-semibold rounded-full hover:bg-sahyadri-700 transition-colors whitespace-nowrap"
              >
                <span>{t.sections.followInstagram}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div
            ref={reelsRailRef}
            className="flex lg:grid lg:grid-cols-4 gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory pb-3 lg:pb-0"
          >
            {[...INSTAGRAM_REELS]
              .sort(
                (a, b) =>
                  Number(b.instagramUrl.includes('/reel/')) -
                  Number(a.instagramUrl.includes('/reel/')),
              )
              .slice(0, 4)
              .map((reel) => (
                <a
                  key={reel.id}
                  href={reel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={reel.title[lang]}
                  className="group relative block w-[68vw] sm:w-[42vw] md:w-[32vw] lg:w-auto shrink-0 snap-start rounded-2xl overflow-hidden aspect-[9/14] bg-sahyadri-950 shadow-md card-hover-lift"
                >
                  {reel.videoPreviewUrl ? (
                    <video
                      src={reel.videoPreviewUrl}
                      poster={reel.thumbnail}
                      muted
                      loop
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600 ease-out"
                    />
                  ) : (
                    <img
                      src={reel.thumbnail}
                      alt={reel.title[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600 ease-out"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-black/50 border border-white/60 text-white flex items-center justify-center backdrop-blur-xs group-hover:bg-terracotta-600 group-hover:border-terracotta-600 group-hover:scale-110 transition-all duration-200 shadow-lg">
                      <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
