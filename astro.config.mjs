// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

import { defaultLocale, localeInfo, locales } from './src/i18n/config.ts';
import { matchRoute, routePath } from './src/i18n/route-table.ts';

const site = 'https://mrfiliperoberto.github.io';
const base = '/filipe-roberto-portfolio';

/*
 * Sitemap entry of a page: its URL plus the same page in every language (and x-default,
 * the Portuguese one), so search engines know /galeria/ and /en/gallery/ are one page.
 * Paths are translated, so the pairs come from the route table, not from the URL alone.
 */
function withLanguageVersions(item) {
  const path = new URL(item.url).pathname.slice(base.length + 1);
  const match = matchRoute(path);
  if (!match) return item;
  const urlIn = (locale) => `${site}${base}/${routePath(locale, match.route, match.rest)}`;
  return {
    ...item,
    links: [
      ...locales.map((locale) => ({ lang: localeInfo[locale].htmlLang, url: urlIn(locale) })),
      { lang: 'x-default', url: urlIn(defaultLocale) },
    ],
  };
}

// https://astro.build/config
export default defineConfig({
  site,
  base,
  integrations: [
    mdx(),
    sitemap({
      // The style guide is a temporary internal page.
      filter: (page) => !page.includes('/styleguide/'),
      serialize: withLanguageVersions,
    }),
  ],
  /*
   * Portuguese at the root (unchanged URLs), English under /en/.
   * Page names are translated per language in src/i18n/routes.ts.
   */
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false },
  },
  image: {
    /*
     * Responsive images by default, including those written in Markdown and MDX (which
     * take no props): a srcset and sizes are generated at build time, and the image
     * scales down with its container without growing past its own width.
     * Components that pass their own widths and sizes keep them.
     * The styling stays ours: the global reset already scales images down.
     */
    layout: 'constrained',
  },
});
