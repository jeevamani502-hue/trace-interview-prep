'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';

/**
 * Language is client state, not a route.
 *
 * The site is a static export, so a locale segment would double every page on
 * disk. Instead the whole app re-renders in place when you switch — which also
 * makes switching instant rather than a navigation — and the choice is mirrored
 * into ?lang= so a link still carries it.
 */

export type Locale = 'en' | 'ta';

export const LOCALES: Locale[] = ['en', 'ta'];

export const LOCALE_LABEL: Record<Locale, string> = {
  en: 'English',
  ta: 'தமிழ்',
};

/** Short form for the header toggle. */
export const LOCALE_SHORT: Record<Locale, string> = {
  en: 'EN',
  ta: 'தமிழ்',
};

const STORAGE_KEY = 'trace:lang';

function isLocale(v: string | null): v is Locale {
  return v === 'en' || v === 'ta';
}

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (l: Locale) => void;
}>({ locale: 'en', setLocale: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  // Resolved after mount: the prerendered HTML is always English.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLocale(fromUrl)) {
      setLocaleState(fromUrl);
      return;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) setLocaleState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode: the URL below is still enough to carry the choice.
    }
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', next);
    window.history.replaceState(null, '', url);
  }, []);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext).locale;
}

export function useSetLocale(): (l: Locale) => void {
  return useContext(LocaleContext).setLocale;
}

/** Pick a string for the active locale, falling back to English. */
export function useText(): (en: string, ta?: string) => string {
  const locale = useLocale();
  return useCallback((en: string, ta?: string) => (locale === 'ta' && ta ? ta : en), [locale]);
}
