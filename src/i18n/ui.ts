import type { Locale } from './config';

/**
 * Interface text in every language. Portuguese is the reference: English must have
 * exactly the same keys, or the build fails (see the check below).
 *
 * Values may hold placeholders in braces, filled by t(): t('key', { count: 3 }).
 * Keys are grouped by where they appear (site., nav., footer. ...).
 */
const pt = {
  'site.description':
    'Portfólio de Filipe Roberto: identidade visual, motion design, edição de vídeo e desenvolvimento web.',
  'a11y.newTab': ' (abre em nova aba)',

  'nav.label': 'Principal',
  'nav.home': 'Filipe Roberto, voltar ao início',
  'nav.about': 'Sobre',
  'nav.services': 'Serviços',
  'nav.work': 'Trabalhos',
  'nav.contact': 'Contato',
  'nav.cta': 'Vamos conversar',
  'nav.menu': 'Menu',

  'footer.tagline': 'Identidade visual, motion e sites.',
  'footer.contact': 'Contato',
  'footer.top': 'Voltar ao topo',

  'contact.email.label': 'E-mail',
  'contact.email.action': 'Enviar e-mail',
  'contact.whatsapp.label': 'WhatsApp',
  'contact.whatsapp.action': 'Chamar no WhatsApp',
  'contact.whatsapp.message': 'Olá, Filipe! Vi seu portfólio e quero conversar sobre um projeto.',
  'contact.github.label': 'GitHub',
  'contact.github.action': 'Ver GitHub',

  'gallery.category.social': 'Social media',
  'gallery.category.thumbnail': 'Thumbnails',
  'gallery.category.ilustracao': 'Ilustração',
  'gallery.category.mockup': 'Mockups',
  'gallery.category.branding': 'Branding',
} as const;

const en = {
  'site.description':
    'Portfolio of Filipe Roberto: visual identity, motion design, video editing and web development.',
  'a11y.newTab': ' (opens in a new tab)',

  'nav.label': 'Main',
  'nav.home': 'Filipe Roberto, back to the top',
  'nav.about': 'About',
  'nav.services': 'Services',
  'nav.work': 'Work',
  'nav.contact': 'Contact',
  'nav.cta': "Let's talk",
  'nav.menu': 'Menu',

  'footer.tagline': 'Visual identity, motion and websites.',
  'footer.contact': 'Contact',
  'footer.top': 'Back to top',

  'contact.email.label': 'Email',
  'contact.email.action': 'Send an email',
  'contact.whatsapp.label': 'WhatsApp',
  'contact.whatsapp.action': 'Message on WhatsApp',
  'contact.whatsapp.message':
    "Hi Filipe! I saw your portfolio and I'd like to talk about a project.",
  'contact.github.label': 'GitHub',
  'contact.github.action': 'See GitHub',

  'gallery.category.social': 'Social media',
  'gallery.category.thumbnail': 'Thumbnails',
  'gallery.category.ilustracao': 'Illustration',
  'gallery.category.mockup': 'Mockups',
  'gallery.category.branding': 'Branding',
} as const satisfies Record<keyof typeof pt, string>;

export type UiKey = keyof typeof pt;

const ui: Record<Locale, Record<UiKey, string>> = { pt, en };

/*
 * `satisfies` flags a missing key in the editor; `astro build` does not type-check,
 * so the same check runs here, when the module loads during the build.
 */
for (const [locale, texts] of Object.entries(ui)) {
  const missing = Object.keys(pt).filter((key) => !(key in texts));
  const extra = Object.keys(texts).filter((key) => !(key in pt));
  if (missing.length > 0 || extra.length > 0) {
    throw new Error(
      `src/i18n/ui.ts: "${locale}" is out of sync with "pt" (missing: ${missing.join(', ') || 'none'}; extra: ${extra.join(', ') || 'none'}).`,
    );
  }
}

/**
 * Returns the text lookup for a language.
 *
 * @example
 * const t = useTranslations('en');
 * t('site.description');
 * t('gallery.status', { count: 3 }); // "{count}" replaced by 3
 */
export function useTranslations(locale: Locale) {
  return function t(key: UiKey, values: Record<string, string | number> = {}): string {
    return ui[locale][key].replace(/\{(\w+)\}/g, (match, name: string) =>
      name in values ? String(values[name]) : match,
    );
  };
}
