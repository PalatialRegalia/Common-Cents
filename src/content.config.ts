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
    usedIn: z.array(z.string()).default([]), // product ids
    lastReviewed: date,
  }),
});

export const collections = { niches, products, brands, materials };
