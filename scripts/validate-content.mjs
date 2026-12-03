#!/usr/bin/env node
// Content guard. Runs before every build.
//
//   node scripts/validate-content.mjs            # check, warn on stale prices
//   node scripts/validate-content.mjs --strict   # fail on stale prices (used by npm run build)
//   node scripts/validate-content.mjs --links    # cross-reference ids between frontmatter and data
//
// It deliberately does NOT parse YAML. Astro's schema and the routes' getStaticPaths()
// enforce per-file shape and cross-collection rules. This script covers the rules that
// live across files, plus text hygiene:
//   1. an outbound URL must never appear in a Markdown content file
//   2. an affiliate tag must never appear outside src/data/links.json
//   3. every price shown must have a check date, and must not be ancient

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const STRICT = process.argv.includes('--strict');
const LINKS_MODE = process.argv.includes('--links');
const STALE_WARN = 45;
const STALE_FAIL = 90;

const errors = [];
const warnings = [];

const read = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));

function walk(dir, ext, out = []) {
  let entries = [];
  try {
    entries = readdirSync(join(ROOT, dir));
  } catch {
    return out;
  }
  for (const entry of entries) {
    const rel = join(dir, entry);
    const abs = join(ROOT, rel);
    if (statSync(abs).isDirectory()) walk(rel, ext, out);
    else if (entry.endsWith(ext)) out.push(rel);
  }
  return out;
}

const links = read('src/data/links.json').links;
const prices = read('src/data/prices.json').products;
const updates = read('src/data/updates.json').updates;

/* ---------- 1. links.json hygiene ---------- */

const linkIds = new Set();
for (const l of links) {
  if (linkIds.has(l.id)) errors.push(`links.json: duplicate id "${l.id}"`);
  linkIds.add(l.id);

  if (l.affiliate) {
    if (!/aff_id=REPLACE_ME/.test(l.url)) {
      errors.push(
        `links.json "${l.id}": affiliate link must carry the placeholder tag aff_id=REPLACE_ME until a real program exists`
      );
    }
  } else if (/aff_id=|tag=|irclickid=/.test(l.url)) {
    errors.push(`links.json "${l.id}": tracking parameter on a non-affiliate link`);
  }
}

/* ---------- 2. no URLs in Markdown, no affiliate tags outside links.json ---------- */

const mdFiles = walk('src/content', '.md');
for (const file of mdFiles) {
  const text = readFileSync(join(ROOT, file), 'utf8');
  const body = text.replace(/^---[\s\S]*?\n---/, '');
  const url = body.match(/https?:\/\/[^\s)>\]]+/);
  if (url) {
    errors.push(
      `${file}: raw URL "${url[0].slice(0, 60)}" in content. Every outbound URL belongs in src/data/links.json; reference it by id instead.`
    );
  }
  if (/aff_id=/.test(text)) errors.push(`${file}: affiliate tag found in a content file`);
}

for (const file of walk('src', '.astro').concat(walk('src', '.ts'))) {
  const text = readFileSync(join(ROOT, file), 'utf8');
  if (text.includes('aff_id=') && !file.includes('links.json')) {
    errors.push(`${file}: affiliate tag outside links.json`);
  }
}

/* ---------- 3. prices need dates, and must not be ancient ---------- */

const today = Date.now();
for (const [id, entry] of Object.entries(prices)) {
  if (!entry.observations?.length) {
    errors.push(`prices.json "${id}": no observations`);
    continue;
  }
  for (const o of entry.observations) {
    if (!o.on || Number.isNaN(new Date(o.on).getTime())) {
      errors.push(`prices.json "${id}": observation without a valid date`);
    }
    if (!(o.amount > 0)) errors.push(`prices.json "${id}": observation without a positive amount`);
    if (!o.method) errors.push(`prices.json "${id}": observation without a method`);
  }
  if (!entry.lastChecked) {
    errors.push(`prices.json "${id}": missing lastChecked`);
    continue;
  }
  const age = Math.floor(
    (today - new Date(`${entry.lastChecked}T00:00:00Z`).getTime()) / 86400000
  );
  if (age > STALE_FAIL) {
    const msg = `prices.json "${id}": last checked ${age} days ago — re-check before shipping a number this old`;
    if (STRICT) errors.push(msg);
    else warnings.push(msg);
  } else if (age > STALE_WARN) {
    warnings.push(`prices.json "${id}": last checked ${age} days ago`);
  }
}

