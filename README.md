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
└── styles/             Global styles and design tokens
astro.config.mjs        Astro configuration (site URL and base path)
```

The site is served from the `/filipe-roberto-portfolio` subpath on GitHub Pages, so internal links and files from `public/` must be prefixed with `import.meta.env.BASE_URL`.

## Roadmap

- [ ] GitHub Pages deploy
- [ ] Design tokens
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
