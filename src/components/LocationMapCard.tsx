import { Compass, ExternalLink, MapPin } from 'lucide-react';
import type { DestinationCoordinates, Language } from '../types/content';

interface LocationMapCardProps {
  lang: Language;
  placeName: string;
  district: string;
  regionName: string;
  locationNote: string;
  coordinates: DestinationCoordinates;
  tone?: 'light' | 'dark';
}

const LABELS = {
  mr: {
    kicker: 'स्थान आणि नकाशा',
    coordinates: 'भौगोलिक निर्देशांक',
    openGoogleMaps: 'गुगल मॅप्सवर मार्ग पहा',
    districtRegion: 'जिल्हा व विभाग',
  },
  hi: {
    kicker: 'स्थान और मानचित्र',
    coordinates: 'भौगोलिक निर्देशांक',
    openGoogleMaps: 'गूगल मैप्स में मार्ग देखें',
    districtRegion: 'जिला व क्षेत्र',
  },
  en: {
    kicker: 'Location & Map',
    coordinates: 'Coordinates',
    openGoogleMaps: 'Open in Google Maps',
    districtRegion: 'District & Region',
  },
};

export function LocationMapCard({
  lang,
  placeName,
  district,
  regionName,
  locationNote,
  coordinates,
  tone = 'light',
}: LocationMapCardProps) {
  const copy = LABELS[lang];
  const isDark = tone === 'dark';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    coordinates.mapQuery
  )}`;

  return (
    <div
      className={`rounded-2xl overflow-hidden border ${
        isDark
          ? 'bg-white/6 border-white/12 text-white'
          : 'bg-paper-50 border-paper-200 text-ink-900'
      }`}
    >
      {/* Topographic stylized map header */}
      <div className="relative h-40 bg-sahyadri-900 overflow-hidden flex items-center justify-center">
        <svg
          viewBox="0 0 600 220"
          className="absolute inset-0 w-full h-full opacity-35"
          aria-hidden="true"
        >
          <path
            d="M-20,180 C120,120 220,210 360,130 C480,60 540,140 620,90"
            fill="none"
            stroke="#E8A849"
            strokeWidth="1.2"
          />
          <path
            d="M-20,145 C100,90 210,175 345,95 C470,25 535,105 620,55"
            fill="none"
            stroke="#E8A849"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path
            d="M-20,105 C115,50 230,130 365,65 C485,10 550,75 620,35"
            fill="none"
            stroke="#7BB89E"
            strokeWidth="0.9"
          />
          <circle cx="300" cy="110" r="52" fill="none" stroke="#E8A849" strokeWidth="0.7" opacity="0.5" />
          <circle cx="300" cy="110" r="88" fill="none" stroke="#7BB89E" strokeWidth="0.6" opacity="0.35" />
        </svg>

        <div className="relative z-10 flex flex-col items-center text-center px-4">
          <span className="w-11 h-11 rounded-full bg-terracotta-600 text-white flex items-center justify-center shadow-lg mb-2">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </span>
          <p className="font-editorial font-bold text-white text-base leading-tight">{placeName}</p>
          <p className="text-[11px] uppercase tracking-widest text-ochre-400 font-medium mt-1 tabular-nums">
            {coordinates.lat} · {coordinates.lng}
          </p>
        </div>
      </div>

      {/* Location Details */}
      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.18em] ${
              isDark ? 'text-ochre-400' : 'text-terracotta-600'
            }`}
          >
            {copy.kicker}
          </p>
          <Compass
            className={`w-4 h-4 ${isDark ? 'text-white/60' : 'text-sahyadri-700'}`}
            aria-hidden="true"
          />
        </div>

        <p className={`text-sm leading-relaxed ${isDark ? 'text-white/85' : 'text-ink-700'}`}>
          {locationNote}
        </p>

        <dl
          className={`grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t text-xs ${
            isDark ? 'border-white/12' : 'border-paper-200'
          }`}
        >
          <div>
            <dt className={isDark ? 'text-white/55' : 'text-ink-500'}>{copy.districtRegion}</dt>
            <dd className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-ink-900'}`}>
              {district} · {regionName}
            </dd>
          </div>
          <div>
            <dt className={isDark ? 'text-white/55' : 'text-ink-500'}>{copy.coordinates}</dt>
            <dd className={`font-semibold mt-0.5 tabular-nums ${isDark ? 'text-white' : 'text-ink-900'}`}>
              {coordinates.lat}, {coordinates.lng}
            </dd>
          </div>
        </dl>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-sahyadri-800 text-white text-sm font-semibold hover:bg-sahyadri-900 transition-colors"
        >
          <span>{copy.openGoogleMaps}</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
