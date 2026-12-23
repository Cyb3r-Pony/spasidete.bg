/* Проверка на живо: праща няколко сигнала през истинския Worker и показва
   към кого е бил насочен всеки. Работи с Node 18 или по-нов, без библиотеки.

       node tools/smoke.mjs                      # към api.spasidete.bg
       node tools/smoke.mjs http://127.0.0.1:8787/report
       node tools/smoke.mjs --no-image           # без прикачена снимка

   ВАЖНО, преди да го пуснете:
   1. В wrangler.toml сложете FORCE_TO с ваш адрес и деплойнете. Тогава всяко
      писмо отива само при вас, а истинският получател е изписан вътре в него.
      Без това редът долу праща истински писма до областните дирекции.
   2. Turnstile още да не е включен (ALLOW_NO_CAPTCHA = "true"), иначе всички
      заявки се отказват с грешка „captcha“, защото скриптът няма как да мине
      проверката за робот.

   A live check: sends a few reports through the real Worker and shows where
   each was routed. Node 18 or newer, no libraries. Set FORCE_TO in
   wrangler.toml first, or this sends real mail to the directorates. */

const args = process.argv.slice(2);
const endpoint = args.find((a) => !a.startsWith('--')) || 'https://api.spasidete.bg/report';
const withImage = !args.includes('--no-image');
const origin = new URL(endpoint).hostname === '127.0.0.1'
  ? 'http://127.0.0.1:8777'
  : 'https://spasidete.bg';

// Най-малката валидна PNG: 1×1 пиксел. Минава проверките на Worker-а за
// магически байтове, за край на файла и за размери.
// The smallest valid PNG, 1×1. It passes the Worker's checks for magic bytes,
// a clean end of file and sane dimensions.
const PNG_1x1 = Uint8Array.from(atob(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='
), (c) => c.charCodeAt(0));

const BASE = {
  caseId: 'school',
  relationId: 'parent',
  place: 'проба на формуляра, не е истински сигнал',
  date: new Date(Date.now() - 86400000).toISOString().slice(0, 10),
  when: 'следобед',
  what: 'ПРОБА. Това е тестово съобщение за проверка на формуляра и не е истински сигнал. '
      + 'Ако го получавате по погрешка, моля пренебрегнете го.',
  links: [],
  name: 'Тестов Тестов Тестов',
  phone: '0888000000',
  email: 'nikivladov2000@gmail.com',
  age: '40',
  token: 'test',
};

const CASES = [
  { label: 'област Пловдив',            regionId: 'plovdiv',       region: 'Пловдив',        expect: 'ОДМВР Пловдив' },
  { label: 'София-град',                regionId: 'sdvr',          region: 'София-град',     expect: 'СДВР' },
  { label: 'в интернет',                regionId: 'internet',      region: 'В интернет',     expect: 'Киберпрестъпност', caseId: 'online' },
  { label: 'не съм сигурен',            regionId: 'nesum-siguren', region: 'Не съм сигурен', expect: 'Приемна на МВР' },
  { label: 'Бургас (без своя поща)',    regionId: 'burgas',        region: 'Бургас',         expect: 'ОДМВР Бургас' },
];

async function send(c, i) {
  const body = { ...BASE, ...c, regionId: c.regionId, region: c.region };
  delete body.label; delete body.expect;

  const form = new FormData();
  form.append('report', JSON.stringify({ ...body, imgdecl: withImage }));
  if (withImage) {
    form.append('file0', new Blob([PNG_1x1], { type: 'image/png' }), 'proba.png');
  }

  const started = Date.now();
  let res, data;
  try {
    res = await fetch(endpoint, { method: 'POST', headers: { Origin: origin }, body: form });
    data = await res.json();
  } catch (e) {
    return { ...c, ok: false, note: 'мрежова грешка: ' + e.message, ms: Date.now() - started };
  }
  return {
    ...c,
    ok: res.ok && data.ok === true,
    ref: data.ref || '',
    to: data.to || '',
    note: data.ok ? '' : (data.error || ('HTTP ' + res.status)),
    ms: Date.now() - started,
  };
}

console.log('Адрес:   ' + endpoint);
console.log('Origin:  ' + origin);
console.log('Снимка:  ' + (withImage ? 'да, 1×1 PNG' : 'не'));
console.log('');

let bad = 0;
for (let i = 0; i < CASES.length; i++) {
  const r = await send(CASES[i], i);
  const hit = r.ok && r.to.includes(r.expect);
  if (!hit) bad++;
  console.log(
    (hit ? '  OK  ' : '  !!  ') +
    r.label.padEnd(26) +
    (r.ref || '—').padEnd(16) +
    (r.to || r.note).padEnd(38) +
    r.ms + ' ms'
  );
  if (!hit && r.note) { console.log('        причина: ' + r.note); }
  // Resend има ограничение по заявки в секунда; изчакваме малко между писмата.
  // Resend rate-limits per second, so we wait a little between letters.
  await new Promise((r2) => setTimeout(r2, 1200));
}

console.log('');
if (bad) {
  console.log(bad + ' от ' + CASES.length + ' не минаха.');
  process.exit(1);
}
console.log('Всички ' + CASES.length + ' минаха. Сверете писмата в пощата:');
console.log('получателят е изписан в реда „Получател“ на всяко писмо.');
