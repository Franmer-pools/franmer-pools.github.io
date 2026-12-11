"""Ночная проверка цен franmer-shop.ru: зовёт Google-скрипт кусками и сохраняет montazh/retail.json.
Правила — в самом Google-скрипте (Night.gs). Здесь только сбор и запись. Отчёт — montazh/price-night.json."""
import json, os, time, urllib.request, urllib.parse, datetime, sys

GAS = 'https://script.google.com/macros/s/AKfycbwkwFJGMzx2fakoDG8mlBKtMT6h0z2dU0w5IsoudFFoMh-F-V0a2IB55ne48pYEebbtZQ/exec'
RETAIL = 'montazh/retail.json'
# Постоянные данные позиции в реестре: ночная проверка их не трогает, меняет только цену.
KEEP = ('name', 'art', 'ref', 'pr', 'q', 'qd', 'u', 'off', 'why')
REPORT = 'montazh/price-night.json'


def call(frm):
    url = GAS + '?' + urllib.parse.urlencode({'p': 'night', 'from': frm, 'n': 12})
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
    rows, frm, total = {}, 0, None
    while frm is not None:
        d = call(frm)
        total = d['total']
        for k, v in d['items'].items():
            rows[k] = v['row']
            if v.get('e'):
                keep = {f: retail[k][f] for f in KEEP if f in retail.get(k, {})}
                new[k] = dict(keep, **v['e'])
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
        'review': {k: r.get('why', '') for k, r in rows.items() if r.get('st') in ('review', 'error')},
    }
    import nacenka   # цена сайта rs = розница по Своду +10%, сразу при записи
    nacenka.apply(new)
    json.dump(new, open(RETAIL, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    json.dump(rep, open(REPORT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('проверено', len(rows), 'изменено цен', len(changed), 'статусы', st)


if __name__ == '__main__':
    main()
