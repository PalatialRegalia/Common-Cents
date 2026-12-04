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

The shape of a niche is **a pick and a cheaper alternative**: two products, compared on three to five axes, with the
page stating what the order is for. A third product is added only when it changes the decision — a different
construction, a materially different price, a documented failure the others do not have.

A colourway, a capacity variant, or a product added to reach a number is not a third product. Padding a page
to look complete is the same failure as leaving it half-built: the reader cannot tell the difference, and the
site's only asset is that they can.

Each cycle therefore does one of two things:

- **one new niche** from Tier A, built to a pick and a cheaper alternative
- **one thin niche lifted** from one product to two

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
| Work boots (resolable) | highest-value durable purchase in the list | **done** | Nick's, White's and Frank's all readable; Red Wing, Danner, Thorogood still are not |
| Headlamp | high volume, high failure rates, battery standards | **done** | Black Diamond and Fenix both readable; Petzl still is not needed |
| Rain shell | high price, high disappointment rate | queued | hydrostatic head, membrane, DWR, repair service |
| Coffee grinder (burr) | expensive, repairable, strong enthusiast demand | **done** | Fellow and Timemore readable, Baratza not; no maker publishes burr life in kilograms |
| Raw denim jeans | classic BIFL category with repair culture | **done** | Naked & Famous, Left Field and 3sixteen all readable; no maker publishes a wear life |

## Tier B — after Tier A

| Niche | Note | Status |
| --- | --- | --- |
| Axe / hatchet | head steel, handle replacement | **blocked** — Gränsfors, Council Tool and Helko return 404; Hults Bruk and Fiskars return 429 |
| Camp stove | repairable liquid-fuel vs canister | **done** — MSR readable in USD; Primus prices in SEK, so the comparison stays inside MSR |
| Sleeping pad | valve and baffle failures | queued — Therm-a-Rest, NEMO, Big Agnes, Sea to Summit and Klymit all readable |
| Trekking poles | lock mechanism failure modes | queued — Leki blocked; Gossamer Gear, Mountainsmith, Helinox and Black Diamond readable |
| Water filter | cartridge life, flow rate | **done** — Katadyn prices in EUR and was dropped; LifeStraw against Grayl, both USD |
| Dutch oven (enamelled) | enamel chipping vs bare iron | queued — Le Creuset and Staub blocked; Lodge and Tramontina readable |
| Kitchen knife sharpener | system vs stone | queued — Work Sharp, Spyderco, Chef's Choice and Wicked Edge readable |
| Leather belt | tannage, stitching, hardware | **done** — Saddleback and Hanks both readable in USD, both with 100-year warranties |
| Wallet (bifold) | already researched in the source notes (Saddleback) | queued — Saddleback, Popov and Tanner readable; Bellroy is not |
| EDC pen | already researched in the source notes (Fisher Space Pen) | queued — Space Pen rate-limits; Big Idea Design, Tactile Turn and Zebra readable |

## Coverage — where each niche stands

Twenty-three of twenty-three niches carry at least two products, and twenty-two rank at least two against each other.
The one exception is the liquid-fuel lighter, where the third lighter is listed unranked because its price and
documentation do not support an order.

Built on 2026-12-04 (Tier B, second batch):

- **Water filter** — LifeStraw's gravity system at $95.95 against Grayl's GeoPress at $99.95. The order turns on one
  figure: the LifeStraw membrane is rated at 2,000 litres and the GeoPress cartridge has no published volume. The
  purifier keeps the longest warranty on the site, ten years, over a part whose life nobody states.
- Katadyn was dropped for pricing in EUR, which is the second brand lost to currency after Primus. Any future niche
  built from a European storefront needs the cart-endpoint check before anything else.

- **Camp stove** — Primus is priced in SEK, so the liquid-fuel-versus-canister question is answered inside one maker
  instead of across two: the MSR WhisperLite against the MSR PocketRocket 2. The finding is the parts counter — a pump
  at $56.95, a plunger at $6.95 and a service kit at $51.95 against a stove with no parts listing at all.
- **Leather belt** — Saddleback and Hanks both sell a belt with a 100-year warranty, at $99 and $159. The order turns on
  what each warranty answers: Hanks' FAQ covers inheritance, buckle failure, self-punched holes and weight change;
  Saddleback's page leaves "misuse" to photographs.

