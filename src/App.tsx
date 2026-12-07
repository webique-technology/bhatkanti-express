import { useCallback, useEffect, useState } from 'react';
import { buildBreadcrumbJsonLd, type BreadcrumbItem } from './components/Breadcrumbs';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { getBlogBySlug } from './data/blogs';
import { DEMO_BUSINESSES } from './data/businesses';
import { getDestinationBySlug } from './data/destinations';
import { UI } from './data/i18n';
import { IMAGES } from './data/images';
import { CATEGORIES, REGIONS } from './data/regionsAndCategories';
import { AboutPage } from './pages/AboutPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { BlogListPage } from './pages/BlogListPage';
import { BusinessDetailPage } from './pages/BusinessDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { ContactPage } from './pages/ContactPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DirectoryPage } from './pages/DirectoryPage';
import { HomePage } from './pages/HomePage';
import { HOTELS_SEO_FAQS, HotelsStaysPage } from './pages/HotelsStaysPage';
import { LegalPage } from './pages/LegalPage';
import { ListBusinessPage } from './pages/ListBusinessPage';
import { MaharashtraRegionsPage } from './pages/maharashtraRegions';
import { OwnerEnquiriesPage } from './pages/OwnerEnquiriesPage';
import { RegionPage } from './pages/RegionPage';
import { TRAVEL_SEO_FAQS, TravelServicesPage } from './pages/TravelServicesPage';
import { MAHARASHTRA_REGIONS_GUIDE } from './data/maharashtraRegions';
import type { Language } from './types/content';
import {
  trackBlogView,
  trackDestinationView,
  trackLanguageSwitch,
  trackPageView,
} from './utils/analytics';
import { buildPath, parsePathname, type ParsedRoute } from './utils/router';
import { applySEO } from './utils/seo';
import { buildBusinessSharePayload } from './utils/shareMeta';

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => {
    const parsed = parsePathname(window.location.pathname, window.location.search);
    // Normalize bare root "/" to default Marathi "/mr/"
    if (window.location.pathname === '/' || window.location.pathname === '') {
      const target = buildPath('mr', '/', window.location.search.replace(/^\?/, ''));
      window.history.replaceState(null, '', target);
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
      const nextRoute = parsePathname(
        rawPath ? `/${targetLang}${rawPath === '/' ? '/' : rawPath}` : `/${targetLang}/`,
        rawQuery ? `?${rawQuery}` : '',
      );
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [route.lang],
  );

  const switchLanguage = useCallback(
    (nextLang: Language) => {
      if (nextLang === route.lang) return;
      trackLanguageSwitch(route.lang, nextLang, route.subpath);
      const queryStr = route.query.toString();
      const targetUrl = buildPath(nextLang, route.subpath, queryStr || undefined);
      window.history.pushState(null, '', targetUrl);
      setRoute(
        parsePathname(
          `/${nextLang}${route.subpath === '/' ? '/' : route.subpath}`,
          queryStr ? `?${queryStr}` : '',
        ),
      );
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
    const extraSchemas: Record<string, unknown>[] = [];
    let primarySchema: Record<string, unknown> = {
      '@type': 'WebSite',
      name: 'Bhatkanti Express',
      alternateName: 'भटकंती एक्सप्रेस',
      inLanguage: lang,
      description,
      url: `${origin}/${lang}/`,
    };

    if (segments[0] === 'destinations' && segments[1]) {
      const dest = getDestinationBySlug(segments[1]);
      if (dest) {
        const reg = REGIONS.find((r) => r.id === dest.region);
        title = `${dest.name[lang]} | ${brand}`;
        description = dest.tagline[lang];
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
      }
    } else if (segments[0] === 'category' && segments[1]) {
      const cat = CATEGORIES.find((c) => c.id === segments[1]);
      if (cat) {
        title = `${cat.name[lang]} – Maharashtra | ${brand}`;
        description = cat.shortDesc[lang];
        breadcrumbItems = [
          { label: t.nav.home, subpath: '/' },
          { label: t.nav.destinations, subpath: '/destinations' },
          { label: cat.name[lang] },
        ];
        primarySchema = {
          '@type': 'CollectionPage',
          name: cat.name[lang],
          description: cat.shortDesc[lang],
          inLanguage: lang,
        };
      }
    } else if (segments[0] === 'region' && segments[1]) {
      const reg = REGIONS.find((r) => r.id === segments[1]);
      if (reg) {
        title = `${reg.name[lang]} – Maharashtra Travel Guide | ${brand}`;
        description = reg.summary[lang];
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
          inLanguage: lang,
        };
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
          inLanguage: lang,
          publisher: { '@type': 'Organization', name: 'Bhatkanti Express' },
        };
        trackBlogView(article.slug, lang);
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
    } else if (segments[0] === 'destinations') {
      title = `${t.nav.destinations} | ${brand}`;
      description = t.sections.nashikSubtitle;
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.destinations }];
    } else if (segments[0] === 'blog') {
      title = `${t.nav.blog} | ${brand}`;
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.blog }];
    } else if (segments[0] === 'hotels-resorts') {
      title =
        lang === 'mr'
          ? `महाराष्ट्रातील हॉटेल्स, रिसॉर्ट्स, होमस्टे व रेस्टॉरंट्स | ${brand}`
          : lang === 'hi'
            ? `महाराष्ट्र के होटल, रिसॉर्ट्स, होमस्टे और रेस्तरां | ${brand}`
            : `Hotels, Resorts, Homestays & Restaurants in Maharashtra | ${brand}`;
      description =
        lang === 'mr'
          ? 'नाशिक, इगतपुरी, त्र्यंबकेश्वर आणि कोकणातील स्वतंत्र हॉटेल्स, रिसॉर्ट्स, होमस्टे आणि अस्सल महाराष्ट्रीयन रेस्टॉरंट्सची खोली तपशील व थेट चौकशी निर्देशिका.'
          : lang === 'hi'
            ? 'नाशिक, इगतपुरी, त्र्यंबकेश्वर और कोंकण के स्वतंत्र होटल, रिसॉर्ट्स, होमस्टे और पारंपरिक रेस्तरां के कमरे व सीधी पूछताछ निर्देशिका।'
            : 'Discover independent hotels, Sahyadri resorts, coastal homestays, and Maharashtrian restaurants across Nashik, Igatpuri & Konkan with room details and 0% commission enquiries.';
      const stayItems = DEMO_BUSINESSES.filter((b) => b.domain === 'stay');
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
            url: `${origin}/${lang}/businesses/${b.slug}`,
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
      const travelItems = DEMO_BUSINESSES.filter((b) => b.domain === 'travel');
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
            url: `${origin}/${lang}/businesses/${b.slug}`,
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
        const isStayBiz = biz.domain === 'stay';
        const isRestBiz = biz.subCategory === 'restaurant';
        const shareMeta = buildBusinessSharePayload(biz, lang);
        title = shareMeta.ogTitle;
        description = shareMeta.ogDescription;
        image = biz.coverImage;
        breadcrumbItems = [
          { label: t.nav.home, subpath: '/' },
          { label: t.nav.directory, subpath: '/businesses' },
          {
            label: isStayBiz ? t.nav.hotelsResorts : t.nav.travelServices,
            subpath: isStayBiz ? '/hotels-resorts' : '/travel-services',
          },
          { label: biz.name[lang] },
        ];
        primarySchema = isRestBiz
          ? {
              '@type': 'Restaurant',
              name: biz.name[lang],
              description: biz.description[lang],
              servesCuisine: 'Maharashtrian',
              address: { '@type': 'PostalAddress', addressLocality: biz.location[lang], addressRegion: 'Maharashtra', addressCountry: 'IN' },
              inLanguage: lang,
            }
          : isStayBiz
            ? {
                '@type': 'LodgingBusiness',
                name: biz.name[lang],
                description: biz.description[lang],
                address: { '@type': 'PostalAddress', addressLocality: biz.location[lang], addressRegion: 'Maharashtra', addressCountry: 'IN' },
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
                areaServed: 'Maharashtra, India',
                address: { '@type': 'PostalAddress', addressLocality: biz.location[lang], addressRegion: 'Maharashtra', addressCountry: 'IN' },
                makesOffer: (biz.availableVehicles || []).map((v) => ({
                  '@type': 'Offer',
                  itemOffered: { '@type': 'Service', name: `${v.name[lang]} (${v.seating[lang]})` },
                })),
                inLanguage: lang,
              };
      }
    } else if (segments[0] === 'businesses') {
      title = `${t.nav.directory} | ${brand}`;
      description = t.sections.businessPreviewSubtitle;
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.directory }];
    } else if (segments[0] === 'list-your-business') {
      title = `${t.listBusiness.title} | ${brand}`;
      description = t.listBusiness.subtitle;
      breadcrumbItems = [
        { label: t.nav.home, subpath: '/' },
        { label: t.nav.directory, subpath: '/businesses' },
        { label: t.nav.listBusiness },
      ];
    } else if (segments[0] === 'about') {
      title = `${t.nav.about} | ${brand}`;
      description = t.about.intro;
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.about }];
      primarySchema = {
        '@type': 'Organization',
        name: 'Bhatkanti Express',
        alternateName: 'भटकंती एक्सप्रेस',
        description: t.about.intro,
        areaServed: 'Maharashtra, India',
      };
    } else if (segments[0] === 'contact') {
      title = `${t.nav.contact} | ${brand}`;
      description = t.contact.subtitle;
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.nav.contact }];
    } else if (segments[0] === 'privacy-policy') {
      title = `${t.legal.privacyTitle} | ${brand}`;
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.legal.privacyTitle }];
    } else if (segments[0] === 'terms-disclaimer') {
      title = `${t.legal.termsTitle} | ${brand}`;
      breadcrumbItems = [{ label: t.nav.home, subpath: '/' }, { label: t.legal.termsTitle }];
    } else if (segments[0] === 'owner-enquiries') {
      title =
        lang === 'mr'
          ? `व्यवसायनिहाय चौकशी व लीड ट्रॅकर | ${brand}`
          : lang === 'hi'
            ? `व्यवसाय-वार पूछताछ व लीड ट्रैकर | ${brand}`
            : `Per-Business Enquiry & Lead Tracker | ${brand}`;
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
    }

    const jsonLd: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@graph': [
        primarySchema,
        ...extraSchemas,
        ...(breadcrumbItems.length > 1
          ? [buildBreadcrumbJsonLd(breadcrumbItems, lang, origin, subpath)]
          : []),
      ],
    };

    applySEO({
      title,
      description,
      lang,
      routePathWithoutLang: subpath === '/' ? '' : subpath,
      type,
      image,
      jsonLd,
    });
    trackPageView(`/${lang}${subpath === '/' ? '/' : subpath}`, lang, title);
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
          return <BusinessDetailPage lang={lang} business={biz} onNavigate={navigate} />;
        }
      } else {
        return (
          <DirectoryPage
            lang={lang}
            initialDistrict={query.get('district') || undefined}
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
          onNavigate={navigate}
        />
      );
    }

    if (first === 'tour-packages') {
      return (
        <TravelServicesPage
          lang={lang}
          initialMode="packages"
          initialSub={query.get('sub') || undefined}
          initialDistrict={query.get('district') || undefined}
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

    if (first === 'privacy-policy') {
      return <LegalPage lang={lang} mode="privacy" onNavigate={navigate} />;
    }

    if (first === 'terms-disclaimer') {
      return <LegalPage lang={lang} mode="terms" onNavigate={navigate} />;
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
      <MobileBottomNav lang={lang} activeSubpath={subpath} onNavigate={navigate} />
    </div>
  );
}
