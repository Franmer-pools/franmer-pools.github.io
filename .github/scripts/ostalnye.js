/* Утренняя сверка остальных товаров franmer-shop.ru: тех, чьих адресов нет в списке Google-скрипта.
   Адреса страниц и последние цены магазинов: montazh/adresa-ostalnye.json, код товара → [{s магазин, u адрес, p цена,
     k во сколько раз цена на странице больше нашей единицы (бухта 25 м → 25), x почему не читаем, n название на странице}].
   Итог: montazh/price-ostalnye.json. Цены сайта этот скрипт не меняет, это делает pismo.py и только по разрешению.
   Не мешаем магазинам: по одной странице за раз с паузой, правила robots.txt, закрытый сайт не обходим,
   три отказа подряд — сегодня этот сайт больше не трогаем. Работает на GitHub, 1С и наш сервер не запрашивает.
   node .github/scripts/ostalnye.js [сколько страниц с каждого сайта, для пробы] */
'use strict';
const fs = require('fs');
const S = require('./stranica.js');

const ADR = 'montazh/adresa-ostalnye.json', OUT = 'montazh/price-ostalnye.json', RETAIL = 'montazh/retail.json';
const UA = 'Mozilla/5.0 (compatible; PriceCheck/1.0)', BOT = 'pricecheck';
const PAUSE = +process.env.PAUSE || 1500, PAR = 12, WAIT = 20000, LIMIT = (+process.env.LIMIT_MIN || 18) * 60000;
const MAX_CHANGE = 1 / 3;     // как в ночной проверке: скачок больше трети цену не меняет, товар идёт на проверку
const CLOSED = ['market.yandex.ru', 'vseinstrumenti.ru', 'ozon.ru', 'chipdip.ru', 'meduzza.ru', 'ultralampa.ru', 'bassein24.ru', 'aquamasternn.ru'];   // не пускают роботов
const ONLY = +process.argv[2] || 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const T0 = Date.now(), now = () => new Date().toISOString().slice(0, 19) + 'Z';

