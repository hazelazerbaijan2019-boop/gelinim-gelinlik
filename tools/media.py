# Şablonun şəkil/videolarını @gelinim_gelinlik_28 Instagram materialı ilə əvəz edir.
# Mənbə: insta gelinim_gelinlik_28 60  -> Downloads/Yuklemeler/gelinim_gelinlik_28
# İşlətmə: python3 -I tools/media.py   (yalnız media/ və manifest blur/kb dəyərlərini dəyişir)
import base64, json, os, pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / 'site'
SRC = pathlib.Path('/mnt/c/Users/User/Downloads/Yuklemeler/gelinim_gelinlik_28')
APP = next((SITE / 'assets').glob('app-*.js'))
TMP = pathlib.Path(tempfile.mkdtemp())
ESRGAN = pathlib.Path.home() / '.venvs/esrgan/bin/python'  # torch CPU venv, bax tools/upscale.py

# id: (mənbə, şaquli kəsim nöqtəsi 0=yuxarı .5=orta 1=aşağı)
# mənbə: 'VIDEOID@saniyə' (videodan kadr) və ya 'SHORTCODE_n' (jpg)
IMG = {
    # 20 gəlinlik: Gəlinim salonunun peşəkar çəkilişləri (jpg) və reels kadrları, şablonun siluet datasına yaxın
    'd01-1': ('DgNiyFzjquc_4', .4), 'd01-2': ('DgNiyFzjquc_1', .3),
    'd02-1': ('DeO1yrLDmFU_1', .3), 'd02-2': ('DeO1yrLDmFU_3', .3), 'd02-3': ('Dd6xiXTuYF1@7.6', .35),
    'd03-1': ('DexfTcCjCLj_3', .35), 'd03-2': ('DexfTcCjCLj_1', .3),
    'd04-1': ('DgIQUFmiCdR@14.3', .4), 'd04-2': ('DgIQUFmiCdR@2.9', .3),
    'd05-1': ('DeLntCTDG0d_3', .4), 'd05-2': ('DeLntCTDG0d_4', .3),
    'd06-1': ('DetaVWVDBaq_4', .35), 'd06-2': ('DetaVWVDBaq_1', .35),
    'd07-1': ('DednWKfjGLT_2', .35), 'd07-2': ('DednWKfjGLT_1', .4),
    'd08-1': ('DePQy0eDq9T_2', .3), 'd08-2': ('DePQy0eDq9T_1', .3), 'd08-3': ('DePQy0eDq9T_6', .3),
    'd09-1': ('Dezu_WmxtDY@6.9', .35), 'd09-2': ('Dezu_WmxtDY@2.3', .35), 'd09-3': ('Dezu_WmxtDY@11.5', .35), 'd09-4': ('Dezu_WmxtDY@16.2', .35),
    'd10-1': ('Dd5bV0GDPmk_4', .4), 'd10-2': ('Dd5bV0GDPmk_5', .4), 'd10-3': ('Dd5bV0GDPmk_6', .4),
    'd11-1': ('DfRgTpVkZ_M_1', .3),
    'd12-1': ('Dd_-67UjIdW_1', .4),
    'd13-1': ('De1DJ9aDDOO_5', .4), 'd13-2': ('De1DJ9aDDOO_4', .4), 'd13-3': ('De1DJ9aDDOO_8', .4), 'd13-4': ('De1DJ9aDDOO_2', .3),
    'd14-1': ('DgDywz_ISPH@2.4', .3), 'd14-2': ('DgDywz_ISPH@11.8', .3),
    'd15-1': ('Dfbh3R_jCPr_1', .4), 'd15-2': ('Dd5bV0GDPmk_7', .4),
    'd16-1': ('DelXu9cDKW3_1', .4),
    'd17-1': ('DfCr6BoDpOQ_3', .4), 'd17-2': ('DfCr6BoDpOQ_1', .3),
    'd18-1': ('DePQy0eDq9T_4', .4),
    'd19-1': ('DfCz8CEjs32_3', .4), 'd19-2': ('DfCz8CEjs32_1', .4),
    'd20-1': ('DeJjGGrsXpq@9.0', .35),
    # real gəlinlər
    'b01': ('DeLntCTDG0d_1', .4), 'b20': ('DeLntCTDG0d_2', .3), 'b21': ('DeLntCTDG0d_6', .4),
    'b24': ('DeBPRDkDPtg_3', .3), 'b25': ('DeBPRDkDPtg_5', .4), 'b26': ('De1P7FBoCBK@3.1', .3),
    'b27': ('De1P7FBoCBK@21.7', .3), 'b30': ('De1EnfOo_Er@10.0', .3), 'b31': ('De1EnfOo_Er@14.0', .4),
    'b34': ('DednWKfjGLT_6', .4), 'b36': ('DednWKfjGLT_5', .4), 'b37': ('DednWKfjGLT_3', .4),
    'b93': ('DfAXYikMW3E@15.8', .4), 'b94': ('DfAXYikMW3E@5.3', .4), 'b95': ('DeDaivCiimj_3', .3),
    'b96': ('DeDaivCiimj_1', .3), 'b97': ('DfRgTpVkZ_M_2', .3), 'b99': ('DfpnVpFEbtk_1', .3),
    'b100': ('DfpnVpFEbtk_6', .4), 'b102': ('De1DJ9aDDOO_7', .3), 'b103': ('DeBPRDkDPtg_1', .3),
    'b104': ('De1EnfOo_Er@6.0', .4),
    # salon, vitrin, detallar
    'e57': ('DahcJcgMQn5@28.7', .5), 'e59': ('Dfbh3R_jCPr_4', .4), 'e61': ('DeRNQIMMaFN@2.5', .4),
    'e62': ('Dd_-67UjIdW_6', .3), 'e63': ('DgDywz_ISPH@16.5', .4), 'e65': ('DeRNQIMMaFN@7.4', .4),
    'e68': ('DelXu9cDKW3_2', .3), 'e72': ('Df_lpW9MhVv@2.7', .4), 'e74': ('DgNY8kTM0qi@10.9', .4),
    'e75': ('DeRP1GlMf6-@2.8', .4), 'e76': ('DexDGGbjCHc_4', .3), 'e77': ('De3dY9ZscVN@1.0', .3),
    'e82': ('DeO1yrLDmFU_2', .3), 'e83': ('DePQy0eDq9T_5', .3), 'e84': ('Dfbh3R_jCPr_3', .4),
    'e85': ('DelXu9cDKW3_10', .4), 'e89': ('DgSRGZ_MXM5@8.2', .3),
    # kasting sualı: Saray zalı = rəqs zalında gəlin; hamısı Gəlinimin öz kadrları
    'q-palace': ('DednWKfjGLT_4', .4),
    'q-restaurant': ('DednWKfjGLT_5', .4),
    'q-outdoor': ('DeLntCTDG0d_5', .35),
    'q-family': ('De1P7FBoCBK@21.7', .3),
    # Üç gecə: nişan (şampan) / xına (qırmızı) / toy
    'g-nisan': ('DelXu9cDKW3_3', .3), 'g-nisan2': ('Dd_-67UjIdW_4', .3),
    'g-xina': ('DeENnZ_jMRN_4', .3), 'g-xina2': ('DeENnZ_jMRN_1', .3),
    'g-toy': ('De1P7FBoCBK@15.5', .3), 'g-toy2': ('DfAXYikMW3E@26.3', .3),
    's00': ('Dd5bV0GDPmk_1', .3), 's35': ('Dd5bV0GDPmk_2', .3), 's58': ('DeBPRDkDPtg_4', .3),
    's60': ('DeBPRDkDPtg_6', .3), 's64': ('DeO1yrLDmFU_4', .3), 's98': ('DexDGGbjCHc_2', .3),
}
# id: (video, başlanğıc, müddət)
VID = {
    'hero': ('DfAXYikMW3E', 0, 9), 'showroom': ('DgIQUFmiCdR', 0, 12),
    'story-1': ('DfyxvQKsGkL', 0, 18), 'mekan': ('DahcJcgMQn5', 0, 30), 'story-2': ('De1EnfOo_Er', 0, 16), 'story-3': ('De1P7FBoCBK', 0, 22),
    'story-4': ('DeL_204tURv', 0, 14), 'story-5': ('DexA_xYs2x8', 0, 18), 'story-6': ('DgNY8kTM0qi', 0, 18),
    'story-7': ('Dezu_WmxtDY', 0, 18),
}
POSTER_AT = {'mekan': '14'}  # mekan: salonun vitrini


