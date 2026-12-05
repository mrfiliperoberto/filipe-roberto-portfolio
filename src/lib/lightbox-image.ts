import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/*
 * The large file a lightbox shows for an image (build time): WebP (SVG stays SVG), no wider
 * than the original and at most 2000px wide. Its src and size go on the link that opens it
 * (data-large-src, data-large-width, data-large-height; see src/lib/lightbox.ts).
 */
export async function getLightboxImage(src: ImageMetadata) {
  const large = await getImage({
    src,
    width: Math.min(src.width, 2000),
    format: src.format === 'svg' ? 'svg' : 'webp',
  });
  return {
    src: large.src,
    width: Number(large.attributes.width),
    height: Number(large.attributes.height),
  };
}
