// @ts-check
import { defineConfig } from 'astro/config';

// The published site counts visits only with a PostHog token (README); an
// empty one is fine locally, so this only warns.
if (process.argv.includes('build') && !process.env.PUBLIC_POSTHOG_TOKEN) {
  console.warn('PUBLIC_POSTHOG_TOKEN is empty: no question about statistics, and no counting.');
}

// Static pages at the addresses the app opens: /privacy/ and /en/privacy/,
// trailing slash included.
export default defineConfig({
  site: 'https://tuka.app',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
