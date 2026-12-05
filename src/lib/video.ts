/*
 * Turns a video's share link into its embed URL, at build time.
 * Supported: YouTube (embedded from youtube-nocookie.com, which sets no cookies until the
 * video plays) and Google Drive files.
 */

export interface VideoSource {
  provider: 'youtube' | 'drive';
  /** The player, for the iframe. */
  embedUrl: string;
  /** The original page, for the link shown without JavaScript. */
  pageUrl: string;
}

const YOUTUBE_HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be']);

export function parseVideoUrl(url: string): VideoSource {
  const parsed = new URL(url);

  if (YOUTUBE_HOSTS.has(parsed.hostname)) {
    // youtu.be/ID, youtube.com/watch?v=ID, youtube.com/embed/ID, youtube.com/shorts/ID
    const id =
      parsed.hostname === 'youtu.be'
        ? parsed.pathname.slice(1)
        : (parsed.searchParams.get('v') ??
          /^\/(?:embed|shorts|live)\/([^/?]+)/.exec(parsed.pathname)?.[1]);
    if (id && /^[\w-]{11}$/.test(id)) {
      return {
        provider: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`,
        pageUrl: `https://www.youtube.com/watch?v=${id}`,
      };
    }
  }

  if (parsed.hostname === 'drive.google.com') {
    // drive.google.com/file/d/ID/view (or /preview, /edit…): the player lives at /preview.
    const id = /^\/file\/d\/([\w-]+)/.exec(parsed.pathname)?.[1];
    if (id) {
      return {
        provider: 'drive',
        embedUrl: `https://drive.google.com/file/d/${id}/preview`,
        pageUrl: `https://drive.google.com/file/d/${id}/view`,
      };
    }
  }

  throw new Error(`Unsupported video URL: "${url}". Use a YouTube or Google Drive file link.`);
}
