/*
 * Site lock — runs after `astro build` (see package.json "build").
 *
 * Adds a Vercel Edge Middleware to the build output that sits in front of EVERY route,
 * including the prerendered pages and static files, and shows the holding screen
 * (Telegram button + password field) from scripts/site-gate.js.
 *
 *   SITE_PASSWORD  set in Vercel → visitors see the holding screen until they enter it
 *   not set        → the site is open (delete the variable to launch, then redeploy)
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const out = new URL('../.vercel/output/', import.meta.url);
const fn = new URL('functions/_site-lock.func/', out);

// the middleware itself lives in scripts/site-gate.js (so it can be read and tested as a normal module)
const handler = await readFile(new URL('./site-gate.js', import.meta.url), 'utf8');

await mkdir(fn, { recursive: true });
await writeFile(new URL('index.js', fn), handler);
await writeFile(new URL('.vc-config.json', fn), JSON.stringify({ runtime: 'edge', entrypoint: 'index.js', envVarsInUse: ['SITE_PASSWORD'] }, null, 2));

const configUrl = new URL('config.json', out);
const config = JSON.parse(await readFile(configUrl, 'utf8'));
config.routes = [{ src: '^/.*$', middlewarePath: '_site-lock', continue: true }, ...config.routes.filter((r) => r.middlewarePath !== '_site-lock')];
await writeFile(configUrl, JSON.stringify(config, null, '\t'));
console.log('[site-lock] middleware added in front of all routes');
