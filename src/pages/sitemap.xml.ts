import type {APIRoute} from 'astro';
import {getCollection} from 'astro:content';
import {solarPages} from '../data/solar-pages';

const origin = 'https://brightsolar.com.ph';

export const GET: APIRoute = async () => {
  const articles = await getCollection('news', ({data}) => data.published);
  const paths = [
    '/',
    '/assessment/',
    '/solar-calculator/',
    '/news/',
    '/privacy/',
    ...solarPages.map((page) => `/${page.slug}/`),
    ...articles.map((article) => `/news/${article.data.slug}/`),
  ];
  const urls = [...new Set(paths)].sort();
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
};
