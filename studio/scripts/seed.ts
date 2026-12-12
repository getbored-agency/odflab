/*
 * Seeds Sanity with the starter content from the Figma layouts.
 * Run from /studio:  npm run seed   (uses your `sanity login` session)
 * Safe to re-run: documents have fixed ids and are replaced.
 */
import { getCliClient } from 'sanity/cli';
import { createReadStream, existsSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import * as seed from '../../web/src/data/content';
import * as catalog from '../../web/src/data/catalog';

const client = getCliClient({ apiVersion: '2026-12-01' });
const imagesDir = resolve(process.cwd(), '../web/public');
const uploaded = new Map<string, string>();

async function image(path: string) {
  const file = resolve(imagesDir, `.${path}`);
  if (!existsSync(file)) throw new Error(`missing image ${file}`);
  if (!uploaded.has(file)) {
    const asset = await client.assets.upload('image', createReadStream(file), { filename: basename(file) });
    uploaded.set(file, asset._id);
    console.log('  ↑', basename(file));
  }
  return { _type: 'image', asset: { _type: 'reference', _ref: uploaded.get(file)! } };
}

const ls = (v: { en: string; uk: string; ru: string }) => ({ _type: 'localeString', ...v });
const lt = (v: { en: string; uk: string; ru: string }) => ({ _type: 'localeText', ...v });
const slug = (current: string) => ({ _type: 'slug', current });
const ref = (id: string) => ({ _type: 'reference', _ref: id });
const key = (i: number) => `k${i}`;

async function run() {
  const tx = client.transaction();

  tx.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    telegram: seed.site.telegram,
    whatsapp: seed.site.whatsapp,
    email: seed.site.email,
    address: ls(seed.site.address),
    seoDescription: lt(seed.home.meta.description),
  });

  for (const [i, c] of seed.categories.entries()) {
    tx.createOrReplace({
      _id: `category-${c.slug}`,
      _type: 'category',
      title: ls(c.title),
      slug: slug(c.slug),
      image: await image(c.image),
      order: i + 1,
    });
  }

  for (const [i, p] of catalog.allProducts.entries()) {
    tx.createOrReplace({
      _id: `product-${p.slug}`,
      _type: 'product',
      title: ls(p.title),
      slug: slug(p.slug),
      meta: ls(p.meta),
      types: p.types ?? [],
      weight: p.weight,
      order: i + 1,
      category: ref(`category-${p.category}`),
      images: [{ ...(await image(p.image)), _key: key(0) }],
    });
  }

  for (const [i, col] of catalog.allCollections.entries()) {
    tx.createOrReplace({
      _id: `collection-${col.slug}`,
      _type: 'collection',
      title: ls(col.title),
      slug: slug(col.slug),
      text: lt(col.text),
      image: await image(col.image),
      ...(col.hero ? { hero: await image(col.hero) } : {}),
      products: col.products.map((p, j) => ({ ...ref(`product-${p}`), _key: key(j) })),
      featured: i === 0,
      order: i + 1,
    });
  }

  for (const p of catalog.posts) {
    tx.createOrReplace({
      _id: `post-${p.slug}`,
      _type: 'post',
      title: ls(p.title),
      slug: slug(p.slug),
      publishedAt: p.date,
      tag: p.tag,
      minutes: p.minutes,
      excerpt: lt(p.excerpt),
      cover: await image(p.image),
      featured: !!p.featured,
    });
  }

  for (const [i, s] of seed.services.entries()) {
    tx.createOrReplace({
      _id: `service-${s.slug}`,
      _type: 'service',
      title: ls(s.title),
      slug: slug(s.slug),
      text: lt(s.text),
      includes: { _type: 'localeStringList', ...s.includes },
      figure: await image(s.image),
      figTitle: s.figTitle,
      order: i + 1,
    });
  }

  for (const c of seed.cases) {
    tx.createOrReplace({
      _id: `case-${c.slug}`,
      _type: 'caseStudy',
      client: c.client,
      project: ls(c.project),
      slug: slug(c.slug),
      category: ls(c.category),
      tags: c.tags,
      summary: c.summary ? lt(c.summary) : undefined,
      year: c.year,
      cover: await image(c.image),
    });
  }

  for (const [i, r] of seed.reviews.entries()) {
    tx.createOrReplace({
      _id: `review-${i + 1}`,
      _type: 'review',
      quote: lt(r.quote),
      name: r.name,
      role: ls(r.role),
      company: r.company,
      photo: await image(r.image),
      ...(r.caseSlug ? { case: ref(`case-${r.caseSlug}`) } : {}),
      order: i + 1,
    });
  }

  for (const [i, f] of seed.faq.entries()) {
    tx.createOrReplace({
      _id: `faq-${i + 1}`,
      _type: 'faq',
      question: ls(f.question),
      answer: lt(f.answer),
      showOnHome: true,
      order: i + 1,
    });
  }

  const res = await tx.commit();
  console.log(`✓ seeded ${res.results.length} documents`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
