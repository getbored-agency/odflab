// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? 'https://odflab.vercel.app',
  output: 'static',
  adapter: vercel({ webAnalytics: { enabled: true } }),
  i18n: {
    locales: ['en', 'uk', 'ru'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  prefetch: { prefetchAll: true },
});
