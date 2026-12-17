import { BLOG_ARTICLES } from '../data/blogs';
import { BRAND_SOCIALS } from '../data/brandSocials';
import {
  DEMO_BUSINESSES,
  isAdventureBusiness,
  isDiningBusiness,
  isStayBusiness,
  isTravelBusiness,
} from '../data/businesses';
import { DESTINATIONS } from '../data/destinations';
import { buildFaqPageJsonLd } from '../data/faq';
import { LANGUAGE_META, UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { buildKumbhSeoData, KUMBH_ROUTE_SLUG, KUMBH_SUBPATH } from '../data/kumbhMela2027';
import { MAHARASHTRA_REGIONS_GUIDE } from '../data/maharashtraRegions';
import { CATEGORIES, REGIONS } from '../data/regionsAndCategories';
import type { BlogArticle, BusinessListing, Destination, Language } from '../types/content';
import { buildBusinessSharePayload, buildWebsiteOgDescription } from '../utils/shareMeta';

export interface RouteContentSource {
  destinations: Destination[];
  blogs: BlogArticle[];
  businesses: BusinessListing[];
  version?: string;
}

function resolveContentSource(source?: RouteContentSource): RouteContentSource {
  if (source) return source;
  return {
    destinations: DESTINATIONS,
    blogs: BLOG_ARTICLES,
    businesses: DEMO_BUSINESSES,
  };
}

export const SUPPORTED_LANGUAGES: Language[] = ['mr', 'hi', 'en'];

export interface BreadcrumbEntry {
  label: string;
  subpath?: string;
}

export interface PrerenderRouteMeta {
  lang: Language;
  subpath: string; // "/" or "/destinations/panchavati-nashik"
  fullPath: string; // "/mr/" or "/<business-slug>"
  title: string;
  description: string;
  type: 'website' | 'article';
  image: string;
  heading: string;
  summary: string;
  priority: string;
  jsonLd: Record<string, unknown>;
  breadcrumbs: BreadcrumbEntry[];
  businessSlug?: string;
  isNotFound?: boolean;
}

export function getAllPrerenderSubpaths(source?: RouteContentSource): string[] {
  const data = resolveContentSource(source);
  const staticPaths = [
    '/',
    '/destinations',
    '/maharashtra-regions',
    KUMBH_SUBPATH,
    '/blog',
    '/businesses',
    '/hotels-resorts',
    '/restaurants-cafes',
    '/adventure-experiences',
    '/travel-services',
    '/tour-packages',
    '/list-your-business',
    '/about',
    '/contact',
    '/faq',
    '/search',
    '/privacy-policy',
    '/terms-disclaimer',
    '/refund-cancellation-policy',
  ];

  const categoryPaths = CATEGORIES.map((c) => `/category/${c.id}`);
  const regionPaths = REGIONS.map((r) => `/region/${r.id}`);
  const destinationPaths = data.destinations.map((d) => `/destinations/${d.slug}`);
  const blogPaths = data.blogs.map((a) => `/blog/${a.slug}`);
  const businessPaths = data.businesses.map((b) => `/businesses/${b.slug}`);

  return [
    ...staticPaths,
    ...categoryPaths,
    ...regionPaths,
    ...destinationPaths,
    ...blogPaths,
    ...businessPaths,
  ];
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function toOgOptimizedPath(assetPath?: string): string {
  const trimmed = typeof assetPath === 'string' ? assetPath.trim() : '';
  if (!trimmed || /^(javascript|vbscript|data):/i.test(trimmed)) {
    return '/og/hero_sahyadri_fort_1796370539919.jpg';
  }
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const match = trimmed.match(/^\/?src\/assets\/images\/([^/?#]+\.jpe?g)$/i);
  if (match) {
    return `/og/${match[1]}`;
  }
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

export function toAbsoluteAssetUrl(origin: string, assetPath?: string): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  const trimmed = typeof assetPath === 'string' ? assetPath.trim() : '';
  if (!trimmed || /^(javascript|vbscript|data):/i.test(trimmed)) {
    return `${cleanOrigin}${IMAGES.sahyadriFort}`;
  }
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${cleanOrigin}${trimmed.startsWith('/') ? trimmed : `/${trimmed}`}`;
}

export function toAbsoluteOgImageUrl(origin: string, assetPath?: string): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  const optimized = toOgOptimizedPath(assetPath);
  if (/^https?:\/\//i.test(optimized)) return optimized;
  return `${cleanOrigin}${optimized}`;
}

function toAbsoluteUrl(origin: string, assetPath: string): string {
  return toAbsoluteAssetUrl(origin, assetPath);
}

export function inferOgImageMimeType(url: string): string {
  const cleanPath = url.split(/[?#]/)[0].toLowerCase();
  if (cleanPath.endsWith('.png')) return 'image/png';
  if (cleanPath.endsWith('.webp')) return 'image/webp';
  if (cleanPath.endsWith('.gif')) return 'image/gif';
  return 'image/jpeg';
}

export function resolveCategoryOgImage(categoryId: string, destinations: Destination[]): string {
  const matched = destinations.find((d) => d.categories.includes(categoryId as Destination['categories'][number]));
  if (matched?.coverImage) return matched.coverImage;
  switch (categoryId) {
    case 'nashik-famous-spots':
      return IMAGES.panchavatiGhats;
    case 'temples-heritage':
      return IMAGES.gondeshwarTemple;
    case 'sahyadri-nature':
      return IMAGES.anjaneriPlateau;
    case 'waterfalls':
      return IMAGES.sahyadriWaterfall;
    case 'konkan-beaches':
      return IMAGES.konkanCoast;
    case 'caves-architecture':
      return IMAGES.pandavleniCaves;
    case 'wildlife':
      return IMAGES.nandurMadhmeshwar;
    case 'lakes-dams':
      return IMAGES.myanmarGate;
    case 'weekend-getaways':
      return IMAGES.trimbakeshwarBrahmagiri;
    default:
      return IMAGES.sahyadriFort;
  }
}

export function resolveRegionOgImage(regionId: string, destinations: Destination[]): string {
  const matched = destinations.find((d) => d.region === regionId);
  if (matched?.coverImage) return matched.coverImage;
  switch (regionId) {
    case 'konkan':
      return IMAGES.konkanCoast;
    case 'north-maharashtra':
      return IMAGES.panchavatiGhats;
    case 'western-maharashtra':
      return IMAGES.sahyadriWaterfall;
    case 'marathwada':
      return IMAGES.gondeshwarTemple;
    case 'vidarbha':
      return IMAGES.nandurMadhmeshwar;
    case 'mumbai-region':
      return IMAGES.myanmarGate;
    default:
      return IMAGES.sahyadriFort;
  }
}

export function resolveStaticRouteOgImage(routeSegment?: string): string {
  switch (routeSegment) {
    case 'destinations':
      return IMAGES.anjaneriPlateau;
    case 'blog':
      return IMAGES.panchavatiGhats;
    case 'hotels-resorts':
      return IMAGES.roomDeluxeCourtyard;
    case 'restaurants-cafes':
      return IMAGES.panchavatiGhats;
    case 'adventure-experiences':
      return IMAGES.sahyadriWaterfall;
    case 'travel-services':
      return IMAGES.vehicleAcSuv;
    case 'tour-packages':
      return IMAGES.vehicleTempoTraveller;
    case 'businesses':
      return IMAGES.roomFamilySuite;
    case 'list-your-business':
      return IMAGES.roomCottageKonkan;
    case 'maharashtra-regions':
      return IMAGES.sahyadriFort;
    default:
      return IMAGES.sahyadriFort;
  }
}

function buildBreadcrumbGraph(
  items: BreadcrumbEntry[],
  lang: Language,
  origin: string,
  currentSubpath: string,
  currentFullPathOverride?: string,
): Record<string, unknown> {
  const cleanOrigin = origin.replace(/\/$/, '');
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => {
      if (item.subpath === undefined && currentFullPathOverride) {
        return {
          '@type': 'ListItem',
          position: idx + 1,
          name: item.label,
          item: `${cleanOrigin}${currentFullPathOverride}`,
        };
      }
      const targetSub = item.subpath !== undefined ? item.subpath : currentSubpath;
      const itemPath = targetSub === '/' ? `/${lang}/` : `/${lang}${targetSub}`;
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: item.label,
        item: `${cleanOrigin}${itemPath}`,
      };
    }),
  };
}

export function parseLangAndSubpath(pathname: string): { lang: Language; subpath: string; segments: string[] } {
  const [rawPath, rawQuery = ''] = pathname.split('#')[0].split('?');
  const clean = rawPath.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);
  let lang: Language = 'mr';
  let segments = parts;

  if (parts[0] === 'mr' || parts[0] === 'hi' || parts[0] === 'en') {
    lang = parts[0];
    segments = parts.slice(1);
  } else if (rawQuery) {
    const queryLang = new URLSearchParams(rawQuery).get('lang');
    if (queryLang === 'mr' || queryLang === 'hi' || queryLang === 'en') {
      lang = queryLang;
    }
  }

  const subpath = segments.length === 0 ? '/' : `/${segments.join('/')}`;
  return { lang, subpath, segments };
}

export function resolveRouteSeoMeta(
  pathname: string,
  origin: string,
  source?: RouteContentSource,
): PrerenderRouteMeta {
  const data = resolveContentSource(source);
  const cleanOrigin = origin.replace(/\/$/, '');
  const parsed = parseLangAndSubpath(pathname);
  const lang = parsed.lang;
  let subpath = parsed.subpath;
  let segments = parsed.segments;
  let rootBusinessSlug: string | undefined;

  // Detect clean root-level business profile URL: /<business-slug> (with optional ?lang=hi|en)
  if (segments.length === 1) {
    const rootBiz = data.businesses.find((b) => b.slug === segments[0]);
    if (rootBiz) {
      rootBusinessSlug = rootBiz.slug;
      subpath = `/businesses/${rootBiz.slug}`;
      segments = ['businesses', rootBiz.slug];
    }
  }

  const t = UI[lang];
  const brand = t.brandName;
  let fullPath = subpath === '/' ? `/${lang}/` : `/${lang}${subpath}`;
  if (rootBusinessSlug) {
    fullPath = lang === 'mr' ? `/${rootBusinessSlug}` : `/${rootBusinessSlug}?lang=${lang}`;
  }

  let title = `${brand} – ${t.welcome.kicker}`;
  let description = t.welcome.body1;
  let type: 'website' | 'article' = 'website';
  let image: string = IMAGES.sahyadriFort;
  let heading = t.welcome.title;
  let summary = t.welcome.body1;
  let priority = '1.0';
  let isNotFound = false;
  let breadcrumbs: BreadcrumbEntry[] = [{ label: t.nav.home, subpath: '/' }];
  const extraSchemas: Record<string, unknown>[] = [];

  const applyNotFoundMeta = () => {
    isNotFound = true;
    const notFoundHeading =
      lang === 'mr'
        ? 'पान सापडले नाही (404)'
        : lang === 'hi'
          ? 'पृष्ठ नहीं मिला (404)'
          : 'Page Not Found (404)';
    const notFoundDesc =
      lang === 'mr'
        ? 'तुम्ही शोधत असलेले पान सध्या उपलब्ध नाही. महाराष्ट्रातील पर्यटन स्थळे, ब्लॉग आणि व्यवसाय निर्देशिका भटकंती एक्सप्रेसवर पहा.'
        : lang === 'hi'
          ? 'आप जिस पृष्ठ को खोज रहे हैं वह उपलब्ध नहीं है। महाराष्ट्र के पर्यटन स्थल, ब्लॉग और व्यवसाय निर्देशिका भटकंती एक्सप्रेस पर देखें।'
          : 'The requested page could not be found on Bhatkanti Express. Explore Maharashtra destinations, travel blogs, and partner listings.';
    title = `${notFoundHeading} | ${brand}`;
    description = notFoundDesc;
    heading = notFoundHeading;
    summary = notFoundDesc;
    priority = '0.1';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: notFoundHeading }];
    primarySchema = {
      '@type': 'WebPage',
      name: notFoundHeading,
      description: notFoundDesc,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
    };
  };

  let primarySchema: Record<string, unknown> = {
    '@type': 'WebSite',
    name: 'Bhatkanti Express',
    alternateName: 'भटकंती एक्सप्रेस',
    inLanguage: lang,
    description,
    url: `${cleanOrigin}/${lang}/`,
  };

  if (segments[0] === 'destinations' && segments[1]) {
    const dest = data.destinations.find((d) => d.slug === segments[1]);
    if (dest) {
      const reg = REGIONS.find((r) => r.id === dest.region);
      title = dest.seoTitle?.[lang] || `${dest.name[lang]} | ${brand}`;
      description = dest.seoDescription?.[lang] || dest.tagline[lang];
      heading = dest.name[lang];
      summary = dest.introduction[lang];
      type = 'article';
      image = dest.coverImage;
      priority = '0.9';
      breadcrumbs = [
        { label: t.nav.home, subpath: '/' },
        { label: t.nav.destinations, subpath: '/destinations' },
        ...(reg ? [{ label: reg.name[lang], subpath: `/region/${reg.id}` }] : []),
        { label: dest.name[lang] },
      ];
      primarySchema = {
        '@type': 'TouristDestination',
        name: dest.name[lang],
        description: dest.introduction[lang],
        url: `${cleanOrigin}${fullPath}`,
        image: toAbsoluteUrl(cleanOrigin, dest.coverImage),
        inLanguage: lang,
        geo: {
          '@type': 'GeoCoordinates',
          latitude: dest.coordinates.lat,
          longitude: dest.coordinates.lng,
        },
        containedInPlace: {
          '@type': 'State',
          name: 'Maharashtra, India',
        },
      };
    } else {
      applyNotFoundMeta();
    }
  } else if (segments[0] === 'category' && segments[1]) {
    const cat = CATEGORIES.find((c) => c.id === segments[1]);
    if (cat) {
      if (cat.id === 'nashik-famous-spots') {
        title =
          lang === 'mr'
            ? `नाशिकची प्रसिद्ध ठिकाणे – १९ प्रमुख पर्यटन व धार्मिक स्थळे | ${brand}`
            : lang === 'hi'
              ? `नाशिक के प्रसिद्ध स्थल – १९ प्रमुख पर्यटन व धार्मिक स्थान | ${brand}`
              : `Nashik Famous Spots – 19 Famous Places in Nashik & Travel Guide | ${brand}`;
        description =
          lang === 'mr'
            ? 'नाशिकमधील १९ प्रसिद्ध पर्यटन स्थळे: रामकुंड, पंचवटी, तपोवन श्रीराम सृष्टी, काळाराम मंदिर, पांडवलेणी, जैन लेणी, बटरफ्लाय गार्डन, सुला वाईन्स, मुक्तिधाम, सोमेश्वर व गंगापूर धरण – भटकंती एक्सप्रेस.'
            : lang === 'hi'
              ? 'नाशिक के १९ प्रसिद्ध पर्यटन स्थल: रामकुंड, पंचवटी, तपोवन श्रीराम सृष्टि, कालाराम मंदिर, पांडवलेणी, जैन लेणी, बटरफ्लाई गार्डन, सुला वाइन्स, मुक्तिधाम, सोमेश्वर और गंगापुर बांध – भटकंती एक्सप्रेस।'
              : 'Complete Nashik travel guide to 19 famous places in Nashik: Ramkund, Panchavati, Tapovan Shri Ram Srushti, Kalaram Mandir, Pandavleni Caves, Jain Leni, Butterfly Garden, Sula Vineyards, Muktidham, Someshwar & Gangapur Dam.';
      } else {
        title = `${cat.name[lang]} – Maharashtra | ${brand}`;
        description = cat.shortDesc[lang];
      }
      heading = cat.name[lang];
      summary = description;
      image = resolveCategoryOgImage(cat.id, data.destinations);
      priority = '0.85';
      breadcrumbs = [
        { label: t.nav.home, subpath: '/' },
        { label: t.nav.destinations, subpath: '/destinations' },
        { label: cat.name[lang] },
      ];
      primarySchema = {
        '@type': 'CollectionPage',
        name: cat.name[lang],
        description: cat.shortDesc[lang],
        url: `${cleanOrigin}${fullPath}`,
        inLanguage: lang,
      };
    } else {
      applyNotFoundMeta();
    }
  } else if (segments[0] === 'region' && segments[1]) {
    const reg = REGIONS.find((r) => r.id === segments[1]);
    if (reg) {
      title = `${reg.name[lang]} – Maharashtra Travel Guide | ${brand}`;
      description = reg.summary[lang];
      heading = reg.name[lang];
      summary = reg.summary[lang];
      image = resolveRegionOgImage(reg.id, data.destinations);
      priority = '0.85';
      breadcrumbs = [
        { label: t.nav.home, subpath: '/' },
        {
          label: lang === 'mr' ? 'महाराष्ट्र' : lang === 'hi' ? 'महाराष्ट्र' : 'Maharashtra',
          subpath: '/maharashtra-regions',
        },
        { label: reg.name[lang] },
      ];
      primarySchema = {
        '@type': 'CollectionPage',
        name: reg.name[lang],
        description: reg.summary[lang],
        url: `${cleanOrigin}${fullPath}`,
        inLanguage: lang,
      };
    } else {
      applyNotFoundMeta();
    }
  } else if (segments[0] === 'blog' && segments[1]) {
    const article = data.blogs.find((a) => a.slug === segments[1]);
    if (article) {
      title = `${article.title[lang]} | ${brand}`;
      description = article.deck[lang];
      heading = article.title[lang];
      summary = article.deck[lang];
      type = 'article';
      image = article.coverImage;
      priority = '0.85';
      breadcrumbs = [
        { label: t.nav.home, subpath: '/' },
        { label: t.nav.blog, subpath: '/blog' },
        { label: article.title[lang] },
      ];
      primarySchema = {
        '@type': 'BlogPosting',
        headline: article.title[lang],
        description: article.deck[lang],
        url: `${cleanOrigin}${fullPath}`,
        mainEntityOfPage: `${cleanOrigin}${fullPath}`,
        image: toAbsoluteUrl(cleanOrigin, article.coverImage),
        datePublished: article.publishedDate,
        inLanguage: lang,
        publisher: { '@type': 'Organization', name: 'Bhatkanti Express' },
      };
    } else {
      applyNotFoundMeta();
    }
  } else if (segments[0] === 'maharashtra-regions') {
    title =
      lang === 'mr'
        ? `महाराष्ट्र – ६ विभाग आणि ३६ जिल्हे संपूर्ण भौगोलिक माहिती | ${brand}`
        : lang === 'hi'
          ? `महाराष्ट्र – ६ संभाग और ३६ जिले संपूर्ण प्रमाणित जानकारी | ${brand}`
          : `Maharashtra – 6 Official Divisions & 36 Districts Verified Guide | ${brand}`;
    description =
      lang === 'mr'
        ? 'कोकण, पुणे, नाशिक, छत्रपती संभाजीनगर (मराठवाडा), अमरावती व नागपूर या महाराष्ट्रातील ६ प्रशासकीय विभागांची व ३६ जिल्ह्यांची प्रमाणित माहिती.'
        : lang === 'hi'
          ? 'कोंकण, पुणे, नाशिक, छत्रपति संभाजीनगर (मराठवाड़ा), अमरावती और नागपुर के ६ संभागों व ३६ जिलों की प्रमाणित जानकारी।'
          : 'Verified guide to all 6 official divisions and 36 districts of Maharashtra: Konkan, Pune, Nashik, Chhatrapati Sambhajinagar, Amravati & Nagpur.';
    heading = title.split(' | ')[0];
    summary = description;
    priority = '0.9';
    breadcrumbs = [
      { label: t.nav.home, subpath: '/' },
      { label: lang === 'mr' ? 'महाराष्ट्र' : lang === 'hi' ? 'महाराष्ट्र' : 'Maharashtra' },
    ];
    primarySchema = {
      '@type': 'CollectionPage',
      name: title,
      description,
      inLanguage: lang,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: MAHARASHTRA_REGIONS_GUIDE.length,
        itemListElement: MAHARASHTRA_REGIONS_GUIDE.map((div, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: div.officialName[lang],
          url: `${cleanOrigin}/${lang}/maharashtra-regions#${div.id}`,
        })),
      },
    };
  } else if (segments[0] === KUMBH_ROUTE_SLUG) {
    const kumbhSeo = buildKumbhSeoData(lang, cleanOrigin);
    title = kumbhSeo.title;
    description = kumbhSeo.description;
    heading = kumbhSeo.heading;
    summary = kumbhSeo.summary;
    type = 'article';
    image = kumbhSeo.image;
    priority = '0.95';
    breadcrumbs = [
      { label: t.nav.home, subpath: '/' },
      {
        label:
          lang === 'mr'
            ? 'सिंहस्थ कुंभ २०२७'
            : lang === 'hi'
              ? 'सिंहस्थ कुंभ २०२७'
              : 'Simhastha Kumbh 2027',
      },
    ];
    primarySchema = kumbhSeo.eventSchema;
    extraSchemas.push(kumbhSeo.faqSchema);
  } else if (segments[0] === 'destinations') {
    title = `${t.nav.destinations} | ${brand}`;
    description = t.sections.nashikSubtitle;
    heading = t.nav.destinations;
    summary = t.sections.nashikSubtitle;
    image = resolveStaticRouteOgImage('destinations');
    priority = '0.9';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.destinations }];
    primarySchema = {
      '@type': 'CollectionPage',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: data.destinations.length,
        itemListElement: data.destinations.map((d, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: d.name[lang],
          url: `${cleanOrigin}/${lang}/destinations/${d.slug}`,
        })),
      },
    };
  } else if (segments[0] === 'blog') {
    title = `${t.nav.blog} | ${brand}`;
    description =
      lang === 'mr'
        ? 'महाराष्ट्रातील किल्ले, मंदिरे, सह्याद्री निसर्ग आणि प्रवास अनुभवांवरील भटकंती एक्सप्रेसचे प्रवास लेख आणि मार्गदर्शिका.'
        : lang === 'hi'
          ? 'महाराष्ट्र के किलों, मंदिरों, सह्याद्री प्रकृति और यात्रा अनुभवों पर भटकंती एक्सप्रेस के यात्रा ब्लॉग और मार्गदर्शिकाएं।'
          : 'Maharashtra heritage essays, fort trails, seasonal travel stories, and practical destination guides from Bhatkanti Express.';
    heading = t.nav.blog;
    summary = description;
    image = resolveStaticRouteOgImage('blog');
    priority = '0.9';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.blog }];
    primarySchema = {
      '@type': 'Blog',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
      blogPost: data.blogs.map((a) => ({
        '@type': 'BlogPosting',
        headline: a.title[lang],
        url: `${cleanOrigin}/${lang}/blog/${a.slug}`,
        datePublished: a.publishedDate,
      })),
    };
  } else if (segments[0] === 'hotels-resorts') {
    title =
      lang === 'mr'
        ? `महाराष्ट्रातील हॉटेल्स, रिसॉर्ट्स व होमस्टे | ${brand}`
        : lang === 'hi'
          ? `महाराष्ट्र के होटल, रिसॉर्ट्स और होमस्टे | ${brand}`
          : `Hotels, Resorts & Homestays in Maharashtra | ${brand}`;
    description =
      lang === 'mr'
        ? 'नाशिक, इगतपुरी, त्र्यंबकेश्वर आणि कोकणातील स्वतंत्र हॉटेल्स, रिसॉर्ट्स आणि होमस्टेची खोली तपशील व थेट चौकशी निर्देशिका.'
        : lang === 'hi'
          ? 'नाशिक, इगतपुरी, त्र्यंबकेश्वर और कोंकण के स्वतंत्र होटल, रिसॉर्ट्स और होमस्टे के कमरे व सीधी पूछताछ निर्देशिका।'
          : 'Discover independent hotels, Sahyadri resorts, and coastal homestays across Maharashtra with room details and 0% commission direct enquiries.';
    heading = title.split(' | ')[0];
    summary = description;
    image = resolveStaticRouteOgImage('hotels-resorts');
    priority = '0.85';
    const stayItems = data.businesses.filter(isStayBusiness);
    breadcrumbs = [
      { label: t.nav.home, subpath: '/' },
      { label: t.nav.directory, subpath: '/businesses' },
      { label: t.nav.hotelsResorts },
    ];
    primarySchema = {
      '@type': 'CollectionPage',
      name: title,
      description,
      inLanguage: lang,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: stayItems.length,
        itemListElement: stayItems.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name[lang],
          url: `${cleanOrigin}/${b.slug}`,
        })),
      },
    };
  } else if (segments[0] === 'restaurants-cafes') {
    const diningLabel =
      lang === 'mr' ? 'रेस्टॉरंट्स व कॅफे' : lang === 'hi' ? 'रेस्तरां और कैफ़े' : 'Restaurants & Cafes';
    title =
      lang === 'mr'
        ? `महाराष्ट्रातील रेस्टॉरंट्स, कॅफे, ढाबे व फॅमिली डायनिंग | ${brand}`
        : lang === 'hi'
          ? `महाराष्ट्र के रेस्तरां, कैफ़े, ढाबे और फैमिली डाइनिंग | ${brand}`
          : `Restaurants, Cafes, Dhabas & Family Dining in Maharashtra | ${brand}`;
    description =
      lang === 'mr'
        ? 'नाशिक, इगतपुरी, पुणे, कोकण आणि संपूर्ण महाराष्ट्रातील शाकाहारी, मांसाहारी रेस्टॉरंट्स, कॅफे, महामार्ग ढाबे आणि कुटुंब भोजनालयांची थेट माहिती.'
        : lang === 'hi'
          ? 'नाशिक, इगतपुरी, पुणे, कोंकण और संपूर्ण महाराष्ट्र के शाकाहारी, मांसाहारी रेस्तरां, कैफ़े, हाईवे ढाबे और फैमिली रेस्तरां की सीधी जानकारी।'
          : 'Explore restaurants, cafes, highway dhabas, and family dining across Maharashtra with food types, cuisines, specialties, hours, and direct enquiries.';
    heading = title.split(' | ')[0];
    summary = description;
    image = resolveStaticRouteOgImage('restaurants-cafes');
    priority = '0.85';
    const diningItems = data.businesses.filter(isDiningBusiness);
    breadcrumbs = [
      { label: t.nav.home, subpath: '/' },
      { label: t.nav.directory, subpath: '/businesses' },
      { label: diningLabel },
    ];
    primarySchema = {
      '@type': 'CollectionPage',
      name: title,
      description,
      inLanguage: lang,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: diningItems.length,
        itemListElement: diningItems.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name[lang],
          url: `${cleanOrigin}/${b.slug}`,
        })),
      },
    };
  } else if (segments[0] === 'adventure-experiences') {
    const advLabel =
      lang === 'mr' ? 'ॲडव्हेंचर व अनुभव' : lang === 'hi' ? 'एडवेंचर और अनुभव' : 'Adventure & Experiences';
    title =
      lang === 'mr'
        ? `महाराष्ट्रातील कॅम्पिंग, ट्रेकिंग, जलक्रीडा व ॲडव्हेंचर अनुभव | ${brand}`
        : lang === 'hi'
          ? `महाराष्ट्र के कैंपिंग, ट्रेकिंग, वाटर एक्टिविटी और एडवेंचर अनुभव | ${brand}`
          : `Camping, Trekking, Water Activities & Adventure Experiences in Maharashtra | ${brand}`;
    description =
      lang === 'mr'
        ? 'सह्याद्रीतील कॅम्पिंग साइट्स, ट्रेकिंग व हायकिंग, ॲडव्हेंचर पार्क्स, वॉटर ॲक्टिव्हिटीज, ग्लॅम्पिंग आणि निसर्ग अनुभवांची थेट चौकशी निर्देशिका.'
        : lang === 'hi'
          ? 'सह्याद्रि में कैंपिंग साइट्स, ट्रेकिंग व हाइकिंग, एडवेंचर पार्क, वाटर एक्टिविटी, ग्लैम्पिंग और नेचर अनुभवों की सीधी पूछताछ निर्देशिका।'
          : 'Discover Maharashtra camping sites, Sahyadri trekking, water activities, adventure parks, glamping, and outdoor nature experiences with direct enquiries.';
    heading = title.split(' | ')[0];
    summary = description;
    image = resolveStaticRouteOgImage('adventure-experiences');
    priority = '0.85';
    const adventureItems = data.businesses.filter(isAdventureBusiness);
    breadcrumbs = [
      { label: t.nav.home, subpath: '/' },
      { label: t.nav.directory, subpath: '/businesses' },
      { label: advLabel },
    ];
    primarySchema = {
      '@type': 'CollectionPage',
      name: title,
      description,
      inLanguage: lang,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: adventureItems.length,
        itemListElement: adventureItems.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name[lang],
          url: `${cleanOrigin}/${b.slug}`,
        })),
      },
    };
  } else if (segments[0] === 'travel-services' || segments[0] === 'tour-packages') {
    const label = segments[0] === 'tour-packages' ? t.nav.tourPackages : t.nav.travelServices;
    title =
      lang === 'mr'
        ? `महाराष्ट्र टूर्स, ट्रॅव्हल्स, टॅक्सी सेवा व उपलब्ध वाहने | ${brand}`
        : lang === 'hi'
          ? `महाराष्ट्र टूर्स, ट्रैवल्स, टैक्सी सेवाएं और उपलब्ध वाहन | ${brand}`
          : `Maharashtra Tours, Travels, Cab Services & Tour Packages | ${brand}`;
    description =
      lang === 'mr'
        ? 'नाशिक, त्र्यंबकेश्वर, पुणे, मुंबई आणि कोकणसाठी स्वतंत्र टॅक्सी सेवा, सेडान, इनोव्हा एसयूव्ही, टेम्पो ट्रॅव्हलर आणि टूर पॅकेजेसची थेट चौकशी निर्देशिका.'
        : lang === 'hi'
          ? 'नाशिक, त्र्यंबकेश्वर, पुणे, मुंबई और कोंकण के लिए स्वतंत्र टैक्सी, इनोवा एसयूवी, टेम्पो ट्रैवलर और टूर पैकेज की सीधी पूछताछ निर्देशिका।'
          : 'Compare independent Maharashtra cab operators, AC Sedans, Innova SUVs, Tempo Travellers, and heritage tour packages with direct enquiries and zero booking commissions.';
    heading = title.split(' | ')[0];
    summary = description;
    image = resolveStaticRouteOgImage(segments[0]);
    priority = '0.85';
    const travelItems = data.businesses.filter(isTravelBusiness);
    breadcrumbs = [
      { label: t.nav.home, subpath: '/' },
      { label: t.nav.directory, subpath: '/businesses' },
      { label },
    ];
    primarySchema = {
      '@type': 'CollectionPage',
      name: title,
      description,
      inLanguage: lang,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: travelItems.length,
        itemListElement: travelItems.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name[lang],
          url: `${cleanOrigin}/${b.slug}`,
        })),
      },
    };
  } else if (segments[0] === 'businesses' && segments[1]) {
    const biz = data.businesses.find((b) => b.slug === segments[1]);
    if (biz) {
      rootBusinessSlug = biz.slug;
      fullPath = lang === 'mr' ? `/${biz.slug}` : `/${biz.slug}?lang=${lang}`;
      const isDiningBiz = isDiningBusiness(biz);
      const isAdvBiz = isAdventureBusiness(biz);
      const isStayBiz = isStayBusiness(biz);
      const shareMeta = buildBusinessSharePayload(biz, lang);
      title = shareMeta.ogTitle;
      description = shareMeta.ogDescription;
      heading = biz.name[lang];
      summary = `${biz.shortSummary[lang]} ${shareMeta.discountBadge} — ${shareMeta.bookNowLabel}.`;
      image = biz.coverImage;
      priority = '0.9';
      const parentCrumb = isDiningBiz
        ? {
            label:
              lang === 'mr' ? 'रेस्टॉरंट्स व कॅफे' : lang === 'hi' ? 'रेस्तरां और कैफ़े' : 'Restaurants & Cafes',
            subpath: '/restaurants-cafes',
          }
        : isAdvBiz
          ? {
              label:
                lang === 'mr' ? 'ॲडव्हेंचर व अनुभव' : lang === 'hi' ? 'एडवेंचर और अनुभव' : 'Adventure & Experiences',
              subpath: '/adventure-experiences',
            }
          : isStayBiz
            ? { label: t.nav.hotelsResorts, subpath: '/hotels-resorts' }
            : { label: t.nav.travelServices, subpath: '/travel-services' };
      breadcrumbs = [
        { label: t.nav.home, subpath: '/' },
        { label: t.nav.directory, subpath: '/businesses' },
        parentCrumb,
        { label: biz.name[lang] },
      ];
      const basePostal = {
        '@type': 'PostalAddress',
        ...(biz.address?.[lang] ? { streetAddress: biz.address[lang] } : {}),
        addressLocality: biz.location[lang],
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      };
      primarySchema = isDiningBiz
        ? {
            '@type': 'Restaurant',
            name: biz.name[lang],
            description: biz.description[lang],
            url: `${cleanOrigin}${fullPath}`,
            image: toAbsoluteUrl(cleanOrigin, biz.coverImage),
            ...(biz.cuisineTypes && biz.cuisineTypes.length > 0
              ? { servesCuisine: biz.cuisineTypes.map((c) => c[lang]) }
              : {}),
            ...(biz.approxCostPerPerson?.[lang] ? { priceRange: biz.approxCostPerPerson[lang] } : {}),
            ...(biz.operatingHours?.[lang] ? { openingHours: biz.operatingHours[lang] } : {}),
            ...(biz.googleMapsUrl ? { hasMap: biz.googleMapsUrl } : {}),
            address: basePostal,
            inLanguage: lang,
          }
        : isAdvBiz
          ? {
              '@type': ['LocalBusiness', 'SportsActivityLocation'],
              name: biz.name[lang],
              description: biz.description[lang],
              url: `${cleanOrigin}${fullPath}`,
              image: toAbsoluteUrl(cleanOrigin, biz.coverImage),
              ...(biz.approxPricing?.[lang] ? { priceRange: biz.approxPricing[lang] } : {}),
              ...(biz.googleMapsUrl ? { hasMap: biz.googleMapsUrl } : {}),
              address: basePostal,
              ...(biz.activityTypes && biz.activityTypes.length > 0
                ? {
                    makesOffer: biz.activityTypes.map((act) => ({
                      '@type': 'Offer',
                      itemOffered: { '@type': 'Service', name: act[lang] },
                    })),
                  }
                : {}),
              inLanguage: lang,
            }
          : isStayBiz
            ? {
                '@type': 'LodgingBusiness',
                name: biz.name[lang],
                description: biz.description[lang],
                url: `${cleanOrigin}${fullPath}`,
                image: toAbsoluteUrl(cleanOrigin, biz.coverImage),
                ...(biz.googleMapsUrl ? { hasMap: biz.googleMapsUrl } : {}),
                address: basePostal,
                inLanguage: lang,
              }
            : {
                '@type': 'TravelAgency',
                name: biz.name[lang],
                description: biz.description[lang],
                url: `${cleanOrigin}${fullPath}`,
                image: toAbsoluteUrl(cleanOrigin, biz.coverImage),
                areaServed: 'Maharashtra, India',
                ...(biz.googleMapsUrl ? { hasMap: biz.googleMapsUrl } : {}),
                address: basePostal,
                inLanguage: lang,
              };
    } else {
      applyNotFoundMeta();
    }
  } else if (segments[0] === 'businesses') {
    title = `${t.nav.directory} | ${brand}`;
    description = t.sections.businessPreviewSubtitle;
    heading = t.nav.directory;
    summary = t.sections.businessPreviewSubtitle;
    image = resolveStaticRouteOgImage('businesses');
    priority = '0.8';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.directory }];
    primarySchema = {
      '@type': 'CollectionPage',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: data.businesses.length,
        itemListElement: data.businesses.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name[lang],
          url: `${cleanOrigin}/${b.slug}`,
        })),
      },
    };
  } else if (segments[0] === 'list-your-business') {
    title = `${t.listBusiness.title} | ${brand}`;
    description = t.listBusiness.subtitle;
    heading = t.listBusiness.title;
    summary = t.listBusiness.subtitle;
    image = resolveStaticRouteOgImage('list-your-business');
    priority = '0.8';
    breadcrumbs = [
      { label: t.nav.home, subpath: '/' },
      { label: t.nav.directory, subpath: '/businesses' },
      { label: t.nav.listBusiness },
    ];
    primarySchema = {
      '@type': 'WebPage',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
    };
  } else if (segments[0] === 'about') {
    title = `${t.nav.about} | ${brand}`;
    description = t.about.intro;
    heading = t.nav.about;
    summary = t.about.intro;
    priority = '0.6';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.about }];
    primarySchema = {
      '@type': 'AboutPage',
      name: title,
      description: t.about.intro,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
      mainEntity: {
        '@type': 'Organization',
        name: 'Bhatkanti Express',
        alternateName: 'भटकंती एक्सप्रेस',
        description: t.about.intro,
        areaServed: 'Maharashtra, India',
        sameAs: [BRAND_SOCIALS.instagram, BRAND_SOCIALS.facebook, BRAND_SOCIALS.youtube],
      },
    };
  } else if (segments[0] === 'contact') {
    title = `${t.nav.contact} | ${brand}`;
    description = t.contact.subtitle;
    heading = t.nav.contact;
    summary = t.contact.subtitle;
    priority = '0.6';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.contact }];
    primarySchema = {
      '@type': 'ContactPage',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
    };
  } else if (segments[0] === 'faq') {
    const faqLabel =
      lang === 'mr' ? 'नेहमीचे प्रश्न (FAQ)' : lang === 'hi' ? 'सामान्य प्रश्न (FAQ)' : 'FAQ';
    title = `${faqLabel} | ${brand}`;
    description =
      lang === 'mr'
        ? 'भटकंती एक्सप्रेसवरील प्रवास माहिती, थेट चौकशी प्रक्रिया, व्यवसाय नोंदणी पॅकेजेस आणि सुरक्षिततेबाबतचे सामान्य प्रश्न व उत्तरे.'
        : lang === 'hi'
          ? 'भटकंती एक्सप्रेस की यात्रा जानकारी, सीधी पूछताछ प्रक्रिया, व्यवसाय पंजीकरण पैकेज और सुरक्षा से जुड़े सामान्य प्रश्न एवं उत्तर।'
          : 'Frequently asked questions about Bhatkanti Express Maharashtra travel guides, direct business enquiries, subscription plans, and safety.';
    heading = faqLabel;
    summary = description;
    priority = '0.7';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: faqLabel }];
    primarySchema = buildFaqPageJsonLd(lang, `${cleanOrigin}${fullPath}`);
  } else if (segments[0] === 'search') {
    const searchLabel =
      lang === 'mr'
        ? 'ठिकाणानुसार सर्व प्रवास सेवा शोधा'
        : lang === 'hi'
          ? 'लोकेशन के अनुसार सभी यात्रा सेवाएँ खोजें'
          : 'Search All Travel Services by Location';
    title = `${searchLabel} | ${brand}`;
    description =
      lang === 'mr'
        ? 'महाराष्ट्रातील निवडलेल्या ठिकाणातील सर्व उपलब्ध हॉटेल्स, होमस्टे, रेस्टॉरंट्स, टॅक्सी, टूर्स व ॲडव्हेंचर सेवा एकाच स्क्रीनवर शोधा.'
        : lang === 'hi'
          ? 'महाराष्ट्र के चुने हुए स्थान पर उपलब्ध सभी होटल, होमस्टे, रेस्तरां, कैब, टूर और एडवेंचर सेवाएँ एक ही स्क्रीन पर खोजें।'
          : 'Search any Maharashtra destination to browse all available hotels, homestays, restaurants, tours, cabs, and adventure experiences together.';
    heading = searchLabel;
    summary = description;
    priority = '0.8';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: searchLabel }];
    primarySchema = {
      '@type': 'SearchResultsPage',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
    };
  } else if (segments[0] === 'privacy-policy') {
    title = `${t.legal.privacyTitle} | ${brand}`;
    description =
      lang === 'mr'
        ? 'भटकंती एक्सप्रेसचे गोपनीयता धोरण, डेटा संरक्षण आणि माहिती वापराबाबतची स्पष्ट भूमिका.'
        : lang === 'hi'
          ? 'भटकंती एक्सप्रेस की गोपनीयता नीति और उपयोगकर्ता डेटा संरक्षण संबंधी जानकारी।'
          : 'Privacy Policy and data handling practices for Bhatkanti Express Maharashtra travel platform.';
    heading = t.legal.privacyTitle;
    summary = description;
    priority = '0.4';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: t.legal.privacyTitle }];
    primarySchema = {
      '@type': 'WebPage',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
    };
  } else if (segments[0] === 'terms-disclaimer') {
    title = `${t.legal.termsTitle} | ${brand}`;
    description =
      lang === 'mr'
        ? 'भटकंती एक्सप्रेस वापरण्याच्या अटी, प्रवास माहिती अस्वीकरण आणि स्वतंत्र निर्देशिका नियम.'
        : lang === 'hi'
          ? 'भटकंती एक्सप्रेस के उपयोग की शर्तें, अस्वीकरण और स्वतंत्र निर्देशिका नियम।'
          : 'Terms of use, travel information disclaimer, and independent directory policies for Bhatkanti Express.';
    heading = t.legal.termsTitle;
    summary = description;
    priority = '0.4';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: t.legal.termsTitle }];
    primarySchema = {
      '@type': 'WebPage',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
    };
  } else if (segments[0] === 'refund-cancellation-policy') {
    const refundLabel =
      lang === 'mr'
        ? 'परतावा आणि रद्दीकरण धोरण (Refund & Cancellation Policy)'
        : lang === 'hi'
          ? 'रिफंड एवं रद्दीकरण नीति (Refund & Cancellation Policy)'
          : 'Refund & Cancellation Policy';
    title = `${refundLabel} | ${brand}`;
    description =
      lang === 'mr'
        ? 'भटकंती एक्सप्रेसचे व्यवसाय सूचीकरण सदस्यत्व परतावा व रद्दीकरण धोरण: मासिक, ६ महिने व १ वर्ष योजना अटी, परतावा प्रक्रिया आणि ग्राहक प्रवास व्यवहार स्पष्टता.'
        : lang === 'hi'
          ? 'भटकंती एक्सप्रेस व्यवसाय सूचीकरण सदस्यता रिफंड एवं रद्दीकरण नीति: मासिक, 6 माह व 1 वर्ष योजना नियम, रिफंड प्रक्रिया और ग्राहक लेन-देन स्पष्टता।'
          : 'Refund & Cancellation Policy for Bhatkanti Express business listing subscriptions: monthly, 6-month, and annual refund terms, processing time, and direct transaction clarity.';
    heading = refundLabel;
    summary = description;
    priority = '0.4';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: refundLabel }];
    primarySchema = {
      '@type': 'WebPage',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
    };
  } else if (segments[0] === 'owner-enquiries') {
    title =
      lang === 'mr'
        ? `व्यवसायनिहाय चौकशी व लीड ट्रॅकर | ${brand}`
        : lang === 'hi'
          ? `व्यवसाय-वार पूछताछ व लीड ट्रैकर | ${brand}`
          : `Per-Business Enquiry & Lead Tracker | ${brand}`;
    description = title;
    heading = title.split(' | ')[0];
    summary = title;
    priority = '0.3';
    breadcrumbs = [{ label: t.nav.home, subpath: '/' }, { label: heading }];
    primarySchema = {
      '@type': 'WebPage',
      name: title,
      description,
      url: `${cleanOrigin}${fullPath}`,
      inLanguage: lang,
    };
  } else if (segments.length > 0) {
    applyNotFoundMeta();
  }

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@graph': [
      primarySchema,
      ...extraSchemas,
      ...(breadcrumbs.length > 1
        ? [buildBreadcrumbGraph(breadcrumbs, lang, cleanOrigin, subpath, rootBusinessSlug ? fullPath : undefined)]
        : []),
    ],
  };

  const finalDescription = rootBusinessSlug || isNotFound
    ? description
    : buildWebsiteOgDescription(lang, description);

  return {
    lang,
    subpath,
    fullPath,
    title,
    description: finalDescription,
    type,
    image: toAbsoluteOgImageUrl(cleanOrigin, image),
    heading,
    summary,
    priority,
    jsonLd,
    breadcrumbs,
    ...(rootBusinessSlug ? { businessSlug: rootBusinessSlug } : {}),
    ...(isNotFound ? { isNotFound: true } : {}),
  };
}

