import {mkdir,writeFile} from 'node:fs/promises';
import { snapshot } from '../src/portfolio';

const data = await snapshot();
await mkdir('.portfolio',{recursive:true});
await writeFile('.portfolio/profile.json', JSON.stringify(data));
console.log(`Synced ${data.repos.length} public repositories, ${data.projects.length} featured projects, ${data.captures.length} preview targets.`);
