import { useState } from 'react';
import type { CategoryId, Language, RegionId } from '../types/content';

export function BrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/src/assets/images/be-logo.svg"
        alt="Bhatkanti Express"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} object-contain`}
      />
    );
  }

  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      {/* Arch-inspired heritage frame */}
      <path
        d="M5 34V14C5 8.5 11.5 4.5 20 4.5C28.5 4.5 35 8.5 35 14V34H5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Sahyadri mountain ridge */}
      <path
        d="M9 29L16 17.5L21 23.5L25.5 15.5L31 29"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Maratha fort bastion silhouette accent */}
      <path
        d="M15 11.5H18V13.8H22V11.5H25"
        stroke="#B04324"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeritageDivider({ className = 'w-full' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-terracotta-600/70 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-paper-200" />
      <svg viewBox="0 0 36 12" fill="none" className="w-9 h-3 shrink-0">
        <path d="M2 6H12L18 1.5L24 6L18 10.5L12 6" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 6H34" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="18" cy="6" r="1.4" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-paper-200" />
    </div>
  );
}

export function PlatformHeritageSeal({ lang, className = 'w-28 h-28' }: { lang: Language; className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/src/assets/images/wl-logo.png"
        alt="Bhatkanti Express"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} object-contain`}
      />
    );
  }

  const ringText =
    lang === 'mr'
      ? 'भटकंती एक्सप्रेस • महाराष्ट्र वारसा • स्वतंत्र व्यासपीठ • '
      : lang === 'hi'
        ? 'भटकंती एक्सप्रेस • महाराष्ट्र विरासत • स्वतंत्र मंच • '
        : 'BHATKANTI EXPRESS • MAHARASHTRA • INDEPENDENT GUIDE • ';

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <path id="seal-circle" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="#FAF8F4" stroke="#E5DED2" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#1B4332" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 3" />
      <text className="fill-[#1B4332] text-[7.3px] font-semibold tracking-[0.14em]">
        <textPath href="#seal-circle" startOffset="0%">
          {ringText}
        </textPath>
      </text>
      <g transform="translate(42, 42)">
        <path d="M4 26L13 11L18.5 18L23.5 9L32 26" stroke="#1B4332" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 6H15.5V8.5H20.5V6H24" stroke="#B04324" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function CategoryIcon({ id, className = 'w-6 h-6' }: { id: CategoryId; className?: string }) {
  switch (id) {
    case 'nashik-famous-spots':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 4L16.5 8.5H11.5L14 4Z" stroke="#B04324" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9 14L11.5 8.5H16.5L19 14H9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M6.5 19.5V14H21.5V19.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4 22.5C6.5 21.2 9 23.4 11.5 22.5C14 21.2 16.5 23.4 19 22.5C21.5 21.2 23 22 24.5 22.5" stroke="#B04324" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'forts-history':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 23.5V11H8V14H12V11H16V14H20V11H23.5V23.5H4.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M11.5 23.5V18.5C11.5 17.1 12.6 16 14 16C15.4 16 16.5 17.1 16.5 18.5V23.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 11V4.5L19 6.5L14 8.5" stroke="#B04324" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'temples-heritage':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 3.5L16.5 8.5H11.5L14 3.5Z" stroke="#B04324" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9.5 13.5L11.5 8.5H16.5L18.5 13.5H9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M6.5 23.5V13.5H21.5V23.5H6.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 23.5V18H16V23.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'sahyadri-nature':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M3 22.5L10.5 9.5L16 17.5L19.5 13L25 22.5H3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="20.5" cy="7.5" r="2.2" stroke="#B04324" strokeWidth="1.5" />
        </svg>
      );
    case 'waterfalls':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 6.5H14C16 6.5 17 8 17 10.5V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 10V20" stroke="#B04324" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M20.5 11.5V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M4.5 23.5C7 22.2 9.5 24.5 12 23.5C14.5 22.2 17.5 24.5 20 23.5C21.5 22.8 23 23 24 23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'konkan-beaches':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 21.5C6.5 20 9 22.8 11.5 21.5C14 20 16.5 22.8 19 21.5C21.5 20 23 21.5 24.5 21.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 18.5C16 14 17.2 10.8 19.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M19.5 8.5C17 7.5 14.5 8.2 13 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M19.5 8.5C21.8 8 23.5 9.2 24.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="8.5" cy="9.5" r="2.3" stroke="#B04324" strokeWidth="1.5" />
        </svg>
      );
    case 'caves-architecture':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 23.5V13C4 7.8 8.5 4.8 14 4.8C19.5 4.8 24 7.8 24 13V23.5H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9.5 23.5V15.5C9.5 12.6 11.5 10.5 14 10.5C16.5 10.5 18.5 12.6 18.5 15.5V23.5" stroke="#B04324" strokeWidth="1.5" />
        </svg>
      );
    case 'wildlife':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M5 17C9 12 13.5 10 21 10C18.5 14.5 16 18 11 19.5L7 22L8 18.5L5 17Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M21 10L24 9" stroke="#B04324" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 19.5V23.5M15 18.5V23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'lakes-dams':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 16L9 10H19L24 16" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M11 10V16M14 10V16M17 10V16" stroke="#B04324" strokeWidth="1.4" />
          <path d="M4 21C7 19.6 10 22.2 13 21C16 19.6 19 22.2 24 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'weekend-getaways':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M17.5 10.5L15.4 15.4L10.5 17.5L12.6 12.6L17.5 10.5Z" stroke="#B04324" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
  }
}

