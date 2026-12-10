import { useState } from 'react';
import { ArrowRight, Check, Copy, Gift, MapPin, MessageSquare, Share2 } from 'lucide-react';
import { UI } from '../data/i18n';
import type { Language } from '../types/content';
import { trackShareClick } from '../utils/analytics';
import { buildWebsiteShareMessage } from '../utils/shareMeta';

interface ShareBarProps {
  lang: Language;
  title: string;
  path: string;
  description?: string;
  coverImage?: string;
  location?: string;
  discountPercent?: number;
  bookNowLabel?: string;
  discountBadge?: string;
  buildCustomShareText?: (url: string) => string;
  onBookNowClick?: () => void;
  showPreviewCard?: boolean;
}

const SHARE_COPY = {
  mr: {
    previewKicker: 'व्हॉट्सॲप व सोशल मीडिया शेअर कार्ड प्रिव्ह्यू',
    shareAppBtn: 'इतर ॲपवर शेअर करा',
    xShare: 'X / Twitter',
    bookNow: 'थेट चौकशी / बुक करा',
    offerFallback: (pct: number) => `भटकंती एक्सप्रेसवर ${pct}% सूट*`,
    copyRichLabel: 'शेअर लिंक कॉपी करा',
  },
  hi: {
    previewKicker: 'व्हाट्सऐप व सोशल मीडिया शेयर कार्ड प्रीव्यू',
    shareAppBtn: 'अन्य ऐप पर शेयर करें',
    xShare: 'X / Twitter',
    bookNow: 'सीधी पूछताछ / बुक करें',
    offerFallback: (pct: number) => `भटकंती एक्सप्रेस पर ${pct}% छूट*`,
    copyRichLabel: 'शेयर लिंक कॉपी करें',
  },
  en: {
    previewKicker: 'WhatsApp & Social Media Share Card Preview',
    shareAppBtn: 'Share via App',
    xShare: 'X / Twitter',
    bookNow: 'Direct Enquiry / Book Now',
    offerFallback: (pct: number) => `${pct}% Bhatkanti Express Offer*`,
    copyRichLabel: 'Copy Share Link',
  },
};

export function ShareBar({
  lang,
  title,
  path,
  description,
  coverImage,
  location,
  discountPercent,
  bookNowLabel,
  discountBadge,
  buildCustomShareText,
  onBookNowClick,
  showPreviewCard = false,
}: ShareBarProps) {
  const [copied, setCopied] = useState(false);
  const t = UI[lang].common;
  const sc = SHARE_COPY[lang];

  const getCleanUrl = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `${origin}${path}`;
  };

  const getRegisterUrl = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `${origin}/${lang}/list-your-business`;
  };

  const buildShareText = () => {
    const url = getCleanUrl();
    if (buildCustomShareText) {
      return buildCustomShareText(url);
    }
    return buildWebsiteShareMessage(title, lang, url, getRegisterUrl());
  };

  const handleCopy = async () => {
    const textToCopy = buildShareText();
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      trackShareClick('copy_link', path);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || !navigator.share) return;
    const url = getCleanUrl();
    const shareText = buildShareText();
    try {
      await navigator.share({
        title,
        text: shareText,
        url,
      });
      trackShareClick('native_share', path);
    } catch {
      // User dismissed share sheet
    }
  };

  const cleanUrl = getCleanUrl();
  const shareText = buildShareText();
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(cleanUrl)}`;
  const xQuote = buildCustomShareText
    ? discountPercent
      ? `${title} · ${discountBadge || sc.offerFallback(discountPercent)}`
      : title
    : `${title} | Bhatkanti Express — First 20 Businesses FREE for 3 Months`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(xQuote)}&url=${encodeURIComponent(cleanUrl)}`;

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const resolvedDiscountBadge =
    discountBadge || (discountPercent ? sc.offerFallback(discountPercent) : undefined);
  const resolvedBookNow = bookNowLabel || sc.bookNow;

  return (
    <div className="space-y-4 pt-4 border-t border-paper-200">
      {/* Live Visual Preview of What Appears When Shared on WhatsApp / Social Apps */}
      {showPreviewCard && coverImage && (
        <div className="rounded-2xl border border-paper-200 bg-paper-50 p-3.5 sm:p-4 space-y-2.5 max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
            <Share2 className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
            <span>{sc.previewKicker}</span>
          </p>

          <div className="rounded-xl overflow-hidden bg-white border border-paper-200 shadow-xs">
            <div className="relative aspect-[16/9] bg-sahyadri-950 overflow-hidden">
              <img
                src={coverImage}
                alt={title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              {resolvedDiscountBadge && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-600 text-white text-[11px] font-bold shadow-md">
                  <Gift className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{resolvedDiscountBadge}</span>
                </span>
              )}
              {location && (
                <p className="absolute bottom-2.5 left-3 right-3 text-xs font-medium text-white/95 flex items-center gap-1 truncate">
                  <MapPin className="w-3.5 h-3.5 text-ochre-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">{location}</span>
                </p>
              )}
            </div>

            <div className="p-3.5 sm:p-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sahyadri-800">
                bhatkantiexpress · {lang.toUpperCase()}
              </p>
              <h3 className="font-editorial text-base sm:text-lg font-bold text-ink-900 leading-snug">
                {title}
              </h3>
              {description && (
                <p className="text-xs text-ink-600 leading-relaxed line-clamp-2">{description}</p>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-paper-200">
                {resolvedDiscountBadge && (
                  <span className="text-[11px] font-bold text-terracotta-700">
                    {resolvedDiscountBadge}
                  </span>
                )}
                {onBookNowClick ? (
                  <button
                    type="button"
                    onClick={onBookNowClick}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sahyadri-800 text-white text-xs font-bold hover:bg-sahyadri-900 transition-colors cursor-pointer"
                  >
                    <span>{resolvedBookNow}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-sahyadri-800">
                    <span>{resolvedBookNow}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 mr-1">
          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
          {t.share}
        </span>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackShareClick('whatsapp', path)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#25D366] rounded-md hover:brightness-95 transition-all whitespace-nowrap"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t.whatsappShare}</span>
        </a>

        <a
          href={facebookHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackShareClick('facebook', path)}
          className="px-3 py-1.5 text-xs font-medium text-ink-700 border border-paper-200 rounded-md hover:border-ink-900 hover:bg-paper-50 transition-colors whitespace-nowrap"
        >
          {t.facebookShare}
        </a>

        <a
          href={xHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackShareClick('twitter', path)}
          className="px-3 py-1.5 text-xs font-medium text-ink-700 border border-paper-200 rounded-md hover:border-ink-900 hover:bg-paper-50 transition-colors whitespace-nowrap"
        >
          {sc.xShare}
        </a>

        {canNativeShare && (
          <button
            type="button"
            onClick={() => void handleNativeShare()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sahyadri-900 bg-sahyadri-50 border border-sahyadri-800/25 rounded-md hover:bg-sahyadri-100 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{sc.shareAppBtn}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-700 border border-paper-200 rounded-md hover:border-ink-900 hover:bg-paper-50 transition-colors whitespace-nowrap cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-sahyadri-800" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? t.copied : buildCustomShareText ? sc.copyRichLabel : t.copyLink}</span>
        </button>
      </div>
    </div>
  );
}
