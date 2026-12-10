import { BedDouble, Car, PlusCircle, Sparkles, Tent } from 'lucide-react';
import { KUMBH_SUBPATH } from '../data/kumbhMela2027';
import type { Language } from '../types/content';

interface MobileBottomNavProps {
  lang: Language;
  activeSubpath: string;
  onNavigate: (subpath: string) => void;
}

const LABELS = {
  mr: {
    travel: 'ट्रॅव्हल',
    stay: 'हॉटेल्स',
    kumbh: 'कुंभ 2027',
    adventure: 'ॲडव्हेंचर',
    listBiz: 'व्यवसाय जोडा',
  },
  hi: {
    travel: 'ट्रैवल',
    stay: 'होटल',
    kumbh: 'कुंभ 2027',
    adventure: 'एडवेंचर',
    listBiz: 'व्यवसाय जोड़ें',
  },
  en: {
    travel: 'Travel',
    stay: 'Stay',
    kumbh: 'Kumbh 2027',
    adventure: 'Adventure',
    listBiz: 'List Biz',
  },
};

export function MobileBottomNav({ lang, activeSubpath, onNavigate }: MobileBottomNavProps) {
  const L = LABELS[lang];

  const items = [
    {
      id: 'travel',
      subpath: '/travel-services',
      label: L.travel,
      icon: Car,
      isActive: activeSubpath === '/travel-services' || activeSubpath === '/tour-packages',
    },
    {
      id: 'stay',
      subpath: '/hotels-resorts',
      label: L.stay,
      icon: BedDouble,
      isActive: activeSubpath === '/hotels-resorts',
    },
    {
      id: 'kumbh',
      subpath: KUMBH_SUBPATH,
      label: L.kumbh,
      icon: Sparkles,
      isActive: activeSubpath === KUMBH_SUBPATH,
    },
    {
      id: 'adventure',
      subpath: '/adventure-experiences',
      label: L.adventure,
      icon: Tent,
      isActive: activeSubpath === '/adventure-experiences',
    },
    {
      id: 'listBiz',
      subpath: '/list-your-business',
      label: L.listBiz,
      icon: PlusCircle,
      isActive: activeSubpath === '/list-your-business',
      highlight: true,
    },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-t border-paper-200 shadow-[0_-6px_24px_rgba(10,36,27,0.10)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="grid grid-cols-5 h-16 max-w-xl mx-auto px-1">
        {items.map((item) => {
          const IconComp = item.icon;
          return (
            <a
              key={item.id}
              href={`/${lang}${item.subpath}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.subpath);
              }}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 px-1 transition-colors ${
                item.isActive
                  ? 'text-terracotta-600'
                  : item.highlight
                    ? 'text-sahyadri-800 hover:text-terracotta-600'
                    : 'text-ink-600 hover:text-sahyadri-900'
              }`}
            >
              {item.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-9 h-[3px] rounded-b-full bg-terracotta-600"
                />
              )}
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                  item.isActive
                    ? 'bg-terracotta-50 text-terracotta-600 scale-105'
                    : item.highlight
                      ? 'bg-sahyadri-800 text-white shadow-xs'
                      : 'bg-transparent'
                }`}
              >
                <IconComp className="w-[18px] h-[18px]" aria-hidden="true" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold leading-none truncate max-w-full">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
