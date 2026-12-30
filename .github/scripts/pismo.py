"""Итог утренней сверки по всем видимым товарам сайта и строки утреннего письма.

Берёт отчёт Google-скрипта (montazh/price-night.json), сверку остальных товаров (montazh/price-ostalnye.json, её пишет
ostalnye.js) и список товаров сайта. Пишет в price-night.json: pismo — готовые строки письма, vse — числа к ним.
Письмо собирает Report.gs: он берёт total, checked, status.review, sites и c1.new, поэтому там тоже стоят верные значения,
а прежние лежат рядом: sites_raw, review_raw, c1.new_raw.

Цены остальных товаров меняются только при PRIMENYAT=1 (night-prices.yml). Без него в price-ostalnye.json пишется,
что изменилось бы: raznica — [код, название, цена сейчас, цена по новой сверке]. Границу закупки, скидки групп, б/у и цену
ниже самого дешёвого магазина считает nacenka.py. Товары с ценой, найденной руками (rk, rz), не трогаем.
Запуск из корня, после galka_1c.py и до nacenka.py."""
import copy, datetime, json, os
import nacenka

RETAIL, NIGHT, OST, ADR = 'montazh/retail.json', 'montazh/price-night.json', 'montazh/price-ostalnye.json', 'montazh/adresa-ostalnye.json'
MAX_SHARE = 0.4    # цена поехала больше чем у 40% сверенных: похоже на сбой, цены не меняем


def rd(f):
    try:
        return json.load(open(f, encoding='utf-8'))
    except (OSError, ValueError):
        return None


def new_shops(e, rows):
    """Цены магазинов после сегодняшней сверки. Магазин не прочитался — остаётся прежняя цена."""
    got = {r[0]: r[1] for r in rows if r[3] == 'ok'}
    out = []
    for s in e.get('shops') or []:
        p, v = s.get('p'), got.get(s.get('s'))
        if v and p and abs(v - p) >= max(1 if p > 100 else 0.5, p * 0.002):
            s = dict(s, p=round(v) if v >= 100 or p == int(p) else v)
        out.append(s)
    return out


def update(e, rows, day):
    """Запись товара с сегодняшними ценами магазинов или None, если менять нечего."""
    if e.get('rk') or e.get('rz') or e.get('off') or not e.get('shops') or not any(r[3] == 'ok' for r in rows):
        return None
    sh = new_shops(e, rows)
    n = dict(e, md=day, shops=sh)
    if sh != e['shops'] and not e.get('plan') and e.get('r'):   # у этих товаров r — средняя магазинов
        n['r'] = nacenka.rnd(nacenka.market_mean(n))
    return n


def price(e):
    x = {'x': copy.deepcopy(e)}
    nacenka.apply(x)
    return x['x'].get('rs')


def prices(rt, ost, day, on):
    """Что изменится в ценах сайта. on — сразу записать. Возвращает (список разницы, записано ли)."""
    new, diff = {}, []
    for k, rows in ost['pages_by_item'].items():
        n = update(rt[k], rows, day) if k in rt else None
        if n:
            new[k] = n
            a, b = price(rt[k]), price(n)
            if a and b and a != b:
                diff.append([k, rt[k].get('name') or k, a, b])
    diff.sort(key=lambda d: -abs(d[3] / d[2] - 1))
    ok = on and len(diff) <= max(10, MAX_SHARE * len(new))
    if ok:
        rt.update(new)
    return diff, ok


def state(k, e, night, ost, adr):
    """ok — сверен; jump — цена магазина прыгнула; net — сравнить не с чем; wait — адреса магазинов ещё не подключены; no — магазины цену не показали."""
    g, m = (night.get('pages') or {}).get(k) or [], ((ost or {}).get('pages_by_item') or {}).get(k) or []
    if any(r[4] == 'ok' for r in g) or any(r[3] == 'ok' for r in m):
        return 'ok'
    if any(r[3] == 'jump' for r in m) or any('скакнула' in str(r[3]) for r in g) or 'больше трети' in str((night.get('review') or {}).get(k)):
        return 'jump'
    if g or m or k in adr:
        return 'no'
    return 'wait' if e.get('shops') else 'net'


