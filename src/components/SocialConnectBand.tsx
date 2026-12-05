import { ArrowUpRight } from 'lucide-react';
import type { Language } from '../types/content';
import { SectionWave } from './SectionWaves';

interface SocialConnectBandProps {
  lang: Language;
  topBgClass?: string;
}

const COPY = {
  mr: {
    kicker: 'प्रवासी समुदायाशी जोडले जा',
    title: 'सोशल मीडियावर फॉलो करा',
    channels: [
      {
        id: 'instagram',
        name: 'Instagram',
        handle: '@bhatkantiexpress',
        cta: 'फॉलो करा',
        href: 'https://instagram.com/bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=social_band',
      },
      {
        id: 'youtube',
        name: 'YouTube',
        handle: 'Bhatkanti Express',
        cta: 'सबस्क्राईब',
        href: 'https://youtube.com/@bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=social_band',
      },
      {
        id: 'facebook',
        name: 'Facebook',
        handle: 'Bhatkanti Page',
        cta: 'फॉलो करा',
        href: 'https://facebook.com/bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=social_band',
      },
      {
        id: 'whatsapp',
        name: 'WhatsApp',
        handle: 'Channel',
        cta: 'जॉईन करा',
        href: 'https://whatsapp.com/channel/bhatkantiexpress',
      },
    ],
  },
  hi: {
    kicker: 'यात्री समुदाय से जुड़ें',
    title: 'सोशल मीडिया पर फॉलो करें',
    channels: [
      {
        id: 'instagram',
        name: 'Instagram',
        handle: '@bhatkantiexpress',
        cta: 'फॉलो करें',
        href: 'https://instagram.com/bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=social_band',
      },
      {
        id: 'youtube',
        name: 'YouTube',
        handle: 'Bhatkanti Express',
        cta: 'सब्सक्राइब',
        href: 'https://youtube.com/@bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=social_band',
      },
      {
        id: 'facebook',
        name: 'Facebook',
        handle: 'Bhatkanti Page',
        cta: 'फॉलो करें',
        href: 'https://facebook.com/bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=social_band',
      },
      {
        id: 'whatsapp',
        name: 'WhatsApp',
        handle: 'Channel',
        cta: 'जुड़ें',
        href: 'https://whatsapp.com/channel/bhatkantiexpress',
      },
    ],
  },
  en: {
    kicker: 'Connect With Us',
    title: 'Follow Bhatkanti Express',
    channels: [
      {
        id: 'instagram',
        name: 'Instagram',
        handle: '@bhatkantiexpress',
        cta: 'Follow',
        href: 'https://instagram.com/bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=social_band',
      },
      {
        id: 'youtube',
        name: 'YouTube',
        handle: 'Bhatkanti Express',
        cta: 'Subscribe',
        href: 'https://youtube.com/@bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=social_band',
      },
      {
        id: 'facebook',
        name: 'Facebook',
        handle: 'Bhatkanti Page',
        cta: 'Follow',
        href: 'https://facebook.com/bhatkantiexpress?utm_source=bhatkanti_web&utm_medium=social_band',
      },
      {
        id: 'whatsapp',
        name: 'WhatsApp',
        handle: 'Channel',
        cta: 'Join',
        href: 'https://whatsapp.com/channel/bhatkantiexpress',
      },
    ],
  },
};

function SocialGlyph({ id, className = 'w-6 h-6' }: { id: string; className?: string }) {
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="M10 9.5L15.2 12L10 14.5V9.5Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M13.5 21V13.2H16.2L16.6 10.1H13.5V8.1C13.5 7.2 13.8 6.6 15.1 6.6H16.7V3.8C16.4 3.8 15.4 3.7 14.3 3.7C11.9 3.7 10.3 5.1 10.3 7.8V10.1H7.6V13.2H10.3V21H13.5Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20.5 11.7A8.5 8.5 0 0 1 8.1 19.3L3.5 20.5L4.8 16.1A8.5 8.5 0 1 1 20.5 11.7Z" />
      <path d="M9.3 8.8C9.6 8.3 10 8.3 10.3 8.8L11 10.1C11.2 10.4 11.1 10.7 10.8 11L10.3 11.5C10.9 12.6 11.7 13.4 12.8 14L13.3 13.5C13.6 13.2 13.9 13.1 14.2 13.3L15.5 14C16 14.3 16 14.7 15.5 15C14.7 15.6 13.4 15.8 11.6 14.7C9.8 13.6 8.7 11.8 8.6 10.4C8.5 9.7 8.9 9.2 9.3 8.8Z" />
    </svg>
  );
}

