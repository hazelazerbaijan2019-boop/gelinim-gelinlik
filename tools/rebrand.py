# Vogue Collection şablonunu (site/) Gəlinim Gəlinlik-ə çevirir: mətn, əlaqə, loqo, model təsvirləri.
# İşlətmə: python3 -I tools/rebrand.py   (site/ yerində dəyişir; təkrar işlətmək zərərsizdir)
# Faktlar: @gelinim_gelinlik_28 bio (2026-12-17): gəlinlik kirayəsi, 500+ model, 28 May metrosu (2-ci çıxış),
# Sahib Zeynalov 6, +994 10 430 28 28, 19.1K izləyici, TikTok @gelinim.gelinlik.28.
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / 'site'
LOGO = json.loads((ROOT / 'tools' / 'logo.json').read_text())

PAIRS = [
    # --- 2026-12-17 mətn yoxlaması: Vogue şəklinə/salona uyğun gəlməyənlər
    ('Gəlin və bəy Bakının köhnə binası önündə', 'Gəlin və bəy toy günündə'),
    ('Bu kadrlar studiyada çəkilməyib. Bunlar bizim gəlinlərin toy günləridir.', 'Bunlar bizim gəlinliklərdə real gəlinlərdir: salonda, çəkilişdə və toy günündə.'),
    ('None of this was shot in a studio. These are our brides on their wedding days.', 'These are real brides in our dresses: in the salon, at shoots and on their wedding day.'),
    ('Это снято не в студии. Это наши невесты в день свадьбы.', 'Это настоящие невесты в наших платьях: в салоне, на съёмках и в день свадьбы.'),
    ('Bu kadrlar studiyada çəkilməyib.', 'Gəlinliklərimizdə real gəlinlər.'),
    ('"about.showroom":`Showroom`,', '"about.showroom":`Salon`,'), ('"about.showroom":`Шоурум`', '"about.showroom":`Салон`'),
    ('>Showroom<', '>Salon<'),
    ('Showroom-a gəlməzdən əvvəl', 'Salona gəlməzdən əvvəl'),
    ('{az:`İcarə var?`,en:`Can I rent a dress?`,ru:`Есть прокат?`}', '{az:`Kirayə necə işləyir?`,en:`How does rental work?`,ru:`Как работает прокат?`}'),
    # --- ticker trust sətirlərindən əvvəl gəlməlidir
    ('`20 model`,`Luxury Atelier & Boutique`,`Öz atelye`,`Ölçüyə görə düzəliş`,`Azadlıq 101E`', '`500+ model`,`Gəlinlik kirayəsi`,`28 May metrosu, 2-ci çıxış`,`Provada seçim`,`Sahib Zeynalov 6`'),
    ('`20 dresses`,`Luxury Atelier & Boutique`,`Own atelier`,`Altered to your size`,`Azadlig 101E`', '`500+ dresses`,`Wedding dress rental`,`28 May metro, exit 2`,`Choose at the fitting`,`Sahib Zeynalov 6`'),
    ('`20 моделей`,`Luxury Atelier & Boutique`,`Своё ателье`,`Подгонка по фигуре`,`Азадлыг 101E`', '`500+ моделей`,`Прокат свадебных платьев`,`Метро 28 Мая, 2-й выход`,`Выбор на примерке`,`Сахиба Зейналова 6`'),
    # --- model təsvirləri: Gəlinim fotolarına uyğun (az/en/ru)
    ('Dərin V yaxa, uzun dantel qollar və bədəni izləyən mermaid siluet.', 'Straplez dantel korset, uzun duvaq və bədəni izləyən mermaid siluet.'),
    ('A deep V neckline, long lace sleeves and a mermaid line that follows the body.', 'A strapless lace corset, a long veil and a mermaid line that follows the body.'),
    ('Глубокий V-вырез, длинные кружевные рукава и силуэт «русалка» по фигуре.', 'Кружевной корсет без бретелей, длинная фата и силуэт «русалка» по фигуре.'),
    ('Kvadrat yaxa, nazik bağlar və uzanan korset. Klassik, amma ağır deyil.', 'Kvadrat yaxa, uzun dantel qollar və geniş ətək. Klassik, amma ağır deyil.'),
    ('Square neckline, fine straps and a long corset. Classic without feeling heavy.', 'Square neckline, long lace sleeves and a full skirt. Classic without feeling heavy.'),
    ('Квадратный вырез, тонкие бретели и удлинённый корсет. Классика без тяжести.', 'Квадратный вырез, длинные кружевные рукава и пышная юбка. Классика без тяжести.'),
    ('Açıq çiyin, dantel korset və uzun dantel qollar. Romantik, amma sadə xətlərlə.', 'Dantel bolero, düyməli korset və geniş ətək. Romantik, amma sadə xətlərlə.'),
    ('Off the shoulder, a lace corset and long lace sleeves. Romantic, with clean lines.', 'A lace bolero, a buttoned corset and a full skirt. Romantic, with clean lines.'),
    ('Открытые плечи, кружевной корсет и длинные кружевные рукава. Романтично, но с чистыми линиями.', 'Кружевное болеро, корсет на пуговицах и пышная юбка. Романтично, но с чистыми линиями.'),
    ('Kvadrat yaxa və parıltılı geniş ətək. Açıq havada günəşi tutur.', 'Şampan rəngli parıltılı ətək və naxışlı korset. Nişan və ya ikinci gecə üçün.'),
    ('Square neckline and a full glitter skirt that catches the sun outdoors.', 'A champagne glitter skirt and an embroidered corset. For the engagement or the second night.'),
    ('Квадратный вырез и пышная блестящая юбка, ловящая солнце.', 'Блестящая юбка цвета шампань и расшитый корсет. Для помолвки или второго вечера.'),
    ('Çiyindən düşən zərif bant, dantel korset və yüngül tül ətək.', 'Çiyindən düşən 3D çiçəkli dantel və bordo kəmər.'),
    ('A fine off-shoulder band, lace corset and a light tulle skirt.', 'Off-shoulder lace with 3D flowers and a burgundy belt.'),
    ('Тонкая линия открытых плеч, кружевной корсет и лёгкая юбка из фатина.', 'Кружево с 3D-цветами на открытых плечах и бордовый пояс.'),
    ('Butikdə mankendə: dantel korset və uzun quyruq. Provada üzərinizdə görün.', 'Salonda: V yaxa, dantel korset və yüngül tül ətək. Provada üzərinizdə görün.'),
    ('On the mannequin in our boutique: a lace corset and a long train. See it on you at the fitting.', 'In our salon: a V neckline, a lace corset and a light tulle skirt. See it on you at the fitting.'),
    ('На манекене в нашем бутике: кружевной корсет и длинный шлейф. Примерьте, чтобы увидеть на себе.', 'В нашем салоне: V-вырез, кружевной корсет и лёгкая юбка из фатина. Примерьте, чтобы увидеть на себе.'),
    ('Sərgidən: yüngül tül ətək və sadə korset. Kiçik ailə toyu üçün.', 'Diz boyu şampan don. Nişan və ya kiçik ailə toyu üçün.'),
    ('From the exhibition: a light tulle skirt and a simple corset. For an intimate family wedding.', 'A knee-length champagne dress. For the engagement or an intimate family wedding.'),
    ('С выставки: лёгкая юбка из фатина и простой корсет. Для камерной свадьбы.', 'Платье цвета шампань до колена. Для помолвки или камерной свадьбы.'),
    ('Düz yaxalı atlas korset və geniş, həcmli ətək. Təmiz, heykəl kimi xətt.', 'V yaxa, uzun dantel qollar və yüngül A-siluet. Təmiz, sakit xətt.'),
    ('A straight-neck satin corset and a full, sculpted skirt. A clean, sculptural line.', 'A V neckline, long lace sleeves and a light A-line. A clean, calm line.'),
    ('Атласный корсет с прямым вырезом и пышная объёмная юбка. Чистая, скульптурная линия.', 'V-вырез, длинные кружевные рукава и лёгкий А-силуэт. Чистая, спокойная линия.'),
    ('Dantel qollar, V yaxa və uzun duvaqla tamamlanan geniş ətək. Ən romantik model.', 'Straplez dantel korset, arxada düymələr və geniş ətək. Ən romantik model.'),
    ('Lace sleeves, a V neckline and a full skirt finished with a long veil. Our most romantic piece.', 'A strapless lace corset, buttons down the back and a full skirt. Our most romantic piece.'),
    ('Кружевные рукава, V-вырез и пышная юбка с длинной фатой. Самая романтичная модель.', 'Кружевной корсет без бретелей, пуговицы на спине и пышная юбка. Самая романтичная модель.'),
    ('Asimmetrik drapirovka, mermaid siluet və üstdən açılan ətək.', 'Straplez 3D dantel və bədəni izləyən mermaid siluet.'),
    ('Asymmetric drape, a mermaid line and an over-skirt that opens on top.', 'Strapless 3D lace and a mermaid line that follows the body.'),
    ('Асимметричная драпировка, силуэт «русалка» и верхняя юбка.', '3D-кружево без бретелей и силуэт «русалка» по фигуре.'),
    ('Qapalı atlas, uzun qollar və katedral quyruq. Saf, təmiz xətt.', 'Qızılı naxışlı hündür yaxa, uzun qollar və geniş ətək. Xına və ya nişan gecəsi üçün.'),
    ('Covered satin, long sleeves and a cathedral train. One pure line.', 'A high neck with gold embroidery, long sleeves and a full skirt. For the henna or engagement night.'),
    ('Закрытый атлас, длинные рукава и соборный шлейф. Одна чистая линия.', 'Высокий ворот с золотой вышивкой, длинные рукава и пышная юбка. Для хны или помолвки.'),
    # --- hekayə başlıqları
    ('{id:`story-1`,t:{az:`Butikdən toya`,en:`From our boutique to the wedding`,ru:`Из бутика — на свадьбу`}}',
     '{id:`story-1`,t:{az:`Metrodan salona`,en:`From the metro to our salon`,ru:`От метро до салона`}}'),
    ('{id:`story-6`,t:{az:`Sərgidə prova`,en:`A fitting at the expo`,ru:`Примерка на выставке`}}',
     '{id:`story-6`,t:{az:`Salonda prova`,en:`A fitting in our salon`,ru:`Примерка в салоне`}}'),
    # --- haqqımızda: kirayə salonu
    ('Vogue Collection Bakıda öz atelyesi olan gəlinlik butikidir. Modelləri özümüz çizir, öz atelyemizdə tikir və hər paltarı gəlinin öz ölçüsünə uyğunlaşdırırıq.',
     'Gəlinim Gəlinlik 28 May metrosunun yanında gəlinlik kirayəsi salonudur. Salonda 500-dən çox model var: prinses, mermaid, A-siluet, parıltılı və dantel. Provada sizinlə birlikdə seçirik.'),
    ('Vogue Collection is a bridal boutique in Baku with its own atelier. We draw our own designs, make them in our own workshop and fit every dress to the bride who wears it.',
     'Gəlinim Gəlinlik is a wedding dress rental salon next to 28 May metro. We have more than 500 dresses: ball gowns, mermaid, A-line, sparkling and lace. We choose with you at the fitting.'),
    ('Vogue Collection — свадебный бутик в Баку со своим ателье. Мы сами рисуем модели, шьём их в своём ателье и подгоняем каждое платье по фигуре невесты.',
     'Gəlinim Gəlinlik — салон проката свадебных платьев рядом с метро 28 Мая. У нас более 500 моделей: пышные, «русалка», А-силуэт, блестящие и кружевные. Выбираем вместе на примерке.'),
    ('Öz dizayn. Öz atelye.', 'Kirayə gəlinlik. 500+ model.'),
    ('Our own designs. Our own atelier.', 'Rent your dress. 500+ to choose from.'),
    ('Свой дизайн. Своё ателье.', 'Платье напрокат. Более 500 моделей.'),
    ('"about.v1t":`Atelye`', '"about.v1t":`Kirayə`'), ('"about.v1t":`Atelier`', '"about.v1t":`Rental`'), ('"about.v1t":`Ателье`', '"about.v1t":`Прокат`'),
    ('>Atelye<', '>Kirayə<'),
    ('Ölçü və düzəlişlər öz atelyemizdə edilir, kənara verilmir.', 'Gəlinliyi toy günü üçün kirayə götürürsüz. Şərtləri provada izah edirik.'),
    ('Measurements and alterations are done in our own atelier, never outsourced.', 'You rent the dress for your wedding day. We explain the terms at the fitting.'),
    ('Мерки и подгонка делаются в нашем собственном ателье.', 'Вы берёте платье напрокат на день свадьбы. Условия объясняем на примерке.'),
    ('Paltar sizin ölçünüzə görə öz atelyemizdə düzəldilir. Provada nümunə üzərində necə oturacağını görürsüz.',
     'Salonda 500-dən çox model var, müxtəlif ölçülərdə. Provada sizə oturanını birlikdə tapırıq.'),
    ('The dress is altered to your measurements in our own atelier. At the fitting you see how it will sit on a sample.',
     'We have more than 500 dresses in many sizes. At the fitting we find the one that fits you.'),
    ('Платье подгоняется по вашим меркам в нашем ателье. На примерке вы видите посадку на образце.',
     'У нас более 500 моделей разных размеров. На примерке находим ту, что сидит на вас.'),
    ('Satış və icarə şərtlərini provada ətraflı izah edirik. WhatsApp-da da soruşa bilərsiz.',
     'Gəlinliklərimiz kirayə üçündür. Kirayə şərtlərini provada ətraflı izah edirik, WhatsApp-da da soruşa bilərsiz.'),
    ('We explain purchase and rental options in detail at the fitting. You can also ask us on WhatsApp.',
     'Our dresses are for rent. We explain the rental terms in detail at the fitting, and you can ask on WhatsApp too.'),
    ('Условия покупки и проката подробно объясняем на примерке. Можно спросить и в WhatsApp.',
     'Наши платья сдаются напрокат. Условия проката подробно объясняем на примерке, можно спросить и в WhatsApp.'),
    ('Qiymət modeldən, parçadan və düzəlişlərdən asılıdır. Provada seçdiyiniz modellərin dəqiq qiymətini deyirik, gizli ödəniş olmur.',
     'Kirayə qiyməti modeldən asılıdır. Provada seçdiyiniz modellərin dəqiq qiymətini deyirik, gizli ödəniş olmur.'),
    ('It depends on the model, the fabric and the alterations. At the fitting we give you the exact price of the dresses you like, with no hidden costs.',
     'The rental price depends on the dress. At the fitting we give you the exact price of the dresses you like, with no hidden costs.'),
    ('Цена зависит от модели, ткани и подгонки. На примерке мы называем точную стоимость выбранных моделей, без скрытых платежей.',
     'Цена проката зависит от модели. На примерке мы называем точную стоимость выбранных моделей, без скрытых платежей.'),
    ('Öz atelyemizdə, sizin ölçünüzə görə.', 'Provada ölçünüzə uyğun modeli seçirik.'),
    ('In our own atelier, to your measurements.', 'At the fitting we pick the dress in your size.'),
    ('В нашем ателье, по вашим меркам.', 'На примерке подбираем модель вашего размера.'),
    ('Atelyedə ilk düzəliş provası.', 'Salonda ilk prova.'),
    ('First alteration fitting in the atelier.', 'First fitting at the salon.'),
    ('Первая примерка с подгонкой в ателье.', 'Первая примерка в салоне.'),
    # uc-gece.js
    ('Üçünü bir atelyedə, bir ölçü ilə seçin.', 'Üçünü bir salonda, bir provada seçin.'),
    ('don ölçünüzə görə atelyedə düzəldilir.', 'don ölçünüzə uyğun seçilir.'),
    ('Üç gecə, bir atelye.', 'Üç gecə, bir salon.'),
    ('Choose all three in one atelier, with one set of measurements.', 'Choose all three in one salon, at one fitting.'),
    ('the dress is altered to your measurements in our atelier.', 'the dress is chosen in your size.'),
    ('Three nights, one atelier.', 'Three nights, one salon.'),
    ('Выберите все три в одном ателье, по одним меркам.', 'Выберите все три в одном салоне, за одну примерку.'),
    ('а платье подгоняют по вашим меркам в нашем ателье.', 'а платье подбирают по вашему размеру.'),
    ('Три вечера, одно ателье.', 'Три вечера, один салон.'),
    # --- trust / hero
    ('Vogue Collection · Bakı showroom', 'Gəlinim · 28 May'),
    ('Vogue Collection · Baku showroom', 'Gəlinim · 28 May, Baku'),
    ('Vogue Collection · шоурум в Баку', 'Gəlinim · 28 Мая, Баку'),
    ('Öz atelye, öz dizayn', 'Gəlinlik kirayəsi'), ('Own atelier, own designs', 'Wedding dress rental'), ('Своё ателье, свой дизайн', 'Прокат свадебных платьев'),
    ('Ölçünüzə görə düzəliş', '28 May metrosunun yanında'), ('Altered to your size', 'Next to 28 May metro'),
    ('Подгонка по вашей фигуре', 'Рядом с метро 28 Мая'),
    ('Vogue Collection: Bakıda gəlinlik butiki. Öz dizayn, öz atelye, ölçüyə görə düzəliş.',
     'Gəlinim Gəlinlik: 28 May metrosunun yanında gəlinlik kirayəsi, 500+ model.'),
    # --- ünvan
    ('Azadlıq prospekti 101E, Bazar Store-un qarşısında.', 'Sahib Zeynalov 6, 28 May metrosunun 2-ci çıxışı.'),
    ('101E Azadlig Avenue, opposite Bazar Store.', 'Sahib Zeynalov St 6, exit 2 of 28 May metro.'),
    ('Проспект Азадлыг 101E, напротив Bazar Store.', 'ул. Сахиба Зейналова 6, второй выход метро 28 Мая.'),
    ('Azadlıq prospektində, işıqlı və sakit.', 'Sahib Zeynalov 6, 28 May metrosunun 2-ci çıxışı.'),
    ('>Azadlıq 101E<', '>Sahib Zeynalov 6<'),
    ('Azadlıq prospekti 101E, Bakı', 'Sahib Zeynalov 6, Bakı'), ('101E Azadlig Avenue, Baku', 'Sahib Zeynalov St 6, Baku'),
    ('проспект Азадлыг 101E, Баку', 'ул. Сахиба Зейналова 6, Баку'),
    ('Azadlıq prospekti 101E', 'Sahib Zeynalov 6'), ('101E Azadlig Avenue', 'Sahib Zeynalov St 6'),
    ('проспект Азадлыг 101E', 'ул. Сахиба Зейналова 6'),
    ('Vogue+Collection+Azadliq+prospekti+97g+Baku', 'Sahib+Zeynalov+6+Baku'),
    ('Azadliq+prospekti+97g+Baku', 'Sahib+Zeynalov+6+Baku'),
    ('Azadl%C4%B1q+prospekti+97g,+Bak%C4%B1', 'Sahib+Zeynalov+6,+Bak%C4%B1'),
    # --- izləyici (2026-12-17: 19 110)
    ('27K izləyici', '19K izləyici'), ('27K followers', '19K followers'), ('27K подписчиков', '19K подписчиков'),
    ('followers:`27K`', 'followers:`19K`'), ('`27K`', '`19K`'),
    # --- ad, domen
    ('voguecollection-baku.mehsul-agent.workers.dev', 'gelinim-gelinlik.pages.dev'),
    ('Vogue+Collection', 'G%C9%99linim+G%C9%99linlik'),
    ('Vogue Collection Bakı', 'Gəlinim Gəlinlik'), ('Vogue Collection Baku', 'Gəlinim Gəlinlik Baku'),
    ('Vogue Collection Баку', 'Gəlinim Gəlinlik Баку'),
    ('Vogue Collection', 'Gəlinim Gəlinlik'),
    ('voguecollection_baku', 'gelinim_gelinlik_28'),
    ('voguecollection-baku', 'gelinim-gelinlik'),
    ('voguecollection.az', 'gelinim-gelinlik.pages.dev'),
    ('prova-vogue-collection', 'prova-gelinim'),
    ('vc-seen', 'gg-seen'),
    # --- əlaqə (bio: +994 10 430 28 28)
    ('+994 55 277 56 35', '+994 10 430 28 28'),
    ('994552775635', '994104302828'),
]
TEXT = ('.html', '.js', '.css', '.xml', '.txt', '.webmanifest', '.svg', '.json')

