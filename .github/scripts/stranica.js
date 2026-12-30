/* Разбор страницы магазина: цена, название, артикул, «тот же товар». Слово в слово из Google-скрипта Prices.gs,
   чтобы ночная проверка и сверка остальных товаров читали страницы одинаково. */
'use strict';
const GONE_RE = /нет в наличии|снят с продажи|снят с производства|товар не найден|товар закончился|нет на складе|out of stock|sold out/i;
const BLOCK_RE = /captcha|ddos-guard|cf-chl|challenge-platform|qrator|servicepipe|enable javascript|включите javascript|доступ запрещ|access denied|smartcaptcha/i;

// ---------- разбор страницы (порт price_sync.py) ----------
/** Число из строки цены. Группа 5: после точки/запятой 3 цифры — тысячи («17,167» = 17 167), 1–2 цифры — копейки («7 990.00» = 7 990). */
function num_(s) {
  if (s === null || s === undefined) return null;
  s = String(s).replace(/[\s\u00a0\u202f\u2009]/g, '');
  var m = s.match(/^\d{1,3}(?:[.,]\d{3})+(?:[.,]\d{1,2})?(?!\d)/) || s.match(/^\d+(?:[.,]\d{1,2})?/);
  if (!m) return null;
  var t = m[0], kop = t.match(/[.,](\d{1,2})$/), whole = kop ? t.slice(0, t.length - kop[0].length) : t;
  var v = parseFloat(whole.replace(/[.,]/g, '') + (kop ? '.' + kop[1] : ''));
  return v >= 1 && v <= 50000000 ? v : null;
}

function walkLd_(o, prices, names) {
  if (Array.isArray(o)) { o.forEach(function (x) { walkLd_(x, prices, names); }); return; }
  if (!o || typeof o !== 'object') return;
  var t = o['@type'];
  if ((t === 'Product' || (Array.isArray(t) && t.indexOf('Product') >= 0)) && typeof o.name === 'string') names.push(o.name);
  ['price', 'lowPrice'].forEach(function (k) { if (k in o) { var v = num_(o[k]); if (v) prices.push(v); } });
  ['offers', '@graph', 'mainEntity', 'itemOffered'].forEach(function (k) { if (k in o) walkLd_(o[k], prices, names); });
}

