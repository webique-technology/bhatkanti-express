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
    noLocalNote: 'या तालुका/जिल्ह्यात अद्याप नोंदणीकृत व्यवसाय नाहीत; जवळचे पर्याय खाली दिले आहेत.',
    nearbyHeading: 'जवळचे आणि महाराष्ट्रातील इतर पर्याय',
  },
  hi: {
    prefix: 'इस स्थान के नजदीकी व्यवसाय प्राथमिकता से:',
    fallbackPrefix: 'स्थान के अनुसार प्राथमिकता:',
    showAll: 'सभी जिले देखें',
    noLocalNote: 'इस तालुका/जिले में अभी कोई सूचीबद्ध व्यवसाय नहीं है; नजदीकी विकल्प नीचे दिए गए हैं।',
    nearbyHeading: 'नजदीकी और महाराष्ट्र के अन्य विकल्प',
  },
  en: {
    prefix: 'Prioritized near:',
    fallbackPrefix: 'Prioritized for:',
    showAll: 'Show All Districts',
    noLocalNote: 'No listed businesses in this exact area yet—showing nearby options below.',
    nearbyHeading: 'Nearby & Other Maharashtra Options',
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

export function getNearbySectionHeading(lang: Language): string {
  return COPY[lang].nearbyHeading;
}