def run(*a):
    subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def src_file(code):
    if code.startswith('stock:'):  # tools/stock/: Pexels lisenziyalı şəkillər (pulsuz, müəllif adı tələb olunmur)
        return ROOT / 'tools' / 'stock' / code[6:]
    hits = sorted(SRC.glob(f'*_{code}.*')) or sorted(SRC.glob(f'*_{code}_1.mp4'))
    if not hits:
        sys.exit(f'mənbə tapılmadı: {code}')
    return hits[0]


def sharpest(path, t, win=.3):
    # verilən anın ±win saniyəsində hərəkət bulanıqlığı ən az olan kadrı seçir (ffmpeg blurdetect)
    s = max(0, t - win)
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{s:.3f}', '-t', f'{2 * win:.3f}', '-i', str(path),
                        '-vf', 'blurdetect,metadata=print:file=-', '-f', 'null', '-'],
                       capture_output=True, text=True, check=True).stdout
    best, bt = None, t
    for m in re.finditer(r'pts_time:([\d.]+)\s+lavfi\.blur=([\d.]+)', r):
        pt, b = float(m.group(1)), float(m.group(2))
        if best is None or b < best:
            best, bt = b, s + pt
    return bt


def frame(spec):
    out = TMP / (re.sub(r'[^A-Za-z0-9_.-]', '_', spec) + '.png')
    if out.exists():
        return out
    if '@' in spec:
        vid, t = spec.split('@')
        t = sharpest(src_file(vid), float(t))
        run('ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.3f}', '-i', str(src_file(vid)), '-frames:v', '1', str(out))
    else:
        run('ffmpeg', '-v', 'error', '-y', '-i', str(src_file(spec)), str(out))  # foto və ya stock:fayl
    return out


