# Niche queue

The order in which niches get built. This file is the plan of record — reorder it freely; the site
reads nothing from it.

## How this is ordered

By evidence of demand, **not** by measured search volume. Three signals, in order of weight:

1. **Presence in mainstream durable-goods guides.** If Wirecutter, BIFL and REI all maintain a buying
   guide for the job, people are actively comparing products for it.
2. **Number of plausible candidates.** A category with thirty serious products produces more research
   pain than one with three.
3. **Repair-community frequency.** How often the "which one, and why" question recurs in owner
   communities rather than in marketing.

When real keyword data is available, replace the tiers with numbers and re-order. Until then, any claim
of "most searched" would be invented, and this file will not do that.

## The build rule

Each cycle does **two** things:

- **one new niche** from Tier A, with at least two ranked products
- **one thin niche lifted** from one product to two

That keeps breadth growing without leaving a trail of single-product pages, which is the failure mode
that makes a directory feel empty.

## Definition of done for a niche

- two or more products ranked against each other, each with five scored axes and a basis sentence
- every price verified from a primary source with a check date, and a purchase link (affiliate if a
  programme exists, manufacturer otherwise)
- warranty terms, claim steps, exclusions and postage captured on the brand page
- failure evidence with a scope label, or an explicit note that none was found
- material explainers linked where the niche depends on a material

## Tier A — build next

| Niche | Why here | Status | Verification needed |
| --- | --- | --- | --- |
| Chef's knife (8 in) | the single most-researched kitchen purchase; enormous candidate set | **done** | blade alloy is unpublished by both brands; weight unverified |
| Cast iron skillet | the archetypal buy-once object; strong BIFL signal | **done** | Stargazer publishes no weight; Lodge publishes no warranty |
| Work boots (resolable) | highest-value durable purchase in the list | queued | welt type, resole service and price, leather tannage |
| Headlamp | high volume, high failure rates, battery standards | queued | lumen/runtime measurement source, IP rating, battery type |
| Rain shell | high price, high disappointment rate | queued | hydrostatic head, membrane, DWR, repair service |
| Coffee grinder (burr) | expensive, repairable, strong enthusiast demand | queued | burr size/material, parts availability, motor spec |
| Raw denim jeans | classic BIFL category with repair culture | queued | fabric weight, sanforised vs raw, repair service |

## Tier B — after Tier A

| Niche | Note |
| --- | --- |
| Axe / hatchet | head steel, handle replacement |
| Camp stove | repairable liquid-fuel vs canister |
| Sleeping pad | valve and baffle failures |
| Trekking poles | lock mechanism failure modes |
| Water filter | cartridge life, flow rate |
| Dutch oven (enamelled) | enamel chipping vs bare iron |
| Kitchen knife sharpener | system vs stone |
| Leather belt | tannage, stitching, hardware |
| Wallet (bifold) | already researched in the source notes (Saddleback) |
| EDC pen | already researched in the source notes (Fisher Space Pen) |

## Tier C — finish before starting new niches

Existing niches with only one product. Each of these is a page that currently says "comparison is thin".

| Niche | Have | Add |
| --- | --- | --- |
| EDC flashlight | Malkoff MDX2 M61 at $194.99 | **Fenix PD36R V2.0 verified at $99.95** (Shopify price confirmed) — blocked only on Fenix's warranty text, which needs a Firecrawl pass because the storefront refuses direct requests |
| Traditional folding hunter | Buck 110 | a rival with a verifiable warranty — Case's warranty pages returned 404, Buck 119's steel is client-rendered; find a US source or leave it single |
| Overbuilt duffel | Red Oxx Air Boss | Filson or a verified alternative |
| Carry-all rucksack | GORUCK GR1 | Mystery Ranch 2DAP — their storefront is not Shopify, so the price needs a Firecrawl pass |
| Binoculars | Vortex Diamondback HD 10x42 | a rival plus the chassis spec that keeps Vortex's durability at n/a |
| Small protective case | Pelican 1200 | a second case, and Pelican's operative warranty text |

## Known dead ends

Recorded so nobody re-walks them:

- **Morakniv USD pricing** — manufacturer sells in SEK; Blade HQ and Knife Center block automated checks.
- **Case Knives warranty** — every warranty URL tried returned 404.
- **Buck 119 steel** — specification table renders client-side.
- **Hydro Flask, Smartwool, Yeti, Snow Peak, Osprey** — storefronts block automated price checks; these need manual verification or a Firecrawl pass.
- **Red Wing and Danner** — `search/suggest.json` returns 404, so they are not Shopify storefronts. Work boots need a Firecrawl pass or manual price capture before that niche can be built.
- **Petzl** — not a Shopify storefront. A headlamp comparison therefore needs Black Diamond plus a second brand reached another way (Fenix, Nitecore and Coast are candidates).
- **Blundstone Classic 550** — priced and available at $219.95, but the Classic line is cemented rather than welted, so it does not belong in a *resolable* boot niche. Usable for a "leather Chelsea boot" niche instead, which is a different job.

## Feasibility note

Tier A order is set by demand, but a niche can only be built when two products in it have verifiable prices
**and** verifiable warranty or construction terms. Where the storefront blocks automated checks, the cost of
a niche rises sharply: it needs a Firecrawl pass or hand-captured evidence before any scoring is honest.

Current blockers: work boots and headlamps (storefront access), rain shells (Patagonia and Arc'teryx both need
checking for accessibility), coffee grinders (specialist retailers rather than manufacturer stores).

