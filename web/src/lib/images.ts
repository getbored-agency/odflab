/*
 * Small versions of photos for places where a big file would only cost decode and paint time
 * (the cursor-following preview in the cases table).
 *   local files  → public/images/thumbs/{name} when it exists (660×444, made with sharp)
 *   Sanity CDN   → the same crop through the image API
 */
import { existsSync } from 'node:fs';

export function thumb(src: string): string {
  if (src.startsWith('/images/')) {
    const small = src.replace('/images/', '/images/thumbs/');
    return existsSync(new URL(`../../public${small}`, import.meta.url)) ? small : src;
  }
  if (src.includes('cdn.sanity.io')) return `${src}${src.includes('?') ? '&' : '?'}w=660&h=444&fit=crop&auto=format`;
  return src;
}