- **Raw denim jeans** — Naked & Famous, Left Field and 3sixteen all expose readable feeds. The pair is Left Field's
  18 oz Kibata against 3sixteen's rinsed Kuroki 14 oz, and the order turns on the only after-sales fact either brand
  publishes: Left Field sells hemming at $10 and darning at $0.00 as products, while 3sixteen sells no repair at all
  and tells buyers in its FAQ to repair holes early. Naked & Famous was the cheaper candidate at $199 but had two
  sizes left of one wash, which is too thin a footing for a price log.

- **Resolable work boot** — the queue's highest-value Tier A item, and its recorded blocker was wrong: Red Wing and
  Danner still do not answer, but Nick's, White's and Frank's all expose readable feeds. The comparison is Nick's
  BuilderPro against White's Original Smokejumper. The finding is a clean split in what the two makers publish: Nick's
  prints the rebuild price ($339) and no warranty at all, White's prints a one-year warranty and quotes rebuilds only
  after an assessment. Neither page lets a buyer cost ten years before spending ten years' money.

- **Headlamp** — the queue said this niche needed Black Diamond plus a second brand reached another way, because Petzl
  is not a Shopify storefront. Both Black Diamond and Fenix expose readable feeds, so the comparison is the Spot
  against the Fenix HM50R V2.0 at the same $59.95. The order turns on published runtimes, IP68 against IPX7, and a
  warranty with no term in years against three.
- **Burr coffee grinder** — Fellow's and Timemore's storefronts are both readable; Baratza's is not, so this is a
  comparison of two manufacturer stores rather than the specialist-retailer route the queue expected. The finding is
  the one worth keeping: the cheaper machine is the repairable one, and the dearer machine publishes neither its burr
  diameter nor a single part number.

Lifted on 2026-12-04:

- **Daypacks** — Kelty Asher 24 at $89.95 against the Osprey Daylite Plus at $85.00. The Asher is the organised pack:
  a frame sheet, a hip belt and seven exterior pockets, 100 g heavier, with a lifetime warranty that covers defects
  only. Durability scores 3 for both and that flat row is recorded below.
- **Overbuilt duffel** — Eagle Creek Cargo Hauler 40L at $149.00 against the Red Oxx Air Boss at $385.00. The Eagle
  Creek carries the best-written warranty in the niche — components named, term defined, postage split — and loses on
  fabric, zipper specification and simplicity.
- **Traditional folding hunter** — Case Folding Hunter at $155.99 against the Buck 110 at $89.99. The Case is the
  pattern's other answer: two blades, no lock, carbon steel, and a warranty written for the life of the owner. The
  niche's job sentence was rewritten to read "the lockback or the two-bladed slip joint", because the old sentence had
  been drawn around the only product on the page; that is a definition widened to fit the second product, and it is
  recorded here as one rather than presented as a discovery.

Lifted on 2026-12-03:

- **Small protective case** — Pelican 1120 at $49.95 against the 1200 at $67.96, both IP67, both read from
  Pelican's own page by hand because the storefront blocks automated checks. Adding the second case left the
  simplicity axis doing nothing, so it was rotated out for capacity: 0.07 ft³ against 0.16 ft³.
- **Binoculars** — Bushnell R3 10x42 at $129.95 against the Vortex at $329.99. The Bushnell publishes no
  warranty terms this review could verify, so its warranty row is a dash and the niche says why. The Vortex's
  weight also stopped being n/a: its own page publishes 21.3 oz.

## Scoring debt — the real backlog

The build reports every axis that scores identically for all products in its niche, because a flat row does no
ranking work. **Unacknowledged flat rows: 0.** A niche may keep a flat row only by recording why in
`flatAxesAcknowledged`, and those reasons are collected here so the next reviewer can argue with them rather
than rediscover them.

