import { MapPin, X } from 'lucide-react';
import { getDestinationBySlug } from '../data/destinations';
import type { DistrictId, Language } from '../types/content';
import { formatContextLocationLine } from '../utils/localBusinessPriority';

interface DestinationContextBarProps {
  lang: Language;
  districtId?: DistrictId;
  talukaSlug?: string;
  destinationSlug?: string;
  localCount: number;
  onReset: () => void;
}

const COPY = {
  mr: {
    prefix: 'या ठिकाणाजवळील व्यवसाय प्राधान्याने:',
    fallbackPrefix: 'परिसरानुसार प्राधान्यक्रम:',
    showAll: 'सर्व जिल्हे पहा',
    noLocalNote: 'या नेमक्या ठिकाणात अद्याप नोंदणीकृत व्यवसाय नाहीत; जवळील ठिकाणांमधील पर्याय खाली दिले आहेत.',
    exactHeading: (place: string) => `${place} मधील व्यवसाय`,
    nearbyHeading: (place?: string) => (place ? `${place} जवळील परिसरातील व्यवसाय` : 'जवळील ठिकाणांमधील व्यवसाय'),
    nearbyTagPrefix: 'जवळील ठिकाण',
  },
  hi: {
    prefix: 'इस स्थान के नजदीकी व्यवसाय प्राथमिकता से:',
    fallbackPrefix: 'स्थान के अनुसार प्राथमिकता:',
    showAll: 'सभी जिले देखें',
    noLocalNote: 'इस सटीक स्थान पर अभी कोई सूचीबद्ध व्यवसाय नहीं है; नजदीकी स्थानों के विकल्प नीचे दिए गए हैं।',
    exactHeading: (place: string) => `${place} में उपलब्ध व्यवसाय`,
    nearbyHeading: (place?: string) => (place ? `${place} के नजदीकी स्थानों के व्यवसाय` : 'नजदीकी स्थानों के व्यवसाय'),
    nearbyTagPrefix: 'नजदीकी स्थान',
  },
  en: {
    prefix: 'Prioritized for:',
    fallbackPrefix: 'Prioritized for:',
    showAll: 'Show All Districts',
    noLocalNote: 'No listed businesses in this exact destination yet — showing nearby locations below.',
    exactHeading: (place: string) => `Businesses in ${place}`,
    nearbyHeading: (place?: string) => (place ? `Nearby Locations Around ${place}` : 'Nearby Destination Businesses'),
    nearbyTagPrefix: 'Nearby',
  },
};

export function DestinationContextBar({
  lang,
  districtId,
  talukaSlug,
  destinationSlug,
  localCount,
  onReset,
}: DestinationContextBarProps) {
  const copy = COPY[lang];
  const dest = destinationSlug ? getDestinationBySlug(destinationSlug) : undefined;
  const locationLine = formatContextLocationLine(districtId, talukaSlug, lang);

  return (
    <div className="rounded-xl bg-paper-50 border border-paper-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <div className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-800">
        <MapPin className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-0.5">
          <p className="leading-snug">
            <span className="text-ink-600">{dest ? copy.prefix : copy.fallbackPrefix}</span>{' '}
            {dest && <strong className="font-semibold text-ink-900">{dest.name[lang]}</strong>}
            {dest && locationLine && <span className="text-ink-400"> · </span>}
            {locationLine && <span className="font-medium text-sahyadri-900">{locationLine}</span>}
          </p>
          {localCount === 0 && (
            <p className="text-xs text-ink-600">{copy.noLocalNote}</p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sahyadri-800 hover:text-terracotta-700 transition-colors cursor-pointer self-start sm:self-center shrink-0"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{copy.showAll}</span>
      </button>
    </div>
  );
}

export function getExactDestinationHeading(placeLabel: string, lang: Language): string {
  return COPY[lang].exactHeading(placeLabel);
}

export function getNearbySectionHeading(lang: Language, placeLabel?: string): string {
  return COPY[lang].nearbyHeading(placeLabel);
}

export function getNearbyTagPrefix(lang: Language): string {
  return COPY[lang].nearbyTagPrefix;
}
