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
  'site.shareAlt':
    'Filipe Roberto: “Do traço ao código”. Identidade visual, motion e sites, com três trabalhos ao lado.',
  'site.jobTitle': 'Designer e desenvolvedor web',
  'a11y.newTab': ' (abre em nova aba)',
  'a11y.skip': 'Pular para o conteúdo',

  'notFound.title': 'Página não encontrada',
  'notFound.text': 'O endereço pode ter mudado ou não existir mais.',
  'notFound.home': 'Voltar ao início',
  'notFound.work': 'Ver trabalhos',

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

  'hero.title.line1': 'Do traço',
  'hero.title.line2': 'ao',
  'hero.title.highlight': 'código',
  'hero.tagline':
    'Identidade visual, motion e sites para criadores e marcas que querem ser lembrados.',
  'hero.work': 'Ver trabalhos',
  'hero.card.copaVerdeAzul':
    'Post de divulgação do campeonato Copa Verde-Azul, com data, horário e um jogador comemorando',
  'hero.card.formacaoTatica':
    'Logotipo da Formação Tática: as letras F e T em verde e cinza formando uma seta',
  'hero.card.vitaFrasco': 'Frasco da marca Vita sobre fundo amarelo, com sombra de folhagem',
  'hero.card.thumbMourinho': 'Thumbnail do vídeo “The Special Mourinho”, do canal Formação Tática',
  'hero.card.lipedios': 'Logotipo do Lipedios+: letras brancas com brilho neon sobre fundo azul',
  'hero.card.vitaLogo': 'Logotipo da Vita, com duas folhas e o slogan “O natural é essencial”',
  'hero.card.ilustracaoAmarela': 'Ilustração em amarelo e preto de uma garota com flores no cabelo',
  'hero.card.vitaBisnaga': 'Mão segurando uma bisnaga de creme da Vita sobre tecido claro',

  'about.title': 'Sobre',
  'about.manifesto.1':
    'Aos 13 anos, troquei a TV da tarde por tutoriais de edição e design no YouTube.',
  'about.manifesto.2':
    'O sonho era ser youtuber. Virou outra coisa: aprender a dar forma a ideias.',
  'about.bio.lead':
    'Hoje sou designer e desenvolvedor. Crio identidades visuais, thumbnails e aberturas animadas para canais e marcas, e também construo os sites onde essas marcas vivem.',
  'about.bio.body':
    'Curso Direito (UNEB) e Marketing Digital (Estácio), faço pós-graduação em Engenharia de Software e falo inglês em nível avançado. Essa mistura me ajuda a entender o negócio por trás de cada projeto, e não apenas a estética.',
  'about.photoAlt':
    'Filipe Roberto, de óculos de armação redonda e regata preta, sentado ao ar livre diante de palmeiras, olhando para o lado.',
  'about.fact.location': 'Bahia, Brasil',
  'about.fact.languages': 'Português e Inglês (C1–C2)',
  'about.fact.remote': 'Disponível para trabalho remoto',

  'services.title': 'Serviços',
  'services.deliverables': 'Entregas',
  'services.hint': '← Arraste para ver mais →',
  'services.cta': 'Tem um projeto em mente?',

  'projects.title': 'Trabalhos',
  'projects.filter.all': 'Todos',
  'projects.count.one': '1 projeto',
  'projects.count.other': '{count} projetos',
  'projects.status.category': 'Mostrando {items} de {category}.',
  'projects.status.all': 'Mostrando todos os {items}.',

  'filter.label': 'Filtrar por categoria',

  'gallery.title': 'Galeria',
  'gallery.lead': 'Peças avulsas: posts, thumbnails, ilustrações e mockups.',
  'gallery.description':
    'Peças avulsas de Filipe Roberto: posts para redes sociais, thumbnails, ilustrações, mockups e branding.',
  'gallery.filter.all': 'Todas',
  'gallery.count.one': '1 peça',
  'gallery.count.other': '{count} peças',
  'gallery.status.category': 'Mostrando {items} de {category}.',
  'gallery.status.all': 'Mostrando todas as {items}.',
  'gallery.lightbox': 'Peças ampliadas',
  'gallery.fan.cta': 'Ver galeria completa',
  'gallery.fan.lightbox': 'Peças em destaque',
  'gallery.ai': 'Feito com IA',

  'case.back': 'Voltar aos trabalhos',
  'case.fact.client': 'Cliente',
  'case.fact.year': 'Ano',
  'case.fact.role': 'Papel',
  'case.fact.category': 'Categoria',
  'case.action.live': 'Ver ao vivo',
  'case.action.repo': 'Ver código',
  'case.action.video': 'Assistir',
  'case.next.label': 'Mais projetos',
  'case.next.title': 'Próximo projeto',
  'case.gallery.lightbox': 'Imagens ampliadas',
  'case.palette.copy': 'Copiar {hex}',
  'case.palette.copied': 'Copiado!',
  'case.palette.status': 'Copiado: {hex}',
  'case.palette.failed': 'Não foi possível copiar {hex}.',
  'case.video.watch': 'Assistir: {title}',

  'lightbox.close': 'Fechar',
  'lightbox.prev': 'Imagem anterior',
  'lightbox.next': 'Próxima imagem',
  'lightbox.status': 'Imagem {current} de {total}: {alt}',

  'contact.title.line1': 'Vamos',
  'contact.title.highlight': 'conversar',
  'contact.lead': 'Tem um projeto em mente? Escolha o canal que preferir.',
  'contact.email.or': 'ou escreva para',
  'contact.copy': 'Copiar',
  'contact.copy.label': 'Copiar o e-mail {email}',
  'contact.copy.done': 'Copiado!',
  'contact.copy.status': 'E-mail copiado: {email}',
  'contact.copy.failed': 'Não foi possível copiar o e-mail.',

  'gallery.category.social': 'Social media',
  'gallery.category.thumbnail': 'Thumbnails',
  'gallery.category.ilustracao': 'Ilustração',
  'gallery.category.mockup': 'Mockups',
  'gallery.category.branding': 'Branding',
} as const;