export function injectPrerenderedSeo(html: string, meta: PrerenderRouteMeta, origin: string): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  const langMeta = LANGUAGE_META[meta.lang];
  const canonicalUrl = `${cleanOrigin}${meta.fullPath}`;
  const cleanSub = meta.subpath === '/' ? '/' : meta.subpath;

  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeImg = escapeHtml(meta.image);
  const safeUrl = escapeHtml(canonicalUrl);
  const safeType = escapeHtml(meta.type);
  const safeHeading = escapeHtml(meta.heading);
  const safeSummary = escapeHtml(meta.summary);
  const safeJsonLd = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');

  let output = html
    .replace(/<html\s+lang="[^"]*"/i, `<html lang="${langMeta.htmlLang}"`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+name="robots"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[\s\S]*?\/>/gi, '')
    .replace(/<link\s+rel="canonical"[\s\S]*?\/>/gi, '')
    .replace(/<link\s+rel="alternate"\s+hreflang="[^"]+"[\s\S]*?\/>/gi, '')
    .replace(
      /<script\s+type="application\/ld\+json"\s+id="bhatkanti-jsonld">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" id="bhatkanti-jsonld">${safeJsonLd}</script>`,
    );

  const hreflangLinks = meta.isNotFound
    ? []
    : meta.businessSlug
      ? [
          `    <link rel="alternate" hreflang="mr" href="${escapeHtml(`${cleanOrigin}/${meta.businessSlug}`)}" />`,
          `    <link rel="alternate" hreflang="hi" href="${escapeHtml(`${cleanOrigin}/${meta.businessSlug}?lang=hi`)}" />`,
          `    <link rel="alternate" hreflang="en" href="${escapeHtml(`${cleanOrigin}/${meta.businessSlug}?lang=en`)}" />`,
          `    <link rel="alternate" hreflang="x-default" href="${escapeHtml(`${cleanOrigin}/${meta.businessSlug}`)}" />`,
        ]
      : [
          ...SUPPORTED_LANGUAGES.map(
            (code) =>
              `    <link rel="alternate" hreflang="${code}" href="${escapeHtml(`${cleanOrigin}/${code}${cleanSub}`)}" />`,
          ),
          `    <link rel="alternate" hreflang="x-default" href="${escapeHtml(`${cleanOrigin}/mr${cleanSub}`)}" />`,
        ];

  const alternateLocales = SUPPORTED_LANGUAGES.filter((code) => code !== meta.lang).map(
    (code) => `    <meta property="og:locale:alternate" content="${LANGUAGE_META[code].locale}" />`,
  );
  const imageMimeType = inferOgImageMimeType(meta.image);

  const headTags = [
    `    <meta name="description" content="${safeDesc}" />`,
    ...(meta.isNotFound ? ['    <meta name="robots" content="noindex, follow" />'] : []),
    `    <link rel="canonical" href="${safeUrl}" />`,
    ...hreflangLinks,
    `    <meta property="og:type" content="${safeType}" />`,
    `    <meta property="og:site_name" content="Bhatkanti Express" />`,
    `    <meta property="og:locale" content="${langMeta.locale}" />`,
    ...alternateLocales,
    `    <meta property="og:url" content="${safeUrl}" />`,
    `    <meta property="og:title" content="${safeTitle}" />`,
    `    <meta property="og:description" content="${safeDesc}" />`,
    `    <meta property="og:image" content="${safeImg}" />`,
    `    <meta property="og:image:secure_url" content="${safeImg}" />`,
    `    <meta property="og:image:type" content="${imageMimeType}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="${safeTitle}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${safeTitle}" />`,
    `    <meta name="twitter:description" content="${safeDesc}" />`,
    `    <meta name="twitter:image" content="${safeImg}" />`,
    `    <meta name="twitter:image:alt" content="${safeTitle}" />`,
  ].join('\n');

  output = output.replace('</head>', `${headTags}\n  </head>`);

  // Inject centered initial loading screen while preserving semantic SEO landmark for crawlers;
  // React createRoot().render() immediately mounts over #root on client boot.
  const loadingBrand = escapeHtml(UI[meta.lang].brandName);
  const loadingSubText =
    meta.lang === 'mr'
      ? 'लोड होत आहे...'
      : meta.lang === 'hi'
        ? 'लोड हो रहा है...'
        : 'Loading...';
  const prerenderedRoot = `<div id="root"><section class="bhatkanti-boot-loader" role="status" aria-live="polite"><span class="bhatkanti-boot-spinner" aria-hidden="true"></span><span class="bhatkanti-boot-text"><strong class="bhatkanti-boot-brand">${loadingBrand}</strong><span class="bhatkanti-boot-sub">${loadingSubText}</span></span></section><main data-ssg-prerendered="true" class="bhatkanti-sr-only"><h1>${safeHeading}</h1><p>${safeSummary}</p></main></div>`;
  output = output.replace(/<div id="root">[\s\S]*?<\/div>/i, prerenderedRoot);

  return output;
}

