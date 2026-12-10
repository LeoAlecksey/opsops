import type { APIRoute } from 'astro';
import { courses } from '../data/courses';
import { SITE } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  // Static pages change with site deployments; course dates come from their content.
  const siteUpdatedAt = new Date().toISOString().slice(0, 10);
  const staticPaths = ['/', '/courses/', '/opsdeck/', '/opsopsai/', '/about/', '/community/'];
  const pages = [
    ...staticPaths.flatMap((path) => [
      { path, lastmod: siteUpdatedAt },
      { path: `/en${path}`, lastmod: siteUpdatedAt },
    ]),
    ...courses.map((course) => ({ path: `/courses/${course.slug}/`, lastmod: course.updatedAt ?? SITE.dataCheckedAt })),
    ...courses.map((course) => ({ path: `/en/courses/${course.slug}/`, lastmod: course.updatedAt ?? SITE.dataCheckedAt })),
  ];
  const absoluteUrl = (path: string) => new URL(base + path, site).href;
  const escapeXml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]!);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(({ path, lastmod }) => {
  const ruPath = path.startsWith('/en/') ? path.slice(3) : path;
  const enPath = `/en${ruPath}`;
  return `  <url><loc>${escapeXml(absoluteUrl(path))}</loc><lastmod>${lastmod}</lastmod><xhtml:link rel="alternate" hreflang="ru" href="${escapeXml(absoluteUrl(ruPath))}"/><xhtml:link rel="alternate" hreflang="en" href="${escapeXml(absoluteUrl(enPath))}"/></url>`;
}).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
