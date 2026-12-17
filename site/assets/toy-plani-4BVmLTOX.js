// Toy planı: toy tarixi (məcburi) + nişan və xına tarixləri (istəyə görə) -> bir ümumi qrafik, .ics, WhatsApp.
import { B as fmt, C as waHref, H as tr, T as info, V as onLang, g as ics, o as esc, t as init, z as loc } from './app-BpYE1W3l.js';

const $ = (s) => document.querySelector(s);
init();

const T = {
  az: { n: 'Nişan', x: 'Xına', t: 'Toy', opt: 'istəyə görə', nDate: 'Nişan tarixi', xDate: 'Xına tarixi',
    more: 'Nişan və xına tarixini də əlavə et', share: 'Planı WhatsApp-da paylaş', askBtn: 'Salona yaz', head: 'Gəlinlik planım · Gəlinim Gəlinlik', ask: 'Salam! Toy tarixim: {d}. İlk provaya yazılmaq istəyirəm.', sq: 'Planı qalan günlərə görə sıxdıq: hər addım ən yaxın iş günündən başlayır.', visits: 'Salona cəmi {n} dəfə gələcəksiniz.', move: 'Bu gün uyğun deyil? Başqa gün seçin', movedLbl: 'Sizin seçdiyiniz gün', reset: 'Planı əvvəlki kimi qaytar', myDays: 'Gəliş günlərim: {d}.', msgN: 'Nişan: {d}.', msgX: 'Xına: {d}.' },
  en: { n: 'Engagement', x: 'Henna', t: 'Wedding', opt: 'optional', nDate: 'Engagement date', xDate: 'Henna night date',
    more: 'Add engagement and henna dates', share: 'Share the plan on WhatsApp', askBtn: 'Message the salon', head: 'My bridal plan · Gəlinim Gəlinlik', ask: 'Hello! My wedding date is {d}. I would like to book my first fitting.', sq: 'We condensed the plan into the days you have left: every step starts from the next opening day.', visits: 'You visit the salon {n} times in total.', move: 'Not a good day? Pick another', movedLbl: 'The day you chose', reset: 'Restore the original plan', myDays: 'My visit days: {d}.', msgN: 'Engagement: {d}.', msgX: 'Henna night: {d}.' },
  ru: { n: 'Помолвка', x: 'Хна', t: 'Свадьба', opt: 'необязательно', nDate: 'Дата помолвки', xDate: 'Дата вечера хны',
    more: 'Добавить даты помолвки и хны', share: 'Отправить план в WhatsApp', askBtn: 'Написать в салон', head: 'Мой план невесты · Gəlinim Gəlinlik', ask: 'Здравствуйте! Дата моей свадьбы: {d}. Хочу записаться на первую примерку.', sq: 'Мы сжали план под оставшиеся дни: каждый шаг начинается с ближайшего рабочего дня.', visits: 'Всего визитов в салон: {n}.', move: 'Не подходит? Выберите другой день', movedLbl: 'Выбранный вами день', reset: 'Вернуть исходный план', myDays: 'Мои дни визитов: {d}.', msgN: 'Помолвка: {d}.', msgX: 'Хна: {d}.' },
};
const L = () => T[document.documentElement.lang] || T.az;