interface MaharashtraMapProps {
  activeRegion: RegionId;
  onSelectRegion: (id: RegionId) => void;
  lang: Language;
}

const MAP_REGIONS: {
  id: RegionId;
  path: string;
  labelX: number;
  labelY: number;
  shortName: Record<Language, string>;
}[] = [
  {
    id: 'north-maharashtra',
    path: 'M105,62 L212,56 L242,102 L182,128 L108,125 L82,92 Z',
    labelX: 162,
    labelY: 92,
    shortName: { mr: 'उत्तर महाराष्ट्र', hi: 'उत्तर महाराष्ट्र', en: 'North MH' },
  },
  {
    id: 'mumbai-region',
    path: 'M52,116 L88,108 L102,150 L60,158 Z',
    labelX: 77,
    labelY: 137,
    shortName: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
  },
  {
    id: 'pune-region',
    path: 'M98,132 L178,132 L184,190 L114,196 L94,162 Z',
    labelX: 141,
    labelY: 165,
    shortName: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
  },
  {
    id: 'konkan',
    path: 'M60,162 L94,164 L110,278 L78,288 L56,216 Z',
    labelX: 83,
    labelY: 226,
    shortName: { mr: 'कोकण', hi: 'कोंकण', en: 'Konkan' },
  },
  {
    id: 'western-maharashtra',
    path: 'M112,200 L194,194 L214,254 L132,276 L108,242 Z',
    labelX: 158,
    labelY: 236,
    shortName: { mr: 'पश्चिम', hi: 'पश्चिम', en: 'Western' },
  },
  {
    id: 'marathwada',
    path: 'M184,128 L294,120 L314,196 L216,214 L186,184 Z',
    labelX: 250,
    labelY: 168,
    shortName: { mr: 'मराठवाडा', hi: 'मराठवाडा', en: 'Marathwada' },
  },
  {
    id: 'vidarbha',
    path: 'M242,56 L396,64 L418,138 L374,192 L316,186 L296,118 Z',
    labelX: 346,
    labelY: 124,
    shortName: { mr: 'विदर्भ', hi: 'विदर्भ', en: 'Vidarbha' },
  },
];

