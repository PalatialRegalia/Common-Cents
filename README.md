# Common Cents

A static research site for durable goods. Astro 7, TypeScript, Content Collections, one CSS file,
no database, no CMS, no client-side JavaScript, no analytics.

The rule that shapes everything: **a number is never published without the date it was checked and
the sentence that justifies it.** Where the research is thin, the page says so instead of filling
the gap.

## Commands

```bash
npm install
npm run dev            # local dev server
npm run build          # content guard + static build (fails on stale prices)
npm run build:loose    # build without the stale-price gate
npm run check          # validator + astro check
npm run links:check    # cross-reference ids between frontmatter and data files
npm run prices:check   # dry run: report price changes, write nothing
npm run prices:update  # append any changes to src/data/prices.json
```

Set `SITE_URL` when building for a real host. Until it is set, `astro.config.mjs` carries
`https://commoncents.example`, and the build deliberately omits the canonical tag, `og:url` and the
sitemap pointer in `robots.txt` rather than publish a URL nobody owns:

```bash
SITE_URL=https://your-domain.example npm run build
```

`/sitemap.xml` and `/robots.txt` are static endpoints generated from the same collections as the
pages, so a new niche or product appears in both without a second list to maintain.

## Testing it locally

```bash
npm run dev
```

Then open **http://localhost:4321/** in a browser. The dev server watches files and reloads, and the
terminal prints the URL it actually used (Astro picks 4322, 4323… if the port is busy).

If you change `src/content.config.ts`, **restart the dev server**. A running session keeps the schema it
loaded, so content written against the new one will fail validation and every page will return 500 until
the process is restarted. Editing content only never needs a restart.

To look at the finished static output instead:

```bash
npm run build
npm run preview
```

**Do not open `dist/index.html` by double-clicking it.** The address bar will read `file:///...`, and
the site's asset and page paths are absolute (`/styles.css`, `/niches/`), so the stylesheet will not
load and every internal link will fail. Any static site has this limitation; it needs to be served
over `http://`, which is what `dev` and `preview` do.



| Path | What it is |
| --- | --- |
| `src/content/niches/*.md` | One page per buying job. Picks three to five axes. |
| `src/figures/<niche>.astro` | One background wireframe per niche, keyed by niche id. |
| `src/components/Wireframe.astro` | The SVG wrapper: no frame, no labels, no legend. |
| `src/components/LifetimeCost.astro` | The lifetime-cost table: warranty replacements against repeat purchases. |
| `src/content/products/*.md` | One page per model or named variant. Scores + basis sentences. |
| `src/content/brands/*.md` | Warranty scope, claim steps, exclusions, conflicts. |
| `src/content/materials/*.md` | Short material explainers. |
| `src/content/fallen/*.md` | Fallen idols: a brand, the promise it made, the promise it makes. |
| `src/data/links.json` | **Every** outbound URL. The only file allowed to contain an affiliate tag. |
| `src/data/prices.json` | Append-only price log, per product, with check dates. |
| `src/data/updates.json` | Dated notes shown on `/updates/`. |
| `src/data/source-gaps.md` | What is still unverified, and why. |
| `src/content.config.ts` | Zod schemas. This is the type system for the research. |
| `scripts/check-prices.mjs` | Price checker: public product feeds, no dependencies. |
| `scripts/validate-content.mjs` | Build gate: URLs, affiliate tags, stale prices, plates per niche. |

## Adding a niche

`src/data/niche-queue.md` holds the plan of record: which niches come next, in what order, and why.
Reorder it freely — nothing reads it at build time. The rule that keeps the site from filling up with
single-product pages: each cycle adds one new niche **and** lifts one thin niche to a third product.

1. Create `src/content/niches/<slug>.md`. Pick three to five axes from the twelve allowed, and write one
   sentence per axis explaining why it matters for that job.
2. Create `src/figures/<slug>.astro` — the background wireframe. Draw it with `<path>`, `<rect>`,
   `<line>` and `<circle>` inside `<Wireframe>`; a niche with no drawing, or a drawing keyed to a
   niche id that does not exist, fails the build. It is decoration, so it carries no labels, no
   dimensions and no fills: the stylesheet turns every shape into a hairline, drops it behind the
   text, and hides it below 960px and in print.
3. Set `verdict.best` to a product id, or omit it. A pick is only rendered if that product is ranked.
4. Name the decade purchase with `verdict.lifetime` and `verdict.lifetimeWhy`. It may be the best pick,
   the cheaper pick or a third product; the box tags the existing row rather than printing a duplicate.
5. Say in one sentence what the order is for ("Ranked for hard field use, not for lowest price").
6. Leave `thinComparison: true` until three products are ranked.

## Adding a product

1. Add a price entry to `src/data/prices.json` with a real observation (run `npm run prices:check`
   first; if the store blocks it, record the URL you opened and mark the method as manual).
2. Create `src/content/products/<slug>.md`. `priceId` must match the entry you just added, and
   `scores` must contain exactly the axes of its niche — the build fails otherwise.
3. Every score needs a basis sentence. `n/a` needs a note saying what is missing.
4. Log anything that changed in `src/data/updates.json`.

## Lifetime cost

A niche that has a best pick, a cheaper pick **and warranty as one of its axes** prints one table: the best pick
paid for once and replaced on its warranty, against the cheaper pick bought again at full price each time it fails.
There is no slider and no script — the only input is how many cheaper units get used up, so that number is the row
label and every row is printed.

```astro
<LifetimeCost best={costSideOf(best)} cheaper={costSideOf(cheaper)} />
```

The warranty condition is part of the rule, not a detail: the table's premise is a policy that pays for replacements,
so a page that prints "no warranty is published" must not then price one. Where the axis is absent the section is
simply not rendered.

