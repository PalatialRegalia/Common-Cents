// @ts-check
import { defineConfig } from 'astro/config';

// Static output only. No integrations, no adapters, no client-side scripts.
// Set SITE_URL at build time once a domain exists: canonical URLs, og:url and
// the sitemap pointer in robots.txt are suppressed while this is a placeholder.
//   SITE_URL=https://example.com npm run build
//
// BASE_PATH exists for hosts that serve the site from a subdirectory — GitHub
// Pages project sites do. It is '/' by default, so a normal build is unchanged.
// The trailing slash is forced here because every link is built as
// `${import.meta.env.BASE_URL}path`, and a base without one produces
// "/Common-Centsniches" — which 404s. Normalising once beats remembering in 60 places.
const rawBase = process.env.BASE_PATH || '/';
const BASE_PATH = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  site: process.env.SITE_URL || 'https://commoncents.example',
  base: BASE_PATH,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'css-variables' } },
});

