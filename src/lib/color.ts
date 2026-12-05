/*
 * Color helpers, run at build time.
 * Contrast follows WCAG 2.x: relative luminance of sRGB colors, ratio (L1 + 0.05) / (L2 + 0.05).
 */

/** The two text colors a project's accent can carry: the values of --color-ink and --color-white. */
const TEXT_COLORS = { ink: '#111111', white: '#ffffff' } as const;

export type TextColor = keyof typeof TEXT_COLORS;

/** Relative luminance of a six-digit hex color (#rrggbb), from 0 (black) to 1 (white). */
export function luminance(hex: string): number {
  const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!match) throw new Error(`Expected a six-digit hex color, got "${hex}"`);
  const [r, g, b] = match.slice(1).map((pair) => {
    const channel = parseInt(pair, 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two colors, from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (lighter + 0.05) / (darker + 0.05);
}

/** Ink or white, whichever reads better on the given background. */
export function textColorOn(background: string): TextColor {
  return contrastRatio(background, TEXT_COLORS.ink) >= contrastRatio(background, TEXT_COLORS.white)
    ? 'ink'
    : 'white';
}
