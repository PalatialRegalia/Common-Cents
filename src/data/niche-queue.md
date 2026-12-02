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
| Chef's knife (8 in) | the single most-researched kitchen purchase; enormous candidate set | queued | steel and hardness per SKU, bolster/grind details, handle construction |
| Cast iron skillet | the archetypal buy-once object; strong BIFL signal | queued | pan weight and cooking surface, seasoning claims, factory vs third-party made |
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
| Traditional folding hunter | Buck 110 | a rival with a verifiable warranty — Case's warranty pages returned 404, Buck 119's steel is client-rendered; find a US source or leave it single |
| Overbuilt duffel | Red Oxx Air Boss | Filson or a verified alternative |
| Carry-all rucksack | GORUCK GR1 | Mystery Ranch 2DAP — needs a decision, because a ~$300 pack may outrank the $395 pick |
| EDC flashlight | Malkoff MDX2 M61 | a second potted or mechanical light |
| Binoculars | Vortex Diamondback HD 10x42 | a rival plus the chassis spec that keeps Vortex's durability at n/a |
| Small protective case | Pelican 1200 | a second case, and Pelican's operative warranty text |
| Daypacks | Osprey Daylite Plus (unscored) | the model-year fabric spec, which would finally make this page scoreable |

## Known dead ends

Recorded so nobody re-walks them:

- **Morakniv USD pricing** — manufacturer sells in SEK; Blade HQ and Knife Center block automated checks.
- **Case Knives warranty** — every warranty URL tried returned 404.
- **Buck 119 steel** — specification table renders client-side.
- **Hydro Flask, Smartwool, Yeti, Snow Peak, Osprey** — storefronts block automated price checks; these need manual verification or a Firecrawl pass.
