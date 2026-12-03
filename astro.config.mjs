// @ts-check
import { defineConfig } from 'astro/config';

// Static output only. No integrations, no adapters, no client-side scripts.
// Set SITE_URL at build time once a domain exists: canonical URLs, og:url and
// the sitemap pointer in robots.txt are suppressed while this is a placeholder.
//   SITE_URL=https://example.com npm run build
export default defineConfig({
  site: process.env.SITE_URL || 'https://commoncents.example',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'css-variables' } },
});

