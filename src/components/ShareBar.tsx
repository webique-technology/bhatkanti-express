import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { UI } from '../data/i18n';
import type { Language } from '../types/content';
import { trackShareClick } from '../utils/analytics';

interface ShareBarProps {
  lang: Language;
  title: string;
  path: string;
}

export function ShareBar({ lang, title, path }: ShareBarProps) {
  const [copied, setCopied] = useState(false);
  const t = UI[lang].common;

  const getTrackedUrl = (source: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `${origin}${path}?utm_source=${source}&utm_medium=social_share`;
  };

  const handleCopy = async () => {
    const url = getTrackedUrl('copy_link');
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      trackShareClick('copy_link', path);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} — ${getTrackedUrl('whatsapp')}`)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getTrackedUrl('facebook'))}`;

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-paper-200">
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 mr-1">
        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
        {t.share}
      </span>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackShareClick('whatsapp', path)}
        className="px-3 py-1.5 text-xs font-medium text-sahyadri-800 border border-paper-200 rounded-md hover:border-sahyadri-800 hover:bg-sahyadri-100/50 transition-colors whitespace-nowrap"
      >
        {t.whatsappShare}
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
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-700 border border-paper-200 rounded-md hover:border-ink-900 hover:bg-paper-50 transition-colors whitespace-nowrap cursor-pointer"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-sahyadri-800" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? t.copied : t.copyLink}
      </button>
    </div>
  );
}
