import { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryPhoto, Language } from '../types/content';

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  lang: Language;
  subjectName: string;
  heading?: string;
  kicker?: string;
  subtitle?: string;
  tone?: 'light' | 'warm' | 'dark';
}

const LABELS = {
  mr: {
    kicker: 'अस्सल छायाचित्र संग्रह',
    heading: 'दृश्य गॅलरी',
    subtitle: 'मोठ्या स्वरूपात पाहण्यासाठी कोणत्याही छायाचित्रावर क्लिक करा (मोबाईलवर स्वाइप उपलब्ध).',
    openPhoto: 'छायाचित्र मोठे पहा',
    prev: 'मागील छायाचित्र',
    next: 'पुढील छायाचित्र',
    close: 'बंद करा',
    photosCount: 'छायाचित्रे',
    swipeHint: 'पुढे जाण्यासाठी स्वाइप करा किंवा बाण की वापरा',
  },
  hi: {
    kicker: 'मूल फोटोग्राफी संग्रह',
    heading: 'फोटो गैलरी',
    subtitle: 'बड़े आकार में देखने के लिए किसी भी तस्वीर पर क्लिक करें (मोबाइल पर स्वाइप समर्थित)।',
    openPhoto: 'तस्वीर बड़ी देखें',
    prev: 'पिछली तस्वीर',
    next: 'अगली तस्वीर',
    close: 'बंद करें',
    photosCount: 'तस्वीरें',
    swipeHint: 'बदलने के लिए स्वाइप करें या एरो की दबाएं',
  },
  en: {
    kicker: 'Original Photography Archive',
    heading: 'Photo Gallery',
    subtitle: 'Click any photograph to open fullscreen lightbox with keyboard arrows and mobile swipe.',
    openPhoto: 'Open photograph in lightbox',
    prev: 'Previous photograph',
    next: 'Next photograph',
    close: 'Close lightbox',
    photosCount: 'Photographs',
    swipeHint: 'Swipe left/right or use arrow keys to navigate',
  },
};

