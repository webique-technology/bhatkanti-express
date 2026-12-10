import { UI } from '../data/i18n';
import { KUMBH_SUBPATH } from '../data/kumbhMela2027';
import { REGIONS } from '../data/regionsAndCategories';
import type { Language } from '../types/content';
import { BrandMark } from './HeritageIcons';
import { SectionWave } from './SectionWaves';
import { SocialCircleLinks } from './SocialCircleLinks';

interface FooterProps {
  lang: Language;
  onNavigate: (subpath: string) => void;
  isHome?: boolean;
}

export function Footer({ lang, onNavigate, isHome = false }: FooterProps) {
  const t = UI[lang];

  const linkClick = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  return (
    <div className={isHome ? '' : 'mt-12'}>
      <SectionWave
        fillClass="fill-sahyadri-950"
        bgClass={isHome ? 'bg-paper-50' : 'bg-white'}
        variant="ridge"
      />
      <footer className="bg-sahyadri-950 bg-topo-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 lg:pb-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 pb-10 border-b border-white/12">
            {/* Brand, Platform Clarity & Circular Social Media Icons */}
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

              {/* Circular Social Media Icons */}
              <div className="pt-1">
                <SocialCircleLinks variant="footer" />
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
                  <a
                    href={`/${lang}${KUMBH_SUBPATH}`}
                    onClick={linkClick(KUMBH_SUBPATH)}
                    className="text-ochre-400 font-semibold hover:text-white transition-colors"
                  >
                    {lang === 'mr'
                      ? 'सिंहस्थ कुंभ 2027'
                      : lang === 'hi'
                        ? 'सिंहस्थ कुंभ 2027'
                        : 'Simhastha Kumbh 2027'}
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
                  <a href={`/${lang}/restaurants-cafes`} onClick={linkClick('/restaurants-cafes')} className="hover:text-ochre-400 transition-colors">
                    {lang === 'mr'
                      ? 'रेस्टॉरंट्स व कॅफे'
                      : lang === 'hi'
                        ? 'रेस्तरां और कैफ़े'
                        : 'Restaurants & Cafes'}
                  </a>
                </li>
                <li>
                  <a href={`/${lang}/adventure-experiences`} onClick={linkClick('/adventure-experiences')} className="hover:text-ochre-400 transition-colors">
                    {lang === 'mr'
                      ? 'ॲडव्हेंचर व अनुभव'
                      : lang === 'hi'
                        ? 'एडवेंचर और अनुभव'
                        : 'Adventure & Experiences'}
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
                <li>
                  <a
                    href="https://www.facebook.com/share/1A1vj2ryKD/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ochre-400 transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com/@bhatkantiexpress-ak?si=N6bIAALhNvuesWIe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ochre-400 transition-colors"
                  >
                    YouTube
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
