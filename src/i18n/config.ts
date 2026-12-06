/**
 * Languages of the site. Portuguese is the default and lives at the root;
 * every other language lives under its own prefix (/en/).
 * The codes must match `i18n.locales` in astro.config.mjs.
 */
export const locales = ['pt', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'pt';

interface LocaleInfo {
  /** Value of <html lang> and hreflang. */
  htmlLang: string;
  /** Value of og:locale. */
  ogLocale: string;
  /** Name of the language in that language, for the switcher. */
  name: string;
  /** Short label for the switcher. */
  short: string;
}

export const localeInfo: Record<Locale, LocaleInfo> = {
  pt: { htmlLang: 'pt-BR', ogLocale: 'pt_BR', name: 'Português', short: 'PT' },
  en: { htmlLang: 'en', ogLocale: 'en_US', name: 'English', short: 'EN' },
};

/** Narrows any string (e.g. Astro.currentLocale) to a known locale, falling back to the default. */
export function toLocale(value: string | undefined): Locale {
  return locales.find((locale) => locale === value) ?? defaultLocale;
}
