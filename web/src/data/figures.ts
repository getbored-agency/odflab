/*
 * Blueprint illustrations drawn on the page as SVG (public/figures/{name}.svg).
 * Each file holds three symbols — #body (white silhouette), #tint (shaded areas), #lines —
 * traced from the Figma artwork (upscaled 4× first, so the lines come out crisp). Value = viewBox [width, height].
 */
export const figures: Record<string, [number, number]> = {
  'eq-press': [3056, 3584],
  'eq-embro': [2436, 3568],
  'eq-sewing': [2688, 3580],
  'eq-heat': [2688, 3572],
  'eq-dtf': [2684, 3576],
  'eq-fabric': [3148, 3436],
  'eq-labels': [2168, 3584],
  'eq-box': [2464, 3596],
  'fig-flat': [3360, 3600],
};

/** 'eq-press' (or a path ending in it) → the figure name, when a vector figure exists */
export function figureFor(src: string): string | undefined {
  const name = src.split('/').pop()?.replace(/\.[a-z0-9]+$/i, '') ?? '';
  return name in figures ? name : undefined;
}