function unesc_(s) {
  return String(s || '').replace(/&nbsp;|&#160;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;|&#039;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»')
    .replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(+d); }).replace(/&amp;/g, '&');
}
function clean_(s) { return unesc_(String(s || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(); }
function bodyText_(page) { return clean_(page.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')); }

function parsePage_(page) {
  var sp = [], names = [], tp = [], m, re;
  re = /<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi;
  while ((m = re.exec(page))) { try { walkLd_(JSON.parse(unesc_(m[1].trim())), sp, names); } catch (e) {} }
  [/itemprop=["']price["'][^>]*?content=["']([\d\s.,]+)["']/gi,
   /content=["']([\d\s.,]+)["'][^>]*?itemprop=["']price["']/gi,
   /property=["'](?:product|og):price:amount["'][^>]*?content=["']([\d\s.,]+)["']/gi,
   /content=["']([\d\s.,]+)["'][^>]*?property=["'](?:product|og):price:amount["']/gi].forEach(function (r) {
    while ((m = r.exec(page))) { var v = num_(m[1]); if (v) sp.push(v); }
  });
  re = /data-(?:price|product-price|price-value)=["']([\d\s.,]+)["']/gi;
  while ((m = re.exec(page))) { var v1 = num_(m[1]); if (v1) tp.push(v1); }
  var txt = bodyText_(page);
  re = /(\d{1,3}(?:[\s\u00a0\u202f.,]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?)(?!\d)\s*(?:₽|руб|р\.)/g;
  while ((m = re.exec(txt))) { var v2 = num_(m[1]); if (v2) tp.push(v2); }
  var cur = currency_(page, txt, sp.length + tp.length);
  var name = names[0] || '';
  if (!name) { m = page.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i); name = m ? clean_(m[1]) : ''; }
  if (!name) {
    m = page.match(/property=["']og:title["'][^>]*?content=["']([^"']+)/i) || page.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    name = m ? clean_(m[1]) : '';
  }
  return { sp: sp, tp: tp, name: name, cur: cur };
}

/** Валюта страницы (группа 5): EUR/USD, если цена размечена так или в тексте цены только в евро. */
function currency_(page, txt, rubN) {
  var m = page.match(/["']priceCurrency["']\s*:\s*["']([A-Z]{3})["']/) || page.match(/itemprop=["']priceCurrency["'][^>]*?content=["']([A-Z]{3})/i)
    || page.match(/property=["'](?:product|og):price:currency["'][^>]*?content=["']([A-Z]{3})/i);
  if (m) return m[1].toUpperCase() === 'RUR' ? 'RUB' : m[1].toUpperCase();
  var eur = (txt.match(/€\s*\d|\d\s*€|\d\s*EUR\b/g) || []).length;
  if (eur && !rubN) return 'EUR';
  return 'RUB';
}

/** Страница-список (группа 10): много разных цен и кнопок «купить». */
function isListing_(page, p) {
  var all = p.sp.concat(p.tp).filter(function (v, i, a) { return a.indexOf(v) === i; });
  var buy = (bodyText_(page).match(/в корзину|купить/gi) || []).length;
  return all.length >= 8 && buy >= 6;
}

function pick_(c, last) {
  if (!last) return c[0];
  return c.reduce(function (b, v) { return Math.abs(v - last) < Math.abs(b - last) ? v : b; }, c[0]);
}

// ---------- артикулы и «тот же товар» (порт price_sync.py) ----------
var LOOK_FROM = 'АВЕКМНОРСТХаеоркстухмвнт', LOOK_TO = 'ABEKMHOPCTXaeopkctyxmbht';
function normCode_(s) {
  var o = '';
  String(s || '').split('').forEach(function (ch) { var i = LOOK_FROM.indexOf(ch); o += i >= 0 ? LOOK_TO[i] : ch; });
  return o.replace(/[\s\-\/.,_]/g, '').toLowerCase();
}
function artVariants_(a) {
  var n = normCode_(a), out = [n];
  if (/^\d{10}$/.test(n) && /000$/.test(n)) out.push(n.slice(0, 7));
  if (/^[a-z]\d{9}$/.test(n) && /000$/.test(n)) { out.push(n.slice(1, 8)); out.push(n.slice(0, 8)); }   // Novum A406005000 = 4060050 (группа 3)
  return out.filter(function (v) { return v.length >= 4 && /\d/.test(v); });
}
function pageCodes_(page) {
  var out = [], m, re;
  re = /["'](?:sku|mpn|gtin\d*|productID)["']\s*:\s*["']([^"']{2,60})["']/gi;
  while ((m = re.exec(page))) out.push(m[1]);
  re = /itemprop=["'](?:sku|mpn|productID)["'][^>]*?content=["']([^"']{2,60})/gi;
  while ((m = re.exec(page))) out.push(m[1]);
  var txt = bodyText_(page);
  re = /(?:артикул|арт\.|код товара|код производителя|sku|модель)\s*[:№#]?\s*([A-Za-zА-Яа-я0-9][A-Za-zА-Яа-я0-9\-\/. ]{1,40})/gi;
  while ((m = re.exec(txt))) out.push(m[1].trim());
  return out;
}
function itemArts_(it) {
  var out = (it.a || []).slice(), m, re = /арт\.?\s*([A-Za-zА-Яа-я0-9][A-Za-zА-Яа-я0-9\-\/.]{3,30})/gi;
  while ((m = re.exec(it.n || ''))) out.push(m[1]);
  return out.map(function (a) { return a.replace(/\.+$/, ''); });
}
function artFound_(arts, title, pc, url) {
  var flat = normCode_(title) + '|' + normCode_(decodeUrl_(url || '')), codesN = (pc || []).map(normCode_);
  for (var i = 0; i < arts.length; i++) {
    var vs = artVariants_(arts[i]);
    for (var j = 0; j < vs.length; j++) {
      var v = vs[j];
      if ((v.length >= 5 || !/^\d+$/.test(v)) && flat.indexOf(v) >= 0) return arts[i];
      if (codesN.some(function (c) { return c === v || (v.length >= 5 && c.indexOf(v) === 0); })) return arts[i];
    }
  }
  return '';
}
function decodeUrl_(u) { try { return decodeURIComponent(u); } catch (e) { return u; } }

/** Не код модели (группа 4): «1-но», «6-ти», годы, единицы, размеры, напряжение, марки стали, номера с нулями. */
var NOT_CODE_RE = new RegExp('^(?:\\d+(?:но|ти|ми|х|ех|ой|ый|ая|ое)' +
  '|(?:19|20)\\d\\d' +
  '|(?:\\d+(?:[.,]\\d+)?(?:мм|см|м|м2|м3|м3ч|м3час|лч|лчас|л|мл|кг|г|вт|квт|в|ва|гц|ггц|мгц|бар|атм|ч|час|мин|шт|мкм|ма|а|лм|w|kw|v|vac|vdc|ac|dc|hz|mm|cm|m|m3h|bar|lm)?)+(?:вт|в|w|v|vac|лм|lm|ac)' +
  '|\\d+(?:мм|см|м|м2|м3|м3ч|м3час|лч|лчас|л|мл|кг|г|вт|квт|в|ва|гц|ггц|бар|атм|ч|час|мин|шт|мкм|ма|а|лм|w|kw|v|vac|vdc|hz|mm|cm|m|m3h|bar|lm)' +
  '|\\d+[а-я]{2,}' +
  '|[xх]\\d{2,4}' +
  '|(?:220|230|380|400)(?:220|230|380|400)' +
  '|\\d+[xх*]\\d+(?:[xх*]\\d+)?(?:мм|см|м|mm)?' +
  '|м3час|м3ч|м3|м2|лч|лчас|m3h|m3|kwh' +
  '|v[24]a|aisi\\d{3}l?|0+\\d{1,5}|ip\\d\\d)$');
function codes_(s) {
  var out = {}, m, re = /[A-Za-zА-Яа-яЁё0-9][A-Za-zА-Яа-яЁё0-9\-\/.]*/g;
  while ((m = re.exec(String(s || '')))) {
    var w = m[0].replace(/[\-\/.]/g, '').toLowerCase().replace(/ё/g, 'е').replace(/^арт(?=[a-zа-я]*\d)/, '');
    if (/\d/.test(w) && w.length >= 3 && !/^\d{1,3}$/.test(w) && !NOT_CODE_RE.test(w)) out[w] = 1;
  }
  return Object.keys(out);
}
/** Код для сравнения: кириллица-двойник → латиница, буква o → 0 (C0500 = CO500). */
function cmpCode_(s) { return normCode_(s).replace(/o/g, '0'); }
/** Код из нашего названия есть на странице: точно, или без одного лишнего нуля (A38900500 = A3890050). */
function codeIn_(c, flat) {
  if (flat.indexOf(c) >= 0) return true;
  var nv = c.match(/^[a-z]?(\d{7})\d{2,3}$/);    // Novum: E811204500 = 8112045, A406005000 = 4060050
  if (nv && /0{2,3}$/.test(c) && flat.indexOf(nv[1]) >= 0) return true;
  if (c.length >= 8) for (var i = 0; i < c.length; i++) if (c[i] === '0' && flat.indexOf(c.slice(0, i) + c.slice(i + 1)) >= 0) return true;
  return false;
}
function artConflict_(arts, title, pc) {
  var seen = codes_(title).map(normCode_).concat((pc || []).map(normCode_));
  for (var i = 0; i < arts.length; i++) {
    var vs = artVariants_(arts[i]);
    for (var j = 0; j < vs.length; j++) {
      var v = vs[j];
      if (v.length < 6) continue;
      for (var q = 0; q < seen.length; q++) {
        var c = seen[q];
        if (c.length === v.length && c !== v && c.slice(0, v.length - 3) === v.slice(0, v.length - 3)) return c;
      }
    }
  }
  return '';
}
/** Синонимы (группа 3): слово → общая основа. */
var SYN = { 'дюза': 'форсунк', 'форсунка': 'форсунк', 'форсунки': 'форсунк', 'сопло': 'форсунк', 'фонарь': 'прожект', 'прожектор': 'прожект', 'светильник': 'прожект',
  'приемник': 'реле', 'пневмовыключатель': 'пневмокн', 'пневмокнопка': 'пневмокн', 'пневмовключения': 'пневмокн',
  'емкость': 'бочк', 'бочка': 'бочк', 'вентиль': 'клапан', 'водозабор': 'донсток', 'помпа': 'насос',
  'нерж': 'нержав', 'нержавеющая': 'нержав', 'нержавеющей': 'нержав', 'нержавейка': 'нержав' };
var STOP_W = { 'для': 1, 'из': 1, 'со': 1, 'на': 1, 'по': 1, 'без': 1, 'от': 1, 'под': 1, 'шт': 1, 'арт': 1, 'германия': 1, 'испания': 1, 'италия': 1, 'китай': 1 };
function words_(s) {
  var o = {}, m, re = /[a-zа-я0-9]+/g, t = String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ä/g, 'a');
  while ((m = re.exec(t))) if (m[0].length >= 2 && !STOP_W[m[0]]) o[m[0]] = 1;
  return Object.keys(o);
}
function stem_(w) { if (SYN[w]) return SYN[w]; return /^[а-я]+$/.test(w) && w.length > 6 ? w.slice(0, 6) : w; }
function sameProduct_(base, title) {
  if (!base) return '';
  if (!title) return 'на странице нет названия';
  var flat = cmpCode_(title), flatW = String(title).toLowerCase().replace(/ё/g, 'е').replace(/ö/g, 'o').replace(/[\s\-\/.,]/g, '');
  var cs = codes_(base);
  var lost = cs.filter(function (c) { return !codeIn_(cmpCode_(c), flat); });
  if (lost.length) return 'пропал код модели: ' + lost.join(', ');
  var a = words_(base), b = words_(title).map(stem_);
  var hit = a.filter(function (w) { return b.indexOf(stem_(w)) >= 0 || (w.length >= 3 && flatW.indexOf(w) >= 0); }).length;
  var need = cs.length ? 0.34 : 0.5;    // все коды модели нашлись — названию хватает трети общих слов
  if (a.length && hit / a.length < need) {
    // короткое название магазина целиком входит в наше длинное из 1С (все числа совпадают) — тот же товар
    var flatB = String(base).toLowerCase().replace(/ё/g, 'е').replace(/ö/g, 'o').replace(/[\s\-\/.,]/g, ''), aS = a.map(stem_);
    var tw = words_(title);
    var numsOk = tw.filter(function (w) { return /^\d{2,}$/.test(w); }).every(function (w) { return a.indexOf(w) >= 0; });
    var tHit = tw.filter(function (w) { return aS.indexOf(stem_(w)) >= 0 || (w.length >= 3 && flatB.indexOf(w) >= 0); }).length;
    if (!(numsOk && tw.length >= 2 && tHit / tw.length >= (cs.length ? 0.6 : 0.75))) return 'другое название';
  }
  return '';
}

module.exports = { GONE_RE, BLOCK_RE, parsePage_, bodyText_, pageCodes_, itemArts_, artFound_, artConflict_, sameProduct_, isListing_, pick_ };
