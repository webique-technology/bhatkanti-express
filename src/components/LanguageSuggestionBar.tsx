import { useEffect, useState } from 'react';
import { Globe, X } from 'lucide-react';
import { LANGUAGE_META } from '../data/i18n';
import type { Language } from '../types/content';
import {
  dismissLanguageSuggestion,
  getLanguageSuggestion,
  saveLanguagePreference,
} from '../utils/languagePreference';

interface LanguageSuggestionBarProps {
  lang: Language;
  onSwitchLanguage: (nextLang: Language) => void;
}

const SUGGESTION_COPY: Record<
  Language,
  {
    browserPrompt: string;
    savedPrompt: string;
    switchBtn: string;
    keepPrefix: string;
    closeLabel: string;
  }
> = {
  mr: {
    browserPrompt: 'हे पृष्ठ मराठीतही उपलब्ध आहे.',
    savedPrompt: 'तुमच्या पसंतीच्या मराठी भाषेत पहायचे का?',
    switchBtn: 'मराठीत पहा',
    keepPrefix: 'सध्याचीच ठेवा',
    closeLabel: 'सूचना बंद करा',
  },
  hi: {
    browserPrompt: 'यह पृष्ठ हिंदी में भी उपलब्ध है।',
    savedPrompt: 'क्या आप अपनी पसंदीदा हिंदी भाषा में देखना चाहते हैं?',
    switchBtn: 'हिंदी में देखें',
    keepPrefix: 'यही भाषा रखें',
    closeLabel: 'सूचना बंद करें',
  },
  en: {
    browserPrompt: 'This page is also available in English.',
    savedPrompt: 'Would you like to switch to your preferred language (English)?',
    switchBtn: 'Switch to English',
    keepPrefix: 'Stay in',
    closeLabel: 'Dismiss language suggestion',
  },
};

export function LanguageSuggestionBar({ lang, onSwitchLanguage }: LanguageSuggestionBarProps) {
  const [suggestion, setSuggestion] = useState<{
    suggestedLang: Language;
    source: 'saved' | 'browser';
  } | null>(null);

  useEffect(() => {
    setSuggestion(getLanguageSuggestion(lang));
  }, [lang]);

  if (!suggestion || suggestion.suggestedLang === lang) {
    return null;
  }

  const targetLang = suggestion.suggestedLang;
  const copy = SUGGESTION_COPY[targetLang];
  const currentNativeName = LANGUAGE_META[lang].nativeLabel;
  const promptText =
    suggestion.source === 'saved' ? copy.savedPrompt : copy.browserPrompt;

  const handleSwitch = () => {
    saveLanguagePreference(targetLang);
    dismissLanguageSuggestion();
    setSuggestion(null);
    onSwitchLanguage(targetLang);
  };

  const handleKeepCurrent = () => {
    dismissLanguageSuggestion(lang);
    setSuggestion(null);
  };

  const handleDismissOnly = () => {
    dismissLanguageSuggestion();
    setSuggestion(null);
  };

  return (
    <aside
      role="region"
      aria-label={copy.switchBtn}
      className="fixed bottom-20 md:bottom-5 left-3 right-3 md:left-auto md:right-5 z-40 md:max-w-md bg-paper-50/95 backdrop-blur-sm border border-paper-300 shadow-lg rounded-lg px-4 py-3 text-ink-900"
    >
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 flex-shrink-0 text-sahyadri-700"
          aria-hidden="true"
        >
          <Globe className="w-4 h-4" />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-ink-900 leading-snug">{promptText}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSwitch}
              className="px-3 py-1.5 text-xs font-semibold bg-sahyadri-800 text-white rounded hover:bg-sahyadri-700 transition-colors cursor-pointer"
            >
              {copy.switchBtn}
            </button>
            <button
              type="button"
              onClick={handleKeepCurrent}
              className="px-3 py-1.5 text-xs font-medium text-ink-700 bg-white border border-paper-300 rounded hover:bg-paper-100 transition-colors cursor-pointer"
            >
              {targetLang === 'en'
                ? `${copy.keepPrefix} ${currentNativeName}`
                : `${currentNativeName} (${copy.keepPrefix})`}
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDismissOnly}
          aria-label={copy.closeLabel}
          className="flex-shrink-0 p-1 text-ink-500 hover:text-ink-900 rounded transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
