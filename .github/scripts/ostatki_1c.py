"""Остатки сайта только из 1С (правило Артёма 22.12.2026: на сайте не должно быть того, чего нет в 1С).

Берёт тот же файл живых остатков, что и витрина (q.json сервера: свободный остаток Основного склада из рабочей 1С),
и записывает его в patch.json для ВСЕХ товаров, в том числе для тех, у кого числа раньше не было.
Дальше seo_build.py и yml_feed.py сами убирают товары с нулём со страниц и из файла для Яндекса.

Сбой — это не «остатка нет»: если сервер не ответил, данные старые, неполные или подозрительно много нулей,
patch.json не меняется, товары остаются с прежним остатком. Товар, которого нет в ответе, тоже не трогаем,
он попадает в список missing отчёта montazh/ostatki-night.json.
"""
import datetime, json, os, sys, time, urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
HOST = 'https://vm2612045462.vds.ru'
URLS = (HOST + '/q.json', HOST + ':8443/q.json')   # как в app.js: обычный адрес, при неудаче старый порт
PATCH, CATALOG = 'patch.json', 'catalog.json'
REPORT = 'montazh/ostatki-night.json'
MAX_AGE_H = 12      # старше — считаем, что связи с 1С нет
MIN_SHARE = 0.9     # в ответе должно быть не меньше 90% товаров сайта
MAX_ZERO = 0.2      # больше 20% нулей — похоже на сбой, а не на распродажу
# Правило Артёма 23.12.2026: «Если под резервом, значит не надо выкладывать». Сервер отдаёт остаток уже без резерва под заказы.
# Сюда можно временно вписать товар, который нельзя снимать с сайта без отдельного «да».
WAIT_YES = set()
MSK = datetime.timezone(datetime.timedelta(hours=3))


def number(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and v == v and abs(v) != float('inf')


def fetch():
    last = ''
    for a in range(3):
        for u in URLS:
            try:
                with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'franmer-night'}), timeout=30) as f:
                    return json.loads(f.read().decode('utf-8'))
            except Exception as e:
                last = type(e).__name__ + ': ' + str(e)[:150]
        time.sleep(10 * (a + 1))
    raise ValueError('сервер остатков не ответил: ' + last)


def check(d, ids, now=None):
    """Проверка ответа. Возвращает {id: остаток} или бросает ValueError."""
    q = d.get('q') if isinstance(d, dict) else None
    if not isinstance(q, dict):
        raise ValueError('в ответе нет остатков')
    try:
        t = datetime.datetime.fromisoformat(str(d.get('t')))
    except ValueError:
        raise ValueError('в ответе нет времени остатков')
    if t.tzinfo is None:
        t = t.replace(tzinfo=MSK)
    age = ((now or datetime.datetime.now(MSK)) - t).total_seconds() / 3600
    if age > MAX_AGE_H:
        raise ValueError('остатки старые: %s' % d.get('t'))
    good = {i: max(0, int(q[i])) for i in ids if number(q.get(i))}
    if len(good) < MIN_SHARE * len(ids):
        raise ValueError('остатки пришли не по всем товарам: %d из %d' % (len(good), len(ids)))
    zero = sum(1 for v in good.values() if v == 0)
    if zero > MAX_ZERO * len(good):
        raise ValueError('слишком много нулей: %d из %d' % (zero, len(good)))
    return good


def apply(patch, catalog, good):
    """Записать остатки в patch (set — товары каталога, add — добавленные вручную). Возвращает {id: [было, стало]}."""
    st = patch.setdefault('set', {})
    cat = {x['id']: x for x in catalog['items']}
    changed = {}
    for i, x in cat.items():
        if i in good:
            old = (st.get(i) or {}).get('q', x.get('q'))
            if old != good[i]:
                changed[i] = [old, good[i]]
                st.setdefault(i, {})['q'] = good[i]
    for x in patch.get('add') or []:
        if x and x.get('id') in good and x['id'] not in cat and x.get('q') != good[x['id']]:
            changed[x['id']] = [x.get('q'), good[x['id']]]
            x['q'] = good[x['id']]
    return changed


def main(source=None):
    p = lambda n: os.path.join(ROOT, n)
    patch = json.load(open(p(PATCH), encoding='utf-8'))
    catalog = json.load(open(p(CATALOG), encoding='utf-8'))
    ids = [x['id'] for x in catalog['items']]
    ids += [x['id'] for x in patch.get('add') or [] if x and x.get('id') and x['id'] not in set(ids)]
    try:
        d = json.load(open(source, encoding='utf-8')) if source else fetch()
        good = check(d, ids)
    except (ValueError, TypeError) as e:
        print('::warning::Остатки из 1С не обновлены, оставлены прежние: %s' % e)
        return 0
    wait = sorted(i for i in WAIT_YES if good.get(i) == 0)
    for i in wait:
        del good[i]
    changed = apply(patch, catalog, good)
    missing = sorted(i for i in ids if i not in good and i not in wait)
    if changed:
        json.dump(patch, open(p(PATCH), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    json.dump({'t': d.get('t'), 'items': len(good), 'changed': changed,
               'zero': sorted(i for i, v in good.items() if v == 0), 'missing': missing, 'wait_yes': wait},
              open(p(REPORT), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('остатки 1С на %s: товаров %d, изменилось %d, нет в ответе %d' % (d.get('t'), len(good), len(changed), len(missing)))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else None))
