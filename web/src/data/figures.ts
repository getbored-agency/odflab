/*
 * Blueprint illustrations drawn on the page as SVG (public/figures/{name}.svg).
 * Each file holds three symbols — #body (white silhouette), #tint (shaded areas), #lines —
 * traced from the Figma artwork. Value = viewBox [width, height].
 */
export const figures: Record<string, [number, number]> = {
  'eq-press': [1528, 1792],
  'eq-embro': [1218, 1784],
  'eq-sewing': [1344, 1790],
  'eq-heat': [1344, 1786],
  'eq-dtf': [1342, 1788],
  'eq-fabric': [1574, 1718],
  'eq-labels': [1084, 1792],
  'eq-box': [1232, 1798],
  'fig-flat': [1680, 1800],
};

/* the same drawings used under other file names */
const aliases: Record<string, string> = { 'fig-press': 'eq-press', 'fig-sewing': 'eq-sewing', 'fig-box': 'eq-box' };

/** '/images/eq-press.webp' → 'eq-press' when a vector figure exists for that image */
export function figureFor(src: string): string | undefined {
  const base = src.split('/').pop()?.replace(/\.[a-z0-9]+$/i, '') ?? '';
  const name = aliases[base] ?? base;
  return name in figures ? name : undefined;
}
