import { createContext, useCallback, useContext, type ReactNode } from 'react';
import type { SwkLocale } from '@swk/design-system';

export interface LocaleContextValue {
  locale: SwkLocale;
  setLocale: (next: SwkLocale) => void;
  /** Returns Russian text when locale === 'ru', English text when locale === 'en' */
  tr: (ru: string, en: string) => string;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'ru',
  setLocale: () => {},
  tr: (ru) => ru,
});

export function LocaleProvider({
  locale,
  onChange,
  children,
}: {
  locale: SwkLocale;
  onChange: (next: SwkLocale) => void;
  children: ReactNode;
}) {
  const tr = useCallback(
    (ru: string, en: string) => (locale === 'ru' ? ru : en),
    [locale]
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale: onChange, tr }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