const CHANNEL_STYLE: Record<
  string,
  {
    curtain: string;
    iconBox: string;
    borderHover: string;
  }
> = {
  instagram: {
    curtain: 'bg-gradient-to-br from-[#C13584] via-[#E1306C] to-[#F77737]',
    iconBox: 'bg-[#FCE7F3] text-[#C13584] group-hover:bg-white/20 group-hover:text-white',
    borderHover: 'hover:border-[#E1306C]',
  },
  youtube: {
    curtain: 'bg-gradient-to-br from-[#B91C1C] via-[#DC2626] to-[#991B1B]',
    iconBox: 'bg-[#FEE2E2] text-[#DC2626] group-hover:bg-white/20 group-hover:text-white',
    borderHover: 'hover:border-[#DC2626]',
  },
  facebook: {
    curtain: 'bg-gradient-to-br from-[#1D4ED8] via-[#1877F2] to-[#1E3A8A]',
    iconBox: 'bg-[#DBEAFE] text-[#1877F2] group-hover:bg-white/20 group-hover:text-white',
    borderHover: 'hover:border-[#1877F2]',
  },
  whatsapp: {
    curtain: 'bg-gradient-to-br from-[#0F766E] via-[#15803D] to-[#16A34A]',
    iconBox: 'bg-[#DCFCE7] text-[#15803D] group-hover:bg-white/20 group-hover:text-white',
    borderHover: 'hover:border-[#16A34A]',
  },
};

export function SocialConnectBand({ lang, topBgClass = 'bg-white' }: SocialConnectBandProps) {
  const copy = COPY[lang];

  return (
    <div>
      <SectionWave fillClass="fill-paper-100" bgClass={topBgClass} variant="double" />
      <section
        aria-label={copy.title}
        className="relative bg-paper-100 bg-topo-light py-10 sm:py-16 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-7 sm:space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-2.5">
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-terracotta-600">
              <span className="w-6 h-0.5 bg-terracotta-600" aria-hidden="true" />
              <span>{copy.kicker}</span>
              <span className="w-6 h-0.5 bg-terracotta-600" aria-hidden="true" />
            </div>
            <h2 className="font-editorial text-2xl sm:text-4xl lg:text-5xl font-bold text-sahyadri-950 leading-tight">
              {copy.title}
            </h2>
          </div>

          {/* 4 Boxes in 1 Row on Mobile, Tablet & Desktop (Descriptions Removed) */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
            {copy.channels.map((ch) => {
              const style = CHANNEL_STYLE[ch.id];
              return (
                <a
                  key={ch.id}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative rounded-2xl sm:rounded-3xl bg-white border border-paper-200 ${style.borderHover} p-3 sm:p-5 lg:p-7 flex flex-col items-center sm:items-stretch text-center sm:text-left justify-between gap-2.5 sm:gap-5 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-400 hover:-translate-y-1.5`}
                >
                  {/* Animated Bottom-to-Top Color Curtain Flood */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${style.curtain} translate-y-[102%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                  />

                  <div className="relative z-10 flex items-center justify-center sm:justify-between gap-2 w-full">
                    <span
                      className={`w-10 h-10 sm:w-13 sm:h-13 lg:w-15 lg:h-15 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all duration-400 group-hover:scale-110 ${style.iconBox}`}
                    >
                      <SocialGlyph id={ch.id} className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                    </span>
                    <span className="hidden sm:flex w-9 h-9 rounded-full border border-paper-200 group-hover:border-white/40 group-hover:bg-white/15 items-center justify-center text-ink-600 group-hover:text-white transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative z-10 space-y-0.5 w-full">
                    <h3 className="font-editorial text-[11px] sm:text-lg lg:text-2xl font-bold text-ink-900 group-hover:text-white transition-colors duration-300 truncate">
                      {ch.name}
                    </h3>
                    <p className="hidden md:block text-xs font-medium text-ink-500 group-hover:text-white/85 truncate transition-colors">
                      {ch.handle}
                    </p>
                  </div>

                  <div className="relative z-10 hidden sm:flex pt-3 border-t border-paper-200 group-hover:border-white/25 items-center justify-between text-xs font-bold text-sahyadri-900 group-hover:text-white transition-colors">
                    <span>{ch.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
