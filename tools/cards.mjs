// OG kartları (og/*.jpg), logo-full şəkli və ikonları headless Chrome ilə çəkir.
// İşlətmə: node tools/cards.mjs   (Chrome-lar bir-bir açılır: zəif RAM)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = path.join(ROOT, 'site');
const TMP = fs.mkdtempSync('/tmp/claude-1000/s/434196121813/scratchpad/cards-');
const CHROME = '/mnt/c/Program Files/Google/Chrome/Application/chrome.exe';
const win = (p) => execFileSync('wslpath', ['-w', p]).toString().trim();

// Saytdakı loqonun özü (rebrand.py-dan sonra): index.html-dən .ftr-logo svg-si
const html = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
const logo = html.match(/<svg class="ftr-logo"[\s\S]*?<\/svg>/)[0].replace('class="ftr-logo"', '');
fs.writeFileSync(path.join(ROOT, 'tools', '_logo.js'), 'window.LOGO=' + JSON.stringify(logo));  // URL-ə sığmır

function shot(params, w, h, out) {
  const url = 'file:///' + win(path.join(ROOT, 'tools', 'cards.html')).replace(/\\/g, '/') + '?' +
    new URLSearchParams(params);
  const png = path.join(TMP, 'shot.png');
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    `--window-size=${w},${h}`, '--virtual-time-budget=4000', `--screenshot=${win(png)}`, url],
    { cwd: '/mnt/c/Users/User', stdio: 'ignore' });
  return png;
}
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a]);

const SIL = { ball: 'Prinses', aline: 'A-siluet', mermaid: 'Mermaid' };
const FAB = { lace: 'Dantel', glitter: 'Parıltılı tül', satin: 'Atlas' };
// slug, ad, şəkil, siluet, əsas parça (app bundle-dakı g(...) datası ilə eyni)
const MODELS = [
  ['lale', 'Lalə', 'd01', 'ball', 'lace'], ['nergiz', 'Nərgiz', 'd02', 'ball', 'glitter'],
  ['yasemen', 'Yasəmən', 'd03', 'mermaid', 'lace'], ['susen', 'Süsən', 'd04', 'aline', 'lace'],
  ['zanbaq', 'Zanbaq', 'd05', 'mermaid', 'lace'], ['benovse', 'Bənövşə', 'd06', 'ball', 'lace'],
  ['nilufer', 'Nilufər', 'd07', 'ball', 'lace'], ['gulnar', 'Gülnar', 'd08', 'aline', 'satin'],
  ['jale', 'Jalə', 'd09', 'ball', 'satin'], ['ulduz', 'Ulduz', 'd10', 'ball', 'glitter'],
  ['ayla', 'Ayla', 'd11', 'aline', 'satin'], ['mina', 'Mina', 'd12', 'ball', 'glitter'],
  ['sevil', 'Sevil', 'd13', 'mermaid', 'lace'], ['aysel', 'Aysel', 'd14', 'ball', 'lace'],
  ['deniz', 'Dəniz', 'd15', 'aline', 'lace'], ['nuray', 'Nuray', 'd16', 'aline', 'satin'],
  ['aynur', 'Aynur', 'd17', 'aline', 'satin'], ['inci', 'İnci', 'd18', 'aline', 'lace'],
  ['leman', 'Ləman', 'd19', 'mermaid', 'lace'], ['sema', 'Səma', 'd20', 'ball', 'satin'],
];
const OG = [
  ['home', 'Gəlinim · 28 May', 'Toy zalı', 'sizin podiumunuz.', 'e85'],
  ['kolleksiya', 'Kirayə · 500+ model', 'Kadr-kadr', 'kolleksiya', 'd12-1'],
  ['gelinlerimiz', 'Real gəlinlərimiz', 'Mankendə yox,', 'həyatda.', 'b25'],
  ['haqqimizda', 'Gəlinlik kirayəsi', 'Kirayə gəlinlik.', '500+ model.', 'e57'],
  ['elaqe', 'Sahib Zeynalov 6 · 28 May', 'Gəlin,', 'tanış olaq.', 'e59'],
  ['prova', 'Onlayn randevu · 30 saniyə', 'Prova', 'randevusu', 'd01-1'],
  ['secimlerim', 'Seçimlərim', 'Bəyəndiyiniz', 'gəlinliklər', 'd09-1'],
  ['siluet', '3 sual · 30 saniyə', 'Hansı gəlinlik', 'sizindir?', 'd13-1'],
  ['toy-plani', 'Toy planı', 'Toy gününə', 'dörd səhnə.', 'b01'],
  ...MODELS.map(([slug, name, id, sil, fab]) =>
    [`model-${slug}`, 'Kolleksiya · Gəlinim Gəlinlik', name, `${SIL[sil]} · ${FAB[fab]}`, `${id}-1`]),
];

for (const [k, eb, t1, t2, img] of OG) {
  const png = shot({ k, eb, t1, t2, img }, 1200, 630, null);
  ff('-i', png, '-q:v', '3', path.join(SITE, 'og', `${k}.jpg`));
  console.log('og', k);
}

const lf = shot({ k: 'logo-full' }, 1254, 1254);
for (const s of [480, 900, 1254]) ff('-i', lf, '-vf', `scale=${s}:-2`, '-quality', '85', path.join(SITE, 'media/img', `logo-full-${s}.webp`));
const ic = shot({ k: 'icon' }, 512, 512);
ff('-i', ic, path.join(SITE, 'icon-512.png'));
ff('-i', ic, '-vf', 'scale=192:192', path.join(SITE, 'icon-192.png'));
ff('-i', ic, '-vf', 'scale=180:180', path.join(SITE, 'apple-touch-icon.png'));
ff('-i', ic, '-vf', 'scale=32:32', path.join(SITE, 'favicon-32.png'));
fs.copyFileSync(lf, path.join(TMP, 'logo-full.png'));
fs.copyFileSync(path.join(TMP, 'shot.png'), path.join(TMP, 'icon.png'));
console.log('loqo və ikonlar hazırdır', TMP);
