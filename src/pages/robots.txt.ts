import type { APIRoute } from 'astro';
import { isConfigured } from '../lib/site';

// A sitemap pointer is only useful once a real domain exists. While
// astro.config.mjs still carries the placeholder host, robots.txt says nothing
// about a sitemap rather than pointing crawlers at a domain nobody owns.
export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (isConfigured(site)) {
    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
    lines.push('', `Sitemap: ${new URL(`${basePath}/sitemap.xml`, site).href}`);
  }
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
