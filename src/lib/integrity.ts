import { getCollection, type CollectionEntry } from 'astro:content';
import { links, prices } from './site';

export type Niche = CollectionEntry<'niches'>;
export type Product = CollectionEntry<'products'>;
export type Brand = CollectionEntry<'brands'>;
export type Material = CollectionEntry<'materials'>;

const linkIds = new Set(links.map((l) => l.id));

/**
 * Loads every collection once and refuses to continue if the data is internally
 * inconsistent. Called from each dynamic route's getStaticPaths, so a violation
 * fails `astro build` instead of shipping a page that quietly contradicts itself.
 *
 * This is the enforcement for rules that a per-file schema cannot see:
 *  - a product's score keys must be exactly its niche's axes
 *  - every referenced id (brand, niche, price, link, product) must exist
 *  - ranks must be unique inside a niche
 */
let cache: {
  niches: Niche[];
  products: Product[];
  brands: Brand[];
  materials: Material[];
} | null = null;

export async function loadSite() {
  if (cache) return cache;

  const [niches, products, brands, materials] = await Promise.all([
    getCollection('niches'),
    getCollection('products'),
    getCollection('brands'),
    getCollection('materials'),
  ]);

  const problems: string[] = [];
  const nicheById = new Map(niches.map((n) => [n.id, n]));
  const brandById = new Map(brands.map((b) => [b.id, b]));
  const productById = new Map(products.map((p) => [p.id, p]));

  for (const n of niches) {
    if (n.data.axes.length < 3 || n.data.axes.length > 5) {
      problems.push(`niche ${n.id}: needs three to five axes`);
    }
    if (new Set(n.data.axes).size !== n.data.axes.length) {
      problems.push(`niche ${n.id}: duplicate axis`);
    }
    for (const ref of [n.data.verdict.best, n.data.verdict.cheaper]) {
      if (!ref) continue;
      const p = productById.get(ref);
      if (!p) problems.push(`niche ${n.id}: verdict references missing product "${ref}"`);
      else if (p.data.niche !== n.id) {
        problems.push(`niche ${n.id}: verdict product "${ref}" belongs to niche "${p.data.niche}"`);
      }
    }
  }

  for (const p of products) {
    const niche = nicheById.get(p.data.niche);
    if (!niche) {
      problems.push(`product ${p.id}: unknown niche "${p.data.niche}"`);
    } else {
      const want = [...niche.data.axes].sort().join(',');
      const got = Object.keys(p.data.scores).sort().join(',');
      if (want !== got) {
        problems.push(
          `product ${p.id}: scores (${got}) must match niche ${niche.id} axes (${want})`
        );
      }
    }

    if (!brandById.has(p.data.brand)) {
      problems.push(`product ${p.id}: unknown brand "${p.data.brand}"`);
    }
    if (!prices[p.data.priceId]) {
      problems.push(`product ${p.id}: priceId "${p.data.priceId}" not in prices.json`);
    }
    for (const linkId of p.data.sourceIds) {
      if (!linkIds.has(linkId)) problems.push(`product ${p.id}: unknown sourceId "${linkId}"`);
    }
    for (const linkId of p.data.affiliateLinkIds) {
      if (!linkIds.has(linkId)) {
        problems.push(`product ${p.id}: unknown affiliateLinkId "${linkId}"`);
      } else if (!links.find((l) => l.id === linkId)!.affiliate) {
        problems.push(`product ${p.id}: "${linkId}" is not marked affiliate in links.json`);
      }
    }
    if (p.data.warrantyLinkId && !linkIds.has(p.data.warrantyLinkId)) {
      problems.push(`product ${p.id}: unknown warrantyLinkId "${p.data.warrantyLinkId}"`);
    }
  }

  for (const n of niches) {
    const rankeds = products.filter((p) => p.data.niche === n.id && p.data.rankStatus === 'ranked');
    const ranks = rankeds.map((p) => p.data.rank);
    if (new Set(ranks).size !== ranks.length) {
      problems.push(`niche ${n.id}: duplicate rank numbers`);
    }
  }

  // An axis earns its place only if it can separate the products in its niche.
  // A row that reads n/a for every product, or the same number for every
  // product, is a column of noise rather than a comparison. Dead axes fail the
  // build; flat ones are reported on every build so the scoring gets another
  // look instead of the axis quietly doing nothing.
  const flatAxes: string[] = [];
  for (const n of niches) {
    const rankeds = products.filter((p) => p.data.niche === n.id && p.data.rankStatus === 'ranked');
    if (rankeds.length < 2) continue;
    for (const axis of n.data.axes) {
      const values = rankeds.map((p) => p.data.scores[axis]?.score);
      if (values.every((v) => v === 'n/a')) {
        problems.push(
          `niche ${n.id}: axis "${axis}" is n/a for every ranked product — rotate it out for one the evidence can separate`
        );
      } else if (new Set(values).size === 1) {
        const reason = n.data.flatAxesAcknowledged?.[axis];
        if (reason && reason.trim().length >= 20) continue; // recorded finding, not an oversight
        flatAxes.push(
          `niche ${n.id.padEnd(28)} ${axis.padEnd(20)} all ${values[0]} across ${rankeds.length} products`
        );
      }
    }
  }

  for (const b of brands) {
    if (b.data.warrantyLinkId && !linkIds.has(b.data.warrantyLinkId)) {
      problems.push(`brand ${b.id}: unknown warrantyLinkId "${b.data.warrantyLinkId}"`);
    }
    if (b.data.conflict) {
      for (const id of [b.data.conflict.sourceIdA, b.data.conflict.sourceIdB]) {
        if (!linkIds.has(id)) problems.push(`brand ${b.id}: conflict source "${id}" missing`);
      }
    }
  }

  for (const m of materials) {
    for (const ref of m.data.usedIn) {
      if (!productById.has(ref)) problems.push(`material ${m.id}: unknown product "${ref}"`);
    }
  }

  if (problems.length) {
    throw new Error(
      `Content integrity check failed (${problems.length}):\n  - ` + problems.join('\n  - ')
    );
  }

  // Not fatal, but worth seeing on every build: these axes are not separating
  // anything, so the order below rests on the other ones.
  if (flatAxes.length) {
    console.warn(
      `\n${flatAxes.length} axis row(s) score identically for every product in their niche:\n  ` +
        flatAxes.join('\n  ') +
        '\n  Either re-score from evidence, or rotate the axis out for one that discriminates.\n'
    );
  }

  cache = { niches, products, brands, materials };
  return cache;
}

export function productsInNiche(all: Product[], nicheId: string): Product[] {
  return all
    .filter((p) => p.data.niche === nicheId)
    .sort((a, b) => {
      const ar = a.data.rankStatus === 'ranked' ? a.data.rank! : 99;
      const br = b.data.rankStatus === 'ranked' ? b.data.rank! : 99;
      if (ar !== br) return ar - br;
      return a.data.model.localeCompare(b.data.model);
    });
}
