import type { Locale } from '../i18n/config';

/**
 * Services offered on the home page, in display order, in each language.
 * The number shown on each card comes from its position in the list.
 */
export interface Service {
  /** Card heading. */
  title: string;
  /** One-sentence pitch. */
  description: string;
  /** What the client receives, shown as a short dotted list. */
  deliverables: readonly string[];
  /** Highlights the card (the full package). */
  featured?: boolean;
}

const services: Record<Locale, readonly Service[]> = {
  pt: [
    {
      title: 'Identidade visual',
      description: 'Marcas com personalidade, pensadas para funcionar do avatar ao banner.',
      deliverables: ['Logo e variações', 'Paleta', 'Tipografia', 'Guia de uso'],
    },
    {
      title: 'Thumbnails & social',
      description: 'Peças que fazem o público parar de rolar o feed e clicar.',
      deliverables: ['Thumbnails para YouTube', 'Posts', 'Banners de canal', 'Cards'],
    },
    {
      title: 'Motion & edição',
      description: 'Movimento que dá ritmo e identidade ao vídeo.',
      deliverables: ['Aberturas animadas', 'Vinhetas', 'Edição de vídeo'],
    },
    {
      title: 'Sites & landing pages',
      description: 'Sites rápidos, responsivos e acessíveis, do layout ao ar.',
      deliverables: ['Design', 'Desenvolvimento', 'Deploy', 'SEO básico'],
    },
    {
      title: 'Marca + site',
      description: 'O pacote completo: crio a identidade e construo o site com ela.',
      deliverables: ['Identidade visual', 'Site sob medida', 'Tudo coerente'],
      featured: true,
    },
  ],
  en: [
    {
      title: 'Visual identity',
      description: 'Brands with personality, designed to work from the avatar to the banner.',
      deliverables: ['Logo and variations', 'Color palette', 'Typography', 'Usage guide'],
    },
    {
      title: 'Thumbnails & social',
      description: 'Pieces that make people stop scrolling and click.',
      deliverables: ['YouTube thumbnails', 'Posts', 'Channel banners', 'Cards'],
    },
    {
      title: 'Motion & editing',
      description: 'Movement that gives a video its rhythm and identity.',
      deliverables: ['Animated intros', 'Bumpers', 'Video editing'],
    },
    {
      title: 'Websites & landing pages',
      description: 'Fast, responsive and accessible websites, from layout to launch.',
      deliverables: ['Design', 'Development', 'Deployment', 'Basic SEO'],
    },
    {
      title: 'Brand + website',
      description: 'The full package: I create the identity and build the website with it.',
      deliverables: ['Visual identity', 'Custom website', 'Everything consistent'],
      featured: true,
    },
  ],
};

// `astro build` does not type-check: make sure both lists describe the same services.
if (
  services.en.length !== services.pt.length ||
  services.en.some((service, i) => service.featured !== services.pt[i]?.featured)
) {
  throw new Error('src/data/services.ts: the "en" services are out of sync with "pt".');
}

/** The services, in display order, in the given language. */
export function getServices(locale: Locale): readonly Service[] {
  return services[locale];
}
