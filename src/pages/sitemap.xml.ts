import type { APIRoute } from 'astro';
import { loadPortfolio } from '../portfolio';

export const GET: APIRoute = async ({site}) => {
  const {projects} = await loadPortfolio();
  const paths = ['', ...projects.map(p=>`projects/${p.slug}/`)];
  const urls = paths.map(path=>`<url><loc>${new URL(import.meta.env.BASE_URL+path,site)}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,{headers:{'Content-Type':'application/xml'}});
};
