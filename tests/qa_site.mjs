// qa_site.mjs — full-page screenshots + interaction checks for the built site
// usage: node tests/qa_site.mjs [baseURL]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] || 'http://127.0.0.1:4321/FreakySlides/';
const out = 'tests/out/site';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const errors = [];
const requests = [];

async function shot(name, w, h) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('console', m => { if (m.type() === 'error') errors.push(name + ': ' + m.text()); });
  page.on('pageerror', e => errors.push(name + ': pageerror ' + e.message));
  page.on('requestfailed', r => requests.push(name + ': ' + r.url()));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  return page;
}

const p1920 = await shot('home-1920', 1920, 1080);
const p1440 = await shot('home-1440', 1440, 900);
const p768 = await shot('home-768', 768, 1024);
const p390 = await shot('home-390', 390, 844);

// interaction checks on the 1440 page
const checks = {};
await p1440.click('[data-tab="custom"]');
await p1440.waitForTimeout(200);
checks.customVisible = await p1440.isVisible('#panel-custom');
checks.quickHidden = !(await p1440.isVisible('#panel-quick'));
await p1440.fill('#c-topic', '台灣的夜間光害');
await p1440.fill('#c-min', '5');
await p1440.selectOption('#c-mode', '03-scrollytelling');
await p1440.waitForTimeout(150);
const outText = await p1440.textContent('#c-out');
checks.promptHasTopic = outText.includes('台灣的夜間光害');
checks.promptHasMode = outText.includes('Scrollytelling');
checks.promptHasMin = outText.includes('5 分鐘');

// Design Library → builder link
await p1440.goto(base, { waitUntil: 'networkidle' });
await p1440.click('[data-mode="05-data-storytelling"]');
await p1440.waitForTimeout(300);
checks.modeLinked = await p1440.inputValue('#c-mode') === '05-data-storytelling';
checks.customTabAfterLink = await p1440.isVisible('#panel-custom');

// copy button (clipboard permission)
await p1440.context().grantPermissions(['clipboard-read', 'clipboard-write']);
await p1440.click('#c-copy');
await p1440.waitForTimeout(200);
checks.copyLabel = (await p1440.textContent('#c-copy')).trim();

// ZIP link present
checks.zip = await p1440.getAttribute('a[download]', 'href');

// demo iframe loaded
const frames = p1440.frames().length;
checks.frames = frames;

await p1440.close(); await p1920.close(); await p768.close(); await p390.close();
console.log(JSON.stringify({ base, checks, errors, requestFailures: requests }, null, 2));
await browser.close();
