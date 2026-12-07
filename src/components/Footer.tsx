import { useEffect, useState } from 'react';
import { BarChart3, Users } from 'lucide-react';
import { UI } from '../data/i18n';
import { REGIONS } from '../data/regionsAndCategories';
import type { Language } from '../types/content';
import { BrandMark } from './HeritageIcons';
import { SectionWave } from './SectionWaves';
import { SocialConnectBand } from './SocialConnectBand';
import { getMonthLabel, subscribeWebsiteVisits } from '../utils/visitors';

interface FooterProps {
  lang: Language;
  onNavigate: (subpath: string) => void;
  isHome?: boolean;
}

const VISITOR_COPY = {
  mr: {
    label: 'मासिक वेबसाइट वाचक',
    thisMonth: 'चालू महिना',
    totalLabel: 'एकूण वेबसाइट भेटी',
  },
  hi: {
    label: 'मासिक वेबसाइट विज़िटर',
    thisMonth: 'वर्तमान माह',
    totalLabel: 'कुल वेबसाइट विज़िट्स',
  },
  en: {
    label: 'Monthly Website Visitors',
    thisMonth: 'Current Month',
    totalLabel: 'Total Website Visits',
  },
};

export function Footer({ lang, onNavigate, isHome = false }: FooterProps) {
  const t = UI[lang];
  const vc = VISITOR_COPY[lang];
  const [monthlyVisits, setMonthlyVisits] = useState<number | null>(null);
  const [totalVisits, setTotalVisits] = useState<number | null>(null);
  const [monthText, setMonthText] = useState<string>('');

  useEffect(() => {
    setMonthText(getMonthLabel(lang));
  }, [lang]);

  useEffect(() => {
    const unsubscribe = subscribeWebsiteVisits((snapshot) => {
      if (snapshot.monthly !== null) setMonthlyVisits(snapshot.monthly);
      if (snapshot.total !== null) setTotalVisits(snapshot.total);
    });
    return unsubscribe;
  }, []);

  const linkClick = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  return (
    <div className={isHome ? '' : 'mt-12'}>
      {/* Big Creative Social Media Section Right Above the Footer */}
      <SocialConnectBand lang={lang} topBgClass={isHome ? 'bg-paper-50' : 'bg-white'} />

      <SectionWave
        fillClass="fill-sahyadri-950"
        bgClass="bg-paper-100"
        variant="ridge"
      />
      <footer className="bg-sahyadri-950 bg-topo-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 lg:pb-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 pb-10 border-b border-white/12">
            {/* Brand, Platform Clarity & Monthly Visitor Counter */}
            <div className="col-span-2 sm:col-span-4 lg:col-span-4 space-y-4">
              <a
                href={`/${lang}/`}
                onClick={linkClick('/')}
                className="inline-flex items-center gap-2.5 text-white font-editorial font-bold text-2xl hover:text-ochre-400 transition-colors"
              >
                <BrandMark className="w-8 h-8 text-ochre-400" />
                <span>{t.brandName}</span>
              </a>
              <p className="text-sm text-white/80 leading-relaxed max-w-sm">{t.footer.platformSummary}</p>

              {/* Monthly Website Visitor Counter */}
              <div className="rounded-2xl bg-white/7 border border-white/14 p-4 max-w-sm space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ochre-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{vc.label}</span>
                  </span>
                  <BarChart3 className="w-3.5 h-3.5 text-white/60" aria-hidden="true" />
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-editorial text-3xl font-bold text-white tabular-nums tracking-tight">
                    {monthlyVisits === null ? '--' : monthlyVisits.toLocaleString('en-IN')}
                  </p>
                  <span className="text-xs font-medium text-white/75">
                    {monthText || vc.thisMonth}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-white/10 text-[11px] text-white/65">
                  <span>{vc.totalLabel}</span>
                  <span className="font-semibold text-white/90 tabular-nums">
                    {totalVisits === null ? '--' : totalVisits.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Explore Maharashtra */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ochre-400">
                {t.footer.exploreHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href={`/${lang}/destinations`} onClick={linkClick('/destinations')} className="hover:text-ochre-400 transition-colors">
                    {t.nav.destinations}
                  </a>
                </li>
                <li>
                  <a
                    href={`/${lang}/maharashtra-regions`}
                    onClick={linkClick('/maharashtra-regions')}
                    className="hover:text-ochre-400 transition-colors"
                  >
                    {lang === 'mr'
                      ? 'महाराष्ट्र (६ विभाग · ३६ जिल्हे)'
                      : lang === 'hi'
                        ? 'महाराष्ट्र (६ संभाग · ३६ जिले)'
                        : 'Maharashtra (6 Divisions · 36 Districts)'}
                  </a>
                </li>
                <li>
                  <a href={`/${lang}/blog`} onClick={linkClick('/blog')} className="hover:text-ochre-400 transition-colors">
                    {t.nav.blog}
                  </a>
                </li>
                {REGIONS.slice(0, 3).map((region) => (
                  <li key={region.id}>
                    <a
                      href={`/${lang}/region/${region.id}`}
                      onClick={linkClick(`/region/${region.id}`)}
                      className="hover:text-ochre-400 transition-colors"
                    >
                      {region.name[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Directory Preview */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ochre-400">
                {t.footer.directoryHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href={`/${lang}/businesses`} onClick={linkClick('/businesses')} className="hover:text-ochre-400 transition-colors">
                    {t.nav.directory}
                  </a>
                </li>
                <li>
                  <a href={`/${lang}/hotels-resorts`} onClick={linkClick('/hotels-resorts')} className="hover:text-ochre-400 transition-colors">
                    {t.nav.hotelsResorts}
                  </a>
                </li>
                <li>
                  <a href={`/${lang}/tour-packages`} onClick={linkClick('/tour-packages')} className="hover:text-ochre-400 transition-colors">
                    {t.nav.tourPackages}
                  </a>
                </li>
                <li>
                  <a href={`/${lang}/travel-services`} onClick={linkClick('/travel-services')} className="hover:text-ochre-400 transition-colors">
                    {t.nav.travelServices}
                  </a>
                </li>
                <li>
                  <a
                    href={`/${lang}/list-your-business`}
                    onClick={linkClick('/list-your-business')}
                    className="text-ochre-400 font-semibold hover:text-white transition-colors"
                  >
                    {t.nav.listBusiness}
                  </a>
                </li>
              </ul>
            </div>

            {/* Platform & Legal */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ochre-400">
                {t.footer.platformHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href={`/${lang}/about`} onClick={linkClick('/about')} className="hover:text-ochre-400 transition-colors">
                    {t.nav.about}
                  </a>
                </li>
                <li>
                  <a href={`/${lang}/contact`} onClick={linkClick('/contact')} className="hover:text-ochre-400 transition-colors">
                    {t.nav.contact}
                  </a>
                </li>
                <li>
                  <a href={`/${lang}/privacy-policy`} onClick={linkClick('/privacy-policy')} className="hover:text-ochre-400 transition-colors">
                    {t.footer.privacy}
                  </a>
                </li>
                <li>
                  <a href={`/${lang}/terms-disclaimer`} onClick={linkClick('/terms-disclaimer')} className="hover:text-ochre-400 transition-colors">
                    {t.footer.terms}
                  </a>
                </li>
                <li>
                  <a href={`/${lang}/owner-enquiries`} onClick={linkClick('/owner-enquiries')} className="hover:text-ochre-400 transition-colors">
                    {lang === 'mr'
                      ? 'चौकशी ट्रॅकर'
                      : lang === 'hi'
                        ? 'पूछताछ ट्रैकर'
                        : 'Enquiry Tracker'}
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ochre-400 transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
            <p>{t.footer.copyright}</p>
            <p className="font-medium text-white/85">Design & Developed By <a href="https://www.webique.in" target="_blank" rel="noopener noreferrer" className="hover:text-ochre-400 transition-colors">Webique Technology</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
