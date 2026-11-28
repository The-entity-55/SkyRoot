// Export transparent, reduced-motion/print posters using the actual story rig.
// Set CHROME_PATH to a Chromium executable if Chrome isn't in its usual location.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openChromium } from './chromium.mjs';
import ts from 'typescript';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const pageHtml = `<!doctype html><meta charset="utf-8"><script type="importmap">{"imports":{"three":"/three.module.js"}}</script><canvas width="1200" height="900"></canvas><script type="module">
  import { createIllustration } from '/illustration'; import { chapters } from '/chapters';
  const c = document.querySelector('canvas'), scene = createIllustration(c,{capture:true}); scene.resize(1200,900);
  window.ids = chapters.map(c => c.id);
  window.take = i => { const {pins} = scene.draw(i, 1.4); return {image:c.toDataURL('image/png').split(',')[1], pins:pins.map(({part,x,y})=>({part,x:+x.toFixed(3),y:+y.toFixed(3)}))}; };
</script>`;
const entries = new Map([
  ...['illustration','model','direction','livery'].map(name => ['/'+name, `lib/flight/${name}.ts`]),
  ['/chapters','lib/chapters.ts'], ['/three.module.js','node_modules/three/build/three.module.js'], ['/three.core.js','node_modules/three/build/three.core.js'],
]);
const server = createServer(async (req,res) => {
  try {
    if (req.url === '/') {res.writeHead(200,{'Content-Type':'text/html'}); res.end(pageHtml); return;}
    const file = entries.get(req.url); if (!file) {res.writeHead(404); res.end(); return;}
    const source = await readFile(resolve(root,file),'utf8');
    res.writeHead(200,{'Content-Type':'text/javascript'}); res.end(file.endsWith('.ts') ? ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText : source);
  } catch (e) {res.writeHead(500); res.end(String(e));}
});
await new Promise(r => server.listen(0,'127.0.0.1',r));
let browser;
try {
  browser = await openChromium();
  const page = await browser.newPage(); page.on('pageerror',e=>console.error(e));
  await page.goto(`http://127.0.0.1:${server.address().port}`); await page.waitForFunction(()=>typeof window.take === 'function');
  const ids = await page.evaluate(()=>window.ids), markers = [];
  const folder = resolve(root,'public/plates'); await mkdir(folder,{recursive:true});
  for (const [i,id] of ids.entries()) {
    const {image,pins} = await page.evaluate(i=>window.take(i),i); markers.push(pins);
    await sharp(Buffer.from(image,'base64')).webp({quality:90,alphaQuality:97,effort:5}).toFile(resolve(folder,`${id}.webp`));
  }
  await writeFile(resolve(root,'lib/flight/plates.json'),JSON.stringify(markers,null,2)+'\n');
  console.log(`Rendered ${ids.length} chapter illustrations and their annotation anchors.`);
} finally { await browser?.close(); server.close(); }