const en = {
  'site.description':
    'Portfolio of Filipe Roberto: visual identity, motion design, video editing and web development.',
  'site.shareAlt':
    'Filipe Roberto: “From sketch to code”. Visual identity, motion and websites, with three works on the side.',
  'site.jobTitle': 'Designer and web developer',
  'a11y.newTab': ' (opens in a new tab)',
  'a11y.skip': 'Skip to content',

  'notFound.title': 'Page not found',
  'notFound.text': 'The address may have changed or no longer exist.',
  'notFound.home': 'Back to home',
  'notFound.work': 'See my work',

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

  'hero.title.line1': 'From sketch',
  'hero.title.line2': 'to',
  'hero.title.highlight': 'code',
  'hero.tagline':
    'Visual identity, motion and websites for creators and brands that want to be remembered.',
  'hero.work': 'See my work',
  'hero.card.copaVerdeAzul':
    'Promotional post for the Copa Verde-Azul tournament, with the date, the time and a player celebrating',
  'hero.card.formacaoTatica':
    'Formação Tática logo: the letters F and T in green and gray forming an arrow',
  'hero.card.vitaFrasco': 'Vita bottle on a yellow background, with the shadow of leaves',
  'hero.card.thumbMourinho':
    'Thumbnail for the video “The Special Mourinho”, from the Formação Tática channel',
  'hero.card.lipedios': 'Lipedios+ logo: white letters with a neon glow on a blue background',
  'hero.card.vitaLogo':
    'Vita logo, with two leaves and the slogan “O natural é essencial” (the natural is essential)',
  'hero.card.ilustracaoAmarela': 'Yellow and black illustration of a girl with flowers in her hair',
  'hero.card.vitaBisnaga': 'Hand holding a tube of Vita cream over light fabric',

  'about.title': 'About',
  'about.manifesto.1': 'At 13, I swapped afternoon TV for editing and design tutorials on YouTube.',
  'about.manifesto.2':
    'The dream was to become a YouTuber. It turned into something else: learning to give shape to ideas.',
  'about.bio.lead':
    "Today I'm a designer and developer. I create visual identities, thumbnails and animated intros for channels and brands, and I also build the websites where those brands live.",
  'about.bio.body':
    "I study Law (UNEB) and Digital Marketing (Estácio), I'm taking a postgraduate course in Software Engineering and I speak English at an advanced level. This mix helps me understand the business behind each project, not just its looks.",
  'about.photoAlt':
    'Filipe Roberto, wearing round glasses and a black tank top, sitting outdoors in front of palm trees, looking to the side.',
  'about.fact.location': 'Bahia, Brazil',
  'about.fact.languages': 'Portuguese and English (C1–C2)',
  'about.fact.remote': 'Available for remote work',

  'services.title': 'Services',
  'services.deliverables': 'Deliverables',
  'services.hint': '← Drag to see more →',
  'services.cta': 'Have a project in mind?',

  'projects.title': 'Work',
  'projects.filter.all': 'All',
  'projects.count.one': '1 project',
  'projects.count.other': '{count} projects',
  'projects.status.category': 'Showing {items} in {category}.',
  'projects.status.all': 'Showing all {items}.',

  'filter.label': 'Filter by category',

  'gallery.title': 'Gallery',
  'gallery.lead': 'Standalone pieces: posts, thumbnails, illustrations and mockups.',
  'gallery.description':
    'Standalone pieces by Filipe Roberto: social media posts, thumbnails, illustrations, mockups and branding.',
  'gallery.filter.all': 'All',
  'gallery.count.one': '1 piece',
  'gallery.count.other': '{count} pieces',
  'gallery.status.category': 'Showing {items} in {category}.',
  'gallery.status.all': 'Showing all {items}.',
  'gallery.lightbox': 'Enlarged pieces',
  'gallery.fan.cta': 'See the full gallery',
  'gallery.fan.lightbox': 'Featured pieces',
  'gallery.ai': 'Made with AI',

  'case.back': 'Back to work',
  'case.fact.client': 'Client',
  'case.fact.year': 'Year',
  'case.fact.role': 'Role',
  'case.fact.category': 'Category',
  'case.action.live': 'View live',
  'case.action.repo': 'View code',
  'case.action.video': 'Watch',
  'case.next.label': 'More projects',
  'case.next.title': 'Next project',
  'case.gallery.lightbox': 'Enlarged images',
  'case.palette.copy': 'Copy {hex}',
  'case.palette.copied': 'Copied!',
  'case.palette.status': 'Copied: {hex}',
  'case.palette.failed': "Couldn't copy {hex}.",
  'case.video.watch': 'Watch: {title}',

  'lightbox.close': 'Close',
  'lightbox.prev': 'Previous image',
  'lightbox.next': 'Next image',
  'lightbox.status': 'Image {current} of {total}: {alt}',

  'contact.title.line1': "Let's",
  'contact.title.highlight': 'talk',
  'contact.lead': 'Have a project in mind? Pick the channel you prefer.',
  'contact.email.or': 'or write to',
  'contact.copy': 'Copy',
  'contact.copy.label': 'Copy the email address {email}',
  'contact.copy.done': 'Copied!',
  'contact.copy.status': 'Email address copied: {email}',
  'contact.copy.failed': "Couldn't copy the email address.",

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
