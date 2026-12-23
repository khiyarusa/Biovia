import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import en from '@/i18n/en.json';
import fa from '@/i18n/fa.json';

export type Locale = 'en' | 'fa';
export type MessageKey = keyof typeof en;
const dictionaries: Record<Locale, Record<string, string>> = { en, fa };

export function translate(
  locale: Locale,
  key: MessageKey,
  vars?: Record<string, string | number>,
): string {
  const raw = dictionaries[locale][key] ?? en[key] ?? key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? `{${name}}`));
}

interface I18nValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  dir: 'ltr' | 'rtl';
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  initial = 'en',
  children,
}: {
  initial?: Locale;
  children: ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initial);
  const value = useMemo<I18nValue>(() => {
    const dir = locale === 'fa' ? 'rtl' : 'ltr';
    return {
      locale,
      dir,
      setLocale: (next) => {
        setLocaleState(next);
        if (typeof document !== 'undefined') {
          document.documentElement.lang = next;
          document.documentElement.dir = next === 'fa' ? 'rtl' : 'ltr';
        }
      },
      t: (key, vars) => translate(locale, key, vars),
    };
  }, [locale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
