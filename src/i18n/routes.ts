import { withBase } from '../lib/paths';
import { routePath, type Route } from './route-table';
import type { Locale } from './config';

export type { Route } from './route-table';

/**
 * Full path of a page in a language, base path included. Every internal link to a page
 * goes through here; the page names per language are in ./route-table.
 *
 * @example localizePath('en', 'gallery')                 // "/filipe-roberto-portfolio/en/gallery/"
 * @example localizePath('pt', 'projects', 'lipedios/')   // "/filipe-roberto-portfolio/projetos/lipedios/"
 * @example localizePath('en', 'home', '#contact')        // "/filipe-roberto-portfolio/en/#contact"
 */
export function localizePath(locale: Locale, route: Route, rest = ''): string {
  return withBase(routePath(locale, route, rest));
}
