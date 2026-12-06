import { defaultLocale, locales, type Locale } from './config';

/*
 * Page names per language, without the base path: the same page has a translated path in
 * each one (galeria/ in Portuguese, en/gallery/ in English). Kept free of anything that
 * only exists inside the site's build (like the base path), so astro.config.mjs can use it
 * for the sitemap too. In pages and components, use localizePath() from ./routes.
 */
export const routes = {
  home: { pt: '', en: '' },
  gallery: { pt: 'galeria/', en: 'gallery/' },
  projects: { pt: 'projetos/', en: 'projects/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type Route = keyof typeof routes;

/** Prefix of a language: none for the default, "en/" for English. */
function prefix(locale: Locale): string {
  return locale === defaultLocale ? '' : `${locale}/`;
}

/** Path of a page in a language, without the base path: routePath('en', 'gallery') → "en/gallery/". */
export function routePath(locale: Locale, route: Route, rest = ''): string {
  return `${prefix(locale)}${routes[route][locale]}${rest}`;
}

/**
 * Which page a path (without the base path) is: its language, route and the rest (a slug).
 * Undefined for a path that is not one of the routes (e.g. the 404 page).
 *
 * @example matchRoute('en/projects/lipedios/') // { locale: 'en', route: 'projects', rest: 'lipedios/' }
 */
export function matchRoute(
  path: string,
): { locale: Locale; route: Route; rest: string } | undefined {
  // Prefixed languages first: "en/…" must not be read as a Portuguese path.
  const ordered = [...locales].sort((a) => (a === defaultLocale ? 1 : -1));
  for (const locale of ordered) {
    const languagePrefix = prefix(locale);
    if (!path.startsWith(languagePrefix)) continue;
    const remainder = path.slice(languagePrefix.length);
    for (const route of Object.keys(routes) as Route[]) {
      const routePrefix = routes[route][locale];
      if (route === 'home' ? remainder === '' : remainder.startsWith(routePrefix)) {
        return { locale, route, rest: remainder.slice(routePrefix.length) };
      }
    }
    return undefined;
  }
  return undefined;
}
