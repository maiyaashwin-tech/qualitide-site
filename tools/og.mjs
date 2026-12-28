// Makes the five pictures that show when a page is shared:  node tools/og.mjs
// Run it after tools/build.mjs whenever a headline or a price on a card changes. tools/check.mjs says NO while a picture still shows the old words.
// It needs Chrome and Playwright, so it runs in Claude's workspace, not on GitHub.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), { chromium } = createRequire(process.env.NODE_TOOLS || '/opt/npm-tools/node_modules/')('playwright');
const TYPE = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', woff2: 'font/woff2' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f) || !TYPE[f.split('.').pop()]) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] }); fs.createReadStream(f).pipe(r) }).listen(0);
const base = `http://localhost:${srv.address().port}`, b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] }), c = await b.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2, reducedMotion: 'reduce' }), words = {};
await c.route(/^https?:\/\/(?!localhost)/, r => r.abort());
for (const [k, p] of [['launch', '/launch-films/'], ['monthly', '/monthly-motion/'], ['creative', '/creative-films/'], ['pricing', '/pricing/'], ['films', '/films/']]) {
  const g = await c.newPage(); await g.goto(base + p, { waitUntil: 'load' });
  await g.addStyleTag({ content: `.top{display:none!important}.wall{padding:26px 34px 0!important;height:630px;overflow:hidden}.card{min-height:${k === 'films' ? 400 : 352}px!important}.card h1{font-size:${k === 'films' ? 112 : 104}px!important}video::-webkit-media-controls{display:none!important}.slot{width:128px!important}.first{padding-top:0!important}.sec,.dials{display:none!important}` });
  await g.evaluate(k => { document.querySelectorAll('video').forEach(v => v.removeAttribute('controls')); if (k !== 'films') return; const s = document.createElement('div'); s.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin:22px 0'; for (const id of ['koido', 'faceup', 'clew', 'bloomday']) { const i = new Image(); i.src = `/posters/${id}.jpg`; i.style.cssText = 'width:100%;display:block'; s.append(i) } document.querySelector('.wall').append(s); document.querySelector('.pack').style.filter = 'none' }, k);
  await g.evaluate(() => document.fonts.ready); await g.waitForTimeout(900); const shot = await g.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } });
  const jpg = await g.evaluate(async s => { const i = await createImageBitmap(await (await fetch(s)).blob(), { resizeWidth: 1200, resizeHeight: 630, resizeQuality: 'high' }), v = document.createElement('canvas'); v.width = 1200; v.height = 630; v.getContext('2d').drawImage(i, 0, 0); return v.toDataURL('image/jpeg', .88).split(',')[1] }, 'data:image/png;base64,' + shot.toString('base64'));
  fs.writeFileSync(path.join(ROOT, `og/${k}.jpg`), Buffer.from(jpg, 'base64')); words[k] = card(fs.readFileSync(path.join(ROOT, p, 'index.html'), 'utf8')); await g.close();
}
await b.close(); srv.close(); fs.writeFileSync(path.join(ROOT, 'og/words.json'), JSON.stringify(words, null, 1) + '\n'); console.log('five sharing pictures made');
// the words on the card, as the check reads them too
function card(s) { return (s.match(/<section class="wall">[\s\S]*?<\/section>/) || [''])[0].replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() }
