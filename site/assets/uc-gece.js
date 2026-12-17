// Üç gecə səhifəsi: nişan, xına, toy. Mətnlər burada (az/en/ru), ümumi köməkçilər app bundle-dan.
import { t as init, C as waHref, V as onLang, o as esc } from './app-BpYE1W3l.js';

const T = {
  az: {
    kick: 'Üç gecə',
    title: 'Nişan. Xına. Toy.',
    sub: 'Azərbaycan toyu bir gecə deyil. Hər gecənin öz donu var. Üçünü bir salonda, bir provada seçin.',
    when: 'Nə vaxt gəlməli',
    wear: 'Nə geyinilir',
    book: 'Bu gecə üçün prova',
    wa: 'WhatsApp-da soruş',
    nights: [
      { id: 'nisan', n: 'Nişan', h: 'Üzük gecəsi.', alt: 'Qızılı nişan donunda gəlin və bəy, qırmızı güllərlə',
        p: 'Nişanda gəlin adətən ağ geyinmir. Qızılı, şampan və pudra çalarları, parıltılı parça və bədənə oturan siluet seçilir.',
        w: ['Qızılı, şampan, pudra çalarları', 'Bədənə oturan və ya balıq siluet', 'Uzun dantel qol və ya açıq çiyin'],
        t: 'Nişandan 4–6 həftə əvvəl.', msg: 'Salam! Nişan donu üçün prova istəyirəm.' },
      { id: 'xina', n: 'Xına', h: 'Qırmızı gecə.', alt: 'Xına gecəsində qırmızı örtük və ənənəvi baş bəzəyi',
        p: 'Xına gecəsi ailənin gecəsidir: qırmızı örtük, şam, xına. Don daha cəsarətli olur: qırmızı, bordo, ənənəvi naxış və baş bəzəyi.',
        w: ['Qırmızı örtük və bordo çalarlar', 'Milli motivli tikmə, baş bəzəyi', 'Rahat hərəkət: gecə rəqslə keçir'],
        t: 'Xınadan 3–4 həftə əvvəl.', msg: 'Salam! Xına gecəsi üçün don baxmaq istəyirəm.' },
      { id: 'toy', n: 'Toy', h: 'Ağ gecə.', alt: 'Ağ gəlinlikdə və duvaqda gəlin',
        p: 'Toyda gəlinlik əsas qəhrəmandır. Siluet, quyruq və duvaq birlikdə seçilir, don ölçünüzə uyğun seçilir.',
        w: ['Geniş ətək, balıq və ya A siluet', 'Dantel, atlas, parıltılı parça', 'Duvaq və quyruq uzunluğu'],
        t: 'Toydan 4–6 ay əvvəl.', msg: 'Salam! Toy gəlinliyi üçün prova istəyirəm.' },
    ],
    pk: 'Üç gecə, bir salon.',
    pkP: 'Üç don üçün ölçünü bir dəfə alırıq. Provaları bir qrafikdə birləşdiririk ki, hər gecəyə ayrıca qaçmayasınız. Şərtləri və qiyməti provada deyirik.',
    pkWa: 'Üç gecəni WhatsApp-da soruş',
    pkPlan: 'Üç tarixi plana yaz',
    pkMsg: 'Salam! Nişan, xına və toy üçün üç don barədə məlumat almaq istəyirəm.',
    col: 'Kolleksiyaya bax',
  },
  en: {
    kick: 'Three nights',
    title: 'Engagement. Henna. Wedding.',
    sub: 'An Azerbaijani wedding is not one night. Each night has its own dress. Choose all three in one salon, at one fitting.',
    when: 'When to come',
    wear: 'What brides wear',
    book: 'Book a fitting for this night',
    wa: 'Ask on WhatsApp',
    nights: [
      { id: 'nisan', n: 'Engagement', h: 'The ring night.', alt: 'Bride in a gold engagement dress with the groom and red roses',
        p: 'Brides rarely wear white to the engagement. Gold, champagne and powder tones, shimmering fabric and a fitted silhouette are the usual choice.',
        w: ['Gold, champagne, powder tones', 'Fitted or mermaid silhouette', 'Long lace sleeves or off-shoulder'],
        t: '4–6 weeks before the engagement.', msg: 'Hello! I would like a fitting for an engagement dress.' },
      { id: 'xina', n: 'Henna', h: 'The red night.', alt: 'Red veil and traditional headpiece at a henna night',
        p: 'Henna night belongs to the family: a red veil, candles, henna. The dress gets bolder: red, burgundy, traditional embroidery and a headpiece.',
        w: ['Red veil and burgundy tones', 'National embroidery, headpiece', 'Easy movement: the night is for dancing'],
        t: '3–4 weeks before the henna night.', msg: 'Hello! I would like to see dresses for a henna night.' },
      { id: 'toy', n: 'Wedding', h: 'The white night.', alt: 'Bride in a white gown and veil',
        p: 'At the wedding the gown is the lead. Silhouette, train and veil are chosen together, and the dress is chosen in your size.',
        w: ['Ball gown, mermaid or A-line', 'Lace, satin, sparkling fabric', 'Veil and train length'],
        t: '4–6 months before the wedding.', msg: 'Hello! I would like a fitting for a wedding gown.' },
    ],
    pk: 'Three nights, one salon.',
    pkP: 'We measure you once for all three dresses and put every fitting on one schedule, so you do not run around for each night. We explain terms and prices at the fitting.',
    pkWa: 'Ask about all three on WhatsApp',
    pkPlan: 'Add the three dates to your plan',
    pkMsg: 'Hello! I would like information about three dresses: engagement, henna night and wedding.',
    col: 'See the collection',
  },
  ru: {
    kick: 'Три вечера',
    title: 'Помолвка. Хна. Свадьба.',
    sub: 'Азербайджанская свадьба — это не один вечер. У каждого вечера своё платье. Выберите все три в одном салоне, за одну примерку.',
    when: 'Когда приходить',
    wear: 'Что надевают',
    book: 'Примерка для этого вечера',
    wa: 'Спросить в WhatsApp',
    nights: [
      { id: 'nisan', n: 'Помолвка', h: 'Вечер кольца.', alt: 'Невеста в золотом платье на помолвке с женихом и красными розами',
        p: 'На помолвку невеста обычно не надевает белое. Выбирают золотые, шампань и пудровые тона, мерцающую ткань и облегающий силуэт.',
        w: ['Золото, шампань, пудра', 'Облегающий силуэт или «русалка»', 'Длинные кружевные рукава или открытые плечи'],
        t: 'За 4–6 недель до помолвки.', msg: 'Здравствуйте! Хочу записаться на примерку платья для помолвки.' },
      { id: 'xina', n: 'Хна', h: 'Красный вечер.', alt: 'Красная вуаль и традиционный головной убор на вечере хны',
        p: 'Вечер хны — вечер семьи: красная вуаль, свечи, хна. Платье смелее: красный, бордо, национальная вышивка и головной убор.',
        w: ['Красная вуаль и бордовые тона', 'Национальная вышивка, головной убор', 'Свобода движений: вечер проходит в танцах'],
        t: 'За 3–4 недели до вечера хны.', msg: 'Здравствуйте! Хочу посмотреть платья для вечера хны.' },
      { id: 'toy', n: 'Свадьба', h: 'Белый вечер.', alt: 'Невеста в белом платье и фате',
        p: 'На свадьбе главное — платье. Силуэт, шлейф и фату выбирают вместе, а платье подбирают по вашему размеру.',
        w: ['Пышная юбка, «русалка» или А-силуэт', 'Кружево, атлас, блестящая ткань', 'Длина фаты и шлейфа'],
        t: 'За 4–6 месяцев до свадьбы.', msg: 'Здравствуйте! Хочу записаться на примерку свадебного платья.' },
    ],
    pk: 'Три вечера, один салон.',
    pkP: 'Снимаем мерки один раз для всех трёх платьев и сводим примерки в один график, чтобы не ездить отдельно к каждому вечеру. Условия и цены называем на примерке.',
    pkWa: 'Спросить о трёх платьях в WhatsApp',
    pkPlan: 'Добавить три даты в план',
    pkMsg: 'Здравствуйте! Хочу узнать о трёх платьях: помолвка, хна и свадьба.',
    col: 'Смотреть коллекцию',
  },
};

