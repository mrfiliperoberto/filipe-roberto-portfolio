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
public/                 Static files served as-is (favicon, robots.txt)
src/
├── assets/images/      Images optimized at build time
├── components/         Reusable Astro components
├── content/projects/   Project entries (content collections)
├── data/               Typed data for page sections (e.g. services)
├── layouts/            Page layouts
├── lib/                Shared helpers (e.g. withBase for internal URLs)
├── pages/              Routes: each file becomes a page
└── styles/             Fonts, design tokens and global styles
astro.config.mjs        Astro configuration (site URL and base path)
```

The site is served from the `/filipe-roberto-portfolio` subpath on GitHub Pages, so internal links and files from `public/` must go through `withBase()` from [`src/lib/paths.ts`](src/lib/paths.ts), which adds the base path.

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

## Navigation and intro

### Navigation

[`Nav.astro`](src/components/Nav.astro) is a pill fixed at the top of every page: the monogram links back to the top, followed by the section links and a "Vamos conversar" call to action.

- The link of the section in view is marked with `aria-current="location"`, using `IntersectionObserver`.
- Smooth scrolling comes from CSS and is turned off for `prefers-reduced-motion`.
- Below 768px the links move into a full-screen menu behind an accessible menu button (`aria-expanded`, `aria-controls`). It closes with Esc, a link or a click outside the links, then returns focus to the button. While it is open, the rest of the page is `inert` and does not scroll.
- Without JavaScript the links stay visible as a scrollable row.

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

The services live in [`src/data/services.ts`](src/data/services.ts), a typed list (title, description, deliverables, `featured`). Each card shows its number (from its position in the list), title, description and deliverables. Backgrounds alternate white and paper, and the `featured` card uses the highlight. To add, remove or reorder a service, edit that list only.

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

## Roadmap

- [x] GitHub Pages deploy
- [x] Design tokens
- [x] Navigation & intro
- [x] Hero
- [x] About
- [x] Services
- [ ] Projects
- [ ] Case study pages
- [ ] Gallery
- [ ] Contact
- [ ] English version
- [ ] Performance, SEO & accessibility

## License

The source code is licensed under the [MIT License](LICENSE). Third-party dependencies keep their own licenses; GSAP is used under the [GSAP Standard License](https://gsap.com/standard-license).

The images and design work in `src/assets/` (visual identities, illustrations, photos, video stills and other creative work) are **not** covered by the MIT License. They are © Filipe Roberto, all rights reserved, and may not be used, copied or redistributed without written permission.
