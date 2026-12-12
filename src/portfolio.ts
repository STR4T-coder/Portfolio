import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { siteConfig } from './config';
import { calendar, githubProfile, type Repo } from './activity';

const labels = siteConfig.sync;
type ConfigProject = typeof siteConfig.projects[number];
type Story = 'problem'|'solution'|'contribution';
export type Project = Omit<ConfigProject,Story> & Partial<Pick<ConfigProject,Story>> & {captureId?:string; updated?:string};
export type Capture = { id: string; url: string; revision: string };

function json(text?: string|null) {
  try {
    const value = JSON.parse(text || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}
const clean = (value: unknown, limit=90) => typeof value === 'string' ? value.trim().slice(0,limit) : '';

function intro(markdown?: string|null) {
  const prose = markdown?.replace(/```[\s\S]*?```|<!--[\s\S]*?-->/g,'')
    .replace(/!\[[^\]]*\]\([^)]*\)|<[^>]*>/g,'').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1')
    .split(/\r?\n\s*\r?\n/).map(p=>p.replace(/^#.*$/gm,'').replace(/[*_`]/g,'').replace(/\s+/g,' ').trim())
    .find(p=>p.length>25 && !/^[-|>!#\[]/.test(p));
  return prose && prose.length>240 ? prose.slice(0,237).replace(/\s+\S*$/,'')+'…' : prose;
}

function section(markdown: string | null | undefined, titles: string[]) {
  const lines = markdown?.replace(/```[\s\S]*?```/g,'').split(/\r?\n/) ?? [];
  const start = lines.findIndex(line => titles.includes(line.replace(/^#{1,6}\s+/, '').trim().toLowerCase()) && line.startsWith('#'));
  if (start < 0) return undefined;
  return intro(lines.slice(start + 1).join('\n').split(/^#{1,6}\s/m)[0]);
}

function stackFor(repo: Repo) {
  const manifest = json(repo.manifest?.text);
  const keys = new Set([...Object.keys(manifest.dependencies || {}), ...Object.keys(manifest.devDependencies || {}),
    ...(repo.repositoryTopics?.nodes.map(t=>t.topic.name) ?? [])]);
  const tech:Record<string,string> = {astro:'Astro',react:'React',next:'Next.js',vue:'Vue',svelte:'Svelte',typescript:'TypeScript',tailwindcss:'Tailwind CSS',hono:'Hono','@supabase/supabase-js':'Supabase',supabase:'Supabase',docker:'Docker',fastapi:'FastAPI',laravel:'Laravel',wrangler:'Cloudflare Workers'};
  const tools = Object.entries(tech).filter(([key])=>keys.has(key)).map(([,label])=>label);
  return [...new Set([...tools,...(repo.languages?.nodes.map(l=>l.name) ?? [])])].slice(0,7);
}

function website(raw?:string|null) {
  try {
    const url = new URL(raw || '');
    if (url.protocol==='https:' && !url.username && !url.password && !url.port) return url;
  } catch { /* No project website. */ }
}

export function featured(repos: (Repo & {pinned:boolean})[]) {
  const projects: Project[] = [];
  const captures: Capture[] = [];
  for (const repo of repos) {
    if (repo.visibility!=='PUBLIC' || labels.skip.includes(repo.nameWithOwner)) continue;
    const code = `https://github.com/${repo.nameWithOwner}`;
    const local = siteConfig.projects.find(p=>p.links.some(l=>l.href===code));
    if (!repo.pinned && !local?.alwaysFeature) continue;
    const options = json(repo.settings?.text);
    const name = clean(options.title) || local?.name || repo.nameWithOwner.split('/')[1];
    const site = website(repo.homepageUrl) ?? website(local?.links.find(l=>l.href!==code)?.href);
    const preview = clean(options.preview,500) || local?.preview;
    let demo = site;
    if (site && preview?.startsWith('/') && !/[\\\r\n]/.test(preview) && !preview.startsWith('//')) {
      const candidate = new URL(preview,site);
      if (candidate.origin===site.origin) demo=candidate;
    }
    const stack = Array.isArray(options.stack) ? options.stack.map((s:unknown)=>clean(s,40)).filter(Boolean).slice(0,8) : [];
    const mock = options.mockData === true || local?.mockData;
    const status = clean(options.status) || local?.subtitle || labels.pinned;
    const links = [{label:labels.code,href:code}];
    if (site) links.unshift({label:mock?labels.demo:labels.live,href:(mock?demo!:site).href});
    let captureId: string | undefined;
    if (demo && !local?.simulation && options.preview !== false) {
      captureId = createHash('sha256').update(`${repo.nameWithOwner}:${demo.href}`).digest('hex').slice(0,20);
      captures.push({id:captureId,url:demo.href,revision:repo.pushedAt || ''});
    }
    projects.push({
      alwaysFeature:local?.alwaysFeature, simulation:local?.simulation,
      slug:local?.slug ?? repo.nameWithOwner.toLowerCase().replace('/', '--'),
      updated:repo.pushedAt?.slice(0,10),
      problem:clean(options.problem,700)||local?.problem||section(repo.readme?.text,['problem','the problem','motivation']),
      solution:clean(options.solution,700)||local?.solution||section(repo.readme?.text,['solution','the solution','how it works','workflow']),
      contribution:local?.contribution || (code.startsWith(`${siteConfig.social.github}/`) ? clean(options.contribution,700) : undefined),
      name, role:clean(options.role)||local?.role||repo.nameWithOwner,
      subtitle:mock ? `${status} · ${labels.mock}` : status,
      description:clean(options.description,420)||local?.description||clean(repo.description,420)||intro(repo.readme?.text)||labels.fallback,
      stack:stack.length ? stack : local?.stack ?? stackFor(repo), links, note:'',
      image:local?.image||'', imageAlt:clean(options.imageAlt,200)||local?.imageAlt||`${labels.alt}: ${name}`,
      captureId,
    });
  }
  projects.sort((a,b)=>Number(!!b.alwaysFeature)-Number(!!a.alwaysFeature));
  return {projects,captures};
}

export async function snapshot() {
  const {days,repos} = await githubProfile(siteConfig.social.github);
  return { days, ...featured(repos), repos: repos.map(({nameWithOwner,description,stargazerCount,primaryLanguage,pinned,visibility})=>
    ({nameWithOwner,description,stargazerCount,primaryLanguage,pinned,visibility})) };
}

export type Snapshot = Awaited<ReturnType<typeof snapshot>>;
let loaded: Promise<Snapshot> | undefined;
export function loadPortfolio() {
  return loaded ??= readPortfolio();
}
async function readPortfolio(): Promise<Snapshot> {
  const path = '.portfolio/profile.json';
  if (process.env.GITHUB_ACTIONS || existsSync(path)) {
    const data: Snapshot = JSON.parse(readFileSync(path,'utf8'));
    for (const project of data.projects) {
      const image = `/images/generated/${project.captureId}.webp`;
      if (project.captureId && existsSync(`public${image}`)) project.image = image;
    }
    return data;
  }
  return snapshot().catch(async () => ({
    days: (await calendar(siteConfig.social.github).catch(()=>[])).map(day=>({...day, level:Number(day.level)})),
    repos: [], projects:siteConfig.projects, captures:[],
  }));
}