def blur(png_or_webp, aspect):
    out = TMP / 'blur.webp'
    h = max(1, round(16 / aspect))
    run('ffmpeg', '-v', 'error', '-y', '-i', str(png_or_webp), '-vf', f'scale=16:{h}', '-quality', '40', str(out))
    return 'data:image/webp;base64,' + base64.b64encode(out.read_bytes()).decode()


app = APP.read_text(encoding='utf-8')
manifest = {m.group(1): (int(m.group(2)), int(m.group(3)), m.group(4))
            for m in re.finditer(r'"([a-z0-9-]+)":\{"w":(\d+),"h":(\d+),"sizes":\[[^\]]*\],"blur":"([^"]+)"', app)}
missing = [k for k in IMG if k not in manifest]
assert not missing, f'manifestdə yoxdur: {missing}'

ONLY = set(sys.argv[1:])  # boşdursa hamısı; verilsə yalnız bu şəkillər, video yox; 'video' = yalnız videolar
if ONLY == {'video'}:
    IMG = {}
else:
    IMG = {k: v for k, v in IMG.items() if not ONLY or k in ONLY}
    if ONLY:
        VID = {}
swap = {}  # köhnə blur -> yeni blur (HTML-də də təkrarlanır)
for key, (spec, oy) in IMG.items():
    w, h, old_blur = manifest[key]
    aspect = w / h
    src = frame(spec)
    # şablonun nisbətinə kəs: əvvəl genişlik, lazım olsa hündürlük
    vf = (f"crop='min(iw,ih*{aspect})':'min(ih,iw/{aspect})':"
          f"'(iw-min(iw,ih*{aspect}))/2':'(ih-min(ih,iw/{aspect}))*{oy}'")
    crop, up = TMP / f'{key}-crop.png', TMP / f'{key}-up.png'
    run('ffmpeg', '-v', 'error', '-y', '-i', str(src), '-vf', vf, str(crop))
    if os.environ.get('NO_UPSCALE'):  # sürətli keçid: upscale-siz, sonra yalnız şəkilləri yenidən işlət
        up = crop
    else:
        run(str(ESRGAN), str(ROOT / 'tools' / 'upscale.py'), str(crop), str(up))  # 4x Real-ESRGAN, sonra lanczos ilə kiçildilir
    for size in (480, 900, 1400):
        dst = SITE / 'media' / 'img' / f'{key}-{size}.webp'
        assert dst.exists(), dst
        run('ffmpeg', '-v', 'error', '-y', '-i', str(up), '-vf', f"scale='min({size},iw)':-2:flags=lanczos",
            '-quality', '88', str(dst))
    crop.unlink(); up.unlink(missing_ok=True)  # 4x PNG ~30 MB: /tmp tmpfs (2 GB) dolmasın
    swap[old_blur] = blur(SITE / 'media' / 'img' / f'{key}-480.webp', aspect)
    print('img', key, '<-', spec)

