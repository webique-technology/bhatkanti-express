import { useState } from 'react';
import { ArrowRight, ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategoryId } from '../data/faq';
import { UI } from '../data/i18n';
import type { Language } from '../types/content';

interface FaqPageProps {
  lang: Language;
  onNavigate?: (subpath: string) => void;
}

const COPY = {
  mr: {
    kicker: 'नेहमी विचारले जाणारे प्रश्न',
    title: 'नेहमीचे प्रश्न (FAQ)',
    subtitle:
      'भटकंती एक्सप्रेसवरील प्रवास माहिती, थेट चौकशी प्रक्रिया, व्यवसाय नोंदणी पॅकेजेस आणि सुरक्षिततेबाबतच्या सर्व सामान्य प्रश्नांची स्पष्ट उत्तरे.',
    allLabel: 'सर्व प्रश्न',
    stillHaveQuestion: 'अजूनही काही प्रश्न आहे का?',
    stillHaveSubtitle:
      'तुमच्या प्रवासाबाबत किंवा व्यवसाय नोंदणीबाबत अधिक माहिती हवी असल्यास आमच्याशी थेट संपर्क साधा.',
    contactBtn: 'संपर्क साधा',
    listBizBtn: 'व्यवसाय नोंदणी पहा',
  },
  hi: {
    kicker: 'अक्सर पूछे जाने वाले प्रश्न',
    title: 'सामान्य प्रश्न (FAQ)',
    subtitle:
      'भटकंती एक्सप्रेस की यात्रा गाइड, सीधी पूछताछ प्रक्रिया, व्यवसाय पंजीकरण पैकेज और सुरक्षा से जुड़े सभी प्रमुख प्रश्नों के स्पष्ट उत्तर।',
    allLabel: 'सभी प्रश्न',
    stillHaveQuestion: 'क्या आपका कोई अन्य प्रश्न है?',
    stillHaveSubtitle:
      'यात्रा जानकारी या व्यवसाय पंजीकरण के बारे में अधिक जानने के लिए हमसे सीधे संपर्क करें।',
    contactBtn: 'संपर्क करें',
    listBizBtn: 'व्यवसाय पंजीकरण देखें',
  },
  en: {
    kicker: 'Frequently Asked Questions',
    title: 'Frequently Asked Questions (FAQ)',
    subtitle:
      'Clear answers about exploring Maharashtra on Bhatkanti Express, sending direct enquiries, listing your travel business, subscription plans, and safety guidance.',
    allLabel: 'All Questions',
    stillHaveQuestion: 'Still have a question?',
    stillHaveSubtitle:
      'Need help with a Maharashtra destination, a direct enquiry, or listing your business? Reach out to our team directly.',
    contactBtn: 'Contact Us',
    listBizBtn: 'View Business Plans',
  },
};

export function FaqPage({ lang, onNavigate }: FaqPageProps) {
  const navT = UI[lang].nav;
  const C = COPY[lang];
  const [activeCategory, setActiveCategory] = useState<'all' | FaqCategoryId>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleItems =
    activeCategory === 'all'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (cat: 'all' | FaqCategoryId) => {
    setActiveCategory(cat);
    const nextList = cat === 'all' ? FAQ_ITEMS : FAQ_ITEMS.filter((i) => i.category === cat);
    setOpenId(nextList[0]?.id ?? null);
  };

  return (
    <div className="bg-white">
      {/* Hero Header */}
      <section className="bg-paper-100 bg-topo-light pt-10 pb-12 sm:pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {onNavigate && (
            <Breadcrumbs
              items={[{ label: navT.home, subpath: '/' }, { label: C.title }]}
              lang={lang}
              onNavigate={onNavigate}
              tone="light"
            />
          )}
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{C.kicker}</span>
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-ink-900 leading-tight">
            {C.title}
          </h1>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed max-w-2xl">
            {C.subtitle}
          </p>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-paper-100" variant="curve" className="-mt-1" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8 sm:space-y-10">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-paper-200 pb-4">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-sahyadri-900 text-white shadow-xs'
                : 'bg-paper-100 text-ink-700 hover:bg-paper-200'
            }`}
          >
            {C.allLabel}
          </button>
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-sahyadri-900 text-white shadow-xs'
                  : 'bg-paper-100 text-ink-700 hover:bg-paper-200'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-paper-50 border-sahyadri-800/30 shadow-xs'
                    : 'bg-white border-paper-200 hover:border-paper-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-editorial text-base sm:text-lg font-bold text-ink-900 leading-snug">
                    {item.question[lang]}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-sahyadri-800 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-terracotta-600' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base text-ink-700 leading-relaxed border-t border-paper-200/80">
                    <p className="pt-3.5">{item.answer[lang]}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Support & Business Registration CTA */}
        <section className="rounded-2xl bg-sahyadri-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-ochre-400 shrink-0" aria-hidden="true" />
              <span>{C.stillHaveQuestion}</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {C.stillHaveSubtitle}
            </p>
          </div>
          {onNavigate && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <span>{C.contactBtn}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/list-your-business')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition-colors cursor-pointer"
              >
                <span>{C.listBizBtn}</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
