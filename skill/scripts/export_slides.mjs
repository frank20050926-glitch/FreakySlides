// export_slides.mjs — render each slide/scene to PNG, then build a multi-page PDF
// usage: node skill/scripts/export_slides.mjs <deck.html> <outdir>
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { mkdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const file = process.argv[2];
const outDir = process.argv[3] || './export';
if (!file) { console.error('usage: node export_slides.mjs <deck.html> [outdir]'); process.exit(2); }
mkdirSync(outDir, { recursive: true });
const stem = basename(file, '.html');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(file).href);
await page.waitForTimeout(500);

const sel = await page.evaluate(() =>
  document.querySelectorAll('.slide').length ? '.slide' : '.scene');
const count = await page.locator(sel).count();
if (!count) { console.error('no slides/scenes found'); await browser.close(); process.exit(1); }

const shots = [];
for (let i = 0; i < count; i++) {
  await page.evaluate(({ sel, i }) => {
    document.querySelectorAll(sel).forEach((el, k) => {
      const on = k === i;
      el.classList.toggle('active', on);
      el.classList.toggle('on', on);
      el.style.display = on ? '' : 'none';
      el.style.visibility = on ? 'visible' : 'hidden';
      el.style.opacity = on ? '1' : '0';
    });
  }, { sel, i });
  await page.waitForTimeout(250);
  const png = join(outDir, `${stem}-${String(i + 1).padStart(2, '0')}.png`);
  await page.screenshot({ path: png });
  shots.push(png);
}

// Build a print document: one full-bleed image per page, 1920x1080px page, zero margin.
const imgs = shots.map((p) => {
  const b64 = readFileSync(p).toString('base64');
  return `<div class="p"><img src="data:image/png;base64,${b64}" alt=""></div>`;
}).join('');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@page{size:1920px 1080px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
.p{width:1920px;height:1080px;overflow:hidden;break-after:page;page-break-after:always}
.p:last-child{break-after:auto;page-break-after:auto}
img{width:1920px;height:1080px;display:block;object-fit:contain}
</style></head><body>${imgs}</body></html>`;

const printPage = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await printPage.setContent(html, { waitUntil: 'load' });
const pdf = join(outDir, `${stem}.pdf`);
await printPage.pdf({ path: pdf, width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });

console.log(JSON.stringify({ file, count, pngs: shots.length, pdf }, null, 2));
await browser.close();
