# Source gaps

Things this site does not know yet, and what would close each one. A gap is recorded here instead of
being smoothed over in prose. When a gap closes, the entry moves to the page that needed it and this
file gets shorter.

## URLs that were not attached

Every outbound URL lives in `src/data/links.json`. An entry with `"verified": false` has not been
re-fetched since the research was written; an entry that is missing entirely appears below.

| What | Needed by | Status |
| --- | --- | --- |
| Zippo repair form (the reviewed page was a product guide) | `brands/zippo.md`, `products/zippo-armor-brass.md` | not attached |
| Stanley written warranty page for the 1.0 qt bottle | `brands/stanley.md` | not attached |
| Exotac warranty terms | `brands/exotac.md` | not attached |
| Nalgene warranty terms | `brands/nalgene.md` | not attached |
| Pelican operative warranty text | `brands/pelican.md`, `products/pelican-1200.md` | not attached |
| Knipex 87 00 100 specification page (the XS-specific one) | `products/knipex-cobra-xs.md` | not attached |
| Buck 0110BRS-B listing URL distinct from the main 110 page | `products/buck-110.md` | not attached |
| Vortex Diamondback HD 10x42 manual / service page | `products/vortex-diamondback-hd-10x42.md` | not attached |

## Facts still unverified

| Fact | Product or brand | Why it matters |
| --- | --- | --- |
| Claim steps, exclusions and postage | Point6 | the reviewed pages state a lifetime guarantee but publish no procedure, which is why it ranks second to Darn Tough |
| Claim procedure and lid coverage | Zojirushi | the five-year warranty names vacuum heat retention only; lids and gaskets are unaddressed |
| Cap gasket material and part number | Klean Kanteen 27oz | the gasket is the only wear item on a single-wall bottle |
| Body alloy grade | Malkoff MDX2 M61 | durability is scored from anodising and potting, not from an alloy claim |
| LED, driver and switch coverage in writing | Malkoff | the warranty conflict cannot be resolved without it |
| Chassis material | Vortex Diamondback HD | the reason durability is `n/a` |
| Glass formulation and weight | Vortex Diamondback HD | weight is `n/a` for the same reason |
| Fabric weight and model year | Osprey Daylite Plus | the reason nothing on that page is scored |
| Claim steps and postage | Osprey Daylite Plus | same |
| XS-specific alloy and tooth hardness | Knipex Cobra XS | figures from the 125 mm Cobra were deliberately not transferred |
| Blade alloy | Victorinox Huntsman | no grade is claimed anywhere on the site |
| Thermal hold time under test | Stanley Classic 1.0 qt | performance is judged on construction, not a measured curve |
| Seal and flint-wheel status for current production | Exotac titanLIGHT | two owner-reported problems remain open |
| Ingress rating confirmation in Pelican's own words | Pelican 1200 | IP67 came from the product page, not a recovered certificate |

## Resolved in this cycle

- **Osprey Daylite Plus fabric** — closed. The manufacturer specifies 600D recycled polyester on the main
  body and bottom, 200D recycled lining, PFAS-free DWR, 20 L, 0.61 kg. The pack is now scored and ranked.
- **Five stale prices** — the checker caught a sale ending across Stanley, Zippo, Klean Kanteen and Gerber,
  and a Wüsthof colourway that had been the only one at the lower price. All five corrections are in
  `updates.json`, and prose no longer restates exact figures, so the next drift does not falsify a sentence.

## Gaps opened by this cycle

