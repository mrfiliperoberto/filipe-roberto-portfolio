import { getImage } from 'astro:assets';
import portrait from '../assets/images/about/filipe-roberto.jpg';
import { contactEmail, profileUrls } from '../data/contact';
import { defaultLocale, localeInfo, type Locale } from '../i18n/config';
import { localizePath } from '../i18n/routes';
import { useTranslations } from '../i18n/ui';
import type { Project } from './projects';

/*
 * Structured data (schema.org, as JSON-LD): tells search engines in a standard form who
 * the site is about and what each project is. Rendered by BaseLayout's `structuredData`.
 * The person has one id on every page, so all of them describe the same Filipe Roberto.
 */

type Schema = Record<string, unknown>;

const absolute = (path: string): string => new URL(path, import.meta.env.SITE).href;
const homeUrl = absolute(localizePath(defaultLocale, 'home'));
const personId = `${homeUrl}#person`;
const websiteId = `${homeUrl}#website`;

async function person(locale: Locale): Promise<Schema> {
  const t = useTranslations(locale);
  const photo = await getImage({ src: portrait, width: 600, format: 'jpg', layout: 'none' });
  return {
    '@type': 'Person',
    '@id': personId,
    name: 'Filipe Roberto',
    url: absolute(localizePath(locale, 'home')),
    image: absolute(photo.src),
    jobTitle: t('site.jobTitle'),
    description: t('hero.tagline'),
    email: `mailto:${contactEmail}`,
    address: { '@type': 'PostalAddress', addressRegion: 'BA', addressCountry: 'BR' },
    knowsLanguage: ['pt-BR', 'en'],
    sameAs: profileUrls,
  };
}

/** Home page: the site and the person it belongs to. */
export async function homeStructuredData(locale: Locale): Promise<Schema> {
  const t = useTranslations(locale);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'Filipe Roberto',
        url: homeUrl,
        description: t('site.description'),
        inLanguage: ['pt-BR', 'en'],
        publisher: { '@id': personId },
      },
      await person(locale),
    ],
  };
}

/** Case study page: the project as a creative work by the person. */
export function projectStructuredData(
  project: Project,
  locale: Locale,
  imageUrl: string | undefined,
): Schema {
  const { title, summary, year, tags } = project.data;
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: title,
    description: summary,
    url: absolute(localizePath(locale, 'projects', `${project.id}/`)),
    inLanguage: localeInfo[locale].htmlLang,
    dateCreated: String(year),
    keywords: tags.join(', '),
    ...(imageUrl && { image: imageUrl }),
    creator: { '@type': 'Person', '@id': personId, name: 'Filipe Roberto', url: homeUrl },
    isPartOf: { '@id': websiteId },
  };
}