export function MaharashtraRegionMap({ activeRegion, onSelectRegion, lang }: MaharashtraMapProps) {
  return (
    <div className="relative w-full bg-white border border-paper-200 rounded-md p-5 sm:p-7 shadow-xs">
      <div className="flex items-center justify-between text-[11px] font-medium text-ink-500 pb-3 mb-2 border-b border-paper-200">
        <span>{lang === 'mr' ? 'महाराष्ट्र प्रवास नकाशा' : lang === 'hi' ? 'महाराष्ट्र क्षेत्रीय मानचित्र' : 'Maharashtra Cartographic Index'}</span>
        <span className="tabular-nums">19.75° N · 75.71° E</span>
      </div>

      <svg
        viewBox="0 0 460 320"
        className="w-full h-auto max-h-[350px]"
        role="img"
        aria-label="Interactive regional map of Maharashtra"
      >
        <defs>
          <pattern id="atlas-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#E5DED2" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="460" height="320" fill="#FAF8F4" rx="4" />
        <rect x="0" y="0" width="460" height="320" fill="url(#atlas-grid)" opacity="0.7" />

        {/* Subtle Arabian Sea label */}
        <text x="26" y="238" transform="rotate(-82 26 238)" className="text-[9px] tracking-[0.22em] fill-[#7B8B83] uppercase">
          {lang === 'en' ? 'Arabian Sea' : 'अरबी समुद्र'}
        </text>

        {/* Interactive regions */}
        {MAP_REGIONS.map((region) => {
          const isActive = region.id === activeRegion;
          return (
            <g
              key={region.id}
              onClick={() => onSelectRegion(region.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectRegion(region.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              aria-label={region.shortName[lang]}
              className="cursor-pointer focus:outline-none group"
            >
              <path
                d={region.path}
                fill={isActive ? '#1B4332' : '#EFEAE0'}
                stroke={isActive ? '#0E261C' : '#C8BEB0'}
                strokeWidth={isActive ? 2 : 1.15}
                className="transition-colors duration-200 group-hover:fill-[#265943] group-hover:stroke-[#133225]"
              />
              <text
                x={region.labelX}
                y={region.labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                className={`text-[11px] font-semibold pointer-events-none select-none transition-colors ${
                  isActive ? 'fill-white' : 'fill-[#232823] group-hover:fill-white'
                }`}
              >
                {region.shortName[lang]}
              </text>
            </g>
          );
        })}

        {/* Stylized Sahyadri ridge line along Western Ghats */}
        <path
          d="M90 112 L96 156 L104 205 L112 268"
          fill="none"
          stroke="#B04324"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeDasharray="3 4"
          className="pointer-events-none"
        />

        {/* Subtle Godavari river trace starting from Nashik */}
        <path
          d="M124 108 C 165 112, 205 136, 255 152 S 300 176, 326 196"
          fill="none"
          stroke="#3E7C6B"
          strokeOpacity="0.5"
          strokeWidth="1.2"
          className="pointer-events-none"
        />

        {/* Nashik Origin Focus Pin */}
        <g className="pointer-events-none">
          <circle cx="126" cy="108" r="7" fill="#B04324" fillOpacity="0.18" />
          <circle cx="126" cy="108" r="3.6" fill="#B04324" stroke="#FFFFFF" strokeWidth="1.4" />
          <text x="126" y="121" textAnchor="middle" className="text-[9.5px] font-bold fill-[#B04324]">
            {lang === 'en' ? 'Nashik' : 'नाशिक'}
          </text>
        </g>

        {/* Cartographic Compass Rose */}
        <g transform="translate(412, 272)" className="pointer-events-none" opacity="0.8">
          <circle cx="0" cy="0" r="16" fill="none" stroke="#9A9387" strokeWidth="0.9" />
          <path d="M0 -13 L3.2 0 L0 13 L-3.2 0 Z" fill="#1B4332" />
          <path d="M-13 0 L0 -2.5 L13 0 L0 2.5 Z" fill="#B04324" fillOpacity="0.65" />
          <text x="0" y="-19" textAnchor="middle" className="text-[8.5px] font-bold fill-[#3D433D]">
            N
          </text>
        </g>
      </svg>
    </div>
  );
}
