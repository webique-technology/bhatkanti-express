import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, MessageSquare, QrCode, Share2, X } from 'lucide-react';
import type { BusinessListing, Language } from '../types/content';
import { buildBusinessQrUrl, trackQrCodeDownload, trackShareClick } from '../utils/analytics';

interface BusinessQrCardProps {
  lang: Language;
  business: BusinessListing;
  discountPercent: number;
  shareMessage?: (url: string) => string;
  onClose?: () => void;
  variant?: 'modal' | 'sidebar';
}

const QR_COPY = {
  mr: {
    heading: 'प्रोफाइल शेअर करा आणि QR कोड डाउनलोड करा',
    subNote: 'थेट प्रोफाइल लिंक शेअर करा किंवा प्रिंटसाठी QR डाउनलोड करा.',
    langLabel: 'QR भाषा',
    downloadPng: 'PNG डाउनलोड',
    downloadSvg: 'SVG डाउनलोड',
    copyLink: 'लिंक कॉपी करा',
    copied: 'कॉपी झाले',
    shareWhatsApp: 'व्हॉट्सॲपवर शेअर',
    shareNative: 'इतर ॲपवर शेअर',
    close: 'बंद करा',
    sidebarHeading: 'प्रोफाइल QR कोड',
    downloadQr: 'QR डाउनलोड करा',
    printFooter: (pct: number) =>
      pct > 0 ? `स्कॅन करा · ${pct}% ऐच्छिक सूट* (व्यवसाय पुष्टीनुसार)` : 'स्कॅन करा आणि थेट चौकशी करा',
  },
  hi: {
    heading: 'प्रोफाइल शेयर करें और QR कोड डाउनलोड करें',
    subNote: 'सीधा प्रोफाइल लिंक शेयर करें या प्रिंट के लिए QR डाउनलोड करें।',
    langLabel: 'QR भाषा',
    downloadPng: 'PNG डाउनलोड',
    downloadSvg: 'SVG डाउनलोड',
    copyLink: 'लिंक कॉपी करें',
    copied: 'कॉपी हो गया',
    shareWhatsApp: 'व्हाट्सऐप पर शेयर',
    shareNative: 'अन्य ऐप पर शेयर',
    close: 'बंद करें',
    sidebarHeading: 'प्रोफाइल QR कोड',
    downloadQr: 'QR डाउनलोड करें',
    printFooter: (pct: number) =>
      pct > 0 ? `स्कैन करें · ${pct}% वैकल्पिक छूट* (व्यवसाय पुष्टि अधीन)` : 'स्कैन करें और सीधी पूछताछ करें',
  },
  en: {
    heading: 'Share Profile & Download QR',
    subNote: 'Share this direct business profile or download a print-ready QR code.',
    langLabel: 'QR Language',
    downloadPng: 'Download PNG',
    downloadSvg: 'Download SVG',
    copyLink: 'Copy Profile Link',
    copied: 'Copied',
    shareWhatsApp: 'Share on WhatsApp',
    shareNative: 'Share via App',
    close: 'Close',
    sidebarHeading: 'Profile QR Code',
    downloadQr: 'Download QR',
    printFooter: (pct: number) =>
      pct > 0
        ? `Scan to Enquire · ${pct}% Optional Offer* (Owner Confirmed)`
        : 'Scan for Direct Enquiry on Bhatkanti Express',
  },
};

