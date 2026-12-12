/*
 * Site lock — runs after `astro build` (see package.json "build").
 *
 * Adds a Vercel Edge Middleware to the build output that sits in front of EVERY route,
 * including the prerendered pages and static files, and asks for HTTP Basic auth.
 *
 *   SITE_PASSWORD  set in Vercel → the site asks for it (any username)
 *   not set        → the site is open (delete the variable to launch, then redeploy)
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const out = new URL('../.vercel/output/', import.meta.url);
const fn = new URL('functions/_site-lock.func/', out);

const handler = `export default function middleware(request) {
  const password = process.env.SITE_PASSWORD;
  const pass = () => new Response(null, { headers: { 'x-middleware-next': '1' } });
  if (!password) return pass();

  const header = request.headers.get('authorization') || '';
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6));
      if (decoded.slice(decoded.indexOf(':') + 1) === password) return pass();
    } catch {}
  }

  return new Response('Password required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="ODF Lab", charset="UTF-8"',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}
`;

await mkdir(fn, { recursive: true });
await writeFile(new URL('index.js', fn), handler);
await writeFile(new URL('.vc-config.json', fn), JSON.stringify({ runtime: 'edge', entrypoint: 'index.js', envVarsInUse: ['SITE_PASSWORD'] }, null, 2));

const configUrl = new URL('config.json', out);
const config = JSON.parse(await readFile(configUrl, 'utf8'));
config.routes = [{ src: '^/.*$', middlewarePath: '_site-lock', continue: true }, ...config.routes.filter((r) => r.middlewarePath !== '_site-lock')];
await writeFile(configUrl, JSON.stringify(config, null, '\t'));
console.log('[site-lock] middleware added in front of all routes');