async function get(u) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), WAIT);
  try {
    const r = await fetch(u, { signal: c.signal, redirect: 'follow', headers: { 'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'ru-RU,ru;q=0.9' } });
    const b = Buffer.from(await r.arrayBuffer()).subarray(0, 4000000);
    let s = b.toString('utf8');
    if (/charset=["']?windows-1251/i.test((r.headers.get('content-type') || '') + s.slice(0, 3000))) s = new TextDecoder('windows-1251').decode(b);
    return { code: r.status, text: s, url: r.url };
  } catch (e) {
    return { err: c.signal.aborted ? 'сайт не ответил за 20 секунд' : 'сайт не открылся (' + String(e.cause && e.cause.code || e.message).slice(0, 60) + ')' };
  } finally { clearTimeout(t); }
}

/** robots.txt: правила для нас, иначе для всех. Самое длинное совпадение главнее. */
function robots(txt) {
  const g = []; let cur = null, last = '';
  for (const l of txt.replace(/#.*/g, '').split(/\r?\n/)) {
    const m = l.match(/^\s*(user-agent|allow|disallow)\s*:\s*(.*?)\s*$/i);
    if (!m) continue;
    const k = m[1].toLowerCase();
    if (k === 'user-agent') { if (last !== k) g.push(cur = { a: [], r: [] }); cur.a.push(m[2].toLowerCase()); }
    else if (cur && m[2]) cur.r.push([k === 'allow', m[2]]);
    last = k;
  }
  const mine = g.filter(x => x.a.includes(BOT)), use = (mine.length ? mine : g.filter(x => x.a.includes('*'))).flatMap(x => x.r);
  return path => {
    let best = -1, ok = true;
    for (const [al, p] of use) {
      const re = new RegExp('^' + p.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\$(?=.)/g, '\\$'));
      if (re.test(path) && (p.length > best || (p.length === best && al))) { best = p.length; ok = al; }
    }
    return ok;
  };
}

/** Страница → {ok, price} или {why, kind}. kind: closed сайт закрыт, net сбой связи, gone товара нет, other не тот товар, jump скачок, none нет цены. */
function read(r, a, it) {
  const no = (kind, why) => ({ kind, why });
  if (r.err) return no('net', r.err);
  if (r.code === 404 || r.code === 410) return no('gone', 'страница удалена');
  if ([401, 403, 429, 503].includes(r.code)) return no('closed', 'сайт не пускает (код ' + r.code + ')');
  if (r.code !== 200) return no('net', 'код ' + r.code);
  if (S.BLOCK_RE.test(r.text) && r.text.length < 60000) return no('closed', 'защита от роботов');
  const p = S.parsePage_(r.text), k = a.k || 1, title = p.name.slice(0, 160);
  if (p.cur !== 'RUB') return no('none', 'цена не в рублях');
  const cands = p.sp.length ? p.sp : p.tp;
  if (!cands.length) return S.GONE_RE.test(S.bodyText_(r.text).slice(0, 20000)) ? no('gone', 'нет в наличии, цены нет') : no('none', 'нет цены на странице');
  const price = S.pick_(cands, a.p * k) / k, jump = Math.abs(price - a.p) / a.p;
  const pc = S.pageCodes_(r.text), arts = S.itemArts_(it);
  // тот же товар: артикул на странице; или то же название, что в день, когда адрес проверяли; или цена до рубля та же, что тогда
  const art = S.artFound_(arts, p.name, pc, a.u), same = a.n && a.n === title;
  if (!art && !same) {
    const c = S.artConflict_(arts, p.name, pc);
    if (c) return no('other', 'другой артикул (' + c + ')');
    if (jump > 0.01) {
      const w = S.sameProduct_(it.n, p.name);
      if (w) return no('other', w);
      if (S.isListing_(r.text, p)) return no('other', 'страница раздела, а не товара');
    }
  }
  if (jump > MAX_CHANGE) return no('jump', 'цена магазина ' + a.p + ' → ' + Math.round(price * 100) / 100);
  return { ok: true, price: a.p >= 1000 || price === Math.round(price) ? Math.round(price) : Math.round(price * 100) / 100, how: art ? 'артикул' : same ? 'страница та же' : 'название', title };
}

async function site(host, jobs, res) {
  const root = new URL(jobs[0].a.u).origin;
  if (CLOSED.some(c => host === c || host.endsWith('.' + c))) { jobs.forEach(j => res(j, { kind: 'closed', why: 'сайт не пускает роботов' })); return; }
  const rb = await get(root + '/robots.txt'), can = rb.code === 200 && !/<html/i.test(rb.text.slice(0, 500)) ? robots(rb.text) : () => true;
  let bad = rb.err ? 1 : 0;
  for (const j of jobs) {
    if (Date.now() - T0 > LIMIT) { res(j, { kind: 'late', why: 'не успели' }); continue; }
    if (bad >= 3) { res(j, { kind: 'closed', why: 'сайт сегодня не отвечает' }); continue; }
    const q = new URL(j.a.u);
    if (!can(q.pathname + q.search)) { res(j, { kind: 'closed', why: 'сайт просит роботов не читать эту страницу' }); continue; }
    await sleep(PAUSE);
    const r = await get(j.a.u), v = read(r, j.a, j.it);
    bad = v.kind === 'net' || v.kind === 'closed' ? bad + 1 : 0;
    res(j, Object.assign(v, { code: r.code || 0 }));
  }
}

async function main() {
  if (process.env.GITHUB_EVENT_NAME === 'schedule' && fs.existsSync(OUT)) {
    const o = JSON.parse(fs.readFileSync(OUT));
    if (o.finish && o.start.slice(0, 10) === now().slice(0, 10)) return console.log('сегодня сверка уже была');
  }
  const adr = JSON.parse(fs.readFileSync(ADR)), rt = JSON.parse(fs.readFileSync(RETAIL)), start = now();
  const items = {}, by = {};
  let pages = 0;
  for (const id of Object.keys(adr)) {
    const e = rt[id];
    if (!e || e.off) continue;
    items[id] = [];
    for (const a of adr[id]) {
      const row = [a.s, null, a.x || '', a.x ? 'skip' : ''];
      items[id].push(row);
      if (a.x) continue;
      const h = new URL(a.u).host.replace(/^www\./, '');
      const L = by[h] = by[h] || [];
      if (ONLY && L.length >= ONLY) { row[2] = 'проба, не читали'; row[3] = 'late'; continue; }
      L.push({ a, row, it: { n: e.name, a: e.art || [] } });
    }
  }
  const learn = !ONLY, stat = {};
  const res = (j, v) => {
    pages++;
    j.row[1] = v.ok ? v.price : null; j.row[2] = v.ok ? '' : v.why; j.row[3] = v.ok ? 'ok' : v.kind;
    if (v.ok && v.title && learn) j.a.n = v.title;
    const h = new URL(j.a.u).host.replace(/^www\./, ''), s = stat[h] = stat[h] || [0, 0, ''];
    s[v.ok ? 0 : 1]++; if (!v.ok) s[2] = v.why;
  };
  const q = Object.entries(by).sort((x, y) => y[1].length - x[1].length);
  await Promise.all(Array.from({ length: PAR }, async () => { while (q.length) { const [h, L] = q.shift(); try { await site(h, L, res); } catch (e) { console.log('сбой', h, e.message); } } }));
  const rows = Object.values(items), out = {
    start, finish: now(), sec: Math.round((Date.now() - T0) / 1000), items: rows.length, pages,
    read: rows.flat().filter(r => r[3] === 'ok').length, checked: rows.filter(L => L.some(r => r[3] === 'ok')).length, pages_by_item: items
  };
  fs.writeFileSync(OUT, JSON.stringify(out, null, 0).replace(/\]\],/g, ']],\n'));
  if (learn) fs.writeFileSync(ADR, JSON.stringify(adr).replace(/\}\],/g, '}],\n'));
  console.log('товаров', out.items, 'сверено', out.checked, 'страниц', pages, 'прочитано', out.read, 'секунд', out.sec);
  for (const [h, s] of Object.entries(stat).sort((a, b) => b[1][0] + b[1][1] - a[1][0] - a[1][1])) console.log(h, 'есть', s[0], 'нет', s[1], s[2]);
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { robots, read };
