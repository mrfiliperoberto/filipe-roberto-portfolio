// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://mrfiliperoberto.github.io',
  base: '/filipe-roberto-portfolio',
  integrations: [mdx()],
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
