import { SITE, localize } from '#lib/paths.js';

export const prerender = true;

const PAGES = ['/', '/services', '/team', '/insights', '/tools', '/about', '/contact', '/legal',
  '/article-inspection-minutes', '/article-permit-and-clearing', '/article-before-you-buy'];

export const GET = () => {
  const urls = PAGES.flatMap((path) => {
    const alternates = ['en', 'id']
      .map((lang) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${localize(lang, path)}"/>`)
      .join('');
    return ['en', 'id'].map((lang) => `<url><loc>${SITE}${localize(lang, path)}</loc>${alternates}</url>`);
  }).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml' } }
  );
};
