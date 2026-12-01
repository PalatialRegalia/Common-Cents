// @ts-check
import { defineConfig } from 'astro/config';

// Static output only. No integrations, no adapters, no client-side scripts.
export default defineConfig({
  site: 'https://commoncents.example', // placeholder: change when you have a domain
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'css-variables' } },
});
