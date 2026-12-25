// export_pptx.mjs — image-fidelity PPTX (one full-bleed slide image per slide)
// usage: node skill/scripts/export_pptx.mjs <png-dir-or-deck.html> <out.pptx>
// NOTE: image-based; NOT an editable PowerPoint. Say so when delivering.
import PptxGenJS from 'pptxgenjs';
import { readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';

const input = process.argv[2];
const out = process.argv[3];
if (!input || !out) { console.error('usage: node export_pptx.mjs <img-dir> <out.pptx>'); process.exit(2); }

let files;
if (statSync(input).isDirectory()) {
  files = readdirSync(input).filter(f => /\.(png|jpg|jpeg)$/i.test(f)).sort()
    .map(f => join(input, f));
} else {
  console.error('expected a directory of slide PNGs (run export_slides.mjs first)');
  process.exit(2);
}
if (!files.length) { console.error('no images found in ' + input); process.exit(2); }

const pptx = new PptxGenJS();
pptx.defineLayout({ name: 'FS16x9', width: 13.333, height: 7.5 });
pptx.layout = 'FS16x9';

for (const f of files) {
  const s = pptx.addSlide();
  s.background = { color: '000000' };
  s.addImage({ path: f, x: 0, y: 0, w: 13.333, h: 7.5 });
}

await pptx.writeFile({ fileName: out });
console.log(JSON.stringify({ out, slides: files.length, mode: 'image-fidelity (not editable)' }, null, 2));
