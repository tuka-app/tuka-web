// @ts-check
import { defineConfig } from 'astro/config';

// Static pages at the addresses the app opens: /privacy/ and /en/privacy/,
// trailing slash included.
export default defineConfig({
  site: 'https://tuka.app',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
