import type { APIRoute } from 'astro';
import { getWorks } from '../lib/works';
import { categories } from '../data/categories';

export const GET: APIRoute = async ({ site }) => {
  const works = await getWorks();
  const u = (p: string) => new URL(p, site).href;
  const pages = ['/', '/book/', '/shop/', '/about/', '/play/', '/newyear/', ...Object.values(categories).map((c) => `/${c.slug}/`)];
  const urls = [
    ...pages.map((p) => `<url><loc>${u(p)}</loc></url>`),
    ...works.map((w) => `<url><loc>${u(`/works/${w.id}/`)}</loc><lastmod>${w.data.date.toISOString().slice(0, 10)}</lastmod></url>`),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
