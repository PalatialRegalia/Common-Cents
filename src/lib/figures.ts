// One technical drawing per niche, keyed by niche id so a page can only ever
// pick up its own plate. scripts/validate-content.mjs fails the build when a
// niche has no figure, which is what stops a new page shipping without one.
const figures = import.meta.glob<{ default: any }>('../figures/*.astro', { eager: true });

export function figureFor(nicheId: string) {
  return figures[`../figures/${nicheId}.astro`]?.default;
}