The arithmetic uses the two dated prices already on the page and nothing else. The rows are
"cheaper units used up", not years: a lifespan is a prediction, and this site does not publish
predictions. The cash-only assumptions and both products' warranty text, with the date each was
checked, are printed under the table, because the whole sum rests on them.

The section is skipped where the table would be false: no cheaper pick, an unpriced pick, or a
cheaper pick that costs more than the best one on its latest observation.

## The lifetime pick

Every niche names a decade purchase in frontmatter, and the page shows it in three places: a row in the
verdict box, a tag in the comparison table, and the same tag in the detail block that replaces the table
on narrow screens. The tag cannot disagree with the row because both read the same id.

```yaml
verdict:
  best: hanks-everyday-belt
  lifetime: hanks-everyday-belt
  lifetimeWhy: "A solid 13 oz full-grain hide, a buckle held by two screws…"
```

The pick is about materials, construction or a parts counter, **not** about the longest warranty. A
two-year warranty over a machine that sells every wear item by part number is a better decade case than
a lifetime term over a sealed unit, and the field says which one it is. If the lifetime pick is also the
best pick or the cheaper pick, that row carries the tag and no duplicate is printed.

The build fails if `lifetime` names a product that is not in the niche, or names an unranked one, and if
`lifetime` and `lifetimeWhy` are not supplied together.

## Fallen idols

A brand goes on `/fallen-idols/` only when the old written promise and the new one can each be pointed at, in two
different documents. The schema makes that structural rather than aspirational:

```yaml
name: L.L.Bean
former: "A satisfaction guarantee with no end date…"
formerSourceId: npr-llbean-policy
now: "One year from purchase, with proof of purchase…"
nowSourceId: llbean-guarantee
changedOn: 2018-02-09   # omit when nobody announced it
impact: "…"
stillGoodAt: "…"
```

`stillGoodAt` is not decoration. A page that only lists grievances is a forum; the point of this one is to say what
survived, so a reader can still buy from the brand with their eyes open. A bad batch, a slow repair or a price rise is
not an entry — only the written promise moving is. The build fails if either source id is missing from `links.json`,
if both halves cite the same document, or if a brand id has no page.

## Deployment

The site is static output, published by `.github/workflows/deploy.yml` on every push to `master`:

- **Live URL:** https://palatialregalia.github.io/Common-Cents/
- `SITE_URL=https://palatialregalia.github.io` is what switches canonical tags, `og:url` and the
  robots sitemap pointer back on. While it points at the placeholder host they are deliberately omitted.
- `BASE_PATH=/Common-Cents` is required because a Pages project site is served from `/<repo>/`. Every
  internal link is written against `import.meta.env.BASE_URL`, so the same source builds correctly at
  `/` and under the prefix:

```astro
<a href={`${import.meta.env.BASE_URL}niches/`}>Niches</a>
```

Two places build links in code rather than markup — the nav array in `Base.astro` and `hrefFor()` in
`updates.astro` — so they carry the base themselves. If you add a third, prefix it the same way; a
root-absolute `href="/..."` will 404 on Pages even though it works locally.

Build locally the way Pages does:

```bash
SITE_URL=https://palatialregalia.github.io BASE_PATH=/Common-Cents npm run build
```

## What fails the build

- a product whose score keys differ from its niche's axes
- a score without a basis sentence
- a rank number on an unranked product, or a ranked product without a rank
- a link id, brand id, niche id or price id that does not exist
- a `verdict.lifetime` id that is not a ranked product in that niche
- a lifetime pick without a reason, or a reason without a pick
- a fallen-idol entry with a source that is not in `links.json`, two halves citing one document, or an unknown brand
- a niche with no wireframe, or a drawing keyed to a niche id that does not exist
- a raw URL or an affiliate tag inside a Markdown content file
- a price older than 90 days (`--strict`)

## Prices

`npm run prices:check` reads each product's own public data feed where the store exposes one
(Shopify stores expose `<product-url>.js`) and compares it with the last observation. It never edits
an amount: it appends an observation. Four products are on manual checks because their stores block
or hide prices, and the script lists them every run so they are not forgotten.

The site shows the newest observation, the date it was checked and the exact variant it belongs to.
If the last check is more than 45 days old, the page says so instead of implying the price is live.

Stock is part of the observation, not a separate guess. When the newest observation says a product was
unavailable, the verdict box prints `out of stock at check` beside its price and names the next ranked
product that was available, so a reader is never sent to buy something the review already knew was gone.

A product the store marks **discontinued** stops the run with a `DISCONTINUED` line. That is not a price
event: the fix is editorial — take the row out of the comparison table, re-rank the niche, and record it
in `updates.json`. The checker fails the run so the row cannot sit there quietly.

Recommended cadence: `npm run prices:update` weekly; it takes seconds and keeps history honest.

## Affiliate links

Every affiliate link is marked `affiliate: true` in `links.json`, carries the placeholder tag
`aff_id=REPLACE_ME` until a real program exists, and renders with `rel="sponsored noopener"` plus a
disclosure line placed **above** the first affiliate link by the component, not by hand.

## Reference material

The original research documents sit in the repo root (two long Markdown transcripts and two PDFs).
They are the source of the facts, not part of the build. PDF text extraction failed on both files
(subset-font encoding), so their content is not quoted anywhere on the site.

## Why it looks like this

`docs/ETHOS.md` holds the two ideas that settle design arguments: **shibumi** (the beauty of what is left
out) and the **AK-47 ethos** (few parts, works in mud, repairable by one person, honest about wear). Read it
before adding a feature, and before removing one.
