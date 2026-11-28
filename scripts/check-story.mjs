// Run against a served production export. Set CAPTURE_DIR to save visual checks.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { openChromium } from './chromium.mjs';

const url = process.argv[2] || 'http://127.0.0.1:3000';
const folder = process.env.CAPTURE_DIR;
if (folder) await mkdir(folder,{recursive:true});
const browser = await openChromium();
const faults = [];
function watch(page) {
  page.on('pageerror', e=>faults.push(e.message));
  page.on('console', m=>{if (m.type() === 'error') faults.push(m.text());});
  page.on('response', r=>{if(r.status()>=400 && new URL(r.url()).origin===new URL(url).origin) faults.push(`${r.status()} ${r.url()}`);});
}
async function capture(page,name) { if (folder) await page.screenshot({path:join(folder,`${name}.png`),animations:'disabled'}); }
const current = (page,id) => page.waitForFunction(id=>document.querySelector('.chapter-rail [aria-current]')?.getAttribute('href') === `#${id}`,id);
const at = (page,id) => page.locator(`#${id}`).evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
async function fits(page) {
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), 'The document must fit the viewport');
}
async function checkTouchScrub(page) {
  await at(page,'vikram-2'); await current(page,'vikram-2');
  const stage = page.locator('.live-frame[data-on]'), box = await stage.boundingBox();
  const input = await page.context().newCDPSession(page);
  const touch = (type,offset) => input.send('Input.dispatchTouchEvent',{type,touchPoints:offset === undefined ? [] : [{x:box.width/2,y:box.y+box.height-16-offset}]});
  await touch('touchStart',0);
  try {
    for (const offset of [80,160,240]) await touch('touchMove',offset);
    // The first-stage label fades in before the chapter counter changes.
    await page.waitForFunction(()=>{
      const opacity = Number(document.querySelector('.live-surface .pin:not([hidden])')?.style.opacity);
      return opacity > 0 && opacity < 1;
    });
    await current(page,'vikram-2');
    assert.ok(Math.abs((await stage.boundingBox()).y-box.y)<1, 'The rocket stage must stay pinned during a swipe');
    for (const offset of [160,80,0]) await touch('touchMove',offset);
    await page.waitForFunction(()=>!document.querySelector('.live-surface .pin:not([hidden])'));
  } finally { await touch('touchEnd'); await input.detach(); }
}
try {
  const page=await browser.newPage({viewport:{width:1920,height:916}}); watch(page);
  await page.goto(url); await page.locator('.live-frame[data-on]').waitFor(); await page.evaluate(()=>document.fonts.ready);
  const all=await page.locator('[data-stop]').evaluateAll(nodes=>nodes.map(n=>n.id)); assert.equal(all.length,29);
  assert.deepEqual(await page.locator('a[href^="#"]').evaluateAll(nodes=>nodes.filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash)),[]);
  await fits(page); await capture(page,'desktop-opening');

  // Pick a point on the painted airframe rather than hovering the whole canvas.
  const aim=await page.locator('#top .poster-image').evaluate(img=>{
    const r=img.parentElement.getBoundingClientRect(), c=document.createElement('canvas');c.width=120;c.height=90;
    const ctx=c.getContext('2d');ctx.drawImage(img,0,0,120,90);const line=ctx.getImageData(0,52,120,1).data;
    const hits=Array.from({length:120},(_,x)=>x).filter(x=>line[x*4+3]>210);return {x:r.left+r.width*(hits[0]+hits.at(-1)+1)/240,y:r.top+r.height*52.5/90};
  });
  await page.mouse.move(aim.x,aim.y);await page.locator('#top[data-tracking]').waitFor();
  await page.mouse.move(aim.x+12,aim.y-20,{steps:5});
  assert.ok(await page.locator('#top').evaluate(el=>parseFloat(el.style.getPropertyValue('--steer-x'))>0 && parseFloat(el.style.getPropertyValue('--steer-y'))<0));
  const pause=page.getByRole('button',{name:'Pause hero animation'}); await pause.click();
  assert.equal(await page.locator('.sky-rays path').first().evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  // The transparent canvas also composites the sky and navigation. Sample
  // the visible airframe and allow the compositor's subpixel rounding.
  const clip={x:Math.round(aim.x)-80,y:Math.round(aim.y)-80,width:160,height:160};
  const airframe=async()=>sharp(await page.screenshot({clip})).removeAlpha().raw().toBuffer();
  const still1=await airframe();await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const still2=await airframe();assert.ok(still1.every((v,i)=>Math.abs(v-still2[i])<=4),'Pausing should hold the rendered model still');
  await page.getByRole('button',{name:'Resume hero animation'}).click();await page.waitForFunction(()=>getComputedStyle(document.querySelector('.sky-rays path')).animationPlayState==='running');

  const missions=page.locator('.missions-menu'); await missions.locator('summary').click(); await page.keyboard.press('Escape'); assert.equal(await missions.getAttribute('open'),null);
  await missions.locator('summary').click(); await missions.getByRole('link',{name:/Mission Aagaman/}).click();
  await current(page,'aagaman-ignition'); assert.equal(await missions.getAttribute('open'),null);
  await at(page,'vikram-2'); await current(page,'vikram-2'); await capture(page,'desktop-chapter');
  await at(page,'v1-exploded'); await current(page,'v1-exploded'); await page.waitForFunction(()=>document.querySelectorAll('.live-surface .pin:not([hidden])').length===8); await capture(page,'desktop-exploded');
  await page.locator('.footer-base').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'end'})); await capture(page,'desktop-footer');
  await page.getByRole('link',{name:'Back to top',exact:true}).click(); await current(page,'top');
  await page.close();

  const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}); watch(mobile);
  await mobile.goto(url); await mobile.locator('.live-frame[data-on]').waitFor(); await capture(mobile,'mobile-opening');
  const menu=mobile.locator('.small-menu'); await menu.locator('summary').tap(); await menu.getByRole('combobox').selectOption('v1-raman');
  await current(mobile,'v1-raman'); assert.equal(await menu.getAttribute('open'),null); await fits(mobile); await capture(mobile,'mobile-chapter');
  await checkTouchScrub(mobile);
  await mobile.emulateMedia({reducedMotion:'reduce'}); await mobile.locator('.live-frame').waitFor({state:'hidden'});
  await at(mobile,'the-family'); await current(mobile,'the-family'); await fits(mobile);
  assert.ok(await mobile.locator('#the-family .poster-image').evaluate(img=>getComputedStyle(img).visibility==='visible' && img.complete && img.naturalWidth>0));
  await mobile.setViewportSize({width:320,height:640}); await fits(mobile);
  await mobile.close();

  const staticPage=await browser.newPage({javaScriptEnabled:false,viewport:{width:1280,height:720}}); watch(staticPage);
  await staticPage.goto(url+'/#v2-payload'); assert.ok(await staticPage.getByRole('heading',{name:'Bigger satellites',exact:true}).isVisible());
  assert.ok(await staticPage.locator('#v2-payload .poster-image').evaluate(img=>img.complete && img.naturalWidth>0));
  await staticPage.close(); assert.deepEqual(faults,[]); console.log('Passed: 29 chapters, live models, directional hover, motion controls, mission/index navigation, mobile touch scrubbing, reduced motion and no-JavaScript illustrations.');
} finally {await browser.close();}
