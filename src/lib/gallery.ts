import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, type Locale } from '../i18n/config';
import { useTranslations } from '../i18n/ui';

export type GalleryItem = CollectionEntry<'gallery'>;
export type GalleryCategory = GalleryItem['data']['category'];

/** The categories, in display order. */
export const galleryCategories: readonly GalleryCategory[] = [
  'social',
  'thumbnail',
  'ilustracao',
  'mockup',
  'branding',
];

/** How each category is named on the site, in the given language. */
export function getGalleryCategoryLabels(locale: Locale): Record<GalleryCategory, string> {
  const t = useTranslations(locale);
  return {
    social: t('gallery.category.social'),
    thumbnail: t('gallery.category.thumbnail'),
    ilustracao: t('gallery.category.ilustracao'),
    mockup: t('gallery.category.mockup'),
    branding: t('gallery.category.branding'),
  };
}

/** Every gallery piece, sorted by `order` (lowest first), with its texts in the given language. */
export async function getGalleryItems(locale: Locale = defaultLocale): Promise<GalleryItem[]> {
  const items = await getCollection('gallery');
  return items
    .sort((a, b) => a.data.order - b.data.order)
    .map((item) => (locale === 'en' ? { ...item, data: { ...item.data, ...item.data.en } } : item));
}

/** The featured pieces (at most limit), for the fan on the home page. */
export async function getFeaturedGalleryItems(
  limit = 5,
  locale: Locale = defaultLocale,
): Promise<GalleryItem[]> {
  const items = await getGalleryItems(locale);
  return items.filter((item) => item.data.featured).slice(0, limit);
}