def logo_swap(s):
    s = re.sub(r'(class="lg-cy" d=")[^"]*"', lambda m: m.group(1) + LOGO['vc'] + '"', s)
    s = re.sub(r'(class="lg-word" d=")[^"]*"', lambda m: m.group(1) + LOGO['word'] + '"', s)
    s = re.sub(r'(class="lg-fashion" d=")[^"]*"', lambda m: m.group(1) + LOGO['baku'] + '"', s)
    s = re.sub(r'(\bje=`)M[^`]*`', lambda m: m.group(1) + LOGO['vc'] + '`', s)  # 3D monoqram
    return s

counts = {a: 0 for a, _ in PAIRS}
for f in SITE.rglob('*'):
    if f.suffix not in TEXT or 'three.module' in f.name:
        continue
    s0 = s = f.read_text(encoding='utf-8')
    for a, b in PAIRS:
        n = s.count(a)
        if n:
            counts[a] += n
            s = s.replace(a, b)
    s = logo_swap(s)
    if s != s0:
        f.write_text(s, encoding='utf-8')

missed = [a for a, n in counts.items() if n == 0]
print('dəyişdi:', sum(counts.values()), '| tapılmadı:', len(missed))
for a in missed:
    print('  -', a[:70])

left = re.compile(r'Vogue|voguecoll|101E|Azadl|Азадлыг|Bazar Store|277 56|2775635|27K|atelye|atelier|ателье|Luxury Atelier', re.I)
bad = 0
for f in SITE.rglob('*'):
    if f.suffix in TEXT and 'three.module' not in f.name:
        t = f.read_text(encoding='utf-8')
        for m in left.finditer(t):
            bad += 1
            if bad <= 20:
                print('QALIB:', f.relative_to(SITE), t[max(0, m.start() - 60):m.end() + 60].replace('\n', ' '))
# köhnə loqo path-ləri (Vogue/Cemal) heç yerdə qalmamalıdır: 3D monoqram da daxil
OLD = json.loads((ROOT.parent / 'voguecollection-baku' / 'tools' / 'logo.json').read_text())
for f in SITE.rglob('*'):
    if f.suffix in TEXT and 'three.module' not in f.name:
        t = f.read_text(encoding='utf-8')
        for k in ('vc', 'word', 'baku'):
            if OLD[k][:60] in t:
                bad += 1
                print('KÖHNƏ LOQO:', f.relative_to(SITE), k)
print('qalıq:', bad)
sys.exit(1 if bad else 0)