// Plan yalnız real gəlişlərdən ibarətdir: bir seçim gəlişi (bütün donlar, ölçü bir dəfə),
// toy donu üçün bir düzəliş, hər don üçün bir son prova. 5 gün içində düşən gəlişlər birləşir.
const V = {
  choose: { t: { az: 'Seçim və ölçü', en: 'Choice and measurements', ru: 'Выбор и мерки' },
    d: { az: 'Kolleksiyaya baxırsınız, donu seçirik, ölçünüzü alırıq.', en: 'You see the collection, we settle on the dress and take your measurements.', ru: 'Смотрите коллекцию, выбираем платье, снимаем мерки.' } },
  chooseAll: { t: { az: 'Seçim və ölçü: bütün donlar', en: 'Choice and measurements: all dresses', ru: 'Выбор и мерки: все платья' },
    d: { az: 'Bir gəlişdə hər gecənin donunu seçirik, ölçünü bir dəfə alırıq.', en: 'In one visit we choose the dress for each night and measure you once.', ru: 'За один визит выбираем платье для каждого вечера и снимаем мерки один раз.' } },
  fit: { t: { az: 'Düzəliş provası', en: 'Alteration fitting', ru: 'Примерка с подгонкой' },
    d: { az: 'Düzəlişi yoxlayırıq. Ayaqqabını gətirin, duvaq və aksesuarı da burada seçək.', en: 'We check the alterations. Bring your shoes; we choose the veil and accessories here too.', ru: 'Проверяем подгонку. Принесите туфли, здесь же выберем фату и аксессуары.' } },
  t: { t: { az: 'Toy donu: son prova', en: 'Wedding gown: final fitting', ru: 'Свадебное платье: последняя примерка' },
    d: { az: 'Hər detal yoxlanılır, don sizinlə gedir.', en: 'Every detail is checked and the dress goes home with you.', ru: 'Проверяем каждую деталь, платье уезжает с вами.' } },
  n: { t: { az: 'Nişan donu: son prova', en: 'Engagement dress: final fitting', ru: 'Платье на помолвку: последняя примерка' },
    d: { az: 'Uzunluğu yoxlayırıq, don sizinlə gedir.', en: 'We check the length and the dress goes home with you.', ru: 'Проверяем длину, платье уезжает с вами.' } },
  x: { t: { az: 'Xına donu: son prova', en: 'Henna dress: final fitting', ru: 'Платье на хну: последняя примерка' },
    d: { az: 'Rəqsdə rahatlığı yoxlayırıq, don sizinlə gedir.', en: 'We check you can dance in it, and it goes home with you.', ru: 'Проверяем, удобно ли танцевать, платье уезжает с вами.' } },
};
const DAYS = {
  n: { t: { az: 'Nişan günü', en: 'Engagement day', ru: 'День помолвки' } },
  x: { t: { az: 'Xına gecəsi', en: 'Henna night', ru: 'Вечер хны' } },
  t: { t: { az: 'Toy günü', en: 'The wedding day', ru: 'День свадьбы' } },
};
// tarixdən neçə gün əvvəl (normal vaxt olduqda); vaxt azdırsa mütənasib sıxılır
const BEFORE = { choose: { t: 150, n: 35, x: 28 }, fit: 60, final: { t: 14, n: 7, x: 7 } };

const DAY = 864e5;
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(s || '') ? (([y, m, d]) => new Date(y, m - 1, d))(s.split('-').map(Number)) : null);
const today = new Date(new Date().toDateString());
// sıxılmış planın ilk günü: bu gün, əgər bağlanmağa ən azı 1 saat (bir prova) qalıbsa; yoxsa sabah
const start = (() => {
  const now = new Date();
  const close = (info.hours?.[now.getDay()] || [10, 20])[1];
  return now.getHours() < close - 1 ? today : new Date(today.getTime() + DAY);
})();

const form = $('[data-form]');
const inp = { t: form.querySelector('[name=d]') };
// nişan və xına sahələri: toy tarixinin altına, açılan blokda
form.querySelector('.field').insertAdjacentHTML('afterend', `
  <details class="pl-more" data-more>
    <summary data-l="more"></summary>
    <label class="field"><span><b data-l="nDate"></b> <small data-l="opt"></small></span><input type="date" name="n" /></label>
    <label class="field"><span><b data-l="xDate"></b> <small data-l="opt"></small></span><input type="date" name="x" /></label>
  </details>`);
inp.n = form.querySelector('[name=n]');
inp.x = form.querySelector('[name=x]');
Object.values(inp).forEach((i) => (i.min = iso(today)));

