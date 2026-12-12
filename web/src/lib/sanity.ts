import { createClient, type SanityClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import * as seed from '../data/content';

/* eslint-disable @typescript-eslint/no-explicit-any */
const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? '07yapcxw';
const dataset = import.meta.env.PUBLIC_SANITY_DATASET ?? 'production';

export const sanity: SanityClient = createClient({
  projectId,
  dataset,
  apiVersion: '2026-12-01',
  useCdn: false, // build-time fetch: always fresh
  token: import.meta.env.SANITY_API_READ_TOKEN, // only needed for a private dataset
});

const builder = createImageUrlBuilder(sanity);

/** Sanity image → CDN url (auto format, width-limited). Accepts plain string paths for seed data. */
export function imageUrl(source: unknown, width = 1600): string {
  if (!source) return '';
  if (typeof source === 'string') return source;
  return builder.image(source as never).width(width).auto('format').quality(80).url();
}

/** Fetch with a fallback: an empty dataset or a network error returns the seed. */
const cache = new Map<string, Promise<unknown>>();

async function safeFetch<T>(query: string, fallback: T): Promise<T> {
  if (import.meta.env.SANITY_OFFLINE) return fallback;
  try {
    if (!cache.has(query)) cache.set(query, sanity.fetch<T>(query));
    const data = (await cache.get(query)) as T;
    if (Array.isArray(data) ? data.length === 0 : !data) return fallback;
    return data;
  } catch (error) {
    console.warn('[sanity] using seed content:', (error as Error).message);
    return fallback;
  }
}

/* ---------- Queries ---------- */

export async function getCategories(): Promise<seed.Category[]> {
  const rows = await safeFetch<(Omit<seed.Category, 'image'> & { image: unknown })[] | null>(
    `*[_type == "category"] | order(order asc) {
      "slug": slug.current, title, "count": count(*[_type == "product" && references(^._id)]), image
    }`,
    null,
  );
  return rows ? rows.map((r) => ({ ...r, image: imageUrl(r.image, 900) })) : seed.categories;
}

export async function getFeaturedCollection(): Promise<seed.Collection> {
  const row = await safeFetch<any>(
    `*[_type == "collection" && featured == true] | order(order asc)[0] {
      "slug": slug.current, title, text, image,
      "products": products[]->{ "slug": slug.current, title, meta, "image": images[0] }
    }`,
    null,
  );
  if (!row) return seed.collections[0];
  return {
    ...row,
    image: imageUrl(row.image, 1000),
    products: (row.products ?? []).map((p: any) => ({ ...p, image: imageUrl(p.image, 600) })),
  };
}

export async function getCases(limit = 5): Promise<seed.CaseItem[]> {
  const rows = await safeFetch<any[] | null>(
    `*[_type == "caseStudy"] | order(year desc)[0...${limit}] {
      "slug": slug.current, client, project, category, year, "image": cover
    }`,
    null,
  );
  return rows ? rows.map((r) => ({ ...r, image: imageUrl(r.image, 800) })) : seed.cases;
}

export async function getReviews(): Promise<seed.Review[]> {
  const rows = await safeFetch<any[] | null>(
    `*[_type == "review"] | order(order asc) {
      quote, name, role, company, "image": photo, "caseSlug": case->slug.current
    }`,
    null,
  );
  return rows ? rows.map((r) => ({ ...r, image: imageUrl(r.image, 1200) })) : seed.reviews;
}

export async function getFaq(): Promise<seed.Faq[]> {
  const rows = await safeFetch<seed.Faq[] | null>(
    `*[_type == "faq" && showOnHome == true] | order(order asc) { question, answer }`,
    null,
  );
  return rows ?? seed.faq;
}

export async function getClients(): Promise<{ name: string; logo?: string }[]> {
  const rows = await safeFetch<any[] | null>(`*[_type == "client"] | order(order asc) { name, logo }`, null);
  return rows ? rows.map((r) => ({ name: r.name, logo: r.logo ? imageUrl(r.logo, 400) : undefined })) : [];
}

/* ---------- Catalog / content collections ---------- */
import * as catalog from '../data/catalog';

export async function getProducts(): Promise<catalog.CatalogProduct[]> {
  const rows = await safeFetch<any[] | null>(
    `*[_type == "product"] | order(order asc) {
      "slug": slug.current, "category": category->slug.current, types, title, meta, weight,
      "image": images[0], "gallery": images[1...4]
    }`,
    null,
  );
  if (!rows) return catalog.allProducts;
  return rows.map((r) => ({
    ...r,
    group: catalog.categoryGroup[r.category] ?? 'apparel',
    image: imageUrl(r.image, 900),
    gallery: (r.gallery ?? []).map((g: unknown) => imageUrl(g, 1600)),
  }));
}

export async function getCollections(): Promise<catalog.CatalogCollection[]> {
  const rows = await safeFetch<any[] | null>(
    `*[_type == "collection"] | order(order asc) {
      "slug": slug.current, title, text, image, hero, "count": count(products), "products": products[]->slug.current
    }`,
    null,
  );
  if (!rows) return catalog.allCollections;
  return rows.map((r) => ({ ...r, image: imageUrl(r.image, 1000), hero: r.hero ? imageUrl(r.hero, 2400) : undefined }));
}

export async function getAllCases(): Promise<seed.CaseItem[]> {
  const rows = await safeFetch<any[] | null>(
    `*[_type == "caseStudy"] | order(year desc) {
      "slug": slug.current, client, project, category, tags, year, summary, "image": cover
    }`,
    null,
  );
  return rows ? rows.map((r) => ({ ...r, tags: r.tags ?? [], image: imageUrl(r.image, 1600) })) : seed.cases;
}

export async function getPosts(): Promise<catalog.Post[]> {
  const rows = await safeFetch<any[] | null>(
    `*[_type == "post"] | order(publishedAt desc) {
      "slug": slug.current, tag, minutes, "date": publishedAt, title, excerpt, featured, "image": cover
    }`,
    null,
  );
  return rows ? rows.map((r) => ({ ...r, image: imageUrl(r.image, 1600) })) : catalog.posts;
}
