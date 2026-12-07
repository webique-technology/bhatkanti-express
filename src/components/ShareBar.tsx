import { useState } from 'react';
import { ArrowRight, Check, Copy, Gift, MapPin, MessageSquare, Share2 } from 'lucide-react';
import { UI } from '../data/i18n';
import type { Language } from '../types/content';
import { trackShareClick } from '../utils/analytics';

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
    bookNow: 'आता बुक करा / चौकशी',
    offerFallback: (pct: number) => `भटकंती एक्सप्रेस विशेष सूट: ${pct}% OFF`,
    copyRichLabel: 'शेअर संदेश व लिंक कॉपी करा',
  },
  hi: {
    previewKicker: 'व्हाट्सऐप व सोशल मीडिया शेयर कार्ड प्रीव्यू',
    shareAppBtn: 'अन्य ऐप पर शेयर करें',
    xShare: 'X / Twitter',
    bookNow: 'अभी बुक करें / पूछताछ',
    offerFallback: (pct: number) => `भटकंती एक्सप्रेस विशेष छूट: ${pct}% OFF`,
    copyRichLabel: 'शेयर संदेश व लिंक कॉपी करें',
  },
  en: {
    previewKicker: 'WhatsApp & Social Media Share Card Preview',
    shareAppBtn: 'Share via App',
    xShare: 'X / Twitter',
    bookNow: 'Book Now / Enquiry',
    offerFallback: (pct: number) => `Bhatkanti Express Discount Offer: ${pct}% OFF`,
    copyRichLabel: 'Copy Share Post & Link',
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

  const getTrackedUrl = (source: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `${origin}${path}?utm_source=${source}&utm_medium=social_share`;
  };

  const buildShareText = (source: string) => {
    const url = getTrackedUrl(source);
    if (buildCustomShareText) {
      return buildCustomShareText(url);
    }
    return `${title} — ${url}`;
  };

  const handleCopy = async () => {
    const textToCopy = buildCustomShareText ? buildShareText('copy_link') : getTrackedUrl('copy_link');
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
    const url = getTrackedUrl('native_share');
    const shareText = buildCustomShareText
      ? buildCustomShareText(url)
      : `${title}${description ? ` — ${description}` : ''}`;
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

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(buildShareText('whatsapp'))}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    getTrackedUrl('facebook'),
  )}&quote=${encodeURIComponent(
    discountPercent
      ? `${title} — ${description || ''} | ${bookNowLabel || sc.bookNow} · ${discountBadge || sc.offerFallback(discountPercent)}`
      : title,
  )}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    discountPercent
      ? `${title} | ${bookNowLabel || sc.bookNow} · ${discountBadge || sc.offerFallback(discountPercent)}`
      : title,
  )}&url=${encodeURIComponent(getTrackedUrl('twitter'))}`;

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const resolvedDiscountBadge =
    discountBadge || (discountPercent ? sc.offerFallback(discountPercent) : undefined);
  const resolvedBookNow = bookNowLabel || sc.bookNow;

  return (
    <div className="space-y-4 pt-4 border-t border-paper-200">
      {/* Live Visual Preview of What Appears When Shared on WhatsApp / Social Apps */}
      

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
