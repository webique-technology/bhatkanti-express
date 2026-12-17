import { useCallback, useEffect, useState } from 'react';
import { buildBreadcrumbJsonLd, type BreadcrumbItem } from './components/Breadcrumbs';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LanguageSuggestionBar } from './components/LanguageSuggestionBar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { BLOG_ARTICLES, getBlogBySlug } from './data/blogs';
import {
  DEMO_BUSINESSES,
  isAdventureBusiness,
  isDiningBusiness,
  isStayBusiness,
  isTourPackageBusiness,
  isTravelBusiness,
} from './data/businesses';
import { DESTINATIONS, getDestinationBySlug } from './data/destinations';
import { UI } from './data/i18n';
import { IMAGES } from './data/images';
import { CATEGORIES, REGIONS } from './data/regionsAndCategories';
import { AboutPage } from './pages/AboutPage';
import { ADVENTURE_SEO_FAQS, AdventureExperiencesPage } from './pages/AdventureExperiencesPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { BlogListPage } from './pages/BlogListPage';
import { BusinessDetailPage } from './pages/BusinessDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { ContactPage } from './pages/ContactPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DirectoryPage } from './pages/DirectoryPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { HOTELS_SEO_FAQS, HotelsStaysPage } from './pages/HotelsStaysPage';
import { LegalPage } from './pages/LegalPage';
import { ListBusinessPage } from './pages/ListBusinessPage';
import { LocationSearchPage } from './pages/LocationSearchPage';
import { MaharashtraRegionsPage } from './pages/MaharashtraRegionsPage';
import { OwnerEnquiriesPage } from './pages/OwnerEnquiriesPage';
import { RegionPage } from './pages/RegionPage';
import { RefundPolicyPage } from './pages/RefundPolicyPage';
import { RESTAURANTS_SEO_FAQS, RestaurantsCafesPage } from './pages/RestaurantsCafesPage';
import { SimhasthaKumbhPage } from './pages/SimhasthaKumbhPage';
import { TravelPackageDetailPage } from './pages/TravelPackageDetailPage';
import { TRAVEL_SEO_FAQS, TravelServicesPage } from './pages/TravelServicesPage';
import { buildFaqPageJsonLd } from './data/faq';
import { buildKumbhSeoData, KUMBH_ROUTE_SLUG } from './data/kumbhMela2027';
import { MAHARASHTRA_REGIONS_GUIDE } from './data/maharashtraRegions';
import type { Language } from './types/content';
import {
  trackBlogView,
  trackDestinationView,
  trackLanguageSwitch,
  trackPageView,
} from './utils/analytics';
import { getSavedLanguagePreference, saveLanguagePreference } from './utils/languagePreference';
import { buildBusinessProfilePath, buildPath, parsePathname, type ParsedRoute } from './utils/router';
import {
  resolveCategoryOgImage,
  resolveRegionOgImage,
  resolveStaticRouteOgImage,
} from './seo/routeMeta';
import { applySEO } from './utils/seo';
import { buildBusinessSharePayload, buildWebsiteOgDescription } from './utils/shareMeta';
import { recordWebsitePageView } from './utils/visitors';

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => {
    const parsed = parsePathname(window.location.pathname, window.location.search);
    // Normalize bare root "/" to saved manual preference or default Marathi "/mr/"
    // Never auto-redirect based on browser language.
    if (window.location.pathname === '/' || window.location.pathname === '') {
      const targetLang = getSavedLanguagePreference() || 'mr';
      const searchStr = window.location.search.replace(/^\?/, '');
      const target = buildPath(targetLang, '/', searchStr);
      window.history.replaceState(null, '', target);
      return parsePathname(`/${targetLang}/`, window.location.search);
    }
    return parsed;
  });

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathname(window.location.pathname, window.location.search));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (subpathWithOptionalQuery: string, overrideLang?: Language) => {
      const targetLang = overrideLang || route.lang;
      const [rawPath, rawQuery] = subpathWithOptionalQuery.split('?');
      const url = buildPath(targetLang, rawPath || '/', rawQuery);
      window.history.pushState(null, '', url);
      const [nextPathname, nextSearch] = url.split('?');
      const nextRoute = parsePathname(nextPathname || '/', nextSearch ? `?${nextSearch}` : '');
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [route.lang],
  );

  const switchLanguage = useCallback(
    (nextLang: Language) => {
      saveLanguagePreference(nextLang);
      if (nextLang === route.lang) return;
      trackLanguageSwitch(route.lang, nextLang, route.subpath);
      const cleanParams = new URLSearchParams(route.query.toString());
      cleanParams.delete('lang');
      const queryStr = cleanParams.toString();
      const targetUrl = buildPath(nextLang, route.subpath, queryStr || undefined);
      window.history.pushState(null, '', targetUrl);
      const [nextPathname, nextSearch] = targetUrl.split('?');
      setRoute(parsePathname(nextPathname || '/', nextSearch ? `?${nextSearch}` : ''));
    },
    [route],
  );

  const { lang, subpath, segments, query } = route;
  const t = UI[lang];

  // Dynamic SEO, canonical, hreflang, @graph Schema.org JSON-LD (including BreadcrumbList), and GA4 views
  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const brand = t.brandName;
    let title = `${brand} – ${t.welcome.kicker}`;
    let description = t.welcome.body1;
    let type: 'website' | 'article' = 'website';
    let image: string = IMAGES.sahyadriFort;

    let breadcrumbItems: BreadcrumbItem[] = [{ label: t.nav.home, subpath: '/' }];
    let canonicalPathOverride: string | undefined;
    let alternateUrls: Record<Language | 'x-default', string> | undefined;
    let isNotFound = false;
    const extraSchemas: Record<string, unknown>[] = [];
    const currentUrl = `${origin}/${lang}${subpath === '/' ? '/' : subpath}`;
    let primarySchema: Record<string, unknown> = {
      '@type': 'WebSite',
      name: 'Bhatkanti Express',
      alternateName: 'भटकंती एक्सप्रेस',
      inLanguage: lang,
      description,
      url: `${origin}/${lang}/`,
    };

    const applyNotFound = () => {
      isNotFound = true;
      title =
        lang === 'mr'
          ? `पृष्ठ सापडले नाही | ${brand}`
          : lang === 'hi'
            ? `पृष्ठ नहीं मिला | ${brand}`
            : `Page Not Found | ${brand}`;
      description =
        lang === 'mr'
          ? 'तुम्ही शोधत असलेले पृष्ठ भटकंती एक्सप्रेसवर उपलब्ध नाही. कृपया महाराष्ट्र पर्यटन स्थळे, ब्लॉग किंवा व्यवसाय निर्देशिका पहा.'
          : lang === 'hi'
            ? 'आप जिस पृष्ठ को खोज रहे हैं वह भटकंती एक्सप्रेस पर उपलब्ध नहीं है। कृपया महाराष्ट्र पर्यटन स्थल, ब्लॉग या व्यवसाय निर्देशिका देखें।'
            : 'The requested page could not be found on Bhatkanti Express. Explore Maharashtra destinations, travel blogs, or the business directory.';
      type = 'website';
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }];
      primarySchema = {
        '@type': 'WebPage',
        name: title,
        description,
        inLanguage: lang,
        url: currentUrl,
      };
    };

    if (segments.length === 0) {
      // Home keeps WebSite schema
    } else if (segments[0] === 'destinations' && segments[1]) {
      const dest = getDestinationBySlug(segments[1]);
      if (dest) {
        const reg = REGIONS.find((r) => r.id === dest.region);
        title = dest.seoTitle?.[lang] || `${dest.name[lang]} | ${brand}`;
        description = dest.seoDescription?.[lang] || dest.tagline[lang];
        type = 'article';
        image = dest.coverImage;
        breadcrumbItems = [
          { label: t.nav.home, subpath: '/' },
          { label: t.nav.destinations, subpath: '/destinations' },
          ...(reg ? [{ label: reg.name[lang], subpath: `/region/${reg.id}` }] : []),
          { label: dest.name[lang] },
        ];
        primarySchema = {
          '@type': 'TouristDestination',
          name: dest.name[lang],
          description: dest.introduction[lang],
          url: currentUrl,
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
        trackDestinationView(dest.slug, dest.region, lang);
      } else {
        applyNotFound();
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
        image = resolveCategoryOgImage(cat.id, DESTINATIONS);
        breadcrumbItems = [
          { label: t.nav.home, subpath: '/' },
          { label: t.nav.destinations, subpath: '/destinations' },
          { label: cat.name[lang] },
        ];
        primarySchema = {
          '@type': 'CollectionPage',
          name: cat.name[lang],
          description: cat.shortDesc[lang],
          url: currentUrl,
          inLanguage: lang,
        };
      } else {
        applyNotFound();
      }
    } else if (segments[0] === 'region' && segments[1]) {
      const reg = REGIONS.find((r) => r.id === segments[1]);
      if (reg) {
        title = `${reg.name[lang]} – Maharashtra Travel Guide | ${brand}`;
        description = reg.summary[lang];
        image = resolveRegionOgImage(reg.id, DESTINATIONS);
        breadcrumbItems = [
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
          url: currentUrl,
          inLanguage: lang,
        };
      } else {
        applyNotFound();
      }
    } else if (segments[0] === 'blog' && segments[1]) {
      const article = getBlogBySlug(segments[1]);
      if (article) {
        title = `${article.title[lang]} | ${brand}`;
        description = article.deck[lang];
        type = 'article';
        image = article.coverImage;
        breadcrumbItems = [
          { label: t.nav.home, subpath: '/' },
          { label: t.nav.blog, subpath: '/blog' },
          { label: article.title[lang] },
        ];
        primarySchema = {
          '@type': 'BlogPosting',
          headline: article.title[lang],
          description: article.deck[lang],
          datePublished: article.publishedDate,
          url: currentUrl,
          mainEntityOfPage: currentUrl,
          inLanguage: lang,
          publisher: { '@type': 'Organization', name: 'Bhatkanti Express' },
        };
        trackBlogView(article.slug, lang);
      } else {
        applyNotFound();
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
      breadcrumbItems = [
        { label: t.nav.home, subpath: '/' },
        {
          label: lang === 'mr' ? 'महाराष्ट्र' : lang === 'hi' ? 'महाराष्ट्र' : 'Maharashtra',
        },
      ];
      primarySchema = {
        '@type': 'CollectionPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: MAHARASHTRA_REGIONS_GUIDE.length,
          itemListElement: MAHARASHTRA_REGIONS_GUIDE.map((div, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: div.officialName[lang],
            url: `${origin}/${lang}/maharashtra-regions#${div.id}`,
          })),
        },
      };
    } else if (segments[0] === KUMBH_ROUTE_SLUG) {
      const kumbhSeo = buildKumbhSeoData(lang, origin);
      title = kumbhSeo.title;
      description = kumbhSeo.description;
      type = 'article';
      image = kumbhSeo.image;
      breadcrumbItems = [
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
      image = resolveStaticRouteOgImage('destinations');
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.destinations }];
      primarySchema = {
        '@type': 'CollectionPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: DESTINATIONS.length,
          itemListElement: DESTINATIONS.map((dest, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: dest.name[lang],
            url: `${origin}/${lang}/destinations/${dest.slug}`,
          })),
        },
      };
    } else if (segments[0] === 'blog') {
      title = `${t.nav.blog} | ${brand}`;
      description =
        lang === 'mr'
          ? 'महाराष्ट्रातील किल्ले, समुद्रकिनारे, धार्मिक प्रवास, निसर्ग आणि प्रवास नियोजनावरील निवडक मराठी प्रवास लेख.'
          : lang === 'hi'
            ? 'महाराष्ट्र के किलों, समुद्र तटों, तीर्थ यात्रा, प्रकृति और यात्रा नियोजन पर चुनिंदा प्रवास लेख।'
            : 'Curated Maharashtra travel guides, heritage essays, fort routes, and regional trip-planning articles.';
      image = resolveStaticRouteOgImage('blog');
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.blog }];
      primarySchema = {
        '@type': 'Blog',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
        blogPost: BLOG_ARTICLES.map((art) => ({
          '@type': 'BlogPosting',
          headline: art.title[lang],
          url: `${origin}/${lang}/blog/${art.slug}`,
          datePublished: art.publishedDate,
          inLanguage: lang,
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
      image = resolveStaticRouteOgImage('hotels-resorts');
      const stayItems = DEMO_BUSINESSES.filter(isStayBusiness);
      breadcrumbItems = [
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
            url: `${origin}${buildBusinessProfilePath(lang, b.slug)}`,
          })),
        },
      };
      extraSchemas.push({
        '@type': 'FAQPage',
        mainEntity: HOTELS_SEO_FAQS[lang].map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      });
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
      image = resolveStaticRouteOgImage('restaurants-cafes');
      const diningItems = DEMO_BUSINESSES.filter(isDiningBusiness);
      breadcrumbItems = [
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
            url: `${origin}${buildBusinessProfilePath(lang, b.slug)}`,
          })),
        },
      };
      extraSchemas.push({
        '@type': 'FAQPage',
        mainEntity: RESTAURANTS_SEO_FAQS[lang].map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      });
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
      image = resolveStaticRouteOgImage('adventure-experiences');
      const adventureItems = DEMO_BUSINESSES.filter(isAdventureBusiness);
      breadcrumbItems = [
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
            url: `${origin}${buildBusinessProfilePath(lang, b.slug)}`,
          })),
        },
      };
      extraSchemas.push({
        '@type': 'FAQPage',
        mainEntity: ADVENTURE_SEO_FAQS[lang].map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      });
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
      image = resolveStaticRouteOgImage(segments[0]);
      const travelItems = DEMO_BUSINESSES.filter(isTravelBusiness);
      breadcrumbItems = [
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
            url: `${origin}${buildBusinessProfilePath(lang, b.slug)}`,
          })),
        },
      };
      extraSchemas.push({
        '@type': 'FAQPage',
        mainEntity: TRAVEL_SEO_FAQS[lang].map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      });
    } else if (segments[0] === 'businesses' && segments[1]) {
      const biz = DEMO_BUSINESSES.find((b) => b.slug === segments[1]);
      if (biz) {
        const isDiningBiz = isDiningBusiness(biz);
        const isAdvBiz = isAdventureBusiness(biz);
        const isStayBiz = isStayBusiness(biz);
        const shareMeta = buildBusinessSharePayload(biz, lang);
        const directProfilePath = buildBusinessProfilePath(lang, biz.slug);
        canonicalPathOverride = directProfilePath;
        alternateUrls = {
          mr: `${origin}/${biz.slug}`,
          hi: `${origin}/${biz.slug}?lang=hi`,
          en: `${origin}/${biz.slug}?lang=en`,
          'x-default': `${origin}/${biz.slug}`,
        };
        title = shareMeta.ogTitle;
        description = shareMeta.ogDescription;
        image = biz.coverImage;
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
        breadcrumbItems = [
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
              url: `${origin}${directProfilePath}`,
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
                url: `${origin}${directProfilePath}`,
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
                  url: `${origin}${directProfilePath}`,
                  ...(biz.googleMapsUrl ? { hasMap: biz.googleMapsUrl } : {}),
                  address: basePostal,
                  amenityFeature: (biz.propertyAmenities || []).map((am) => ({
                    '@type': 'LocationFeatureSpecification',
                    name: am[lang],
                    value: true,
                  })),
                  inLanguage: lang,
                }
              : {
                  '@type': 'TravelAgency',
                  name: biz.name[lang],
                  description: biz.description[lang],
                  url: `${origin}${directProfilePath}`,
                  areaServed: 'Maharashtra, India',
                  ...(biz.googleMapsUrl ? { hasMap: biz.googleMapsUrl } : {}),
                  address: basePostal,
                  makesOffer: (biz.availableVehicles || []).map((v) => ({
                    '@type': 'Offer',
                    itemOffered: { '@type': 'Service', name: `${v.name[lang]} (${v.seating[lang]})` },
                  })),
                  inLanguage: lang,
                };
      } else {
        applyNotFound();
      }
    } else if (segments[0] === 'businesses') {
      title = `${t.nav.directory} | ${brand}`;
      description = t.sections.businessPreviewSubtitle;
      image = resolveStaticRouteOgImage('businesses');
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.directory }];
      primarySchema = {
        '@type': 'CollectionPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: DEMO_BUSINESSES.length,
          itemListElement: DEMO_BUSINESSES.map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.name[lang],
            url: `${origin}${buildBusinessProfilePath(lang, b.slug)}`,
          })),
        },
      };
    } else if (segments[0] === 'list-your-business') {
      title = `${t.listBusiness.title} | ${brand}`;
      description = t.listBusiness.subtitle;
      image = resolveStaticRouteOgImage('list-your-business');
      breadcrumbItems = [
        { label: t.nav.home, subpath: '/' },
        { label: t.nav.directory, subpath: '/businesses' },
        { label: t.nav.listBusiness },
      ];
      primarySchema = {
        '@type': 'WebPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
      };
    } else if (segments[0] === 'about') {
      title = `${t.nav.about} | ${brand}`;
      description = t.about.intro;
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.about }];
      primarySchema = {
        '@type': 'AboutPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
        mainEntity: {
          '@type': 'Organization',
          name: 'Bhatkanti Express',
          alternateName: 'भटकंती एक्सप्रेस',
          description: t.about.intro,
          areaServed: 'Maharashtra, India',
        },
      };
    } else if (segments[0] === 'contact') {
      title = `${t.nav.contact} | ${brand}`;
      description = t.contact.subtitle;
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.contact }];
      primarySchema = {
        '@type': 'ContactPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
      };
    } else if (segments[0] === 'faq') {
      const faqLabel =
        lang === 'mr' ? 'नेहमीचे प्रश्न (FAQ)' : lang === 'hi' ? 'सामान्य प्रश्न (FAQ)' : 'FAQ';
      title = `${faqLabel} | ${brand}`;
      description =
        lang === 'mr'
          ? 'भटकंती एक्सप्रेसवरील प्रवास माहिती, थेट चौकशी, व्यवसाय नोंदणी पॅकेजेस आणि सुरक्षिततेबाबतचे सामान्य प्रश्न व उत्तरे.'
          : lang === 'hi'
            ? 'भटकंती एक्सप्रेस की यात्रा जानकारी, सीधी पूछताछ, व्यवसाय पंजीकरण पैकेज और सुरक्षा से जुड़े सामान्य प्रश्न एवं उत्तर।'
            : 'Frequently asked questions about Bhatkanti Express Maharashtra travel guides, direct business enquiries, subscription plans, and safety.';
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: faqLabel }];
      primarySchema = buildFaqPageJsonLd(lang, currentUrl);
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
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: searchLabel }];
      primarySchema = {
        '@type': 'SearchResultsPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
      };
    } else if (segments[0] === 'privacy-policy') {
      title = `${t.legal.privacyTitle} | ${brand}`;
      description =
        lang === 'mr'
          ? 'भटकंती एक्सप्रेसचे गोपनीयता धोरण, माहिती संरक्षण आणि वापरकर्ता डेटा हाताळणीचे नियम.'
          : lang === 'hi'
            ? 'भटकंती एक्सप्रेस की गोपनीयता नीति, जानकारी सुरक्षा और उपयोगकर्ता डेटा नियम।'
            : 'Privacy policy and user data practices for Bhatkanti Express.';
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.legal.privacyTitle }];
      primarySchema = {
        '@type': 'WebPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
      };
    } else if (segments[0] === 'terms-disclaimer') {
      title = `${t.legal.termsTitle} | ${brand}`;
      description =
        lang === 'mr'
          ? 'भटकंती एक्सप्रेसच्या वापराच्या अटी, पर्यटन माहिती अस्वीकरण आणि व्यवसाय निर्देशिका मार्गदर्शक तत्त्वे.'
          : lang === 'hi'
            ? 'भटकंती एक्सप्रेस के उपयोग की शर्तें, पर्यटन जानकारी अस्वीकरण और निर्देशिका दिशानिर्देश।'
            : 'Terms of use, travel information disclaimer, and directory guidelines for Bhatkanti Express.';
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.legal.termsTitle }];
      primarySchema = {
        '@type': 'WebPage',
        name: title,
        description,
        url: currentUrl,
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
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: refundLabel }];
      primarySchema = {
        '@type': 'WebPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
      };
    } else if (segments[0] === 'owner-enquiries') {
      title =
        lang === 'mr'
          ? `व्यवसायनिहाय चौकशी व लीड ट्रॅकर | ${brand}`
          : lang === 'hi'
            ? `व्यवसाय-वार पूछताछ व लीड ट्रैकर | ${brand}`
            : `Per-Business Enquiry & Lead Tracker | ${brand}`;
      description =
        lang === 'mr'
          ? 'भटकंती एक्सप्रेसवरील नोंदणीकृत व्यवसायांसाठी थेट चौकशी आणि लीड ट्रॅकर.'
          : lang === 'hi'
            ? 'भटकंती एक्सप्रेस पर सूचीबद्ध व्यवसायों के लिए सीधी पूछताछ और लीड ट्रैकर।'
            : 'Direct enquiry and lead tracker for businesses listed on Bhatkanti Express.';
      breadcrumbItems = [
        { label: t.nav.home, subpath: '/' },
        {
          label:
            lang === 'mr'
              ? 'चौकशी ट्रॅकर'
              : lang === 'hi'
                ? 'पूछताछ ट्रैकर'
                : 'Enquiry Tracker',
        },
      ];
      primarySchema = {
        '@type': 'WebPage',
        name: title,
        description,
        url: currentUrl,
        inLanguage: lang,
      };
    } else {
      applyNotFound();
    }

    const breadcrumbGraph =
      breadcrumbItems.length > 1
        ? buildBreadcrumbJsonLd(breadcrumbItems, lang, origin, subpath)
        : null;
    if (breadcrumbGraph && canonicalPathOverride) {
      const list = breadcrumbGraph.itemListElement as Array<{ item: string }>;
      if (Array.isArray(list) && list.length > 0) {
        list[list.length - 1].item = `${origin}${canonicalPathOverride}`;
      }
    }

    const jsonLd: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@graph': [
        primarySchema,
        ...extraSchemas,
        ...(breadcrumbGraph ? [breadcrumbGraph] : []),
      ],
    };

    const isBusinessDetailRoute = Boolean(canonicalPathOverride);
    const resolvedDescription =
      isBusinessDetailRoute || isNotFound
        ? description
        : buildWebsiteOgDescription(lang, description);

    applySEO({
      title,
      description: resolvedDescription,
      lang,
      routePathWithoutLang: subpath === '/' ? '' : subpath,
      type,
      image,
      jsonLd,
      canonicalPathOverride,
      alternateUrls,
      robots: isNotFound ? 'noindex, follow' : undefined,
      omitHreflang: isNotFound,
    });
    const resolvedTrackPath =
      canonicalPathOverride || `/${lang}${subpath === '/' ? '/' : subpath}`;
    trackPageView(resolvedTrackPath, lang, title);
    if (!isNotFound && segments[0] !== 'owner-enquiries') {
      recordWebsitePageView(resolvedTrackPath);
    }
  }, [lang, subpath, segments, t]);

  const renderPage = () => {
    if (segments.length === 0) {
      return <HomePage lang={lang} onNavigate={navigate} />;
    }

    const first = segments[0];
    const second = segments[1];

    if (first === 'maharashtra-regions') {
      return <MaharashtraRegionsPage lang={lang} onNavigate={navigate} />;
    }

    if (first === KUMBH_ROUTE_SLUG) {
      return <SimhasthaKumbhPage lang={lang} onNavigate={navigate} />;
    }

    if (first === 'category' && second) {
      return <CategoryPage lang={lang} categorySlug={second} onNavigate={navigate} />;
    }

    if (first === 'region' && second) {
      return <RegionPage lang={lang} regionSlug={second} onNavigate={navigate} />;
    }

    if (first === 'destinations') {
      if (second) {
        return <DestinationDetailPage lang={lang} slug={second} onNavigate={navigate} />;
      }
      return (
        <DestinationsPage
          lang={lang}
          initialNearNashik={query.get('nearNashik') === 'true'}
          onNavigate={navigate}
        />
      );
    }

    if (first === 'blog') {
      if (second) {
        const article = getBlogBySlug(second);
        if (article) {
          return <BlogDetailPage lang={lang} article={article} onNavigate={navigate} />;
        }
      } else {
        return <BlogListPage lang={lang} onNavigate={navigate} />;
      }
    }

    if (first === 'businesses') {
      if (second) {
        const biz = DEMO_BUSINESSES.find((b) => b.slug === second);
        if (biz) {
          if (isTourPackageBusiness(biz)) {
            return <TravelPackageDetailPage lang={lang} business={biz} onNavigate={navigate} />;
          }
          return <BusinessDetailPage lang={lang} business={biz} onNavigate={navigate} />;
        }
      } else {
        return (
          <DirectoryPage
            lang={lang}
            initialDistrict={query.get('district') || undefined}
            initialTaluka={query.get('taluka') || undefined}
            initialFrom={query.get('from') || undefined}
            onNavigate={navigate}
          />
        );
      }
    }

    if (first === 'hotels-resorts') {
      return (
        <HotelsStaysPage
          lang={lang}
          initialSub={query.get('sub') || undefined}
          initialDistrict={query.get('district') || undefined}
          initialTaluka={query.get('taluka') || undefined}
          initialFrom={query.get('from') || undefined}
          onNavigate={navigate}
        />
      );
    }

    if (first === 'restaurants-cafes') {
      return (
        <RestaurantsCafesPage
          lang={lang}
          initialSub={query.get('sub') || undefined}
          initialDistrict={query.get('district') || undefined}
          initialTaluka={query.get('taluka') || undefined}
          initialFrom={query.get('from') || undefined}
          onNavigate={navigate}
        />
      );
    }

    if (first === 'adventure-experiences') {
      return (
        <AdventureExperiencesPage
          lang={lang}
          initialSub={query.get('sub') || undefined}
          initialDistrict={query.get('district') || undefined}
          initialTaluka={query.get('taluka') || undefined}
          initialFrom={query.get('from') || undefined}
          onNavigate={navigate}
        />
      );
    }

    if (first === 'tour-packages') {
      if (second) {
        const pkgBiz = DEMO_BUSINESSES.find(
          (b) => b.slug === second && isTourPackageBusiness(b),
        );
        if (pkgBiz) {
          return <TravelPackageDetailPage lang={lang} business={pkgBiz} onNavigate={navigate} />;
        }
      }
      return (
        <TravelServicesPage
          lang={lang}
          initialMode="packages"
          initialSub={query.get('sub') || undefined}
          initialDistrict={query.get('district') || undefined}
          initialTaluka={query.get('taluka') || undefined}
          initialFrom={query.get('from') || undefined}
          onNavigate={navigate}
        />
      );
    }

    if (first === 'travel-services') {
      return (
        <TravelServicesPage
          lang={lang}
          initialMode="all"
          initialSub={query.get('sub') || undefined}
          initialDistrict={query.get('district') || undefined}
          initialTaluka={query.get('taluka') || undefined}
          initialFrom={query.get('from') || undefined}
          onNavigate={navigate}
        />
      );
    }

    if (first === 'list-your-business') {
      return <ListBusinessPage lang={lang} onNavigate={navigate} />;
    }

    if (first === 'about') {
      return <AboutPage lang={lang} onNavigate={navigate} />;
    }

    if (first === 'contact') {
      return <ContactPage lang={lang} onNavigate={navigate} />;
    }

    if (first === 'faq') {
      return <FaqPage lang={lang} onNavigate={navigate} />;
    }

    if (first === 'search') {
      return (
        <LocationSearchPage
          lang={lang}
          initialLocationQuery={query.get('location') || query.get('q') || ''}
          onNavigate={navigate}
        />
      );
    }

    if (first === 'privacy-policy') {
      return <LegalPage lang={lang} mode="privacy" onNavigate={navigate} />;
    }

    if (first === 'terms-disclaimer') {
      return <LegalPage lang={lang} mode="terms" onNavigate={navigate} />;
    }

    if (first === 'refund-cancellation-policy') {
      return <RefundPolicyPage lang={lang} onNavigate={navigate} />;
    }

    if (first === 'owner-enquiries') {
      return <OwnerEnquiriesPage lang={lang} onNavigate={navigate} />;
    }

    // Fallback clean 404
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
        <p className="text-xs font-semibold text-terracotta-600 tabular-nums">404</p>
        <h1 className="text-3xl font-editorial font-semibold text-ink-900">{t.common.noResults}</h1>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-5 py-2.5 bg-sahyadri-800 text-white text-sm font-medium rounded-md hover:bg-sahyadri-700 transition-colors cursor-pointer"
        >
          {t.common.backToHome}
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-900">
      <Header
        lang={lang}
        activeSubpath={subpath}
        onNavigate={navigate}
        onSwitchLanguage={switchLanguage}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer lang={lang} onNavigate={navigate} isHome={segments.length === 0} />
      <LanguageSuggestionBar lang={lang} onSwitchLanguage={switchLanguage} />
      <MobileBottomNav lang={lang} activeSubpath={subpath} onNavigate={navigate} />
    </div>
  );
}
