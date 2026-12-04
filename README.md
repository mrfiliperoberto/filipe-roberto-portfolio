# Filipe Roberto — Portfolio

Personal portfolio of Filipe Roberto, a visual identity designer, motion designer and video editor, and web developer. The site presents selected projects, case studies and services.

Live site: https://mrfiliperoberto.github.io/filipe-roberto-portfolio

## Stack

- [Astro](https://astro.build) for static site generation
- [TypeScript](https://www.typescriptlang.org) in strict mode
- [Prettier](https://prettier.io) with `prettier-plugin-astro` for code formatting
- [GitHub Pages](https://pages.github.com) for hosting (deployed with GitHub Actions)

## Getting started

Requirements: Node.js 22.23.4 or later, and npm.

```sh
npm install       # install dependencies
npm run dev       # start the dev server at http://localhost:4321/filipe-roberto-portfolio
npm run build     # build the production site into ./dist
npm run preview   # preview the production build locally
```

Formatting:

```sh
npm run format        # format all files
npm run format:check  # check formatting without changing files
```

## Project structure

```text
public/                 Static files served as-is (favicon, robots.txt)
src/
├── assets/images/      Images optimized at build time
├── components/         Reusable Astro components
├── content/projects/   Project entries (content collections)
├── layouts/            Page layouts
├── pages/              Routes: each file becomes a page
└── styles/             Fonts, design tokens and global styles
astro.config.mjs        Astro configuration (site URL and base path)
```

The site is served from the `/filipe-roberto-portfolio` subpath on GitHub Pages, so internal links and files from `public/` must be prefixed with `import.meta.env.BASE_URL`.

## Design tokens

All tokens are CSS custom properties in [`src/styles/tokens.css`](src/styles/tokens.css): colors, fonts, a fluid type scale, spacing, radii, shadows, transitions and container widths. A temporary visual reference lives at `/styleguide` (not indexed by search engines).

### Palette

| Token                    | Value     | Use                                                               |
| ------------------------ | --------- | ----------------------------------------------------------------- |
| `--color-ink`            | `#111111` | Dark section background, main text                                |
| `--color-paper`          | `#F4F1EA` | Light section background                                          |
| `--color-white`          | `#FFFFFF` | Cards                                                             |
| `--color-highlight`      | `#FFE600` | Accent: always as a background with ink text, never as text color |
| `--color-muted`          | `#8A8A8A` | Secondary text on ink                                             |
| `--color-muted-on-light` | `#6B6B6B` | Secondary text on paper and white (WCAG AA)                       |

There is no theme switch: sections alternate between `.surface-ink` and `.surface-paper`, and each surface sets the right text colors.

### Typography

Fonts are self-hosted with [Fontsource](https://fontsource.org) (no requests to Google Fonts).

| Token            | Font          | Use                             |
| ---------------- | ------------- | ------------------------------- |
| `--font-display` | Bebas Neue    | Headings                        |
| `--font-mono`    | Courier Prime | Manifesto, captions and details |
| `--font-body`    | DM Sans       | Running text                    |

Font sizes use `clamp()` to scale fluidly between 360px and 1440px viewports, from `--text-xs` (12–13px) to `--text-display` (64–160px).

## Roadmap

- [x] GitHub Pages deploy
- [x] Design tokens
- [ ] Navigation & intro
- [ ] Hero
- [ ] About
- [ ] Services
- [ ] Projects
- [ ] Case study pages
- [ ] Gallery
- [ ] Contact
- [ ] English version
- [ ] Performance, SEO & accessibility

## License

The source code is licensed under the [MIT License](LICENSE).

The images and design work in `src/assets/` (visual identities, illustrations, photos, video stills and other creative work) are **not** covered by the MIT License. They are © Filipe Roberto, all rights reserved, and may not be used, copied or redistributed without written permission.
