import { getCollection, type CollectionEntry } from 'astro:content';

export type GalleryItem = CollectionEntry<'gallery'>;
export type GalleryCategory = GalleryItem['data']['category'];

/** How each category is named on the site, in display order. */
export const galleryCategoryLabels: Record<GalleryCategory, string> = {
  social: 'Social media',
  thumbnail: 'Thumbnails',
  ilustracao: 'Ilustração',
  mockup: 'Mockups',
  branding: 'Branding',
};

/** Every gallery piece, sorted by `order` (lowest first). */
export async function getGalleryItems(): Promise<GalleryItem[]> {
  const items = await getCollection('gallery');
  return items.sort((a, b) => a.data.order - b.data.order);
}

/** The featured pieces (at most limit), for the fan on the home page. */
export async function getFeaturedGalleryItems(limit = 5): Promise<GalleryItem[]> {
  const items = await getGalleryItems();
  return items.filter((item) => item.data.featured).slice(0, limit);
}
