import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Projects: one Markdown (.md) or MDX (.mdx) file per project in src/content/projects/.
 * The file name is the project's slug (formacao-tatica.mdx → /projetos/formacao-tatica).
 * MDX lets a case study use components in its body.
 * Only the files at the top of the folder: the English versions live in en/ (see below).
 */
const projects = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/projects' }),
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

/*
 * English versions of the projects: src/content/projects/en/<slug>.md(x), same file name as
 * the Portuguese one. They hold only what is written in words (the fields below and the
 * body); cover, color, links, order and the rest come from the Portuguese file.
 * Every published project needs one (checked in src/lib/projects.ts); drafts don't.
 */
const projectsEn = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/projects/en' }),
  schema: z.object({
    title: z.string(),
    client: z.string().optional(),
    summary: z.string(),
    coverAlt: z.string(),
    tags: z.array(z.string()),
    role: z.string().optional(),
  }),
});

/*
 * Gallery: standalone pieces that don't become a case study (posts, thumbnails,
 * illustrations, mockups). They have no body text, so they all live in one YAML file,
 * src/content/gallery.yaml, one entry per piece; the entry's key is its id.
 * The texts are in Portuguese, with their English version under `en`.
 */
const gallery = defineCollection({
  loader: file('src/content/gallery.yaml'),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        /** Relative to the YAML file, e.g. ../assets/images/gallery/peca.png */
        image: image(),
        alt: z.string(),
        category: z.enum(['social', 'thumbnail', 'ilustracao', 'mockup', 'branding']),
        client: z.string().optional(),
        year: z.number().int().optional(),
        /** Made with the help of AI: shown with a badge. */
        aiAssisted: z.boolean().default(false),
        /** What the AI did, e.g. "Fundo gerado com IA, composição e tipografia minhas". */
        aiNote: z.string().optional(),
        /** Featured pieces appear in the fan on the home page. */
        featured: z.boolean().default(false),
        /** Position in the gallery, lowest first. */
        order: z.number(),
        /** The same words in English (the client and the AI note only if the piece has them). */
        en: z.object({
          title: z.string(),
          alt: z.string(),
          client: z.string().optional(),
          aiNote: z.string().optional(),
        }),
      })
      // Every text the piece shows in Portuguese has an English version too.
      .superRefine((data, context) => {
        for (const field of ['client', 'aiNote'] as const) {
          if (data[field] && !data.en[field]) {
            context.addIssue({
              code: 'custom',
              path: ['en', field],
              message: `The piece has a ${field}: add its English version under en.`,
            });
          }
        }
      }),
});

export const collections = { projects, projectsEn, gallery };
