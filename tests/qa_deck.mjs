// qa_deck.mjs — render a deck in Chromium, exercise every slide/scene, capture errors + shots
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';
import { basename } from 'node:path';

const file = process.argv[2];
const outDir = process.argv[3] || './qa-out';
if (!file) { console.error('usage: node qa_deck.mjs <deck.html> [outdir]'); process.exit(2); }
mkdirSync(outDir, { recursive: true });
const stem = basename(file, '.html');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));

await page.goto(pathToFileURL(file).href);
await page.waitForTimeout(500);

// works for .slide decks and .scene scrollytelling
const sel = await page.evaluate(() =>
  document.querySelectorAll('.slide').length ? '.slide' : '.scene');
const count = await page.locator(sel).count();
const title = await page.title();

const visibleSel = () => page.evaluate((sel) => {
  const els = [...document.querySelectorAll(sel)];
  // 1) explicit class contract used by every FreakySlides runtime
  let i = els.findIndex(el => el.classList.contains('active') || el.classList.contains('on'));
  if (i >= 0) return i;
  // 2) fallback: actually rendered (display:none is still "visible" per computed style)
  return els.findIndex(el => {
    const st = getComputedStyle(el);
    return st.display !== 'none' && st.visibility === 'visible' && parseFloat(st.opacity) > 0.5;
  });
}, sel);

const seen = [];
const shots = [];
for (let i = 0; i < count; i++) {
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(i === 0 ? 600 : 520);
  seen.push(await visibleSel());
  await page.screenshot({ path: `${outDir}/${stem}-${i}.png` });
  shots.push(`${stem}-${i}.png`);
}

const overflow = await page.evaluate((sel) => {
  const stage = document.getElementById('stage');
  if (!stage) return ['no #stage'];
  const sr = stage.getBoundingClientRect();
  const bad = [];
  for (const s of document.querySelectorAll(sel)) {
    const on = s.classList.contains('active') || s.classList.contains('on');
    if (!on) continue;
    for (const el of s.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0) continue;
      if (el.hasAttribute('data-bleed') ||
          ['rain','scrim','bg','grain','river'].some(c => el.classList.contains(c))) continue;
      if (r.right > sr.right + 2 || r.bottom > sr.bottom + 2 || r.left < sr.left - 2)
        bad.push(el.tagName + '.' + el.className);
    }
  }
  return bad.slice(0, 10);
}, sel);

await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/${stem}-390.png` });

console.log(JSON.stringify({
  file, title, unit: sel, count, navigated: seen, errors, overflow, shots
}, null, 2));
await browser.close();
