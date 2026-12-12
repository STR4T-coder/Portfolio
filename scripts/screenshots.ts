import { chromium } from 'playwright';
import sharp from 'sharp';
import ipaddr from 'ipaddr.js';
import { lookup } from 'node:dns/promises';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { appendFile, copyFile, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import type { Capture } from '../src/portfolio';

const cache = '.portfolio/shots';
await mkdir(cache, {recursive:true});
const {captures}: {captures:Capture[]} = JSON.parse(await readFile('.portfolio/profile.json','utf8'));
const day = new Date().toISOString().slice(0,10);
const pending: Capture[] = [];
for (const item of captures) {
  const last = await readFile(`${cache}/${item.id}.txt`,'utf8').catch(()=>null);
  if (last !== `${day}:${item.revision}` || !existsSync(`${cache}/${item.id}.webp`)) pending.push(item);
}

async function publicAddress(host: string) {
  const addresses=await lookup(host,{all:true});
  return addresses.length>0 && addresses.every(a=>ipaddr.process(a.address).range()==='unicast');
}

async function capture(item: Capture) {
  const url=new URL(item.url);
  if(url.protocol!=='https:' || url.port || !await publicAddress(url.hostname)) throw Error('Expected a public HTTPS URL');
  const browser=await chromium.launch({channel:process.platform==='win32'?'msedge':undefined,env:{PATH:process.env.PATH,HOME:process.env.HOME,TEMP:process.env.TEMP}});
  try {
    const context=await browser.newContext({viewport:{width:1280,height:720},deviceScaleFactor:1,serviceWorkers:'block',acceptDownloads:false,reducedMotion:'reduce'});
    const page=await context.newPage();
    const hosts=new Map<string,Promise<boolean>>();
    await context.routeWebSocket('**/*',socket=>socket.close());
    await context.route('**/*',async route=>{
      const request=route.request();
      const target=new URL(request.url());
      if (target.protocol!=='https:' || target.port || !['GET','HEAD'].includes(request.method()) ||
          (request.isNavigationRequest() && target.origin!==url.origin)) return route.abort();
      if(!hosts.has(target.hostname)) hosts.set(target.hostname,publicAddress(target.hostname).catch(()=>false));
      if (!await hosts.get(target.hostname)) return route.abort();
      // Do not follow redirects to unchecked destinations.
      const response=await route.fetch({maxRedirects:0,timeout:15000}).catch(()=>null);
      if(!response || (response.status()>=300 && response.status()<400)) return route.abort();
      await route.fulfill({response});
    });
    const response=await page.goto(url.href,{waitUntil:'load',timeout:30000});
    if (!response?.ok() || new URL(page.url()).origin!==url.origin) throw Error('Page unavailable');
    await page.waitForFunction(()=>document.body.innerText.trim().length>40,null,{timeout:8000});
    await page.evaluate(()=>document.fonts.ready);
    if (/^(?:404|403|access denied|just a moment|sign in|page not found)/i.test(await page.title()) || await page.locator('input[type=password]').count()) throw Error('Login or error page');
    const frame=await page.screenshot({animations:'disabled',timeout:10000});
    const base=`${cache}/${item.id}`;
    await sharp(frame).webp({quality:87}).toFile(`${base}.tmp`);
    await rename(`${base}.tmp`,`${base}.webp`);
    await writeFile(`${base}.txt`,`${day}:${item.revision}`);
    console.log('Updated preview:',url.hostname);
  } finally {await browser.close()}
}

if(pending.length && process.env.GITHUB_ACTIONS) {
  try { execFileSync('npx',['playwright','install','--only-shell','chromium'],{stdio:'inherit'}); }
  catch { console.warn('Chromium installation failed; cached previews are available.'); }
}
let updated=false;
for(const item of pending) {
  try { await capture(item); updated=true; }
  catch(error) {console.warn(`Keeping fallback for ${item.id}:`,(error as Error).message.split('\n')[0]);}
}
if(updated && process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT,'updated=true\n');
const output = 'public/images/generated';
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
for(const {id} of captures) {
  const source=`${cache}/${id}.webp`;
  if (existsSync(source)) await copyFile(source,`${output}/${id}.webp`);
}
