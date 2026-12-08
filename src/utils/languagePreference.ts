import type { Language } from '../types/content';

const LANG_PREF_KEY = 'bhatkanti_preferred_lang_v1';
const LANG_DISMISS_SESSION_KEY = 'bhatkanti_lang_suggest_dismissed_v1';

const SUPPORTED: Language[] = ['mr', 'hi', 'en'];

function isSupportedLang(value: string | null | undefined): value is Language {
  return value === 'mr' || value === 'hi' || value === 'en';
}

export function getSavedLanguagePreference(): Language | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(LANG_PREF_KEY);
    return isSupportedLang(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function saveLanguagePreference(lang: Language): void {
  if (typeof window === 'undefined' || !isSupportedLang(lang)) return;
  try {
    window.localStorage.setItem(LANG_PREF_KEY, lang);
  } catch {
    // Ignore storage restrictions
  }
}

export function detectBrowserLanguage(): Language | null {
  if (typeof navigator === 'undefined') return null;
  const candidates: string[] = [];
  if (Array.isArray(navigator.languages)) {
    candidates.push(...navigator.languages);
  }
  if (navigator.language) {
    candidates.push(navigator.language);
  }

  for (const raw of candidates) {
    const base = raw.toLowerCase().split('-')[0];
    if (SUPPORTED.includes(base as Language)) {
      return base as Language;
    }
  }
  return null;
}

export function isLanguageSuggestionDismissed(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem(LANG_DISMISS_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function dismissLanguageSuggestion(keepCurrentLang?: Language): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(LANG_DISMISS_SESSION_KEY, '1');
  } catch {
    // Ignore storage restrictions
  }
  if (keepCurrentLang) {
    saveLanguagePreference(keepCurrentLang);
  }
}

/**
 * Returns a non-intrusive language suggestion without ever auto-redirecting:
 * 1. If the user previously saved a manual preference that differs from the opened URL's language,
 *    suggest switching to their saved preference.
 * 2. Otherwise, detect the visitor's browser language and suggest MR/HI/EN if it differs from currentLang.
 */
export function getLanguageSuggestion(
  currentLang: Language,
): { suggestedLang: Language; source: 'saved' | 'browser' } | null {
  if (isLanguageSuggestionDismissed()) return null;

  const saved = getSavedLanguagePreference();
  if (saved) {
    return saved !== currentLang ? { suggestedLang: saved, source: 'saved' } : null;
  }

  const detected = detectBrowserLanguage();
  if (detected && detected !== currentLang) {
    return { suggestedLang: detected, source: 'browser' };
  }
  return null;
}
