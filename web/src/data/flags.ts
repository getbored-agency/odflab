/*
 * Site switches.
 *
 * CATALOG_OPEN — catalog, categories, products and collections. While false (no product photos yet):
 * their links leave the header, footer and home page, and their URLs redirect to the home page.
 * Set it back to true to bring everything back.
 */
export const CATALOG_OPEN = false;

const CATALOG_PATHS = ['/catalog', '/product', '/collections'];

/** true for a link that points into the (closed) catalog */
export const isCatalogPath = (href: string) => !CATALOG_OPEN && CATALOG_PATHS.some((p) => href === p || href.startsWith(`${p}/`));
