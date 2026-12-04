import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The axis pool. Each niche picks three to five from it, and rotates axes in or
// out to suit the job: an axis only earns its place if the products in that
// niche can differ on it and the published evidence can separate them.
export const AXES = [
  'durability',
  'value',
  'performance',
  'warranty',
  'reliability',
  'simplicity',
  'repairability',
  'weight',
  'weather-resistance',
  'capacity',
  'cleanability',
  'ergonomics',
] as const;

const date = z.coerce.date();

// A score is never a bare number: the basis sentence is part of the type.
// 1-5 integers, or the literal "n/a" for "does not apply / evidence too thin".
const score = z.object({
  score: z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal('n/a'),
  ]),
  basis: z.string().min(15, 'every score needs a one-sentence basis'),
});

// Where a failure report comes from decides how much weight it carries.
const failureScope = z.enum([
  'this model',
  'related model',
  'brand-wide',
  'manufacturer-acknowledged',
]);

const niches = defineCollection({
  loader: glob({ base: './src/content/niches', pattern: '**/*.md' }),
  schema: z
    .object({
      title: z.string(),
      job: z.string(), // what this kind of product is for
      notFor: z.string(), // what it is not for
      // Three to five. Five is the default; a niche drops to three when the
      // products genuinely cannot differ on more, because a row that always
      // reads the same number is decoration rather than a comparison.
      axes: z.array(z.enum(AXES)).min(3).max(5),
      axesWhy: z.array(z.string()).min(3).max(5), // one sentence per axis, same order as axes
      verdict: z.object({
        best: z.string().optional(), // product id; omit when nothing is scored yet
        cheaper: z.string().optional(), // product id, only if one exists
        // The buy-it-for-life pick: the product in this niche whose case rests on
        // materials, construction or a maker's parts/rebuild channel rather than on
        // the length of a warranty. It may be the best pick, in which case the box
        // tags that row instead of printing the same product twice.
        lifetime: z.string().optional(), // product id
        lifetimeWhy: z.string().optional(), // why this one is the decade purchase
        skipIf: z.string(), // who should skip the pick
      }),
      orderSentence: z.string(), // "Ranked for hard field use, not lowest price"
      thinComparison: z.boolean().default(false),
      // A flat axis — one that scores the same for every product — is reported on
      // every build. If the products are genuinely identical on it, say why here
      // and the warning stops. A recorded reason is the difference between a
      // finding and an oversight.
      flatAxesAcknowledged: z.record(z.string(), z.string()).default({}),
      lastReviewed: date,
    })
    .superRefine((val, ctx) => {
      if (val.axesWhy.length !== val.axes.length) {
        ctx.addIssue({
          code: 'custom',
          message: 'axesWhy needs one sentence per axis, in the same order',
        });
      }
      // A lifetime pick without a stated reason is a badge, and a badge is the
      // thing this site does not print. Both fields or neither.
      if (val.verdict.lifetime && !val.verdict.lifetimeWhy) {
        ctx.addIssue({
          code: 'custom',
          message: 'verdict.lifetime needs verdict.lifetimeWhy: say what makes it the decade purchase',
        });
      }
      if (val.verdict.lifetimeWhy && !val.verdict.lifetime) {
        ctx.addIssue({
          code: 'custom',
          message: 'verdict.lifetimeWhy has no verdict.lifetime to explain',
        });
      }
      if (val.verdict.lifetimeWhy && val.verdict.lifetimeWhy.trim().length < 40) {
        ctx.addIssue({
          code: 'custom',
          message: 'verdict.lifetimeWhy is too short to say anything: name the material, part or service',
        });
      }
    }),
});