const LANG_BUTTONS: { code: Language; label: string }[] = [
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'en', label: 'English' },
];

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function BusinessQrCard({
  lang,
  business,
  discountPercent,
  shareMessage,
  onClose,
  variant = 'modal',
}: BusinessQrCardProps) {
  const C = QR_COPY[lang];
  const [qrLang, setQrLang] = useState<Language>(lang);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [downloadingPng, setDownloadingPng] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    setQrLang(lang);
  }, [lang]);

  useEffect(() => {
    if (!onClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://bhatkantiexpress.in';

  const qrTargetUrl = useMemo(
    () => buildBusinessQrUrl(origin, qrLang, business.slug),
    [origin, qrLang, business.slug],
  );

  const directShareUrl = useMemo(() => {
    const base = `${origin}/${business.slug}`;
    return lang === 'mr' ? base : `${base}?lang=${lang}`;
  }, [origin, lang, business.slug]);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(qrTargetUrl, {
      width: 480,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#10382B',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [qrTargetUrl]);

  const handleDownloadSvg = async () => {
    try {
      const svgMarkup = await QRCode.toString(qrTargetUrl, {
        type: 'svg',
        margin: 2,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#10382B',
          light: '#FFFFFF',
        },
      });
      const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      triggerBlobDownload(blob, `${business.slug}-qr-${qrLang}.svg`);
      trackQrCodeDownload(business.slug, 'svg', qrLang);
    } catch {
      // Ignore generation error
    }
  };

  const handleDownloadPng = async () => {
    if (downloadingPng) return;
    setDownloadingPng(true);
    try {
      const qrPngUrl = await QRCode.toDataURL(qrTargetUrl, {
        width: 640,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#10382B',
          light: '#FFFFFF',
        },
      });

      const qrImg = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = qrPngUrl;
      });

      const width = 900;
      const height = 1140;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#FAF7F2';
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = '#E6DDD0';
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, 24, 24, width - 48, height - 48, 28);
      ctx.stroke();

      ctx.fillStyle = '#10382B';
      drawRoundedRect(ctx, 24, 24, width - 48, 132, 28);
      ctx.fill();
      ctx.fillRect(24, 120, width - 48, 36);

      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = '700 32px Georgia, serif';
      ctx.fillText('BHATKANTI EXPRESS', width / 2, 86);
      ctx.fillStyle = '#E8F3EE';
      ctx.font = '500 20px system-ui, -apple-system, sans-serif';
      ctx.fillText('Maharashtra Travel & Partner Directory', width / 2, 124);

      const frameSize = 620;
      const frameX = (width - frameSize) / 2;
      const frameY = 196;
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, frameX, frameY, frameSize, frameSize, 24);
      ctx.fill();
      ctx.strokeStyle = '#E6DDD0';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.drawImage(qrImg, frameX + 26, frameY + 26, frameSize - 52, frameSize - 52);

      const titleText = business.name[qrLang] || business.name.en;
      const locText = business.location[qrLang] || business.location.en;

      ctx.fillStyle = '#161B18';
      ctx.font = '700 34px Georgia, serif';
      ctx.fillText(titleText.slice(0, 42), width / 2, 882);

      ctx.fillStyle = '#616964';
      ctx.font = '500 24px system-ui, -apple-system, sans-serif';
      ctx.fillText(locText.slice(0, 56), width / 2, 926);

      ctx.strokeStyle = '#E6DDD0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(140, 964);
      ctx.lineTo(width - 140, 964);
      ctx.stroke();

      ctx.fillStyle = '#BD4523';
      ctx.font = '700 26px system-ui, -apple-system, sans-serif';
      ctx.fillText(QR_COPY[qrLang].printFooter(discountPercent), width / 2, 1020);

      ctx.fillStyle = '#616964';
      ctx.font = '400 18px system-ui, -apple-system, sans-serif';
      const displayUrl = `${origin.replace(/^https?:\/\//, '')}/${business.slug}`;
      ctx.fillText(displayUrl.slice(0, 68), width / 2, 1068);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((result) => resolve(result), 'image/png'),
      );
      if (blob) {
        triggerBlobDownload(blob, `${business.slug}-qr-${qrLang}.png`);
        trackQrCodeDownload(business.slug, 'png', qrLang);
      }
    } catch {
      // Ignore canvas export errors
    } finally {
      setDownloadingPng(false);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(directShareUrl);
      setCopiedUrl(true);
      trackShareClick('copy_link', `/${business.slug}`);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return;
    try {
      const tracked = `${directShareUrl}${directShareUrl.includes('?') ? '&' : '?'}utm_source=native_share&utm_medium=social_share`;
      await navigator.share({
        title: business.name[lang],
        text: shareMessage ? shareMessage(tracked) : `${business.name[lang]} — ${business.location[lang]}`,
        url: tracked,
      });
      trackShareClick('native_share', `/${business.slug}`);
    } catch {
      // User dismissed share sheet
    }
  };

  const whatsappShareHref = useMemo(() => {
    const tracked = `${directShareUrl}${directShareUrl.includes('?') ? '&' : '?'}utm_source=whatsapp&utm_medium=social_share`;
    const text = shareMessage
      ? shareMessage(tracked)
      : `${business.name[lang]} — ${business.location[lang]}\n${tracked}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [directShareUrl, shareMessage, business.name, business.location, lang]);

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  if (variant === 'sidebar') {
    return (
      <div className="rounded-2xl bg-white border border-paper-200 p-5 flex flex-col items-center gap-3.5 text-center">
        <p className="text-sm font-editorial font-bold text-ink-900 flex items-center gap-2">
          <QrCode className="w-4 h-4 text-sahyadri-800 shrink-0" aria-hidden="true" />
          <span>{C.sidebarHeading}</span>
        </p>

        <div className="w-36 h-36 rounded-xl bg-white border border-paper-200 p-2 flex items-center justify-center">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`${business.name[lang]} QR Code`}
              className="w-full h-full object-contain"
            />
          ) : (
            <QrCode className="w-10 h-10 text-sahyadri-800/30" aria-hidden="true" />
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 w-full">
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={downloadingPng || !qrDataUrl}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-sahyadri-800 text-white text-xs font-semibold hover:bg-sahyadri-900 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{C.downloadPng}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadSvg}
            disabled={!qrDataUrl}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-paper-50 border border-paper-200 text-ink-900 text-xs font-semibold hover:border-sahyadri-800 hover:text-sahyadri-900 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{C.downloadSvg}</span>
          </button>
        </div>
      </div>
    );
  }

  const cardBody = (
    <div className="bg-white rounded-2xl border border-paper-200 shadow-xl w-full max-w-md overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-paper-200 bg-paper-50">
        <div className="min-w-0">
          <h3 className="text-base font-editorial font-bold text-ink-900 leading-snug">
            {C.heading}
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">{C.subNote}</p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={C.close}
            className="p-1.5 rounded-lg text-ink-500 hover:text-ink-900 hover:bg-paper-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="p-5 space-y-5">
        {/* Quick Share Actions */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={whatsappShareHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackShareClick('whatsapp', `/${business.slug}`)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold hover:brightness-95 transition-all whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{C.shareWhatsApp}</span>
          </a>

          <button
            type="button"
            onClick={() => void handleCopyUrl()}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white border border-paper-200 text-ink-800 text-xs font-semibold hover:border-sahyadri-800 hover:text-sahyadri-900 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedUrl ? (
              <Check className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{copiedUrl ? C.copied : C.copyLink}</span>
          </button>

          {canNativeShare && (
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              className="col-span-2 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-paper-50 border border-paper-200 text-ink-800 text-xs font-medium hover:border-sahyadri-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{C.shareNative}</span>
            </button>
          )}
        </div>

        {/* QR Code Preview + Language Switcher + Download */}
        <div className="pt-4 border-t border-paper-200 flex flex-col items-center gap-4">
          <div className="w-40 h-40 rounded-xl bg-white border border-paper-200 p-2 flex items-center justify-center">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`${business.name[lang]} QR Code`}
                className="w-full h-full object-contain"
              />
            ) : (
              <QrCode className="w-12 h-12 text-sahyadri-800/30" aria-hidden="true" />
            )}
          </div>

          {/* QR Target Language Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-ink-500">{C.langLabel}:</span>
            <div
              className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-paper-50 border border-paper-200"
              role="group"
              aria-label={C.langLabel}
            >
              {LANG_BUTTONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setQrLang(opt.code)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    qrLang === opt.code
                      ? 'bg-sahyadri-800 text-white'
                      : 'text-ink-700 hover:text-ink-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 w-full">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={downloadingPng || !qrDataUrl}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-sahyadri-800 text-white text-xs font-semibold hover:bg-sahyadri-900 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{C.downloadPng}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadSvg}
              disabled={!qrDataUrl}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white border border-paper-200 text-ink-900 text-xs font-semibold hover:border-sahyadri-800 hover:text-sahyadri-900 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{C.downloadSvg}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (!onClose) return cardBody;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={C.heading}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
    >
      {cardBody}
    </div>
  );
}