const q = new URLSearchParams(location.search);
let dates = { t: parse(q.get('d')), n: parse(q.get('n')), x: parse(q.get('x')) };
// gəlinin özü dəyişdiyi gəliş günləri: ?m=fit:2027-01-05,t:2027-01-20 (id = choose | fit | t | n | x)
let moved = Object.fromEntries((q.get('m') || '').split(',').map((p) => p.split(':')).filter(([k, v]) => V[k] || k === 'choose' ? parse(v) : false).map(([k, v]) => [k, parse(v)]));
const saveUrl = () => {
  const p = new URLSearchParams({ d: iso(dates.t) });
  if (dates.n) p.set('n', iso(dates.n));
  if (dates.x) p.set('x', iso(dates.x));
  const m = Object.entries(moved).map(([k, v]) => `${k}:${iso(v)}`).join(',');
  if (m) p.set('m', m);
  history.replaceState(null, '', `?${p}`);
};
if (dates.n || dates.x) $('[data-more]').open = true;

function labels() {
  document.querySelectorAll('[data-l]').forEach((e) => (e.textContent = L()[e.dataset.l]));
}

// vaxt azdırsa gəlişlər keçmişdə qalmasın: plan ən yaxın iş günündən tarixədək sıxılır
let squeezed = false;
function steps() {
  squeezed = false;
  const evs = ['n', 'x', 't'].filter((k) => dates[k]);
  // tədbirdən `days` gün əvvəl; sıxılanda da tədbirdən ən azı 1 gün əvvəl və ən tezi `start`
  const at = (k, days) => {
    const left = Math.round((dates[k] - start) / DAY);
    const max = BEFORE.choose[k]; // bu tədbirin normal planı neçə gün əvvəldən başlayır
    const f = left < max ? Math.max(0, left) / max : 1;
    if (f < 1) squeezed = true;
    const back = Math.round(days * f);
    return new Date(Math.max(start, Math.min(dates[k] - DAY, dates[k] - back * DAY)));
  };
  const visits = [
    { ...(evs.length > 1 ? V.chooseAll : V.choose), id: 'choose', evs, date: new Date(Math.min(...evs.map((k) => at(k, BEFORE.choose[k])))) },
    { ...V.fit, id: 'fit', evs: ['t'], date: at('t', BEFORE.fit) },
    ...evs.map((k) => ({ ...V[k], id: k, evs: [k], date: at(k, BEFORE.final[k]) })),
  ];
  // gəlinin seçdiyi gün: ən tezi `start`, ən geci aid olduğu ilk tədbirdən 1 gün əvvəl; seçim gəlişi həmişə birinci
  const last = (v) => new Date(Math.min(...v.evs.map((k) => dates[k] - DAY)));
  for (const v of visits) if (moved[v.id]) {
    v.date = new Date(Math.min(last(v), Math.max(start, moved[v.id])));
    v.moved = true;
  }
  const first = visits[0].date;
  for (const v of visits.slice(1)) if (v.date < first) v.date = new Date(Math.min(first, last(v)));
  visits.sort((a, b) => a.date - b.date);
  // 5 gün içində düşən gəlişləri birinə yığ (ayrı-ayrı gəlib yorulmasın)
  const merged = [];
  for (const v of visits) {
    const p = merged[merged.length - 1];
    // gəlinin özü seçdiyi gün yerində qalır: yalnız eyni günə düşəndə birləşir
    if (p && (p.moved || v.moved ? +v.date === +p.date : v.date - p.date < 5 * DAY)) {
      p.ts.push(v.t); p.ds.push(v.d); p.ids.push(v.id); p.moved ||= v.moved; p.evs = [...new Set([...p.evs, ...v.evs])];
    } else merged.push({ date: v.date, evs: [...v.evs], ts: [v.t], ds: [v.d], ids: [v.id], moved: v.moved, visit: true });
  }
  const days = evs.map((k) => ({ date: dates[k], evs: [k], ts: [DAYS[k].t], ds: [], visit: false }));
  return [...merged, ...days].sort((a, b) => a.date - b.date || a.visit - b.visit);
}
const title = (s) => s.ts.map(loc).join(' + ');

// WhatsApp-da paylaşmaq üçün planın özü (nömrəsiz wa.me: alıcını istifadəçi seçir)
const shareText = (list) => `${L().head}\n\n${list.map((s) => `${fmt(s.date)}: ${title(s)}`).join('\n')}\n\n${L().visits.replace('{n}', list.filter((s) => s.visit).length)}\n\n${location.href}`;

