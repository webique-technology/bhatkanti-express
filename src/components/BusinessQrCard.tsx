import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, QrCode } from 'lucide-react';
import type { BusinessListing, Language } from '../types/content';
import { buildBusinessQrUrl, trackQrCodeDownload } from '../utils/analytics';

interface BusinessQrCardProps {
  lang: Language;
  business: BusinessListing;
  discountPercent: number;
}

const QR_COPY = {
  mr: {
    heading: 'या व्यवसायाचा स्वतंत्र QR कोड',
    langLabel: 'QR भाषा',
    downloadPng: 'PNG डाउनलोड करा',
    downloadSvg: 'SVG डाउनलोड करा',
    copyLink: 'QR लिंक कॉपी करा',
    copied: 'कॉपी झाले',
    scanNote: (pct: number) => `स्कॅन करा · थेट चौकशी · ${pct}% सूट`,
    printFooter: (pct: number) => `स्कॅन करा व ${pct}% विशेष सूट मिळवा`,
  },
  hi: {
    heading: 'इस व्यवसाय का यूनिक QR कोड',
    langLabel: 'QR भाषा',
    downloadPng: 'PNG डाउनलोड करें',
    downloadSvg: 'SVG डाउनलोड करें',
    copyLink: 'QR लिंक कॉपी करें',
    copied: 'कॉपी हो गया',
    scanNote: (pct: number) => `स्कैन करें · सीधी पूछताछ · ${pct}% छूट`,
    printFooter: (pct: number) => `स्कैन करें और ${pct}% विशेष छूट पाएं`,
  },
  en: {
    heading: 'Direct Listing QR Code',
    langLabel: 'QR Language',
    downloadPng: 'Download PNG',
    downloadSvg: 'Download SVG',
    copyLink: 'Copy Link',
    copied: 'Copied',
    scanNote: (pct: number) => `Scan to view · Direct enquiry · ${pct}% off`,
    printFooter: (pct: number) => `Scan for Direct Enquiry & ${pct}% Discount`,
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

export function BusinessQrCard({ lang, business, discountPercent }: BusinessQrCardProps) {
  const C = QR_COPY[lang];
  const [qrLang, setQrLang] = useState<Language>(lang);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [downloadingPng, setDownloadingPng] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Sync default QR language when user switches site language
  useEffect(() => {
    setQrLang(lang);
  }, [lang]);

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://bhatkantiexpress.in';

  const qrTargetUrl = useMemo(
    () => buildBusinessQrUrl(origin, qrLang, business.slug),
    [origin, qrLang, business.slug],
  );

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

      // Warm paper archival card background
      ctx.fillStyle = '#FAF7F2';
      ctx.fillRect(0, 0, width, height);

      // Outer subtle border
      ctx.strokeStyle = '#E6DDD0';
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, 24, 24, width - 48, height - 48, 28);
      ctx.stroke();

      // Sahyadri green top header band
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

      // Crisp white QR frame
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

      // Business name & location
      const titleText = business.name[qrLang] || business.name.en;
      const locText = business.location[qrLang] || business.location.en;

      ctx.fillStyle = '#161B18';
      ctx.font = '700 34px Georgia, serif';
      ctx.fillText(titleText.slice(0, 42), width / 2, 882);

      ctx.fillStyle = '#616964';
      ctx.font = '500 24px system-ui, -apple-system, sans-serif';
      ctx.fillText(locText.slice(0, 56), width / 2, 926);

      // Hairline divider
      ctx.strokeStyle = '#E6DDD0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(140, 964);
      ctx.lineTo(width - 140, 964);
      ctx.stroke();

      // Discount & scan prompt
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
      await navigator.clipboard.writeText(qrTargetUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="rounded-2xl border border-paper-200 bg-paper-50/80 p-5 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
        {/* Scannable QR Visual */}
        <div className="sm:col-span-4 flex flex-col items-center">
          <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-xl bg-white border border-paper-200 p-2.5 flex items-center justify-center shadow-xs">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`${business.name[lang]} QR Code`}
                className="w-full h-full object-contain"
              />
            ) : (
              <QrCode className="w-16 h-16 text-sahyadri-800/30" aria-hidden="true" />
            )}
          </div>
        </div>

        {/* Details, Language Switcher & Download Controls */}
        <div className="sm:col-span-8 space-y-4">
          <div className="space-y-1">
            <h3 className="text-lg font-editorial font-bold text-ink-900">{C.heading}</h3>
            <p className="text-xs sm:text-sm text-terracotta-700 font-medium">
              {C.scanNote(discountPercent)}
            </p>
          </div>

          {/* QR Target Language Segmented Selector */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-ink-500">{C.langLabel}:</span>
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-paper-200"
              role="group"
              aria-label={C.langLabel}
            >
              {LANG_BUTTONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setQrLang(opt.code)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    qrLang === opt.code
                      ? 'bg-sahyadri-800 text-white'
                      : 'text-ink-700 hover:text-ink-900 hover:bg-paper-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={downloadingPng || !qrDataUrl}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sahyadri-800 text-white text-xs sm:text-sm font-semibold hover:bg-sahyadri-900 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{C.downloadPng}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadSvg}
              disabled={!qrDataUrl}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-paper-200 text-ink-900 text-xs sm:text-sm font-semibold hover:border-sahyadri-800 hover:text-sahyadri-900 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{C.downloadSvg}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-paper-200 text-ink-700 text-xs font-semibold hover:border-sahyadri-800 hover:text-sahyadri-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedUrl ? (
                <Check className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copiedUrl ? C.copied : C.copyLink}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
