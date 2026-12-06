import type { Locale } from './config';

/**
 * Interface text in every language. Portuguese is the reference: English must have
 * exactly the same keys, or the build fails (see the check below).
 *
 * Values may hold placeholders in braces, filled by t(): t('key', { count: 3 }).
 * Keys are grouped by where they appear (site., nav., footer. ...).
 */
const pt = {
  'site.description':
    'Portfólio de Filipe Roberto: identidade visual, motion design, edição de vídeo e desenvolvimento web.',
  'language.switch': 'Idioma',
} as const;

const en = {
  'site.description':
    'Portfolio of Filipe Roberto: visual identity, motion design, video editing and web development.',
  'language.switch': 'Language',
} as const satisfies Record<keyof typeof pt, string>;

export type UiKey = keyof typeof pt;

const ui: Record<Locale, Record<UiKey, string>> = { pt, en };

/*
 * `satisfies` flags a missing key in the editor; `astro build` does not type-check,
 * so the same check runs here, when the module loads during the build.
 */
for (const [locale, texts] of Object.entries(ui)) {
  const missing = Object.keys(pt).filter((key) => !(key in texts));
  const extra = Object.keys(texts).filter((key) => !(key in pt));
  if (missing.length > 0 || extra.length > 0) {
    throw new Error(
      `src/i18n/ui.ts: "${locale}" is out of sync with "pt" (missing: ${missing.join(', ') || 'none'}; extra: ${extra.join(', ') || 'none'}).`,
    );
  }
}

/**
 * Returns the text lookup for a language.
 *
 * @example
 * const t = useTranslations('en');
 * t('site.description');
 * t('gallery.status', { count: 3 }); // "{count}" replaced by 3
 */
export function useTranslations(locale: Locale) {
  return function t(key: UiKey, values: Record<string, string | number> = {}): string {
    return ui[locale][key].replace(/\{(\w+)\}/g, (match, name: string) =>
      name in values ? String(values[name]) : match,
    );
  };
}