const img = (id, sizes, alt, eager) =>
  `<img src="/media/img/${id}-900.webp" srcset="/media/img/${id}-480.webp 480w, /media/img/${id}-900.webp 900w, /media/img/${id}-1400.webp 1400w" sizes="${sizes}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} />`;

function render() {
  const L = T[document.documentElement.lang] || T.az;
  document.querySelector('[data-nights]').innerHTML = `
    <section class="ng-hero wrap page-top">
      <header class="ng-head">
        <p class="kick">${L.kick}</p>
        <h1 class="h1">${L.title}</h1>
        <p class="lead">${L.sub}</p>
      </header>
      <div class="ng-tri">
        ${L.nights.map((n, i) => `<a class="ng-tri-i ng-${n.id}" href="#${n.id}" data-reveal="up" data-d="${i}">
          <div class="ph">${img(`g-${n.id}`, '(min-width: 900px) 31vw, 33vw', n.alt, true)}</div>
          <span class="ng-num">0${i + 1}</span><b>${n.n}</b></a>`).join('')}
      </div>
    </section>
    ${L.nights.map((n, i) => `
    <section class="ng-night ng-${n.id} wrap sec${i % 2 ? ' flip' : ''}" id="${n.id}">
      <div class="ng-pics" data-reveal="up">
        <div class="ph ng-a">${img(`g-${n.id}`, '(min-width: 900px) 34vw, 70vw', n.alt)}</div>
        <div class="ph ng-b">${img(`g-${n.id}2`, '(min-width: 900px) 18vw, 40vw', n.alt)}</div>
      </div>
      <div class="ng-text" data-reveal="up" data-d="1">
        <p class="kick"><i class="ng-dot"></i>0${i + 1} · ${n.n}</p>
        <h2 class="h2">${n.h}</h2>
        <p class="lead">${n.p}</p>
        <dl class="ng-facts">
          <div><dt>${L.wear}</dt><dd><ul>${n.w.map((w) => `<li>${w}</li>`).join('')}</ul></dd></div>
          <div><dt>${L.when}</dt><dd>${n.t}</dd></div>
        </dl>
        <div class="ct-btns">
          <a class="btn main" href="/prova/" data-book>${L.book}</a>
          <a class="btn line" href="${waHref(n.msg)}" target="_blank" rel="noopener">${L.wa}</a>
          ${n.id === 'toy' ? `<a class="btn line" href="/kolleksiya/">${L.col}</a>` : ''}
        </div>
      </div>
    </section>`).join('')}
    <section class="ng-pack sec" data-theme="ink">
      <div class="wrap ng-pack-in" data-reveal="up">
        <p class="kick">${L.nights.map((n) => n.n).join(' · ')}</p>
        <h2 class="h2">${L.pk}</h2>
        <p class="lead">${L.pkP}</p>
        <div class="ct-btns">
          <a class="btn main" href="${waHref(L.pkMsg)}" target="_blank" rel="noopener">${L.pkWa}</a>
          <a class="btn line" href="/toy-plani/">${L.pkPlan}</a>
        </div>
      </div>
    </section>`;
}

render();
init();
// dil dəyişəndə yenidən çəkilir; reveal müşahidəçisi yeni elementləri görmür, ona görə dərhal göstər
onLang(() => { render(); document.querySelectorAll('[data-nights] [data-reveal]').forEach((e) => e.classList.add('in')); });
