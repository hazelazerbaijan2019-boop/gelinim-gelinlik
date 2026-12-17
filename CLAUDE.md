# Gəlinim Gəlinlik — gəlinlik kirayəsi saytı

Instagram: @gelinim_gelinlik_28 ("Gəlinim Gəlinlik 28"), TikTok @gelinim.gelinlik.28.
Sayt `~/voguecollection-baku` şablonundan 2026-12-17 qurulub; mənbə kodu yoxdur, build edilmiş Vite bundle-dır.

## Quruluş
- `site/` — yayımlanan statik fayllar (AZ/EN/RU, 3D monoqram, 20 model, gəlinlərimiz, prova randevusu, Üç gecə).
- `tools/rebrand.py` — Vogue mətnləri, əlaqə, ünvan, loqo, model təsvirləri → Gəlinim (kirayə salonu). Təkrar işlətmək zərərsizdir.
- `tools/media.py` — şəkil/video xəritəsi. Mənbə: `insta gelinim_gelinlik_28 60` → `Downloads\Yuklemeler\gelinim_gelinlik_28`.
  Hər şəkil 4x upscale olunur (`tools/upscale.py`, `~/.venvs/esrgan`). `ALIHUSSEIN` və `reelsbyena` loqolu videolar istifadə olunmur.
  Xına = qırmızı don (DeENnZ_jMRN), story-1 = metrodan salona yol videosu.
- `tools/logo-gen.mjs` — `node logo-gen.mjs logo.json G "GƏLİNİM" "GƏLİNLİK · 28"` (Playfair, Ə/İ latin-ext-dən). Rəng şablonun qızılısı (brend loqosu da qızılı).
- `tools/cards.mjs` + `cards.html` — og/*.jpg, logo-full, ikonlar.

## Baxış / yayım
- `cd site && python3 -m http.server 5950` → http://localhost:5950
- `npx wrangler pages deploy site --project-name gelinim-gelinlik --branch main --commit-dirty=true` → https://gelinim-gelinlik.pages.dev

## Faktlar (Instagram bio, 2026-12-17)
Gəlinlik kirayəsi · 500+ model · Sahib Zeynalov 6, 28 May metrosu (2-ci çıxış) · +994 10 430 28 28 · 19.1K izləyici.

## Açıq suallar
- WhatsApp nömrəsi bio telefonu ilə eyni götürülüb (+994 10 430 28 28) — təsdiqlənməyib.
- İş saatları şablondan qalıb.
- 20 modelin adları şablondandır; kirayə qiyməti, şərtlər bilinmir.
