import { ArrowUpRight, Instagram, Play } from 'lucide-react';
import type { InstagramReel, Language } from '../types/content';

interface DestinationReelsSectionProps {
  reels: InstagramReel[];
  lang: Language;
  destinationName: string;
  onNavigate?: (subpath: string) => void;
  showDestinationLink?: boolean;
  tone?: 'light' | 'warm' | 'dark';
}

const LABELS = {
  mr: {
    kicker: 'इंस्टाग्राम रील्स झलक',
    headingPrefix: 'प्रवास रील्स —',
    subtitle:
      'थेट स्थळावरून टिपलेले लहान व्हिडिओ. इंस्टाग्रामवर पाहण्यासाठी कोणत्याही रीलवर क्लिक करा.',
    watchOnInstagram: 'इंस्टाग्रामवर पहा',
    followHandle: '@bhatkantiexpress फॉलो करा',
    openGuide: 'स्थळ माहिती पहा',
  },
  hi: {
    kicker: 'इंस्टाग्राम रील्स झलक',
    headingPrefix: 'यात्रा रील्स —',
    subtitle:
      'इस स्थान के संक्षिप्त वीडियो और झलकियाँ। इंस्टाग्राम पर देखने के लिए किसी भी रील पर क्लिक करें।',
    watchOnInstagram: 'इंस्टाग्राम पर देखें',
    followHandle: '@bhatkantiexpress देखें',
    openGuide: 'स्थल गाइड पढ़ें',
  },
  en: {
    kicker: 'Instagram Reels Dispatch',
    headingPrefix: 'Watch Reels —',
    subtitle:
      'Short vertical field clips filmed around this destination. Open directly on Instagram with zero heavy iframe lag.',
    watchOnInstagram: 'Watch on Instagram',
    followHandle: 'Follow @bhatkantiexpress',
    openGuide: 'Open destination guide',
  },
};

export function DestinationReelsSection({
  reels,
  lang,
  destinationName,
  onNavigate,
  showDestinationLink = false,
  tone = 'warm',
}: DestinationReelsSectionProps) {
  if (!reels || reels.length === 0) return null;
  const copy = LABELS[lang];
  const isDark = tone === 'dark';

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-[0.2em] mb-2 ${
              isDark ? 'text-ochre-400' : 'text-terracotta-600'
            }`}
          >
            {copy.kicker}
          </p>
          <h2
            className={`font-editorial text-2xl sm:text-3xl font-bold ${
              isDark ? 'text-white' : 'text-ink-900'
            }`}
          >
            {copy.headingPrefix} {destinationName}
          </h2>
          <p className={`text-sm mt-1.5 max-w-2xl ${isDark ? 'text-white/75' : 'text-ink-600'}`}>
            {copy.subtitle}
          </p>
        </div>

        <a
          href="https://instagram.com/bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=destination_reels"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors shrink-0 ${
            isDark
              ? 'text-ochre-400 hover:text-white'
              : 'text-sahyadri-800 hover:text-terracotta-600'
          }`}
        >
          <Instagram className="w-4 h-4" aria-hidden="true" />
          <span>{copy.followHandle}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      {/* Multi-reel responsive horizontal / editorial showcase */}
      <div
        className={`grid gap-5 ${
          reels.length === 1
            ? 'grid-cols-1 md:grid-cols-12'
            : reels.length === 2
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {reels.map((reel) => {
          const externalHref = `${reel.instagramUrl}?utm_source=bhatkanti_web&utm_medium=reel_card&utm_campaign=${encodeURIComponent(
            reel.utmCampaign
          )}`;

          return (
            <article
              key={reel.id}
              className={`group rounded-2xl overflow-hidden border transition-all card-hover-lift flex flex-col ${
                reels.length === 1 ? 'md:col-span-5' : ''
              } ${
                isDark
                  ? 'bg-white/6 border-white/12 text-white'
                  : 'bg-white border-paper-200 text-ink-900 shadow-xs'
              }`}
            >
              {/* Vertical 9:13 Reel preview frame */}
              <a
                href={externalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-[9/13] max-h-[420px] w-full overflow-hidden bg-monsoon-950 block"
              >
                <img
                  src={reel.thumbnail}
                  alt={reel.title[lang]}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/25" />

                {/* Top Reel metadata bar (unboxed clean text) */}
                <div className="absolute top-3.5 inset-x-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-white/90">
                  <span className="inline-flex items-center gap-1.5">
                    <Instagram className="w-3.5 h-3.5 text-ochre-400" aria-hidden="true" />
                    REEL
                  </span>
                  <span className="tabular-nums">{reel.duration}</span>
                </div>

                {/* Center tactile play emblem */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center text-white group-hover:bg-terracotta-600 group-hover:border-terracotta-500 group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom title overlay */}
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <p className="text-[11px] uppercase tracking-wider text-ochre-400 font-semibold">
                    {reel.location[lang]}
                  </p>
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-white leading-snug mt-1">
                    {reel.title[lang]}
                  </h3>
                </div>
              </a>

              {/* Action bar */}
              <div
                className={`px-4 py-3.5 flex items-center justify-between gap-3 border-t ${
                  isDark ? 'border-white/10' : 'border-paper-200'
                }`}
              >
                <a
                  href={externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors ${
                    isDark
                      ? 'text-ochre-400 hover:text-white'
                      : 'text-terracotta-600 hover:text-sahyadri-800'
                  }`}
                >
                  <span>{copy.watchOnInstagram}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {showDestinationLink && onNavigate && (
                  <a
                    href={`/${lang}/destinations/${reel.destinationSlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/destinations/${reel.destinationSlug}`);
                    }}
                    className={`text-xs font-medium underline underline-offset-4 transition-colors ${
                      isDark
                        ? 'text-white/75 hover:text-white'
                        : 'text-ink-600 hover:text-sahyadri-800'
                    }`}
                  >
                    {copy.openGuide}
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
