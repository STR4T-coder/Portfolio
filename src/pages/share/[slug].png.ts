import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { loadPortfolio, type Project } from '../../portfolio';
import { siteConfig as site } from '../../config';

export async function getStaticPaths() {
  const {projects} = await loadPortfolio();
  return [{params:{slug:'portfolio'}, props:{project:null}}, ...projects.map(project=>({params:{slug:project.slug}, props:{project}}))];
}

const escape = (value:string) => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const shorten = (text:string,n:number) => escape(text.length>n ? text.slice(0,n-1)+'…' : text);

export const GET: APIRoute = async ({props}) => {
  const p = props.project as Project|null;
  const title = p?.name ?? site.name;
  const subtitle = p?.subtitle ?? site.title;
  const label = p ? site.name : site.details.portfolio;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#362265"/><stop offset=".6" stop-color="#10101e"/><stop offset="1" stop-color="#0a283c"/></linearGradient>
      <linearGradient id="accent"><stop stop-color="#d4b6ff"/><stop offset="1" stop-color="#81d8ff"/></linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <g stroke="url(#accent)" fill="none" opacity=".23">${Array.from({length:27},(_,i)=>`<path d="M0 ${500+6*i} Q 620 ${330+12*i} 1200 ${490-5*i}"/>`).join('')}</g>
    <g font-family="sans-serif" fill="#f6f5ff">
      <rect x="78" y="77" width="14" height="35" rx="7" fill="#c1afff"/>
      <text x="115" y="106" font-size="31">${escape(label)}</text>
      <text x="72" y="286" font-size="${Math.min(98,Math.floor(1370/Math.min(30,title.length)))}" font-weight="bold">${shorten(title,30)}</text>
      <text x="78" y="361" font-size="34" fill="url(#accent)">${shorten(subtitle,48)}</text>
      <text x="78" y="557" font-size="26">${escape(site.social.github.replace('https://',''))}</text>
    </g>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png),{headers:{'Content-Type':'image/png'}});
};
