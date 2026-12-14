import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { LANGUAGE_META, UI } from '../data/i18n';
import { KUMBH_SUBPATH } from '../data/kumbhMela2027';
import type { Language } from '../types/content';
import { BrandMark } from './HeritageIcons';
import { IMAGES } from '../data/images';

interface HeaderProps {
  lang: Language;
  activeSubpath: string;
  onNavigate: (subpath: string) => void;
  onSwitchLanguage: (lang: Language) => void;
}

export function Header({ lang, activeSubpath, onNavigate, onSwitchLanguage }: HeaderProps) {
  const t = UI[lang];
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHome = activeSubpath === '/';
  const isHeroOverlay = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toursNavLabel =
    lang === 'mr' ? 'ट्रॅव्हल्स' : lang === 'hi' ? 'ट्रैवल्स' : 'Travels';
  const hotelsNavLabel = lang === 'mr' ? 'हॉटेल्स' : lang === 'hi' ? 'होटल्स' : 'Hotels';
  const diningNavLabel = lang === 'mr' ? 'रेस्टॉरंट्स' : lang === 'hi' ? 'रेस्तरां' : 'Dining';
  const diningMobileLabel =
    lang === 'mr' ? 'रेस्टॉरंट्स व कॅफे' : lang === 'hi' ? 'रेस्तरां और कैफ़े' : 'Restaurants & Cafes';
  const adventureNavLabel = lang === 'mr' ? 'ॲडव्हेंचर' : lang === 'hi' ? 'एडवेंचर' : 'Adventure';
  const adventureMobileLabel =
    lang === 'mr' ? 'ॲडव्हेंचर व अनुभव' : lang === 'hi' ? 'एडवेंचर और अनुभव' : 'Adventure & Experiences';
  const kumbhNavLabel =
    lang === 'mr' ? 'कुंभ 2027' : lang === 'hi' ? 'कुंभ 2027' : 'Kumbh 2027';

  const navItems = [
    { subpath: '/destinations', label: t.nav.destinations, mobileLabel: t.nav.destinations },
    { subpath: '/travel-services', label: toursNavLabel, mobileLabel: t.nav.travelServices },
    { subpath: '/hotels-resorts', label: hotelsNavLabel, mobileLabel: t.nav.hotelsResorts },
    { subpath: '/restaurants-cafes', label: diningNavLabel, mobileLabel: diningMobileLabel },
    { subpath: '/adventure-experiences', label: adventureNavLabel, mobileLabel: adventureMobileLabel },
    { subpath: KUMBH_SUBPATH, label: kumbhNavLabel, mobileLabel: lang === 'mr' ? 'सिंहस्थ कुंभ 2027' : lang === 'hi' ? 'सिंहस्थ कुंभ 2027' : 'Simhastha Kumbh 2027' },
    { subpath: '/blog', label: t.nav.blog, mobileLabel: t.nav.blog },
  ];

  const isNavActive = (subpath: string) => {
    if (subpath === '/travel-services') {
      return activeSubpath === '/travel-services' || activeSubpath === '/tour-packages';
    }
    if (subpath === '/hotels-resorts') {
      return activeSubpath === '/hotels-resorts';
    }
    if (subpath === '/restaurants-cafes') {
      return activeSubpath === '/restaurants-cafes';
    }
    if (subpath === '/adventure-experiences') {
      return activeSubpath === '/adventure-experiences';
    }
    if (subpath === '/destinations') {
      return (
        activeSubpath === '/destinations' ||
        activeSubpath.startsWith('/destinations/') ||
        activeSubpath.startsWith('/category/')
      );
    }
    return activeSubpath === subpath || activeSubpath.startsWith(`${subpath}/`);
  };

  return (
    <header
      className={`${
        isHome ? 'fixed' : 'sticky'
      } top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
        isHeroOverlay ? 'pt-0 px-0 lg:pt-4 lg:px-6' : 'pt-0 px-0'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          isHeroOverlay
            ? 'w-full max-w-full lg:max-w-7xl rounded-none lg:rounded-2xl bg-sahyadri-950/55 lg:bg-sahyadri-950/45 backdrop-blur-md border-b border-white/18 lg:border shadow-lg px-3 sm:px-6'
            : 'w-full max-w-full bg-white/95 backdrop-blur-md border-b border-paper-200 shadow-xs'
        }`}
      >
        <div
          className={`${
            isHeroOverlay ? '' : 'max-w-7xl mx-auto px-3 sm:px-6 lg:px-8'
          } h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6 min-w-0`}
        >
          {/* Zone 1: Sculpted Brand Wordmark */}
          <a
            href={`/${lang}/`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
              setMobileOpen(false);
            }}
            className="group inline-flex items-center gap-2 sm:gap-3 min-w-0 shrink"
          >
            <span
              className={`w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
                isHeroOverlay
                  ? 'bg-white/12 border border-white/25 text-ochre-400 group-hover:bg-terracotta-600 group-hover:border-terracotta-500 group-hover:text-white'
                  : 'bg-sahyadri-900 text-ochre-400 group-hover:bg-terracotta-600 group-hover:text-white shadow-xs'
              }`}
            >
              <BrandMark className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            </span>
            <span className="flex flex-col leading-none min-w-0">
              <span
                className={`font-editorial font-bold text-[15px] sm:text-xl tracking-tight truncate transition-colors ${
                  isHeroOverlay
                    ? 'text-white group-hover:text-ochre-400'
                    : 'text-sahyadri-950 group-hover:text-terracotta-600'
                }`}
              >
                {t.brandName}
              </span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.2em] mt-0.5 hidden sm:block ${
                  isHeroOverlay ? 'text-ochre-400/90' : 'text-terracotta-600'
                }`}
              >
                {lang === 'mr' ? 'महाराष्ट्र वारसा' : lang === 'hi' ? 'महाराष्ट्र विरासत' : 'Maharashtra'}
              </span>
            </span>
          </a>

          {/* Zone 2: Interactive Animated Editorial Navigation */}
          <nav
            aria-label="Main navigation"
            className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 transition-colors ${
              isHeroOverlay
                ? 'bg-black/20 border border-white/12'
                : 'bg-paper-50 border border-paper-200'
            }`}
          >
            {navItems.map((item) => {
              const active = isNavActive(item.subpath);
              return (
                <a
                  key={item.subpath}
                  href={`/${lang}${item.subpath}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.subpath);
                  }}
                  className={`relative px-2.5 xl:px-3 py-2 text-xs xl:text-[13px] font-medium rounded-full transition-colors whitespace-nowrap shrink-0 ${
                    isHeroOverlay
                      ? active
                        ? 'text-sahyadri-950 font-semibold'
                        : 'text-white/90 hover:text-ochre-400'
                      : active
                        ? 'text-white font-semibold'
                        : 'text-ink-700 hover:text-sahyadri-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="header-active-nav"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-full ${
                        isHeroOverlay ? 'bg-ochre-400' : 'bg-sahyadri-800'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + List Business Action + Mobile Drawer */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href={`/${lang}/list-your-business`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/list-your-business');
              }}
              className={`hidden xl:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 ${
                isHeroOverlay
                  ? 'bg-terracotta-600 text-white hover:bg-terracotta-500 shadow-sm'
                  : 'bg-terracotta-600 text-white hover:bg-terracotta-700 shadow-xs'
              }`}
            >
              <span>{t.nav.listBusiness}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label={t.common.languageLabel}
                className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isHeroOverlay
                    ? 'bg-white/12 text-white border-white/25 hover:bg-white/22 backdrop-blur-xs'
                    : 'bg-paper-50 text-ink-900 border-paper-200 hover:border-sahyadri-800'
                }`}
              >
                <Globe
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isHeroOverlay ? 'text-ochre-400' : 'text-sahyadri-800'}`}
                  aria-hidden="true"
                />
                <span>{LANGUAGE_META[lang].nativeLabel}</span>
                <ChevronDown
                  className={`w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-150 ${langMenuOpen ? 'rotate-180' : ''} ${
                    isHeroOverlay ? 'text-white/80' : 'text-ink-500'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={t.common.languageLabel}
                  className="absolute right-0 mt-2.5 w-44 bg-white border border-paper-200 rounded-xl shadow-xl py-1.5 z-50 text-ink-900"
                >
                  {(['mr', 'hi', 'en'] as Language[]).map((code) => {
                    const selected = code === lang;
                    return (
                      <button
                        key={code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          onSwitchLanguage(code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between transition-colors cursor-pointer ${
                          selected
                            ? 'bg-sahyadri-100/75 text-sahyadri-900 font-semibold'
                            : 'text-ink-700 hover:bg-paper-50'
                        }`}
                      >
                        <span>{LANGUAGE_META[code].nativeLabel}</span>
                        <span className="text-xs text-ink-500 uppercase">{code}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.common.close : t.common.menu}
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full border transition-colors cursor-pointer ${
                isHeroOverlay
                  ? 'border-white/30 text-white hover:bg-white/15'
                  : 'border-paper-200 text-ink-900 hover:bg-paper-50'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-0 sm:mt-2 mx-0 sm:mx-6 rounded-none rounded-b-2xl sm:rounded-2xl border-x-0 border-t-0 sm:border border-b border-paper-200 bg-white text-ink-900 px-4 py-4 shadow-xl">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {[
              { subpath: '/', label: t.nav.home },
              {
                subpath: '/search',
                label:
                  lang === 'mr'
                    ? 'ठिकाणानुसार सर्व सेवा शोधा'
                    : lang === 'hi'
                      ? 'लोकेशन अनुसार सभी सेवाएँ खोजें'
                      : 'Search All Services by Location',
              },
              ...navItems.map((i) => ({ subpath: i.subpath, label: i.mobileLabel })),
              { subpath: '/businesses', label: t.nav.directory },
              { subpath: '/about', label: t.nav.about },
              { subpath: '/list-your-business', label: t.nav.listBusiness },
              { subpath: '/contact', label: t.nav.contact },
            ].map((item) => (
              <a
                key={item.subpath}
                href={`/${lang}${item.subpath === '/' ? '/' : item.subpath}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.subpath);
                  setMobileOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  activeSubpath === item.subpath
                    ? 'bg-sahyadri-800 text-white'
                    : 'text-ink-700 hover:bg-paper-50'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
