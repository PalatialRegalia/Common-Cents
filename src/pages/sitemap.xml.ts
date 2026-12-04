import type { APIRoute } from 'astro';
import { loadSite } from '../lib/integrity';
import { isoDate } from '../lib/site';

// Generated from the same collections the pages are built from, so a niche or
// product cannot exist without appearing here. No integration, no dependency:
// this is a static endpoint, like every other page.
const INDEX_PAGES = [
  '/',
  '/niches/',
  '/products/',
  '/brands/',
  '/materials/',
  '/fallen-idols/',
  '/methodology/',
  '/disclosure/',
  '/about/',
  '/privacy/',
  '/updates/',
];

export const GET: APIRoute = async ({ site }) => {
  const { niches, products, brands, materials } = await loadSite();
  const base = site ?? new URL('https://commoncents.example');
  // GitHub Pages serves a project site from a subdirectory, so every loc needs
  // the same base the pages were built with. At the root this is ''.
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

  const entries: Array<{ loc: string; lastmod?: string }> = INDEX_PAGES.map((path) => ({
    loc: new URL(`${basePath}${path}`, base).href,
  }));

  const add = (path: string, lastmod?: Date | string) =>
    entries.push({
      loc: new URL(`${basePath}${path}`, base).href,
      lastmod: lastmod ? isoDate(lastmod) : undefined,
    });

  for (const n of niches) add(`/niches/${n.id}/`, n.data.lastReviewed);
  for (const p of products) add(`/products/${p.id}/`, p.data.lastReviewed);
  for (const b of brands) add(`/brands/${b.id}/`, b.data.warrantyChecked);
  for (const m of materials) add(`/materials/${m.id}/`, m.data.lastReviewed);

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(({ loc, lastmod }) =>
      lastmod ? `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>` : `  <url><loc>${loc}</loc></url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