| Niche | Axis | Recorded reason |
| --- | --- | --- |
| Cast iron skillet | durability, performance, repairability | one piece of sand-cast iron each; no published hardness, wall thickness, surface finish or thermal figure |
| Hot-drink vacuum bottle | durability | both 18/8 double-wall vacuum; no wall thickness or vacuum test published by either maker |
| Hard-use camp knife | durability | 1095 against 420HC, but no published hardness and too little field-failure evidence |
| Pocket pliers | durability, simplicity | one design in three lengths; the joint and the teeth do not change with size |
| Trail water bottle | reliability | no leak test or guarantee published by any of the three; Nalgene's own site returned 403 |
| Daypacks | durability | both are 600D polyester over a sheet frame, with no abrasion, weave-weight or tear figure published by either maker; the only published difference is a water-repellent finish, which is a coating |

Re-scored or rotated on 2026-12-02, each from published evidence:

- **Hiking socks** — durability now derives from nylon share (36% vs 23%) and performance from wool share
  (61% vs 72%), with ergonomics replacing the reliability axis no brand published enough to separate. All five
  discriminate. The boot sock's unpublished blend shows as two dashes with the gap named.
- **Pocket multitool knife** — reliability had no published evidence for any of the three tools, so it was
  rotated out for ergonomics (clip, one-hand opening). Value separated on price: $89.95 against $49.95 and
  $52.00, for fewer tools.
- **Hot-drink vacuum bottle** — simplicity separated on the published stopper design: a twist-and-pour stopper
  with an insulated cup lid against a one-touch button mechanism with a spring.
- **Pocket pliers** — warranty was the same narrow policy at all three sizes, so it was rotated out for
  capacity; durability and simplicity stay identical and are recorded above.
- **Cast iron skillet** — the three identical rows are recorded above, and the page states plainly that price
  and weight are what separate the pans.

A dead axis, where every product in a multi-product niche reads n/a, fails the build outright. Colourways and
capacity variants are the same product and never count as a second.

The nine additions made on 2026-12-02 all carry prices read from the maker's own feed and re-verified by
`npm run prices:check`: Fenix E12 V3.0, Gerber LMF II Infantry, Leatherman Skeletool, Klean Kanteen 40oz
Wide, Darn Tough Hiker Boot Full Cushion, Knipex Cobra 150 mm, WÜSTHOF Classic 8 in half bolster, GORUCK GR2
waxed canvas, Zippo Classic Brushed Chrome.

## Known dead ends

Recorded so nobody re-walks them:

- **Morakniv USD pricing** — manufacturer sells in SEK; Blade HQ and Knife Center block automated checks.
- **Case Knives warranty** — resolved. The store's `/pages/warranty` and every sibling URL still return 404, but the
  operative text lives in a separate knowledge base at `kb.caseknives.com/warranty`, with the repair route at
  `/repairs`. That is where the reported "every URL returned 404" came from: the terms moved, they did not disappear.
- **Buck 112 Ranger** — priced and readable at $79.99 with a 3 in blade and a leather sheath, but Buck's own
  description opens "the 112 Ranger is a smaller version of the 110 Folding Hunter". A size sibling is not a second
  design, so the folding-hunter niche took the Case instead.
- **Case's other lockbacks** — the Lockback (2.2 in blade), CopperLock (2.99 in) and Cheetah Cub (2.73 in) patterns
  all lock, and none of them is listed with a sheath: they are 3 to 4.25 in closed pocket knives. Case's belt-sheath
  hunter is the Folding Hunter, and that one does not lock, so the brand cannot supply both halves of this niche at
  once.
- **Baratza storefront** — `products.json` returns 404, so the grinder most often recommended for repairability could
  not be priced from the maker. The burr-grinder niche was built from Fellow and Timemore instead.
- **Timemore's warranty pages** — `/pages/warranty`, `/pages/warranty-policy` and `/pages/after-sales-service` all
  return 404. The whole published policy is one line on a product listing, which is why that brand page has an empty
  claim section.
- **Black Diamond's old locale URLs** — `/en_US/product/...` and `/en_US/warranty.html` now 404 and redirect to the
  homepage. The live addresses are `/products/<handle>` and `/pages/warranty-repairs`. Worth recording because an
  extraction tool handed the 404 page invented a spec sheet and a warranty term, both of which were discarded.
- **Petzl, Coast and Princeton Tec** — Petzl is not a Shopify storefront and Coast rate-limits reads (429), so the
  headlamp niche was built from the two brands that answer.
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

