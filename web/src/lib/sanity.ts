import { createClient, type SanityClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import * as seed from '../data/content';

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
async function safeFetch<T>(query: string, fallback: T): Promise<T> {
  try {
    const data = await sanity.fetch<T>(query);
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
