/*
 * Catalog lock — runs after `astro build` (see package.json "build").
 *
 * While CATALOG_OPEN is false in src/data/flags.ts the catalog, product and collection pages are
 * not built, and their URLs (in every language) answer with a 302 to that language's home page.
 * This is a Vercel route in the build output: Astro's own redirects cannot send a dynamic path
 * (/product/[slug]) to a static one.
 */
import { readFile, writeFile } from 'node:fs/promises';

const flags = await readFile(new URL('../src/data/flags.ts', import.meta.url), 'utf8');
const open = /CATALOG_OPEN\s*=\s*true/.test(flags);

const configUrl = new URL('../.vercel/output/config.json', import.meta.url);
const config = JSON.parse(await readFile(configUrl, 'utf8'));
const routes = config.routes.filter((r) => !r.catalogLock);

if (!open) {
  routes.unshift({
    src: '^/((?:uk|ru)/)?(?:catalog|collections|product)(?:/.*)?$',
    status: 302,
    headers: { Location: '/$1' },
    catalogLock: true,
  });
}
// Vercel rejects unknown keys: keep the marker out of the written file
config.routes = routes.map(({ catalogLock, ...r }) => r);
await writeFile(configUrl, JSON.stringify(config, null, '\t'));
console.log(open ? '[catalog-lock] catalog open' : '[catalog-lock] catalog closed: its URLs redirect home');
