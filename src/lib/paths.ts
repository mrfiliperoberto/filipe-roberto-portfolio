const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Prefixes an internal path with the site's base path, so links and files from
 * `public/` keep working on GitHub Pages.
 *
 * @example withBase('#work')       // "/filipe-roberto-portfolio/#work"
 * @example withBase('/favicon.svg') // "/filipe-roberto-portfolio/favicon.svg"
 */
export function withBase(path: string): string {
  return `${BASE}/${path.replace(/^\//, '')}`;
}
