# Filipe Roberto — Portfolio

Personal portfolio of Filipe Roberto, a visual identity designer, motion designer and video editor, and web developer. The site presents selected projects, case studies and services.

Live site: https://mrfiliperoberto.github.io/filipe-roberto-portfolio

## Stack

- [Astro](https://astro.build) for static site generation
- [TypeScript](https://www.typescriptlang.org) in strict mode
- [GSAP](https://gsap.com) for animation, loaded only when an animation plays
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
public/                 Static files served as-is (favicons)
src/
├── assets/images/      Images optimized at build time
├── components/         Reusable Astro components
├── content/projects/   Project entries (content collections); English versions in en/
├── content/gallery.yaml  Gallery pieces (one file for the whole collection)
├── data/               Typed data for page sections (e.g. services, contact)
├── i18n/               Languages, localized routes and the interface text dictionary
├── layouts/            Page layouts
├── lib/                Shared helpers (e.g. withBase for internal URLs)
├── pages/              Routes: each file becomes a page
├── styles/             Fonts, design tokens and global styles
└── content.config.ts   Content collections and their schemas
astro.config.mjs        Astro configuration (site URL and base path)
```

The site is served from the `/filipe-roberto-portfolio` subpath on GitHub Pages, so internal links and files from `public/` must go through `withBase()` from [`src/lib/paths.ts`](src/lib/paths.ts), which adds the base path.

## Design tokens

All tokens are CSS custom properties in [`src/styles/tokens.css`](src/styles/tokens.css): colors, fonts, a fluid type scale, spacing, radii, shadows, transitions and container widths.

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

## Navigation and intro

### Navigation

[`Nav.astro`](src/components/Nav.astro) is a pill fixed at the top of every page: the monogram links back to the top, followed by the section links and a "Vamos conversar" call to action.

- The link of the section in view is marked with `aria-current="location"`, using `IntersectionObserver`.
- Smooth scrolling comes from CSS and is turned off for `prefers-reduced-motion`.
- Below 768px the links move into a full-screen menu behind an accessible menu button (`aria-expanded`, `aria-controls`). It closes with Esc, a link or a click outside the links, then returns focus to the button. While it is open, the rest of the page is `inert` and does not scroll.
- Without JavaScript the links stay visible as a scrollable row.
- On pages that exist in both languages, a PT / EN button leads to the same page in the other language (see [English version](#english-version)). On phones it sits next to the menu button.

### Intro

[`Intro.astro`](src/components/Intro.astro) plays on the home page: an ink overlay draws the monogram stroke by stroke with GSAP, then wipes away (ink, then highlight) to reveal the page, in about 2 seconds.

- It plays once per browser session (`sessionStorage`) and never with `prefers-reduced-motion` or without JavaScript.
- Any click, key press or scroll skips it.
- The page is fully rendered underneath and the overlay is `aria-hidden`, so content and SEO are unaffected.
- GSAP is downloaded only when the intro plays. If it fails to load, a CSS fallback removes the overlay after 3 seconds.

### Monogram

[`Monogram.astro`](src/components/Monogram.astro) is a provisional "FR" drawn with strokes in `currentColor`. To replace it, swap the `<path>` elements and keep `pathLength="1"` and `class="monogram-stroke"` on each, so the intro can still draw it.

## Hero

[`Hero.astro`](src/components/Hero.astro) opens the home page on an ink surface: the title "Do traço ao código" with "código" highlighted, a tagline in the mono font, and two calls to action ("Ver trabalhos" to `#work`, "Vamos conversar" to `#contact`).

### Artwork cards

[`HeroCards.astro`](src/components/HeroCards.astro) floats eight pieces of work around the text as white cards. Each card has a depth (1 to 3) that sets its stacking order, its offset shadow and how much it moves.

- Positions, sizes and rotations are set per breakpoint (phone, tablet, desktop) in the component, so cards never cover the text.
- Phones show four cards, in a band under the nav and another at the bottom; the hidden ones are lazy-loaded, so phones never download them.
- Images are served as AVIF and WebP through Astro's `<Picture>`, with descriptive alt text in Portuguese.
- Each card has three layers: position (CSS only), motion (GSAP only) and frame (rotation and look), so animations never fight the CSS layout.

### Animation

- **Entrance:** the cards pop in one by one, alternating sides, while the tagline is typed out. On the first visit it waits for the intro to end (`intro:done` event on `window`); otherwise it starts right away.
- **Typewriter:** every character already sits in its final place and is revealed in turn, so the text never reflows. Screen readers get the full sentence once, from a `.visually-hidden` copy.
- **Parallax:** cards drift with the scroll and, on devices with a mouse, lean away from the pointer. Near cards move more than far ones.
- With `prefers-reduced-motion` or without JavaScript, the hero shows its final layout with the full text. If GSAP fails to load, a CSS fallback reveals everything after 3 seconds.

## About

[`About.astro`](src/components/About.astro) introduces Filipe on a paper surface, in four parts:

- **Manifesto:** two sentences in the mono font, revealed word by word as the reader scrolls (GSAP ScrollTrigger, tied to the scroll position). Words are split at build time, so nothing reflows when the script loads, and screen readers get each sentence once from a `.visually-hidden` copy. With `prefers-reduced-motion` or without JavaScript, the text is shown in full and ScrollTrigger is never downloaded.
- **Bio:** two paragraphs next to a photo in a white frame. Side by side from 1024px, stacked below it with the photo first. The photo is served through Astro's `<Image>` in three widths.
- **Quick facts:** a strip between two ink rules, one line from 1024px, stacked below it.
- **Tools:** Design and Dev groups as mono chips with an ink border.

Facts and tools are plain arrays at the top of the component, so updating them is a one-line change.

## Services

[`Services.astro`](src/components/Services.astro) presents the services on an ink surface as cards hung on a clothesline, followed by a call to action ("Vamos conversar" to `#contact`).

### Content

The services live in [`src/data/services.ts`](src/data/services.ts), a typed list (title, description, deliverables, `featured`) per language. Each card shows its number (from its position in the list), title, description and deliverables. Backgrounds alternate white and paper, and the `featured` card uses the highlight. To add, remove or reorder a service, edit both lists in that file: the build fails if they don't describe the same services.

[`ServiceCard.astro`](src/components/ServiceCard.astro) renders one card. The section is a `<ul>` with an `<h3>` in each card, and each card is focusable, named by its title.

### Clothesline

- An SVG wire spans the full width and sags in the middle. Each card hangs from a CSS clothespin at the height of the wire above it, with its own slight tilt.
- When the cards do not fit on screen (below about 1400px), the line becomes a horizontal carousel with scroll snapping. The next card peeks in and a hint says it can be dragged.
- With the keyboard, Tab steps through the cards and the focused card is scrolled to the center.

### Animation

- The wire draws itself from left to right when the line scrolls into view (GSAP ScrollTrigger). Then the cards drop onto it one by one and swing to rest.
- Once landed, each card sways slightly at its own pace. Hover or keyboard focus gives it a bigger swing.
- Each card has a motion layer that only GSAP touches, separate from the CSS tilt.
- With `prefers-reduced-motion` or without JavaScript, everything is static and readable. GSAP and ScrollTrigger are shared with the About section.

## Projects

Each project is an MDX file (Markdown with components) in [`src/content/projects/`](src/content/projects/), part of the `projects` content collection defined in [`src/content.config.ts`](src/content.config.ts). Plain `.md` files work too, for projects without components (drafts use them). The file name is the project's slug: `formacao-tatica.mdx` becomes `/projetos/formacao-tatica/` (and `/en/projects/formacao-tatica/` in English).

### Adding a project

1. Put its images in `src/assets/images/projects/<slug>/`, with lowercase names and no accents or spaces (images already in `src/assets/images/hero/` can be referenced from there instead of copied).
2. Create `src/content/projects/<slug>.mdx`:

```md
---
title: Nome do projeto
category: design # design | dev
client: Nome do cliente # optional
year: 2026
summary: Uma frase sobre o projeto, mostrada no card.
cover: ../../assets/images/projects/<slug>/cover.jpg
coverAlt: Descrição da capa para leitores de tela.
tags: [Identidade visual, Motion]
role: Design e motion # optional
accent: '#1dc167' # the project's color, six-digit hex
links: # optional, each one optional
  live: https://example.com
  repo: https://github.com/user/repo
  video: https://youtube.com/watch?v=...
order: 3 # position in the grid, lowest first
featured: false # optional: two columns wide on desktop
draft: false # optional: drafts are not listed and get no page
---

## Conceito

Texto do case em Markdown. Imagens com caminho relativo são otimizadas no build:

![Descrição da imagem.](../../assets/images/projects/<slug>/peca.png)
```

The body can also use the case study components; see [Case study pages](#case-study-pages).

3. Create its English version, `src/content/projects/en/<slug>.mdx` (same file name). It holds only what is written in words; cover, color, links, order and the rest come from the Portuguese file:

```md
---
title: Project name
client: Client name # optional, required if the Portuguese file has it
summary: One sentence about the project, shown on the card.
coverAlt: Description of the cover for screen readers.
tags: [Visual identity, Motion]
role: Design and motion # optional
---

## Concept

The case in English. Image paths are relative to this file, one folder deeper:

![Description of the image.](../../../assets/images/projects/<slug>/peca.png)
```

Every published project needs one: the build stops with a message naming the missing file. Drafts don't.

The schema checks every field when the site builds: a missing cover, an unknown category, a malformed color or link stops the build with a message naming the field.

### Work grid

[`Projects.astro`](src/components/Projects.astro) fills the `#work` section on a paper surface with every published project, sorted by `order` (through `getProjects()` in [`src/lib/projects.ts`](src/lib/projects.ts), which leaves drafts out).

- One column on phones, two from 768px, three from 1024px, where featured projects span two columns.
- [`ProjectCard.astro`](src/components/ProjectCard.astro) shows the cover, category and year, title, summary and tags. The title is the card's only link and stretches over the whole card, so screen readers announce just the title.
- On hover or keyboard focus, the cover zooms in slightly and a band in the project's `accent` color sweeps across it.

### Category filter

All / Design / Dev buttons above the grid, with `aria-pressed`; each change is announced to screen readers through an `aria-live` region.

- Cards slide to their new places with GSAP Flip, loaded only when motion is allowed; with `prefers-reduced-motion` the change is instant.
- Without JavaScript the filter is hidden (by a `<noscript>` style) and every project is listed. With JavaScript it is there from the first paint, so the grid below never moves when the script starts.
- The filter only appears when the published projects cover more than one category.

### Case study pages

[`src/pages/projetos/[slug].astro`](src/pages/projetos/[slug].astro) and [`src/pages/en/projects/[slug].astro`](src/pages/en/projects/[slug].astro) generate one page per published project in each language, laid out by [`CaseLayout.astro`](src/layouts/CaseLayout.astro), which also renders the case body:

- **Header** on ink: category and year, the title, the summary, a strip with client, year, role and category, the tags, and buttons for the project's links ("Ver ao vivo", "Ver código", "Assistir").
- **Cover**, large, straddling the header and the body.
- **Body** on paper, in a reading column of about 68 characters. Each `##` heading gets a short stroke in the project's color.
- **Next project:** [`CaseNext.astro`](src/components/CaseNext.astro) closes the page with a large card for the next project in the grid's order (the last one leads back to the first) and a link back to the work grid.
- **SEO:** the page title is "Project — Filipe Roberto", the description is the summary, link previews (`og:image`) use the cover, and the structured data describes the project as a creative work (see [SEO](#seo)).

#### The project's color

Each case wears its `accent` color: on its page it replaces the highlight everywhere (nav, buttons, links, focus ring, text selection). The text on it is ink or white, whichever has the higher WCAG contrast, computed at build time by `textColorOn()` in [`src/lib/color.ts`](src/lib/color.ts), so any accent stays readable.

#### Components for MDX

The case body can use these components without importing them. Images passed to them are imported at the top of the `.mdx` file:

```mdx
import logo from '../../assets/images/projects/<slug>/logo.png';
import variation from '../../assets/images/projects/<slug>/logo-variacao.png';
import frame from '../../assets/images/projects/<slug>/abertura-frame.png';

## Cores

<Palette groups={[{ label: 'Principais', colors: ['#1dc167', '#4d4d4e'] }]} />

## Logotipo

<Gallery
  variant="half"
  caption="Logo e variação"
  images={[
    { src: logo, alt: 'Descrição do logo.' },
    { src: variation, alt: 'Descrição da variação.', caption: 'Variação em fundo escuro' },
  ]}
/>

## Abertura

<VideoEmbed
  url="https://drive.google.com/file/d/<id>/view"
  title="Abertura do canal"
  poster={frame}
/>
```

- [`<Palette>`](src/components/Palette.astro) shows groups of color swatches. Clicking a swatch copies its hex code (Clipboard API); "Copiado!" appears on it and is announced to screen readers. The text on each swatch is ink or white by contrast.
- [`<Gallery>`](src/components/Gallery.astro) lays images out as `full` (one per row), `half` (two per row, one on phones) or `thirds` (three per row, cropped square), with optional captions per image and for the whole gallery. Clicking an image opens a lightbox (native `<dialog>`): arrow keys or buttons move between images, Esc or the close button closes it, focus stays inside while it is open and returns to the image afterwards, and a counter shows the position ("2 / 4"). Without JavaScript the grid stays and each image links to its large file.
- [`<VideoEmbed>`](src/components/VideoEmbed.astro) shows a poster with a play button and loads the player only when clicked, so the page downloads nothing from the video host until then. It accepts YouTube links (embedded from `youtube-nocookie.com`) and Google Drive file links. `title` names the player for screen readers. Without JavaScript the poster links to the video's page.

Plain Markdown images (`![alt](path)`) in the body are served in several widths sized to the reading column, through [`CaseImage.astro`](src/components/CaseImage.astro).

## Page transitions

Moving between the home page and the case studies does not reload the page: Astro's `<ClientRouter />` (in [`BaseLayout.astro`](src/layouts/BaseLayout.astro)) swaps it with the View Transitions API. A project's cover flies from its card in the grid to the case's cover and back, through matching `transition:name` values (`cover-<slug>`).

- The intro and the hero's entrance play only on a full page load, never when arriving from another page of the site.
- With `prefers-reduced-motion`, pages change instantly, without animation.

**Scripts must set up again on each page.** With client-side navigation a component's script runs once per visit while the page under it changes. Wrap page code in `onPageView()` from [`src/lib/page-lifecycle.ts`](src/lib/page-lifecycle.ts): it runs for the current page and for each page swapped in later, and what it returns undoes the setup before the page is swapped out.

```ts
import { onPageView } from '../lib/page-lifecycle';

onPageView(async (signal) => {
  // Listeners on window or document: pass the signal and they are removed with the page.
  window.addEventListener('scroll', onScroll, { passive: true, signal });

  const { gsap } = await import('gsap');
  if (signal.aborted) return; // the page was left while GSAP was loading
  const context = gsap.context(() => {
    // tweens and ScrollTriggers for this page
  });
  return () => context.revert();
});
```

## Gallery

The gallery holds standalone pieces that do not get a case study: social media posts, thumbnails, illustrations, mockups and branding. They live in a single file, [`src/content/gallery.yaml`](src/content/gallery.yaml), the `gallery` content collection defined in [`src/content.config.ts`](src/content.config.ts).

### Adding a piece

1. Put the image in `src/assets/images/` (images already in `src/assets/images/hero/` can be referenced from there instead of copied).
2. Add an entry to `src/content/gallery.yaml`, keyed by an id in lowercase with no accents or spaces. Image paths are relative to the YAML file:

```yaml
vita-frasco:
  title: Vita, frasco
  image: ../assets/images/hero/vita-frasco.png
  alt: Descrição da peça para leitores de tela.
  category: mockup # social | thumbnail | ilustracao | mockup | branding
  client: Nome do cliente # optional
  year: 2025 # optional
  aiAssisted: true # optional, default false: shows the "Feito com IA" badge
  aiNote: O que foi gerado com IA e o que foi feito à mão. # optional
  featured: true # optional, default false: shown on the home page
  order: 4 # position in the gallery, lowest first
  en: # the same texts in English
    title: Vita, bottle
    alt: Description of the piece for screen readers.
    client: Client name # required if the piece has a client
    aiNote: What was generated with AI and what was made by hand. # required if the piece has one
```

The schema checks every entry when the site builds: a missing image, an unknown category, a malformed year or a missing English text stops the build with a message naming the field.

### AI-assisted pieces

Pieces made with the help of AI are flagged honestly with `aiAssisted: true`. [`AiBadge.astro`](src/components/AiBadge.astro) then shows a "Feito com IA" badge on the piece and in its lightbox details, where `aiNote`, if set, explains which parts were generated and which were made by hand.

### Gallery page

[`GalleryPage.astro`](src/components/GalleryPage.astro) lists every piece at `/galeria/` (and `/en/gallery/`) on an ink surface, sorted by `order` (through `getGalleryItems()` in [`src/lib/gallery.ts`](src/lib/gallery.ts)).

- Masonry layout with CSS columns: one on phones, two from 768px, three from 1024px, four from 1600px. Pieces keep their own proportions.
- A category filter with the same behavior as the work grid ([`Filter.astro`](src/components/Filter.astro)), listing only categories that have pieces.
- Clicking a piece opens the lightbox ([`Lightbox.astro`](src/components/Lightbox.astro), shared with the case galleries) with its details: title, client and year, category and the AI badge and note ([`GalleryPieceDetails.astro`](src/components/GalleryPieceDetails.astro)). Arrow keys move only between the pieces the filter shows.
- Without JavaScript the filter is hidden and each piece links to its large image.

### Home page preview

[`GalleryFan.astro`](src/components/GalleryFan.astro) shows up to five `featured` pieces in the `#gallery` section, between the work grid and contact, followed by a "Ver galeria completa" button to `/galeria/`. If no piece is featured, the section is left out.

- From 1024px the cards overlap like a hand of playing cards and fan out as the section scrolls into view (GSAP ScrollTrigger). Hover or keyboard focus lifts a card.
- Below 1024px they form a horizontal carousel with scroll snapping; the focused card is scrolled to the center.
- Clicking a card opens the lightbox with the piece's details.
- With `prefers-reduced-motion` or without JavaScript the cards sit side by side, static.

## Contact

The contact channels (e-mail, WhatsApp and GitHub) live in [`src/data/contact.ts`](src/data/contact.ts), a typed list (label, button text, displayed value, link); the labels, button texts and the WhatsApp message come from the dictionary (see [English version](#english-version)). The contact section and the footer both read it, so a channel is added, removed or changed there only. Every channel is a direct link: there is no form, so no message goes through a third-party service.

### Contact section

[`Contact.astro`](src/components/Contact.astro) closes the home page (`#contact`) on a paper surface: the title "Vamos conversar" with "conversar" highlighted, a short lead and one button per channel. The first channel (e-mail) is the primary button; on phones the buttons stack at full width.

- The WhatsApp button opens a chat with a message already typed, and external links open in a new tab, announced to screen readers.
- Below the buttons the e-mail address is written out, with a "Copiar" button (Clipboard API) for visitors without an e-mail app. "Copiado!" shows on it for a moment and is announced to screen readers. Without JavaScript or the Clipboard API the button stays hidden and the address can still be selected.

### Footer

[`Footer.astro`](src/components/Footer.astro) ends every page (it is part of [`BaseLayout.astro`](src/layouts/BaseLayout.astro)) on an ink surface: the monogram and name, the contact channels as links, the copyright with the build year, and "Voltar ao topo".

- "Voltar ao topo" links to `#top`, the `<body>`'s id: it scrolls back to the top on any page, and the next Tab starts again from the navigation.
- A thin rule on top keeps it apart from pages that end on ink, such as the gallery.

## English version

The site is in Portuguese at the root and in English under `/en/`, with Astro's i18n routing ([`astro.config.mjs`](astro.config.mjs)). Every page exists in both languages, and the paths are translated:

| Portuguese                   | English                         |
| ---------------------------- | ------------------------------- |
| `/`                          | `/en/`                          |
| `/galeria/`                  | `/en/gallery/`                  |
| `/projetos/formacao-tatica/` | `/en/projects/formacao-tatica/` |

There is no automatic redirect by browser language: the visitor chooses.

### Where the texts live

- **Interface text** (navigation, buttons, section titles, labels, screen reader announcements): the dictionary in [`src/i18n/ui.ts`](src/i18n/ui.ts), one object per language with the same keys. Components read it with `useTranslations(locale)`; `{name}` placeholders are filled in by `t('key', { name })`. The build fails if the English object has a missing or extra key.
- **Services:** one list per language in [`src/data/services.ts`](src/data/services.ts).
- **Projects:** a Markdown / MDX file per language (see [Adding a project](#adding-a-project)).
- **Gallery pieces:** the `en` block of each entry in `src/content/gallery.yaml`.

Text that scripts announce after the page loads (filter results, lightbox position, "copied" messages) is rendered into `data-*` attributes in the page's language, so the scripts hold no text of their own.

### Languages and routes

- [`src/i18n/config.ts`](src/i18n/config.ts): the languages (`pt`, the default, and `en`) and how each is named (`lang` attribute, label in the switcher).
- [`src/i18n/route-table.ts`](src/i18n/route-table.ts): each page's path per language, also used by the sitemap. Internal links go through `localizePath(locale, route, rest)` from [`src/i18n/routes.ts`](src/i18n/routes.ts), which adds the base path.
- A page declares which one it is with `route` (and `routeRest` for the slug) on [`BaseLayout.astro`](src/layouts/BaseLayout.astro). That gives it `<html lang>`, the `hreflang` links to both versions (plus `x-default`, the Portuguese one) and the language switcher in the navigation, which leads to the same page in the other language.

## Performance, SEO and accessibility

### Performance

- Pages ship little: about 38 KB of CSS and 27 KB of JavaScript on the home page, before compression. GSAP is only downloaded when motion is allowed.
- Images are optimized at build time (AVIF / WebP) with a `srcset` sized to where they appear: the hero cards come in 160, 240 and 360px, so a phone loads the small ones. Images below the fold load lazily; the gallery's first piece, the largest thing on screen there, loads right away with high priority.
- Fonts are self-hosted with `font-display: swap` and split into latin / latin-ext files, so a page only downloads the characters it uses.
- Nothing appears late and pushes the layout: images carry their dimensions, and the category filter is rendered from the first paint.

### SEO

- **Every page** has a title, a description, a canonical URL and link preview tags (Open Graph and `twitter:card`) in its language. Pages without an image of their own use the share image of their language ([`src/assets/images/og/`](src/assets/images/og/), 1200×630); case studies use their cover.
- **Sitemap:** [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/) builds `sitemap-index.xml` on every build, with each page linked to its version in the other language (from the route table, since paths are translated). Pages announce it with `<link rel="sitemap">`. There is no `robots.txt`: search engines only read it at the root of the domain, and the site lives in a subfolder.
- **Structured data** ([`src/lib/structured-data.ts`](src/lib/structured-data.ts), JSON-LD): the home pages describe the site and the person behind it; each case study describes its project as a creative work by that person.
- **404 page** ([`src/pages/404.astro`](src/pages/404.astro)): GitHub Pages serves it for any missing address, so it speaks both languages, each with its way back home. It is kept out of search results (`noindex`) and of the sitemap.

### Accessibility

- A "Pular para o conteúdo" / "Skip to content" link is the first stop of the Tab key on every page ([`SkipLink.astro`](src/components/SkipLink.astro)); it moves focus to the page's `<main>`.
- Landmarks and headings: one `<h1>` per page, sections named by their headings, lists marked up as lists.
- Every interactive element works with the keyboard and shows a visible focus ring; announcements (filter results, lightbox position, "copied") go through `aria-live` regions.
- Motion respects `prefers-reduced-motion`, and the site works without JavaScript.
- Text colors meet WCAG AA contrast. The one exception flagged by audits is deliberate: the manifesto's words start faint and turn solid as they scroll in; screen readers get each sentence in full from a hidden copy.

## Roadmap

- [x] GitHub Pages deploy
- [x] Design tokens
- [x] Navigation & intro
- [x] Hero
- [x] About
- [x] Services
- [x] Projects
- [x] Case study pages
- [x] Gallery
- [x] Contact
- [x] English version
- [x] Performance, SEO & accessibility

## License

The source code is licensed under the [MIT License](LICENSE). Third-party dependencies keep their own licenses; GSAP is used under the [GSAP Standard License](https://gsap.com/standard-license).

The images and design work in `src/assets/` (visual identities, illustrations, photos, video stills and other creative work) are **not** covered by the MIT License. They are © Filipe Roberto, all rights reserved, and may not be used, copied or redistributed without written permission.