| Fact | Product | Why it matters |
| --- | --- | --- |
| Blade alloy | Victorinox Fibrox and WÜSTHOF Classic | neither manufacturer publishes a grade; no steel claim is made in the chef's-knife niche |
| Knife weight | both chef's knives | weight affects fatigue and was not published in a verified form |
| Osprey claim postage and lead time | Daylite Plus | coverage is documented, logistics are not |
| Claim postage and turnaround | Kelty Asher 24 | the policy names the form and the email but never says who pays the parcel or how long the queue is |
| Postage, fee schedule and turnaround | Case Folding Hunter | the repair pages explain the form and the fee, not the amounts or the wait |
| Steel grade behind "CS" | Case Folding Hunter | the page says high carbon and not stainless; it does not publish an alloy |
| Definition of "end of life" | Eagle Creek Cargo Hauler 40L | the warranty's own ceiling, and a judgement the company makes rather than a published threshold |
| Zipper hardware | Eagle Creek Cargo Hauler 40L | coverage names zippers; the product page does not name their make, size or coil type |
| Burr life in kilograms | Fellow Opus 2 and Timemore Bricks 01s | neither maker publishes a replacement interval, so repairability is scored on parts availability rather than on a service life |
| Burr diameter and motor power | Timemore Bricks 01s | performance is scored on what is printed; the burr is named by model number only |
| Claim procedure, exclusions and postage | Timemore | the brand page carries no claim section because the site publishes none |
| Per-level runtimes | Black Diamond Spot | the product page prints a maximum burn, so its brightness cannot be checked against a mode you would use |
| Impact rating and weight | Black Diamond Spot | IPX7 is published; no drop figure and no weight appear on the page read |
| Cell replacement procedure | Fenix HM50R V2.0 | replacement 16340 cells are sold, but whether they swap without tools is not stated |
| Which term is authoritative | Fenix Lighting | the warranty page says limited lifetime while the PD36R page and earlier copy said five years; both are recorded on the brand page as a conflict |
| Any warranty text at all | Nicks Handmade Boots | no warranty page exists, the product page prints no term, and the terms of service disclaim warranties of quality, so the warranty row is `n/a` rather than low |
| Rebuild price and turnaround | White's Boots | the rebuild is quoted after an in-person assessment in Spokane; no figure or lead time is published |
| Rebuild turnaround | Nicks Handmade Boots | the repairs page defines what a rebuild and a resole include but says nothing about how long either takes |
| Leather weight and tannage | both resolable work boots | durability is judged on construction and on what the maker will rebuild, not on a published hide specification |
| Last, height and sole of the pre-set boot | Nicks BuilderPro | those values are chosen in a configurator that does not surface them as text, so only the price and the construction claims are recorded |
| Whether the $0.00 darning listing is free or quoted | Left Field NYC repair menu | a zero price on a Shopify product is either a free service or a placeholder; the listing does not say which, so no price is claimed |
| Denim mill | Left Field Smokestack | described only as Japanese Kibata; the 3sixteen names Kuroki Mills, so the mills cannot be compared |
| Wear life in wears or washes | both raw denim jeans | neither maker publishes a service life, and darning has no published interval |
| Fit measurements | Left Field Smokestack | 3sixteen publishes a full twelve-size measurement chart on the product page; Left Field's table did not surface as text, so fit is not scored |
| Which MSR warranty term applies | MSR WhisperLite and PocketRocket 2 | the range is described as "Limited Lifetime or 3-Year" depending on product, and the warranty page renders by script with no recoverable terms |
| Postage on a 100-year claim | Saddleback and Hanks | neither page states who pays carriage on a warranty repair |
| Hide weight and tannery | both leather belts | thickness and ounce figures are published, but no tannery and no square-foot weight, so durability is a recorded flat row |
| Fuel and bottle cost | MSR WhisperLite | the stove needs a fuel bottle and white gas, neither included at $139.95 and neither priced here |
| Rated volume of the cartridge | Grayl GeoPress | the maker publishes what it removes and how fast, not how many litres it lasts, so durability cannot be scored higher |
| Flow rate | LifeStraw Peak gravity 8 L | no litres-per-minute figure is published on the page read |
| Replacement stock | both water filters | the LifeStraw membrane at $17.95 and every GeoPress cartridge at $29.95 were out of stock at check, so the replacement path is priced but unverified |
| Exclusions beside the term | Grayl | the ten year guarantee is one sentence with no exclusion list, procedure or postage terms |


- **Klean Kanteen has no 32 oz hot-capable bottle.** Their Chug and Twist caps are specified for cold
  or neutral liquids only, and the loop-cap version is 64 oz. The 32 oz hot-drink comparison therefore
  uses Zojirushi instead, and the Klean Kanteen entry joined the *trail* bottle niche, where a
  single-wall bottle belongs.
- **Point6 ranks below Darn Tough at the same price.** Both promise a lifetime guarantee; only Darn
  Tough publishes claim steps, exclusions and postage terms. The order reflects documentation, not knit
  quality, and the page says so.
- **Nalgene and Pelican show a single price, not a range.** Their list prices were stored as a range in
  an earlier pass, which made a sale price look like two variants. Ranges now mean variant-to-variant
  differences only (Stanley's colour-dependent pricing).
- **Buck 110 at $89.99, not $120.** The $120 figure belongs to custom-knife-shop builds, not SKU
  0110BRS-B. Recorded in `updates.json`.
- **Red Oxx at $385.00, not $255.** The manufacturer's own listing was read at variant level.
- **Malkoff at $194.99, not $170–$188.** Every configuration was out of stock at check.
- **Zippo Armor Brushed Brass at $22.46, not $28–$30.** Armor Brushed Chrome is a different product
  at $18.71.
- **Osprey Daylite Plus price verified at $85.00**; the pack still has no scores, because a price is
  not a research pass.
- **Nalgene weight scored now that 177 g is verified**; reliability remains scored from the absence of
  a failure-prone mechanism rather than from evidence.

## Notable absences on purpose

- **Hard-use camp knife:** one product, listed unranked. The Buck 110 was not forced into the niche
  because it is a different job.
- **Seed scores:** none. The site publishes scores, then waits for a comparison rather than
  inventing a runner-up.
- **Darn Tough failure reports:** recorded as `related model` because the noted heel blowouts were on
  a thinner running sock.
