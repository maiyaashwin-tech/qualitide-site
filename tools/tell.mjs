// tells Bing and the others who share its news (IndexNow) that our pages are new or changed. run it when a change is live, not before:
//   node tools/tell.mjs            every page in the sitemap
//   node tools/tell.mjs /pricing/  only these
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), host = 'qualitidestudio.com', key = fs.readdirSync(root).map(f => f.match(/^([0-9a-f]{32})\.txt$/)?.[1]).find(Boolean);
const urls = process.argv.length > 2 ? process.argv.slice(2).map(p => `https://${host}${p}`) : [...fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls }) });
console.log(`${urls.length} addresses, answer ${r.status}${[200, 202].includes(r.status) ? ', received' : ': ' + await r.text()}`);
