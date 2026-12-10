import type { APIRoute } from 'astro';
import { courses } from '../data/courses';
import { SITE } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const pages = [
    ...['/', '/courses/', '/opsdeck/', '/opsopsai/', '/about/', '/community/', '/en/', '/en/courses/', '/en/opsdeck/', '/en/opsopsai/', '/en/about/', '/en/community/'].map((path) => ({ path, lastmod: SITE.dataCheckedAt })),
    ...courses.map((course) => ({ path: `/courses/${course.slug}/`, lastmod: course.updatedAt ?? SITE.dataCheckedAt })),
    ...courses.map((course) => ({ path: `/en/courses/${course.slug}/`, lastmod: course.updatedAt ?? SITE.dataCheckedAt })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path, lastmod }) => `  <url><loc>${new URL(base + path, site).href}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
