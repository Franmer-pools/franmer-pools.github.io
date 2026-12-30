"""Ночная проверка цен franmer-shop.ru: зовёт Google-скрипт кусками и сохраняет montazh/retail.json.
Правила — в самом Google-скрипте (Night.gs). Здесь только сбор и запись. Отчёт — montazh/price-night.json."""
import json, os, time, urllib.request, urllib.parse, datetime, sys
import zakupka_strazh as strazh

GAS = 'https://script.google.com/macros/s/AKfycbwkwFJGMzx2fakoDG8mlBKtMT6h0z2dU0w5IsoudFFoMh-F-V0a2IB55ne48pYEebbtZQ/exec'
RETAIL = 'montazh/retail.json'
# Постоянные данные позиции в реестре: ночная проверка их не трогает, меняет только цену.
KEEP = ('name', 'art', 'ref', 'mn', 'q', 'qd', 'u', 'off', 'why', 'lk', 'md', 'bh', 'rv', 'rk', 'mh', 'rz')   # bh — сверенные пары «цена, средняя» (nacenka.py), md — день, когда смотрели цены магазинов
REPORT = 'montazh/price-night.json'
PATCH = 'patch.json'
# Данные рабочей 1С (сервер, обновление №44): пока Артём не сказал «ставь», только сравниваем и пишем в отчёт.
# APPLY_1C=1 в night-prices.yml — цены по живой рознице 1С и сохранённые остатки из 1С.
APPLY = os.environ.get('APPLY_1C') == '1'


def call(frm):
    q = {'p': 'night', 'from': frm, 'n': 12}
    if APPLY:
        q['c1'] = '1'
    url = GAS + '?' + urllib.parse.urlencode(q)
    last = ''
    for a in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'franmer-night'}), timeout=330) as f:
                d = json.loads(f.read().decode('utf-8'))
            if d.get('ok'):
                return d
            last = d.get('message', 'ok=false')
        except Exception as e:
            last = type(e).__name__ + ': ' + str(e)[:200]
        time.sleep(20 * (a + 1))
    raise SystemExit('Google-скрипт не ответил на куске %s: %s' % (frm, last))


def ruchnye(e, day):
    """rz — магазины, найденные руками: [{s, p, d}]. Ночная проверка их не видит, поэтому добавляем к её списку, пока цене не больше 30 дней.
    Свежая ночная цена того же магазина главнее ручной. Мёртвые магазины у товара с полем rz не берём и после срока: пустой rz остаётся."""
    import nacenka
    if 'rz' not in e:
        return e
    old = (datetime.date.fromisoformat(day) - datetime.timedelta(days=nacenka.RK_DAYS)).isoformat()
    e['rz'] = [z for z in e['rz'] or [] if z['d'] >= old]
    live = [s for s in e.get('shops') or [] if s.get('p') and s.get('s') not in nacenka.NE_ZHIVOI]
    e['shops'] = live + [{'s': z['s'], 'p': z['p']} for z in e['rz'] if z['s'] not in {s['s'] for s in live}]
    return e


def now():
    return datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')


def done_today():
    """Запасной запуск по расписанию: если сегодня уже была удачная проверка — второй раз не идём."""
    try:
        old = json.load(open(REPORT, encoding='utf-8'))
    except Exception:
        return False
    return not old.get('fail') and str(old.get('start', '')).startswith(datetime.datetime.utcnow().strftime('%Y-%m-%d'))


