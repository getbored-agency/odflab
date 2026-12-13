/*
 * Blueprint illustrations, inlined as SVG by components/global/Figure.astro (src/figures/{name}.svg).
 * Drawn from simple isometric solids by scripts/figures.mjs (`node scripts/figures.mjs src/figures`):
 * every shape is a flat tone (classes t0–t4) with a 1px line, in the makingsoftware.com manner.
 * Value = viewBox [width, height].
 */
export const figures: Record<string, [number, number]> = {
  'eq-press': [507, 363],
  'eq-embro': [360, 464],
  'eq-sewing': [368, 390],
  'eq-heat': [412, 452],
  'eq-dtf': [514, 398],
  'eq-fabric': [536, 449],
  'eq-labels': [371, 262],
  'eq-box': [398, 474],
  'fig-flat': [600, 620],
};

/** 'eq-press' (or a path ending in it) → the figure name, when a vector figure exists */
export function figureFor(src: string): string | undefined {
  const name = src.split('/').pop()?.replace(/\.[a-z0-9]+$/i, '') ?? '';
  return name in figures ? name : undefined;
}
