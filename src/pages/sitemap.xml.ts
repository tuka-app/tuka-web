// The pages, for search engines.
import { site } from '../config';

const pages = ['/', '/en/', '/privacy/', '/en/privacy/', '/data/', '/en/data/'];

export function GET() {
  const urls = pages.map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