/**
 * Safely embeds merged live JSON content into the SSR HTML document so the React
 * client hydrates updated or newly added routes synchronously before first paint.
 */
export function injectInlineContentData(html: string, source: RouteContentSource): string {
  const safeJson = JSON.stringify({
    version: source.version || 'live',
    destinations: source.destinations,
    blogs: source.blogs,
    businesses: source.businesses,
  })
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

  const scriptTag = `<script id="__BHATKANTI_DATA__" type="application/json">${safeJson}</script>`;

  if (/<script\s+id="__BHATKANTI_DATA__"[^>]*>[\s\S]*?<\/script>/i.test(html)) {
    return html.replace(/<script\s+id="__BHATKANTI_DATA__"[^>]*>[\s\S]*?<\/script>/i, scriptTag);
  }
  return html.replace('</body>', `    ${scriptTag}\n  </body>`);
}

export function buildSitemapXml(origin: string, source?: RouteContentSource): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  const subpaths = getAllPrerenderSubpaths(source);
  const entries: string[] = [];

  for (const sub of subpaths) {
    const normalizedSub = sub === '/' ? '/' : sub;
    for (const lang of SUPPORTED_LANGUAGES) {
      const meta = resolveRouteSeoMeta(`/${lang}${normalizedSub}`, cleanOrigin, source);
      const loc = `${cleanOrigin}${meta.fullPath}`;
      const alternates = SUPPORTED_LANGUAGES.map(
        (code) =>
          `    <xhtml:link rel="alternate" hreflang="${code}" href="${escapeHtml(`${cleanOrigin}/${code}${normalizedSub}`)}" />`,
      ).join('\n');
      const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(`${cleanOrigin}/mr${normalizedSub}`)}" />`;

      entries.push(
        `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n${alternates}\n${xDefault}\n    <priority>${meta.priority}</priority>\n  </url>`,
      );
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}
