export const locales = ['en', 'uk', 'ru'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, string> = {
  en: 'EN',
  uk: 'UA',
  ru: 'RU',
};

export function getLocale(url: URL): Locale {
  const first = url.pathname.split('/').filter(Boolean)[0];
  return (locales as readonly string[]).includes(first) ? (first as Locale) : defaultLocale;
}

/** Build a path for a locale: `/catalog` → `/en/catalog` (default locale has no prefix). */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

/** Same page in another locale. */
export function switchLocalePath(url: URL, target: Locale): string {
  const parts = url.pathname.split('/').filter(Boolean);
  if ((locales as readonly string[]).includes(parts[0])) parts.shift();
  return localePath(target, `/${parts.join('/')}`);
}