def fresh(rt, c1):
    """Новые товары с галкой и остатком, которых правда нет на сайте: (сколько, у скольких в 1С нет розничной цены)."""
    on = {r for e in rt.values() if not e.get('off') for r in e.get('ref') or []} | {k for k, e in rt.items() if not e.get('off')}
    L = [x for x in c1.get('new_list') or [] if x.get('k') not in on and str(x.get('k')).replace('-', '') not in on]
    return len(L), sum(1 for x in L if not x.get('r'))


def letter(v):
    L = []
    if v['ok'] < v['total']:
        L.append('Цены сверены с другими магазинами: %d из %d товаров сайта' % (v['ok'], v['total']))
    if v['net']:
        L.append('Сравнить не с чем, у других магазинов таких товаров не нашли: %d' % v['net'])
    if v['no']:
        L.append('Магазины сегодня не показали цену: %d, на сайте осталась прежняя' % v['no'])
    if v['jump']:
        L.append('Цена у магазинов изменилась больше чем на треть: %d, на сайте осталась прежняя, нужна проверка' % v['jump'])
    if v['wait']:
        L.append('Магазины для сверки ещё не подключены: %d' % v['wait'])
    if v.get('raznica'):
        L.append('Цены магазинов изменились ещё у %d товаров, на сайт пока не перенесены' % v['raznica'])
    if v['new']:
        why = ', в 1С у них нет розничной цены' if v['new'] == v['new_noprice'] else ', из них без розничной цены в 1С: %d' % v['new_noprice'] if v['new_noprice'] else ''
        L.append('Новые товары с галкой в 1С, которых ещё нет на сайте: %d%s' % (v['new'], why))
    return L


def main():
    rt, night, ost, adr = rd(RETAIL), rd(NIGHT), rd(OST), rd(ADR) or {}
    if not rt or not night or night.get('fail'):
        print('ночной проверки сегодня нет, письмо не меняю')
        return
    day = str(night.get('start'))[:10]
    if not (ost and ost.get('finish') and str(ost.get('start'))[:10] == day):
        ost = None
        print('::warning::остальные товары сегодня не сверены')
    raz = []
    if ost and 'raznica' not in ost:
        raz, wrote = prices(rt, ost, day, os.environ.get('PRIMENYAT') == '1')
        ost.update(raznica=raz, zapisano=wrote)
        if wrote:
            json.dump(rt, open(RETAIL, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        json.dump(ost, open(OST, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    elif ost:
        raz = ost['raznica']
    vis = {k: e for k, e in rt.items() if not e.get('off')}
    v = dict.fromkeys(('ok', 'jump', 'no', 'wait', 'net'), 0)
    for k, e in vis.items():
        v[state(k, e, night, ost, adr)] += 1
    c1 = night.get('c1') or {}
    v.update(total=len(vis), raznica=0 if not ost or ost['zapisano'] else len(raz))
    v['new'], v['new_noprice'] = fresh(rt, c1)
    L = letter(v)
    night.setdefault('sites_raw', night.get('sites'))
    night.setdefault('review_raw', (night.get('status') or {}).get('review', 0))
    night.update(total=v['total'], checked=v['ok'], sites=[0] * 6, vse=v, pismo=L)
    rest = [t % n for t, n in (('сравнить не с чем: %d', v['net']), ('магазины сегодня не показали цену: %d', v['no']),
                               ('цена у магазинов изменилась больше чем на треть: %d', v['jump']), ('магазины ещё не подключены: %d', v['wait'])) if n]
    night.setdefault('status', {})['review'] = ('на сайте прежняя цена, ' + ', '.join(rest)) if rest else 0
    if c1:
        c1.setdefault('new_raw', c1.get('new'))
        c1['new'] = '%d%s' % (v['new'], ' без розничной цены в 1С' if v['new'] == v['new_noprice'] else '') if v['new'] else 0
    json.dump(night, open(NIGHT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(v)
    print('\n'.join(L))


if __name__ == '__main__':
    main()
