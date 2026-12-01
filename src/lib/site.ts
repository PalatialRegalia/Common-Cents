import linksData from '../data/links.json';
import pricesData from '../data/prices.json';

export const SITE = {
  name: 'Common Cents',
  tagline: 'Durable gear, researched once, so nobody has to repeat it.',
  description:
    'A small research library of durable goods: what breaks, which materials matter, what is worth buying, and what is still unverified.',
};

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
};

export function axisLabel(axis: string): string {
  return AXIS_LABELS[axis] ?? axis;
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
