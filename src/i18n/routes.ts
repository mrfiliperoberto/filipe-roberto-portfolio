import { withBase } from '../lib/paths';
import { defaultLocale, type Locale } from './config';

/**
 * Page names per language: the same page has a translated path in each one
 * (/galeria/ in Portuguese, /en/gallery/ in English). Every internal link to a page
 * goes through localizePath(), which also adds the base path.
 */
const routes = {
  home: { pt: '', en: '' },
  gallery: { pt: 'galeria/', en: 'gallery/' },
  projects: { pt: 'projetos/', en: 'projects/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type Route = keyof typeof routes;

/** Prefix of a language: none for the default, "en/" for English. */
function prefix(locale: Locale): string {
  return locale === defaultLocale ? '' : `${locale}/`;
}

/**
 * Full path of a page in a language, base path included.
 *
 * @example localizePath('en', 'gallery')                 // "/filipe-roberto-portfolio/en/gallery/"
 * @example localizePath('pt', 'projects', 'lipedios/')   // "/filipe-roberto-portfolio/projetos/lipedios/"
 * @example localizePath('en', 'home', '#contact')        // "/filipe-roberto-portfolio/en/#contact"
 */
export function localizePath(locale: Locale, route: Route, rest = ''): string {
  return withBase(`${prefix(locale)}${routes[route][locale]}${rest}`);
}
