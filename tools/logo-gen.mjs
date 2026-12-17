// node logo-gen.mjs <out.json> <monogram> <WORD> <SUB>  → lg-cy / lg-word / lg-fashion path-ları
import opentype from 'opentype.js';
import fs from 'fs';
const [out, mono, WORD, SUB] = process.argv.slice(2);
const FAM = process.env.FONT || 'playfair-display';  // FONT=oswald: Ajour loqosu kimi dar sans
const F = `node_modules/@fontsource/${FAM}/files/${FAM}-`;
const load = (sub, w) => opentype.parse(fs.readFileSync(`${F}${sub}-${w}-normal.woff`).buffer.slice(0));
const fam = w => [load('latin', w), load('latin-ext', w)];  // Ə, İ latin-ext-dədir
const glyph = (fonts, ch) => { for (const f of fonts) { const g = f.charToGlyph(ch); if (g.index) return [f, g]; } throw Error('glyph yoxdur: ' + ch); };
function run(fonts, text, cx, cy, height, ls = 0, maxW = 1e9) {
  const ref = fonts[0], cap = ref.charToGlyph('H').getBoundingBox();
  let fs_ = height / ((cap.y2 - cap.y1) / ref.unitsPerEm);
  const adv = () => [...text].reduce((a, ch) => { const [f, g] = glyph(fonts, ch); return a + g.advanceWidth / f.unitsPerEm * fs_ + ls * fs_; }, -ls * fs_);
  if (adv() > maxW) fs_ *= maxW / adv();  // uzun yazı enə sığsın
  let x = 0; const parts = [];
  for (const ch of text) { const [f, g] = glyph(fonts, ch); parts.push([f, g, x]); x += g.advanceWidth / f.unitsPerEm * fs_ + ls * fs_; }
  const paths = dx => parts.map(([f, g, gx]) => g.getPath(gx + dx[0], dx[1], fs_));
  let bb = { x1: 1e9, y1: 1e9, x2: -1e9, y2: -1e9 };
  paths([0, 0]).forEach(p => { const b = p.getBoundingBox(); if (b.x1 < b.x2) { bb.x1 = Math.min(bb.x1, b.x1); bb.x2 = Math.max(bb.x2, b.x2); bb.y1 = Math.min(bb.y1, b.y1); bb.y2 = Math.max(bb.y2, b.y2); } });
  return paths([cx - (bb.x1 + bb.x2) / 2, cy - (bb.y1 + bb.y2) / 2]).map(p => p.toPathData(1)).join('');
}
const f4 = fam(400), f6 = fam(600);
// monoqram çərçivənin içində (403..851 x 257..708, mərkəz 627,482); uzun söz/alt yazı 1100px enə sığmalıdır
const monoH = mono.length > 1 ? 250 : 300;
const vc = mono.length > 1 ? run(f4, mono[0], 580, 482, monoH) + run(f4, mono[1], 690, 482, monoH) : run(f4, mono, 627, 482, monoH);
const res = { vc, word: run(f6, WORD, 628, 790, 66, 0.12, 1000), baku: run(f6, SUB, 628, 955, 48, 0.3, 1000) };
fs.writeFileSync(out, JSON.stringify(res));
fs.writeFileSync(out.replace('.json', '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="47 255 1162 740" width="581" height="370"><rect x="47" y="255" width="1162" height="740" fill="#0E0D0C"/><g fill="#C9A456" fill-rule="evenodd"><path d="${fs.readFileSync('frame.txt', 'utf8')}"/><path d="${res.vc}"/><path d="${res.word}"/><path d="${res.baku}"/></g></svg>`);
console.log('ok', out);
