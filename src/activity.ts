import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

type Blob = {text:string|null}|null;
export type Repo = {
  nameWithOwner: string; visibility: string; description: string | null;
  primaryLanguage: {name: string} | null; stargazerCount: number;
  homepageUrl?:string; pushedAt?:string;
  readme?:Blob; settings?:Blob; manifest?:Blob;
  languages?:{nodes:{name:string}[]}; repositoryTopics?:{nodes:{topic:{name:string}}[]};
};
type Day = {date: string; contributionCount: number; contributionLevel: string};
type Profile = {
  pinnedItems: {nodes: Repo[]};
  repositories: {nodes: Repo[]; pageInfo: {hasNextPage: boolean; endCursor: string}};
  contributionsCollection: {contributionCalendar: {weeks: {contributionDays: Day[]}[]}};
};
const query = `query($login:String!, $after:String, $first:Boolean!) {
  user(login:$login) {
    pinnedItems(first:6,types:[REPOSITORY]) @include(if:$first) {nodes {... on Repository {
      ...Card homepageUrl pushedAt
      languages(first:5,orderBy:{field:SIZE,direction:DESC}) {nodes {name}}
      repositoryTopics(first:12) {nodes {topic {name}}}
      readme: object(expression:"HEAD:README.md") {... on Blob {text}}
      settings: object(expression:"HEAD:portfolio.json") {... on Blob {text}}
      manifest: object(expression:"HEAD:package.json") {... on Blob {text}}
    }}}
    repositories(first:100,after:$after,privacy:PUBLIC,ownerAffiliations:[OWNER],orderBy:{field:PUSHED_AT,direction:DESC}) {
      nodes {...Card} pageInfo {hasNextPage endCursor}
    }
    contributionsCollection @include(if:$first) {contributionCalendar {weeks {
      contributionDays {date contributionCount contributionLevel}
    }}}
  }
}
fragment Card on Repository {nameWithOwner visibility description primaryLanguage {name} stargazerCount}`;

// Server-side only. GitHub Actions supplies a repository-scoped token to gh.
export async function githubProfile(profile: string) {
  const login = new URL(profile).pathname.slice(1);
  const repos = new Map<string, Repo & {pinned:boolean}>();
  const days: {date:string; count:number; level:number}[] = [];
  const levels = ['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE'];
  let cursor = '';
  do {
    const args = ['api','graphql','-f',`query=${query}`,'-f',`login=${login}`,'-F',`first=${!cursor}`];
    if (cursor) args.push('-f', `after=${cursor}`);
    const { stdout } = await promisify(execFile)('gh',args,{timeout:30000,maxBuffer:16*1024*1024});
    const {data,errors} = JSON.parse(stdout);
    if (errors?.length || !data?.user) throw new Error('Incomplete GitHub response');
    const user: Profile = data.user;
    const pins = user.pinnedItems?.nodes ?? [];
    for (const repo of [...pins, ...user.repositories.nodes]) {
      if (repo?.visibility !== 'PUBLIC' || repos.has(repo.nameWithOwner)) continue;
      repos.set(repo.nameWithOwner,{...repo,pinned:pins.includes(repo)});
    }
    if (!cursor) {
      for (const week of user.contributionsCollection.contributionCalendar.weeks) {
        for (const d of week.contributionDays) days.push({date:d.date,count:d.contributionCount,level:levels.indexOf(d.contributionLevel)});
      }
    }
    const page = user.repositories.pageInfo;
    cursor = page.hasNextPage ? page.endCursor : '';
  } while (cursor);
  if (!days.length) throw new Error('Missing contribution calendar');
  return {days, repos: [...repos.values()]};
}

export async function calendar(profile: string) {
  const user = new URL(profile).pathname.slice(1);
  const response = await fetch(`https://github.com/users/${user}/contributions`, {
    headers: { 'Accept-Language': 'en-US' }, signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(`Contribution calendar: ${response.status}`);
  const html = await response.text();
  const counts = new Map<string, number>();
  for (const [, id, amount] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/gi)) {
    counts.set(id, amount.toLowerCase() === 'no' ? 0 : Number(amount.replaceAll(',', '')));
  }
  const days = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d\d-\d\d)"/)?.[1];
    const level = cell.match(/data-level="([0-4])"/)?.[1];
    const count = counts.get(cell.match(/\bid="([^"]+)"/)?.[1] ?? '');
    if (date && level && count !== undefined) days.push({date, level, count});
  }
  if (days.length < 365) throw new Error('Incomplete GitHub calendar');
  return days.sort((a,b) => a.date.localeCompare(b.date));
}
