import linksData from '../data/links.json';
import pricesData from '../data/prices.json';

export const SITE = {
  name: 'Common Cents',
  tagline: 'Durable gear, researched once, so nobody has to repeat it.',
  description:
    'A small research library of durable goods: what breaks, which materials matter, what is worth buying, and what is still unverified.',
};

/**
 * The site URL in astro.config.mjs is a placeholder until a domain exists.
 * Nothing that would be wrong on the live site (canonical, og:url, a sitemap
 * pointer in robots.txt) is emitted while this host is still in use.
 */
export const PLACEHOLDER_HOST = 'commoncents.example';

/** True only when astro.config.mjs was built with a real SITE_URL. */
export function isConfigured(site: URL | undefined): site is URL {
  return Boolean(site) && site!.hostname !== PLACEHOLDER_HOST;
}

export type Link = {
  id: string;
  label: string;
  url: string;
  affiliate: boolean;
  retailer: string;
  verified: boolean;
};

export type Observation = {
  on: string;
  amount: number;
  amountHigh?: number;
  available?: boolean;
  method: string;
  note?: string;
};

export type PriceEntry = {
  currency: string;
  variant: string;
  target?: { adapter: string; url: string; linkId?: string };
  lastChecked: string;
  observations: Observation[];
};

export const links: Link[] = linksData.links as Link[];
export const prices: Record<string, PriceEntry> = pricesData.products as Record<
  string,
  PriceEntry
>;

const linkById = new Map(links.map((l) => [l.id, l]));

export function getLink(id: string | undefined): Link | undefined {
  if (!id) return undefined;
  return linkById.get(id);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Deterministic date formatting — never locale-dependent. */
export function formatDate(value: Date | string): string {
  const d = typeof value === 'string' ? new Date(`${value.slice(0, 10)}T00:00:00Z`) : value;
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function isoDate(value: Date | string): string {
  return typeof value === 'string' ? value.slice(0, 10) : value.toISOString().slice(0, 10);
}

export function money(amount: number, currency = 'USD'): string {
  const symbol = currency === 'USD' ? '$' : '';
  return `${symbol}${amount.toFixed(2)}`;
}

/** The newest observation, i.e. what the page should show. */
export function currentPrice(priceId: string) {
  const entry = prices[priceId];
  if (!entry) return undefined;
  const observations = entry.observations ?? [];
  const latest = observations[observations.length - 1];
  if (!latest) return { entry, latest: undefined };
  return { entry, latest };
}

/** Distinct price points for the history strip, oldest first. */
export function priceHistory(priceId: string): Observation[] {
  return prices[priceId]?.observations ?? [];
}

export function daysSince(iso: string): number {
  const then = new Date(`${iso.slice(0, 10)}T00:00:00Z`).getTime();
  const now = Date.now();
  return Math.floor((now - then) / 86_400_000);
}

export const AXIS_LABELS: Record<string, string> = {
  durability: 'Durability',
  value: 'Value',
  performance: 'Performance',
  warranty: 'Warranty',
  reliability: 'Reliability',
  simplicity: 'Simplicity',
  repairability: 'Repairability',
  weight: 'Weight',
  'weather-resistance': 'Weather resistance',
  capacity: 'Capacity',
  cleanability: 'Cleanability',
  ergonomics: 'Ergonomics',
};

export function axisLabel(axis: string): string {
  return AXIS_LABELS[axis] ?? axis;
}

/**
 * The niche frontmatter writes "Reliability is whether the flint sparks…".
 * Rendered next to a bold axis label that becomes "Reliability — Reliability is
 * whether…". Strip the leading restatement so the label is said once.
 */
export function axisReason(axis: string, sentence: string): string {
  const label = axisLabel(axis);
  const strip = new RegExp(`^${label}\\s+(is|are|means|matters|covers|decides)\\s+`, 'i');
  return sentence.replace(strip, '').replace(/^./, (c) => c.toLowerCase());
}

/**
 * A meta description is truncated by search engines around 155–160 characters,
 * so the tail is cut here at a word boundary instead of mid-word in the SERP.
 */
export function metaDescription(text: string, limit = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;
  const cut = clean.slice(0, limit);
  const space = cut.lastIndexOf(' ');
  const head = (space > 60 ? cut.slice(0, space) : cut).replace(/[,;:.\u2014\u2013-]+$/, '');
  return `${head}…`;
}

export type Stock = 'in-stock' | 'out-of-stock' | 'unknown';

/**
 * Availability comes from the same observation as the price, so a page can
 * never show a number and a stock state that were recorded on different days.
 * "unknown" is the default: most observations record a price, not a stock level.
 */
export function stockFor(priceId: string): Stock {
  const observations = prices[priceId]?.observations ?? [];
  const latest = observations[observations.length - 1];
  if (!latest || latest.available === undefined) return 'unknown';
  return latest.available ? 'in-stock' : 'out-of-stock';
}

/**
 * The link a buyer should be sent to: a registered retailer/affiliate link if
 * one exists, otherwise the source the price was read from (a manufacturer
 * page), so a page never ends without a next step.
 */
export function offerIdFor(priceId: string, affiliateLinkIds: string[] = []): string | undefined {
  if (affiliateLinkIds.length > 0) return affiliateLinkIds[0];
  return prices[priceId]?.target?.linkId;
}

/**
 * How a rank may be described. A product that is the only one sourced for its
 * niche has not been compared against anything, so calling it "#1" would be the
 * invented order this site refuses to print.
 */
export function rankPhrase(
  product: { rankStatus: 'ranked' | 'unranked'; rank?: number },
  totalRanked: number
): string {
  if (product.rankStatus !== 'ranked') return 'unranked reference';
  if (totalRanked < 2) return 'only product sourced';
  return `ranked #${product.rank} of ${totalRanked}`;
}

/** Text, not colour, carries the meaning of a score. */
export function scoreWord(value: number | 'n/a'): string {
  if (value === 'n/a') return 'not applicable';
  if (value === 5) return 'excellent for this job';
  if (value === 4) return 'good, with a real caveat';
  if (value === 3) return 'acceptable, with a named compromise';
  if (value === 2) return 'weak';
  return 'poor for this job';
}
