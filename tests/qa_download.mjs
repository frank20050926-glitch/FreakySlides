// qa_download.mjs — click the download button, capture the ZIP, verify it extracts
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { basename } from 'node:path';

const base = process.argv[2] || 'http://127.0.0.1:4322/FreakySlides/';
const out = 'tests/out/download';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ acceptDownloads: true });
const page = await ctx.newPage();
await page.goto(base, { waitUntil: 'networkidle' });

const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.click('a[download]'),
]);
const file = `${out}/${download.suggestedFilename()}`;
await download.saveAs(file);
const size = readFileSync(file).length;

// extract and list
rmSync(`${out}/extracted`, { recursive: true, force: true });
mkdirSync(`${out}/extracted`, { recursive: true });
execSync(`unzip -o -q "${file}" -d "${out}/extracted"`);
const listing = execSync(`find "${out}/extracted" -type f | sort`).toString().trim().split('\n');
const rel = listing.map((l) => l.replace(`${out}/extracted/`, ''));
const hasSkill = rel.includes('skill/SKILL.md');

console.log(JSON.stringify({
  file, size, entries: rel.length, hasSkill,
  skillFiles: rel.filter((r) => r.startsWith('skill/')).length,
  topLevel: [...new Set(rel.map((r) => r.split('/')[0]))],
}, null, 2));
await browser.close();
