import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CompanyProfile, Locale, SiteContent } from '@/core/entities';
import { useDependencies } from './DependenciesProvider';

interface LocaleContextValue {
  readonly locale: Locale;
  readonly content: SiteContent;
  readonly company: CompanyProfile;
  readonly setLocale: (locale: Locale) => void;
  readonly toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children, defaultLocale = 'ar' }: { children: ReactNode; defaultLocale?: Locale }) {
  const { contentRepository, preferenceStore } = useDependencies();
  const [locale, setLocaleState] = useState<Locale>(() => preferenceStore.getLocale() ?? defaultLocale);

  const content = useMemo(() => contentRepository.getContent(locale), [contentRepository, locale]);
  const company = useMemo(() => contentRepository.getCompanyProfile(), [contentRepository]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      preferenceStore.setLocale(next);
    },
    [preferenceStore],
  );

  const toggleLocale = useCallback(() => setLocale(locale === 'ar' ? 'en' : 'ar'), [locale, setLocale]);

  // Keep <html> attributes and document metadata in sync with the active language.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = content.locale;
    root.dir = content.dir;
    document.title = content.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.meta.description);
  }, [content]);

  const value = useMemo(
    () => ({ locale, content, company, setLocale, toggleLocale }),
    [locale, content, company, setLocale, toggleLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used inside <LocaleProvider>');
  return ctx;
}