def main():
    if os.environ.get('GITHUB_EVENT_NAME') == 'schedule' and done_today():
        print('сегодня проверка уже была — запасной запуск не нужен')
        return
    start = now()
    try:
        run(start)
    except SystemExit as e:   # сбой — пишем в отчёт, утреннее письмо скажет об этом прямо; цены не трогаем
        old = {}
        try:
            old = json.load(open(REPORT, encoding='utf-8'))
        except Exception:
            pass
        last = old.get('last_ok') or old.get('finish') or old.get('when')
        json.dump({'start': start, 'finish': now(), 'fail': str(e.code)[:300], 'last_ok': last, 'event': os.environ.get('GITHUB_EVENT_NAME', '')},
                  open(REPORT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        raise


def run(start):
    retail = json.load(open(RETAIL, encoding='utf-8'))
    new = dict(retail)
    rows, frm, total, c1 = {}, 0, None, None
    while frm is not None:
        d = call(frm)
        total = d['total']
        if frm == 0:
            c1 = d.get('c1')
        for k, v in d['items'].items():
            rows[k] = v['row']
            if v.get('e'):
                keep = {f: retail[k][f] for f in KEEP if f in retail.get(k, {})}
                new[k] = ruchnye(strazh.entry(dict(keep, **v['e'])), start[:10])   # закупка в открытый файл не попадает
                if v['row'].get('st') == 'floor' and not new[k].get('shops'):   # Google-скрипт поднял цену до закупки, а магазинов нет: её число сюда не пишем
                    new[k]['r'] = (retail.get(k) or {}).get('r') or new[k].get('rs')
                if v['e'].get('shops'):
                    new[k]['md'] = start[:10]
        frm = d['next']
        print('кусок готов, дальше', frm, flush=True)
    if total is None or len(rows) < total:
        raise SystemExit('проверены не все товары: %s из %s' % (len(rows), total))
    errors = [k for k, r in rows.items() if r.get('st') == 'error']
    if len(errors) > total // 4:
        raise SystemExit('слишком много ошибок (%d) — цены не трогаю' % len(errors))
    st = {}
    for r in rows.values():
        st[r.get('st')] = st.get(r.get('st'), 0) + 1
    changed = {k: [retail.get(k, {}).get('r'), new[k].get('r')] for k in new if (retail.get(k) or {}).get('r') != new[k].get('r')}
    # счётчики для утреннего письма: [скачано, не скачано, поставщик: цена есть, нет, 3 магазина: цена есть, нет]
    ss = [0] * 6
    for r in rows.values():
        for i, v in enumerate(r.get('ss') or []):
            if i < 6:
                ss[i] += v
    plans = {}
    for r in rows.values():
        key = ('R_' + r.get('p1', '')) if r.get('plan') == 'R' else (r.get('plan') or '?')
        plans[key] = plans.get(key, 0) + 1
    fin = now()
    rep = {
        'start': start, 'finish': fin, 'last_ok': fin, 'event': os.environ.get('GITHUB_EVENT_NAME', ''),
        'total': total, 'sites': ss, 'plans': plans,
        'when': datetime.datetime.utcnow().strftime('%Y-%m-%d %H:%M UTC'),
        'checked': len(rows), 'status': st, 'changed': len(changed),
        'cheaper_than_1c': sorted(k for k, v in new.items() if v.get('cheaper')),
        'changes': changed,
        'review': {k: strazh.text(r.get('why', '')) for k, r in rows.items() if r.get('st') in ('review', 'error')},
        # результат каждой страницы: [сайт, код ответа, цена, причина, вид, повтор] — чтобы разобрать «нет цены» до страницы
        'pages': {k: r.get('pg') for k, r in rows.items() if r.get('pg')},
    }
    rep['c1'] = c1_block(c1, rows)
    if APPLY:   # Свод правил: «Недействителен» в 1С — не продаётся, на сайте не показываем
        for k in rep['c1'].get('off') or []:
            if k in new and not new[k].get('off'):
                new[k] = dict(new[k], off=1, why='в 1С «Недействителен»')
        rep['c1']['off_set'] = [k for k in rep['c1'].get('off') or [] if k in new]
    import nacenka   # цена сайта rs по Своду правил, сразу при записи
    nacenka.apply(new)
    json.dump(new, open(RETAIL, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    json.dump(rep, open(REPORT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('проверено', len(rows), 'изменено цен', len(changed), 'статусы', st)


def c1_block(c1, rows):
    """Сверка с рабочей 1С: розница и галки против снимка, остатки против сохранённых на сайте, новые карточки."""
    if not c1:
        return {'err': 'Google-скрипт не прислал данные 1С'}
    if c1.get('err') and not c1.get('t'):
        return {'err': c1['err']}
    try:
        pt = json.load(open(PATCH, encoding='utf-8'))
        cat = {x['id']: x for x in json.load(open('catalog.json', encoding='utf-8'))['items']}
    except Exception as e:
        return dict(c1, err='не прочитались patch.json/catalog.json: ' + str(e)[:100])
    st = pt.get('set') or {}
    prices, tiers, stock, off, miss = {}, {}, {}, [], []
    for k, r in rows.items():
        x = r.get('c1') or {}
        if x.get('na'):
            continue
        if x.get('miss'):
            miss.append(k)
            continue
        if x.get('r') != x.get('rs'):
            prices[k] = [x.get('rs'), x.get('r')]
        if x.get('t') != x.get('ts'):
            tiers[k] = [x.get('ts'), x.get('t')]
        old = (st.get(k) or {}).get('q', (cat.get(k) or {}).get('q'))
        q = x.get('q')   # нет числа в ответе — не «ноль»; товар без сохранённого остатка не пропускаем (правило Артёма 22.12)
        if isinstance(q, (int, float)) and not isinstance(q, bool) and (old is None or int(old or 0) != int(q)):
            stock[k] = [old, q]
        if x.get('off'):
            off.append(k)
    out = {'t': c1.get('t'), 'err': c1.get('err') or '', 'apply': APPLY, 'ticked': c1.get('ticked'),
           'new': c1.get('nnew') or 0, 'new_list': c1.get('newl') or [],
           'prices': prices, 'tiers': tiers, 'stock': stock, 'off': sorted(off), 'miss': sorted(miss)}
    if APPLY and stock:   # по слову Артёма: сохранённый остаток = свободный остаток основного склада из 1С
        for k, (_, q) in stock.items():
            st.setdefault(k, {})['q'] = q
        pt['set'] = st
        json.dump(pt, open(PATCH, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        out['stock_written'] = len(stock)
    return out


if __name__ == '__main__':
    main()