function render() {
  labels();
  if (!dates.t) return;
  for (const k in inp) inp[k].value = dates[k] ? iso(dates[k]) : '';
  const left = Math.round((dates.t - today) / DAY);
  const c = $('[data-count]');
  c.hidden = false;
  c.innerHTML = `${Math.max(0, left)}<small>${tr(left > 0 ? 'plan.days' : 'plan.today')}</small>`;
  const list = steps();
  const now = list.findIndex((s) => s.date >= today);
  const multi = dates.n || dates.x;
  const extra = [dates.n && L().msgN.replace('{d}', fmt(dates.n)), dates.x && L().msgX.replace('{d}', fmt(dates.x))].filter(Boolean).join(' ');
  $('[data-plan]').innerHTML = `
    ${left < 60 || squeezed ? `<p class="pl-late">${left < 60 ? `${tr('plan.late')} ` : ''}${squeezed ? L().sq : ''}</p>` : ''}
    <p class="pl-visits">${L().visits.replace('{n}', list.filter((s) => s.visit).length)}</p>
    <ol class="tl">${list.map((s, i) => `<li class="${i < now ? 'past' : i === now ? 'now' : ''}${s.visit ? '' : ' pl-day'}">
      <span class="when">${fmt(s.date)}${i < now ? ` · ${tr('plan.past')}` : ''}${multi ? s.evs.map((k) => `<em class="pl-ev pl-ev-${k}">${L()[k]}</em>`).join('') : ''}</span>
      <h3>${esc(title(s))}${i === now && i < list.length - 1 ? `<span class="now-tag">${tr('plan.now')}</span>` : ''}</h3>
      ${s.ds.length ? `<p class="muted">${esc(s.ds.map(loc).join(' '))}</p>` : ''}
      ${s.visit ? `<label class="pl-move${s.moved ? ' on' : ''}"><span>${s.moved ? L().movedLbl : L().move}</span><input type="date" data-move="${s.ids.join(',')}" value="${iso(s.date)}" min="${iso(start)}" max="${iso(new Date(Math.min(...s.evs.map((k) => dates[k] - DAY))))}" /></label>` : ''}</li>`).join('')}</ol>
    ${Object.keys(moved).length ? `<button class="pl-reset" type="button" data-reset>${L().reset}</button>` : ''}
    <div class="pl-actions">
      <a class="btn main" href="/prova/" data-book>${tr('plan.book')}</a>
      <button class="btn line" type="button" data-ics>${tr('plan.ics')}</button>
      <a class="btn line" href="https://wa.me/?text=${encodeURIComponent(shareText(list))}" target="_blank" rel="noopener">${L().share}</a>
      <a class="btn line" href="${waHref(`${L().ask.replace('{d}', fmt(dates.t))} ${extra}${extra ? ' ' : ''}${L().myDays.replace('{d}', list.filter((s) => s.visit).map((s) => fmt(s.date, { day: 'numeric', month: 'long' })).join(', '))}`.trim().replace(/\.\./g, '.'))}" target="_blank" rel="noopener">${L().askBtn}</a>
    </div>`;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!inp.t.value) return inp.t.focus();
  dates = { t: parse(inp.t.value), n: parse(inp.n.value), x: parse(inp.x.value) };
  moved = {};
  const p = new URLSearchParams({ d: inp.t.value });
  if (inp.n.value) p.set('n', inp.n.value);
  if (inp.x.value) p.set('x', inp.x.value);
  history.replaceState(null, '', `?${p}`);
  render();
  if (innerWidth < 900) $('[data-plan]').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-ics]')) return;
  const ev = steps()
    .filter((s) => s.date >= today)
    .map((s) => ({ start: s.date, allDay: true, title: `${title(s)} · Gəlinim Gəlinlik`, desc: s.ds.map(loc).join(' '), location: loc(info.address) }));
  ics('toy-plani', ev);
});

document.addEventListener('change', (e) => {
  const i = e.target.closest('[data-move]');
  if (!i || !parse(i.value)) return;
  i.dataset.move.split(',').forEach((k) => (moved[k] = parse(i.value)));
  saveUrl();
  render();
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-reset]')) return;
  moved = {};
  saveUrl();
  render();
});

render();
onLang(render);
