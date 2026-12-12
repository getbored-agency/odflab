import { locales, defaultLocale } from './i18n';

/** getStaticPaths for `[...lang]` routes: `/` for the default locale, `/uk/`, `/ru/` for the rest. */
export function langPaths() {
  return locales.map((l) => ({ params: { lang: l === defaultLocale ? undefined : l } }));
}