export function PhotoGallery({
  photos,
  lang,
  subjectName,
  heading,
  kicker,
  subtitle,
  tone = 'light',
}: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const copy = LABELS[lang];

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  if (!photos || photos.length === 0) return null;

  const isDark = tone === 'dark';

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <div>
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-[0.2em] mb-2 ${
              isDark ? 'text-ochre-400' : 'text-terracotta-600'
            }`}
          >
            {kicker || copy.kicker}
          </p>
          <h2
            className={`font-editorial text-2xl sm:text-3xl font-bold ${
              isDark ? 'text-white' : 'text-ink-900'
            }`}
          >
            {heading || copy.heading}
          </h2>
          <p className={`text-sm mt-1.5 ${isDark ? 'text-white/75' : 'text-ink-600'}`}>
            {subtitle || copy.subtitle}
          </p>
        </div>
        <div
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider shrink-0 ${
            isDark ? 'text-white/80' : 'text-sahyadri-800'
          }`}
        >
          <Camera className="w-4 h-4" aria-hidden="true" />
          <span className="tabular-nums">
            {String(photos.length).padStart(2, '0')} {copy.photosCount}
          </span>
        </div>
      </div>

      {/* Creative masonry / asymmetric gallery grid */}
      {photos.length === 1 && (
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label={`${copy.openPhoto}: ${photos[0].caption[lang]}`}
          className="group relative w-full overflow-hidden rounded-2xl border border-black/10 text-left cursor-pointer card-hover-lift block"
        >
          <div className="aspect-[16/9] w-full overflow-hidden bg-paper-200">
            <img
              src={photos[0].src}
              alt={photos[0].alt ? photos[0].alt[lang] : `${subjectName} — ${photos[0].caption[lang]}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 flex items-end justify-between gap-4">
            <p className="text-sm text-white font-medium">{photos[0].caption[lang]}</p>
            <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center shrink-0 group-hover:bg-terracotta-600 transition-colors">
              <Expand className="w-4 h-4" />
            </span>
          </div>
        </button>
      )}

      {photos.length === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {photos.map((photo, index) => (
            <button
              key={`${photo.src}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${copy.openPhoto}: ${photo.caption[lang]}`}
              className={`group relative overflow-hidden rounded-2xl border border-black/10 text-left cursor-pointer card-hover-lift ${
                index === 0 ? 'md:col-span-7' : 'md:col-span-5'
              }`}
            >
              <div className="aspect-[16/11] md:h-[340px] w-full overflow-hidden bg-paper-200">
                <img
                  src={photo.src}
                  alt={photo.alt ? photo.alt[lang] : `${subjectName} — ${photo.caption[lang]}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 sm:p-5 flex items-end justify-between gap-3">
                <p className="text-xs sm:text-sm text-white/95 leading-snug">{photo.caption[lang]}</p>
                <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center shrink-0 group-hover:bg-terracotta-600 transition-colors">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {photos.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Lead panoramic vertical/wide feature */}
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            aria-label={`${copy.openPhoto}: ${photos[0].caption[lang]}`}
            className="md:col-span-7 md:row-span-2 group relative overflow-hidden rounded-2xl border border-black/10 text-left cursor-pointer card-hover-lift min-h-[280px] md:min-h-[440px]"
          >
            <img
              src={photos[0].src}
              alt={photos[0].alt ? photos[0].alt[lang] : `${subjectName} — ${photos[0].caption[lang]}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-ochre-400 font-semibold mb-1 tabular-nums">
                  01 / {String(photos.length).padStart(2, '0')}
                </p>
                <p className="text-sm sm:text-base text-white font-medium leading-snug">
                  {photos[0].caption[lang]}
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center shrink-0 group-hover:bg-terracotta-600 transition-colors">
                <Expand className="w-4 h-4" />
              </span>
            </div>
          </button>

          {/* Stacked companion tiles */}
          {photos.slice(1).map((photo, offsetIdx) => {
            const index = offsetIdx + 1;
            const isExtraRow = index >= 3;
            return (
              <button
                key={`${photo.src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${copy.openPhoto}: ${photo.caption[lang]}`}
                className={`group relative overflow-hidden rounded-2xl border border-black/10 text-left cursor-pointer card-hover-lift ${
                  isExtraRow ? 'md:col-span-6 h-56' : 'md:col-span-5 h-52 md:h-[210px]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt ? photo.alt[lang] : `${subjectName} — ${photo.caption[lang]}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 flex items-end justify-between gap-3">
                  <p className="text-xs sm:text-sm text-white/95 line-clamp-2 leading-snug">
                    {photo.caption[lang]}
                  </p>
                  <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center shrink-0 group-hover:bg-terracotta-600 transition-colors">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${subjectName} ${copy.heading}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.2em] text-ochre-400 font-semibold tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')} · {subjectName}
              </p>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={copy.close}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto min-h-0">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label={copy.prev}
                className="hidden sm:flex absolute left-0 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <figure className="flex flex-col items-center justify-center max-h-full w-full sm:px-16">
              <img
                src={photos[activeIndex].src}
                alt={
                  photos[activeIndex].alt
                    ? photos[activeIndex].alt![lang]
                    : `${subjectName} — ${photos[activeIndex].caption[lang]}`
                }
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-2xl select-none"
              />
              <figcaption className="mt-4 text-center max-w-2xl">
                <p className="text-sm sm:text-base text-white font-medium">
                  {photos[activeIndex].caption[lang]}
                </p>
                {photos.length > 1 && (
                  <p className="text-xs text-white/55 mt-1">{copy.swipeHint}</p>
                )}
              </figcaption>
            </figure>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label={copy.next}
                className="hidden sm:flex absolute right-0 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Bottom thumbnails & mobile controls */}
          {photos.length > 1 && (
            <div className="max-w-4xl w-full mx-auto flex items-center justify-between sm:justify-center gap-3">
              <button
                type="button"
                onClick={showPrev}
                aria-label={copy.prev}
                className="sm:hidden w-10 h-10 rounded-full bg-white/12 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {photos.map((thumb, idx) => (
                  <button
                    key={`${thumb.src}-thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${idx + 1}: ${thumb.caption[lang]}`}
                    className={`w-14 h-10 rounded-md overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      idx === activeIndex
                        ? 'border-ochre-400 opacity-100 scale-105'
                        : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label={copy.next}
                className="sm:hidden w-10 h-10 rounded-full bg-white/12 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