/* ---------- 4. updates must point at something that exists ---------- */

const ids = (dir) =>
  new Set(walk(dir, '.md').map((f) => f.split(/[\\/]/).pop().replace(/\.md$/, '')));

const productIds = ids('src/content/products');
const nicheIds = ids('src/content/niches');
const brandIds = ids('src/content/brands');

for (const u of updates) {
  const known =
    (u.targetType === 'product' && productIds.has(u.targetId)) ||
    (u.targetType === 'niche' && nicheIds.has(u.targetId)) ||
    (u.targetType === 'brand' && brandIds.has(u.targetId)) ||
    u.targetType === 'site';
  if (!known) errors.push(`updates.json: target "${u.targetId}" (${u.targetType}) does not exist`);
}

/* ---------- 5. every niche carries a background wireframe ---------- */

// The drawings are keyed by niche id, so a missing or misnamed file is a page
// that silently renders no wireframe. The site's rule is one drawing per niche;
// this is where that rule is enforced instead of remembered.
let figureFiles = [];
try {
  figureFiles = readdirSync(join(ROOT, 'src/figures'))
    .filter((f) => f.endsWith('.astro'))
    .map((f) => f.replace(/\.astro$/, ''));
} catch {
  errors.push('src/figures/ is missing — every niche needs a wireframe');
}

const figureSlugs = new Set(figureFiles);
for (const niche of nicheIds) {
  if (!figureSlugs.has(niche)) {
    errors.push(`src/figures/${niche}.astro: missing — every niche carries a wireframe`);
  }
}
for (const figure of figureFiles) {
  if (!nicheIds.has(figure)) {
    errors.push(`src/figures/${figure}.astro: no niche has this id (drawings are keyed by niche id)`);
    continue;
  }
  const text = readFileSync(join(ROOT, 'src/figures', `${figure}.astro`), 'utf8');
  // The rule guards against a forgotten or empty drawing, not against a simple
  // one: a section is a single outline and is still a real wireframe. So the bar
  // is "an outline plus something else", not a shape count that punishes
  // drawings of simple objects.
  const shapes = (text.match(/<(path|rect|line|circle|ellipse|polyline|polygon)\b/g) ?? []).length;
  if (shapes < 5 || !/<path\b/.test(text)) {
    errors.push(
      `src/figures/${figure}.astro: ${shapes} drawn elements and ${/<path\b/.test(text) ? 'an' : 'no'} outline path — the drawing looks unfinished`
    );
  }
}

/* ---------- 6. optional cross-reference mode ---------- */

if (LINKS_MODE) {
  for (const file of mdFiles) {
    const text = readFileSync(join(ROOT, file), 'utf8');
    const fm = text.match(/^---([\s\S]*?)\n---/)?.[1] ?? '';
    const isProduct = file.includes('products');

    if (isProduct) {
      const brand = fm.match(/^brand:\s*(.+)$/m)?.[1]?.trim();
      const niche = fm.match(/^niche:\s*(.+)$/m)?.[1]?.trim();
      const priceId = fm.match(/^priceId:\s*(.+)$/m)?.[1]?.trim();

      if (brand && !brandIds.has(brand)) errors.push(`${file}: brand "${brand}" has no page`);
      if (niche && !nicheIds.has(niche)) errors.push(`${file}: niche "${niche}" has no page`);
      if (priceId && !prices[priceId]) {
        errors.push(`${file}: priceId "${priceId}" missing from prices.json`);
      }
    }

    for (const m of fm.matchAll(/(sourceIds|affiliateLinkIds):\s*\n?((?:\s*-\s*.+\n?)+)/g)) {
      for (const line of m[2].split('\n')) {
        const id = line.replace(/^\s*-\s*/, '').trim();
        if (id && !linkIds.has(id)) errors.push(`${file}: link id "${id}" not in links.json`);
      }
    }
    const single = fm.match(/^warrantyLinkId:\s*(.+)$/m)?.[1]?.trim();
    if (single && !linkIds.has(single)) {
      errors.push(`${file}: warrantyLinkId "${single}" not in links.json`);
    }
  }
}

/* ---------- report ---------- */

for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);

console.log(
  `\nvalidated ${mdFiles.length} content files, ${links.length} links, ` +
    `${Object.keys(prices).length} prices, ${updates.length} updates  ·  ` +
    `${errors.length} errors, ${warnings.length} warnings`
);

process.exit(errors.length ? 1 : 0);