for key, (vid, start, dur) in VID.items():
    dst = SITE / 'media' / 'video' / f'{key}.mp4'
    # tam ekran videolar 1080p, story kartları 720p; bitreyt tavanı səhifəni yüngül saxlayır
    W, H, cap = (1080, 1920, '4M') if key in ('hero', 'showroom') else (720, 1280, '2500k')
    speed, audio = '', ['-c:a', 'aac', '-b:a', '96k']
    if key == 'mekan':  # ən çox 380px enində kart: 540p bəs edir; yol 2x sürətlə, səssiz (~2 MB)
        W, H, cap, speed, audio = 540, 960, '1200k', 'setpts=0.5*PTS,', ['-an']
    run('ffmpeg', '-v', 'error', '-y', '-ss', str(start), '-t', str(dur), '-i', str(src_file(vid)),
        '-vf', f'{speed}scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},hqdn3d=1.5:1.5:4:4,unsharp=5:5:0.7:5:5:0,fps=30',
        '-c:v', 'libx264', '-profile:v', 'high', '-crf', '20', '-maxrate', cap, '-bufsize', '8M', '-preset', 'slow', '-pix_fmt', 'yuv420p',
        *audio, '-movflags', '+faststart', str(dst))
    poster = SITE / 'media' / 'video' / f'{key}.webp'
    run('ffmpeg', '-v', 'error', '-y', '-ss', POSTER_AT.get(key, '0.5'), '-i', str(dst), '-frames:v', '1', '-quality', '86', str(poster))
    m = re.search(r'%s:\{src:`/media/video/%s\.mp4`,poster:`[^`]*`,blur:`([^`]+)`,kb:(\d+)\}' % (re.escape(key) if '-' not in key else f'"{key}"', key), app)
    if key == 'mekan':  # bundle-dan kənar, index.html-də birbaşa src ilə
        continue
    assert m, f'video manifest tapılmadı: {key}'
    swap[m.group(1)] = blur(poster, 9 / 16)
    kb = dst.stat().st_size // 1024
    app = app.replace(m.group(0), m.group(0).replace(f'kb:{m.group(2)}}}', f'kb:{kb}}}'))
    print('vid', key, '<-', vid, f'{kb}kb')

APP.write_text(app, encoding='utf-8')
n = 0
for f in SITE.rglob('*'):
    if f.suffix in ('.html', '.js', '.css'):
        s0 = s = f.read_text(encoding='utf-8')
        for a, b in swap.items():
            s = s.replace(a, b)
        if s != s0:
            n += 1
            f.write_text(s, encoding='utf-8')
print('blur yeniləndi, fayl:', n)
