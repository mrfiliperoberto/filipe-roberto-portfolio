import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Projects: one Markdown (.md) or MDX (.mdx) file per project in src/content/projects/.
 * The file name is the project's slug (formacao-tatica.mdx → /projetos/formacao-tatica).
 * MDX lets a case study use components in its body.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['design', 'dev']),
      client: z.string().optional(),
      year: z.number().int(),
      /** One sentence, shown on the card. */
      summary: z.string(),
      /** Relative to the Markdown file, e.g. ../../assets/images/projects/<slug>/cover.jpg */
      cover: image(),
      coverAlt: z.string(),
      tags: z.array(z.string()),
      role: z.string().optional(),
      /** The project's own color, used for its details (e.g. #1dc167). */
      accent: z.string().regex(/^#[0-9a-f]{6}$/i, 'Use a six-digit hex color, e.g. #1dc167'),
      links: z
        .object({
          live: z.url().optional(),
          repo: z.url().optional(),
          video: z.url().optional(),
        })
        .optional(),
      /** Position in the grid, lowest first. */
      order: z.number(),
      /** Featured projects take two columns of the grid on wide screens. */
      featured: z.boolean().default(false),
      /** Drafts are left out of the grid and get no page. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
