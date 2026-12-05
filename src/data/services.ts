/**
 * Services offered on the home page, in display order.
 * The number shown on each card comes from its position in this list.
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

export const services: readonly Service[] = [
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
];