const products = defineCollection({
  loader: glob({ base: './src/content/products', pattern: '**/*.md' }),
  schema: z
    .object({
      brand: z.string(), // brand id
      niche: z.string(), // niche id
      model: z.string(),
      variant: z.string().optional(), // SKU or named variant, when known
      priceId: z.string(), // key in src/data/prices.json
      scores: z.record(z.string(), score), // keys checked against niche.axes at build
      rankStatus: z.enum(['ranked', 'unranked']),
      rank: z.number().int().positive().optional(),
      // Affiliate price-check links for this product (ids in links.json). Kept in
      // frontmatter rather than prose so no affiliate URL can appear in Markdown.
      affiliateLinkIds: z.array(z.string()).default([]),
      warrantySummary: z.string(),
      warrantyLinkId: z.string().optional(),
      warrantyChecked: date,
      failures: z
        .array(z.object({ summary: z.string(), scope: failureScope }))
        .default([]),
      unknowns: z.array(z.string()).default([]),
      sourceIds: z.array(z.string()).default([]),
      buyIf: z.string(),
      skipIf: z.string(),
      lastReviewed: date,
    })
    .superRefine((val, ctx) => {
      if (val.rankStatus === 'ranked' && val.rank === undefined) {
        ctx.addIssue({ code: 'custom', message: 'ranked products need a rank number' });
      }
      if (val.rankStatus === 'unranked' && val.rank !== undefined) {
        ctx.addIssue({ code: 'custom', message: 'unranked products must not carry a rank' });
      }
      for (const [axis, s] of Object.entries(val.scores)) {
        if (s.score === 'n/a' && s.basis.trim().length < 25) {
          ctx.addIssue({
            code: 'custom',
            message: `n/a on "${axis}" needs a note explaining what is missing, not just "not verified"`,
          });
        }
      }
    }),
});

const brands = defineCollection({
  loader: glob({ base: './src/content/brands', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string(),
    warrantySummary: z.string(),
    warrantyLinkId: z.string().optional(),
    warrantyChecked: date,
    claimSteps: z.array(z.string()).min(1),
    exclusions: z.array(z.string()).min(1),
    shipping: z.object({
      who: z.string(), // "Customer pays inbound only", "Not verified", ...
      verified: z.boolean(),
    }),
    // Set only when two official statements disagree. Rendered prominently.
    conflict: z
      .object({
        statementA: z.string(),
        sourceIdA: z.string(),
        statementB: z.string(),
        sourceIdB: z.string(),
        resolution: z.string(),
      })
      .optional(),
    lastReviewed: date,
  }),
});

const materials = defineCollection({
  loader: glob({ base: './src/content/materials', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    alsoKnownAs: z.string().optional(),
    goodAt: z.string(),
    usualFailure: z.string(),
    // Use when the research does not support a failure claim. Rendered as a
    // visible admission instead of an invented weakness.
    notSupported: z.string().optional(),
    // Foregrounded on the index. Reserved for materials that actually decide how
    // long a thing lasts — not every plastic a product happens to contain.
    focus: z.boolean().default(false),
    usedIn: z.array(z.string()).default([]), // product ids
    lastReviewed: date,
  }),
});

// A brand whose promise got smaller. The type enforces the rule that makes this
// section worth reading: both halves of the story need their own document. A
// grumble about a bad product is not an entry, and neither is a slogan.
const fallen = defineCollection({
  loader: glob({ base: './src/content/fallen', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string(),
    brand: z.string().optional(), // brand id, when the brand has a page here
    former: z.string(), // the promise as it was
    formerSourceId: z.string(), // link id for the document that shows it
    now: z.string(), // the promise as it stands
    nowSourceId: z.string(), // link id for the document that shows it
    // Only when a change was announced or reported with a date. Omitted means
    // "no dated announcement was found", and the page says exactly that. A
    // January 1 date is read as "the year is known, not the day".
    changedOn: date.optional(),
    // Further documents the entry relies on — an announcement, a second test.
    extraSourceIds: z.array(z.string()).default([]),
    impact: z.string(), // what it costs the person holding the receipt
    stillGoodAt: z.string(), // the fair hearing
    lastReviewed: date,
  }),
});

export const collections = { niches, products, brands, materials, fallen };
