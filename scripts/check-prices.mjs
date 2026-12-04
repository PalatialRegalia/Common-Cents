#!/usr/bin/env node
// Price checker. Zero dependencies: Node's built-in fetch only.
//
//   node scripts/check-prices.mjs          # report what changed, write nothing
//   node scripts/check-prices.mjs --write  # append new observations to prices.json
//
// Two adapters do the work:
//   shopify-json  reads the store's own public product feed (<url>.js). This is the
//                 same JSON the product page renders from, so it cannot drift from
//                 the page the customer sees. No API key, no dependency.
//   html-regex    reads a price token out of server-rendered HTML, using an explicit
//                 per-product regex. If it does not match, it reports "manual check"
//                 rather than guessing.
//   manual        bot-protected or JS-rendered stores. Recorded by hand with a note.
//
// Design rule: this script never edits an amount. It appends an observation.
// History is the product of repeated checks, not of edits.
//
// It also refuses to stay quiet about a retirement: a store that marks a product
// discontinued in its own feed stops the run, because the fix is editorial —
// remove the row and re-rank the niche — not a new price.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = join(ROOT, 'src', 'data', 'prices.json');
const WRITE = process.argv.includes('--write');
const TODAY = new Date().toISOString().slice(0, 10);
const UA = 'CommonCentsPriceCheck/1.0 (+static research site; contact via site)';
const TIMEOUT = 20000;

const db = JSON.parse(readFileSync(FILE, 'utf8'));

function last(entry) {
  return entry.observations[entry.observations.length - 1];
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { 'user-agent': UA, accept: 'application/json,text/html;q=0.9' },
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function viaShopify(target) {
  const text = await fetchText(target.url.replace(/\/$/, '') + '.js');
  const product = JSON.parse(text);
  const variants = product.variants ?? [];
  if (!variants.length) throw new Error('no variants in product feed');

  let variant = variants[0];
  if (target.variantMatch) {
    const match = variants.find((v) => String(v.title).trim() === target.variantMatch);
    if (!match) {
      throw new Error(
        `variant "${target.variantMatch}" not found. Available: ` +
          variants.map((v) => v.title).join(' | ')
      );
    }
    variant = match;
  } else {
    // No explicit variant: read the first one that is actually buyable, so a
    // single sold-out size cannot make the whole product look unavailable.
    // Only if nothing is in stock does the product count as unavailable.
    variant = variants.find((v) => v.available) ?? variants[0];
  }
  // A store that marks a product discontinued in its own feed is telling us the
  // page should not be ranking it any more. This is the one place the evidence
  // appears without anyone having to remember to look.
  const discontinued = /discontinued|no longer (made|available)/i.test(
    `${product.title ?? ''} ${product.description ?? ''} ${(product.tags ?? []).join(' ')}`
  );
  return {
    amount: variant.price / 100,
    available: Boolean(variant.available),
    variantTitle: variant.title,
    discontinued,
    title: product.title,
  };
}

async function viaRegex(target) {
  if (!target.regex) throw new Error('html-regex adapter needs target.regex');
  const html = await fetchText(target.url);
  const m = html.match(new RegExp(target.regex));
  if (!m || !m[1]) throw new Error('regex found no price token — check by hand');
  const amount = Number(m[1].replace(/,/g, ''));
  if (!Number.isFinite(amount) || amount <= 0) throw new Error('parsed price is not a number');
  // Availability is deliberately NOT inferred here: a text match for "sold out"
  // anywhere on a page (a related product, a nav promo) produces false alarms.
  // Price only. Stock status for these products is set by hand.
  return { amount, available: undefined };
}

const rows = [];

for (const [id, entry] of Object.entries(db.products)) {
  const adapter = entry.target?.adapter;
  const prev = last(entry);

  if (!prev) {
    rows.push({ id, status: 'NO OBSERVATIONS', detail: 'add a first observation by hand' });
    continue;
  }
  if (adapter === 'manual') {
    rows.push({ id, status: 'MANUAL', detail: `open ${entry.target.url}` });
    continue;
  }

  try {
    const result =
      adapter === 'shopify-json' ? await viaShopify(entry.target) : await viaRegex(entry.target);

    // A discontinued product is not a price problem: it is a page that should
    // leave the comparison table and the order should be rebuilt without it.
    if (result.discontinued) {
      rows.push({
        id,
        status: 'DISCONTINUED',
        detail: `"${result.title}" is marked discontinued by the store — remove it from the table and re-rank the niche`,
      });
      continue;
    }

    const changed =
      result.amount !== prev.amount ||
      (typeof result.available === 'boolean' &&
        typeof prev.available === 'boolean' &&
        result.available !== prev.available);

    if (changed) {
      const obs = {
        on: TODAY,
        amount: result.amount,
        method: `${adapter} (checked ${TODAY})`,
      };
      if (typeof result.available === 'boolean') obs.available = result.available;
      else if (typeof prev.available === 'boolean') obs.available = prev.available;
      if (WRITE) {
        entry.observations.push(obs);
        entry.lastChecked = TODAY;
      }
      rows.push({
        id,
        status: 'CHANGED',
        detail: `$${prev.amount.toFixed(2)} → $${result.amount.toFixed(2)}` +
          (typeof result.available === 'boolean' && result.available !== prev.available
            ? `, available ${prev.available} → ${result.available}`
            : ''),
      });
    } else {
      if (WRITE) entry.lastChecked = TODAY;
      rows.push({ id, status: 'same', detail: `$${result.amount.toFixed(2)}` });
    }
  } catch (err) {
    rows.push({ id, status: 'FAILED', detail: `${err.message}` });
  }
}

if (WRITE) {
  writeFileSync(FILE, JSON.stringify(db, null, 2) + '\n', 'utf8');
}

const width = Math.max(...rows.map((r) => r.id.length)) + 2;
for (const r of rows) {
  console.log(`${r.id.padEnd(width)} ${r.status.padEnd(15)} ${r.detail}`);
}

const failed = rows.filter(
  (r) => r.status === 'FAILED' || r.status === 'NO OBSERVATIONS' || r.status === 'DISCONTINUED'
);
const changed = rows.filter((r) => r.status === 'CHANGED');
console.log(
  `\n${rows.length} products · ${changed.length} changed · ${failed.length} need attention · ` +
    (WRITE ? 'prices.json updated' : 'dry run, nothing written')
);
if (!WRITE && (changed.length || failed.length)) {
  console.log('Re-run with --write to append the changes.');
}
process.exit(failed.length ? 1 : 0);
