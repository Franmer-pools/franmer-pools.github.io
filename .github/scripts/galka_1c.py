"""Состав сайта по галке 1С «Выводить на сайт приоритетной продажи» (правки Ксении к своду правил, 06.12.2026).

- Сняли галку в 1С: товар убирается с сайта (в реестре цен off=1 с нашей пометкой). Кроме товаров из KEEP.
- Вернули галку: пометка снимается, товар возвращается, если есть остаток и цена.
- Новый товар с галкой, свободным остатком Основного склада и розницей 1С: сам попадает на сайт.
Данные — с сервера: /q.json?gal=1 (рабочая 1С, только чтение). Цену считает nacenka.py: магазинов для сравнения у нового
товара ещё нет, поэтому скидка считается от розницы 1С, тоже 20% (Артём 24.12: «минус 20% от розницы. Сплошняком»), но не ниже закупки.

Закупку знает только сервер. Он сверяет с ней цену по правилу (rc) и отвечает готовой ценой: пишем её в mn, ниже mn сайт не опускается.
Накладная пришла дороже цены сайта: цена поднимется сама следующим утром. Больше чем вдвое сами не поднимаем, пишем в отчёт (up2).

Сбой — это не «галку сняли»: нет ответа, старые или неполные данные, слишком много изменений за раз — ничего не меняем.
Не ставим сами и пишем в отчёт montazh/galka-night.json: товар без розницы в 1С; товар, у которого сама розница 1С ниже
закупки; пачку больше MAX_NEW (первую пачку разрешает Артём, её товары вписываются в ALLOW).
"""
import datetime, json, os, re, sys, time, urllib.request

ROOT = os.environ.get('GAL_ROOT') or os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
HOST = 'https://vm2612045462.vds.ru'
URLS = (HOST + '/q.json?gal=1', HOST + ':8443/q.json?gal=1')
PATCH, CATALOG, RETAIL, REPORT = 'patch.json', 'catalog.json', 'montazh/retail.json', 'montazh/galka-night.json'
MAX_AGE_H = 12
MIN_SHARE = 0.9     # сервер должен знать не меньше 90% товаров сайта
MAX_OFF = 10        # снято галок за раз больше — похоже на сбой, не убираем, пишем в отчёт
MAX_NEW = 10        # новых за раз больше — ждём разрешения
ALLOW = set()       # коды новых товаров, разрешённых Артёмом сверх MAX_NEW
HOLD = set()        # не ставить сами: сюда код товара, цену которого ещё проверяют
# Остаются на сайте и без галки: Артём 24.12.2026, «Оставь». Остаток и цена у них обновляются как у всех.
KEEP = {'464d3c5d2b1f53',    # Дюза: вставка (пробка для закрытия), серая
        'e8cadde27555c3',    # Распределительная коробка SM
        'eb7795e99f67ae',    # Фланец Novum 36125, 36130, серый
        'badutop14'}         # Насос BADU Top 14: не убирать без отдельного слова Артёма (сейчас нет остатка, его и так не видно)
WHY = 'в 1С снята галка «Выводить на сайт приоритетной продажи»'
WHY_AUTO = 'нет свободного остатка или снята галка в 1С'
MSK = datetime.timezone(datetime.timedelta(hours=3))
GROUPS = (   # раздел нового товара по словам в названии; не узнали — «Другие запчасти», это видно в отчёте
    ('electrical', r'автоматическ\w* выключател|авт\. выкл|клемм|контактор|реле|щит |таймер|защ\. отключ|трансформатор|пневмовыключател|коммутирующ|контроллер|приемник'),
    ('light', r'прожектор|фонар|светильник|лампа|led'),
    ('pump', r'насос'), ('filter', r'фильтр|клапан|вентил'),
    ('treat', r'дезинфекц\w* воды|дозатор|дозир|ультрафиолет|уф |uv'), ('chem', r'дезинфекция:|коагулянт|альгицид|хлор|регулятор ph'),
    ('water', r'скиммер|форсунк|дюза|сток|водозабор'), ('heat', r'теплообменник|нагревател|тепловой'),
    ('jets', r'противоток|гидромассаж|массажн'), ('cover', r'покрыти|барабан|сматывающ'), ('access', r'лестниц|поручен|щетка|щётка|сачок|пылесос'),
    ('plumbing', r'труба|муфта|тройник|кран|фитинг|гайка|переход'))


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
    raise ValueError('сервер не ответил: ' + last)


def check(d, ids, now=None):
    if not isinstance(d, dict) or d.get('gal') != 1 or not isinstance(d.get('on'), dict) or not isinstance(d.get('new'), list):
        raise ValueError('сервер ещё не отдаёт галки')
    try:
        t = datetime.datetime.fromisoformat(str(d.get('t')))
    except ValueError:
        raise ValueError('в ответе нет времени')
    if t.tzinfo is None:
        t = t.replace(tzinfo=MSK)
    if ((now or datetime.datetime.now(MSK)) - t).total_seconds() / 3600 > MAX_AGE_H:
        raise ValueError('данные старые: %s' % d.get('t'))
    know = [i for i in ids if d['on'].get(i) in (0, 1)]
    if len(know) < MIN_SHARE * len(ids):
        raise ValueError('галки пришли не по всем товарам: %d из %d' % (len(know), len(ids)))
    return d


def group(n):
    n = n.lower()
    return next((g for g, r in GROUPS if re.search(r, n)), 'spare')


def split_name(n):   # «…, (Германия)» → название и страна, как у остальных товаров
    m = re.match(r'^(.*?)[,\s]*\(([А-ЯЁ][а-яё]+)\)\s*$', n)
    return (m.group(1).strip(), m.group(2)) if m else (n.strip().rstrip(',').strip(), None)


def apply(catalog, patch, retail, d):
    """Меняет patch и retail на месте. Возвращает отчёт."""
    on = d['on']
    auto = {x['id']: x for x in patch.get('add') or [] if x and x.get('k1')}
    site = {x['id']: x for x in catalog['items']}
    site.update({x['id']: x for x in patch.get('add') or [] if x and x.get('id') and x['id'] not in auto})
    rep = {'t': d.get('t'), 'off': [], 'back': [], 'new': [], 'noprice': [], 'low': [], 'wait': [], 'hold': [], 'hold_off': [], 'keep': [], 'todo': [], 'up': [], 'up2': [], 'bad': []}
    nm = lambda i: (retail.get(i) or {}).get('name') or site.get(i, {}).get('n') or i

    # 1. галку сняли / вернули
    drop = [i for i in site if on.get(i) == 0 and i in retail and not retail[i].get('off') and i not in KEEP]
    rep['keep'] = [[i, nm(i)] for i in sorted(KEEP) if i in site and on.get(i) == 0]
    if len(drop) > MAX_OFF:
        rep['hold_off'] = [[i, nm(i)] for i in sorted(drop)]
    else:
        for i in sorted(drop):
            retail[i].update(off=1, why=WHY)
            rep['off'].append([i, nm(i)])
    for i in site:
        e = retail.get(i)
        if e and on.get(i) == 1 and e.get('off') and e.get('why') == WHY:
            e.pop('off'); e.pop('why')
            rep['back'].append([i, nm(i)])

    # 2. новые товары
    have = {k for i in site for k in (retail.get(i) or {}).get('ref') or []}   # уже стоит на сайте под своим кодом
    new = {x['id']: x for x in d['new'] if x.get('id') and x['id'] not in site and x.get('k') not in have}
    priced = lambda i: bool((retail.get(i) or {}).get('mn') and (retail.get(i) or {}).get('shops'))   # цена магазинов найдена и сверена с закупкой
    fresh = []
    for i, x in new.items():
        row = [i, x.get('n') or '', x.get('q'), x.get('r')]
        if i in HOLD:
            rep['hold'].append(row)
        elif not x.get('r'):
            rep['noprice'].append(row)
        elif x.get('low') and not priced(i):
            rep['low'].append(row)
        elif i not in auto:
            fresh.append((i, x, row))
    many = len([1 for i, _, _ in fresh if i not in ALLOW]) > MAX_NEW
    for i, x, row in fresh:
        if many and i not in ALLOW:
            rep['wait'].append(row)
            continue
        n, c = split_name(x['n'])
        a = {'id': i, 'n': n, 'g': group(x['n']), 'q': x['q'], 'k1': 1}
        if c:
            a['c'] = c
        patch.setdefault('add', []).append(a)
        auto[i] = a
        rep['new'].append(row + [a['g']])
    good = {i for i, x in new.items() if x.get('r') and (not x.get('low') or priced(i)) and i not in HOLD}
    for i, a in auto.items():   # цена и остаток поставленных раньше — из 1С каждую ночь
        x, e = new.get(i), retail.get(i) or {}
        if i in good:
            t = x.get('t') or []
            keep = {k: v for k, v in e.items() if k not in ('off', 'why')}
            keep.update(r=round(x['r']), n=keep.get('n', 0), shops=keep.get('shops', []), name=x['n'], ref=[x['k']], art=[x['a']] if x.get('a') else [],
                        tier=3 if len(t) > 2 and t[1] and t[2] else 2 if len(t) > 1 and t[1] else 1, q=x['q'], qd=str(d.get('t'))[:10])
            if not keep['shops']:   # новый товар без цен магазинов: скидка от розницы 1С; первый день не ниже розницы минус 15%, дальше цену сверяет сервер
                keep['plan'] = '1С'
                if x.get('pol'):
                    keep['mn'] = x['pol']
            retail[i] = keep
            a['q'] = x['q']
        elif e and not e.get('off'):
            e.update(off=1, why=WHY_AUTO)
            rep['off'].append([i, a['n']])
    # 2а. цена не ниже закупки: [цена по правилу, которую видел сервер; цена, ниже которой нельзя]
    for i, v in (d.get('pol') or {}).items():
        e = retail.get(i)
        if not e or e.get('u') or not (isinstance(v, list) and len(v) == 2 and all(isinstance(z, (int, float)) and z > 0 for z in v) and v[1] >= v[0]):
            continue
        if e.get('rv'):   # цена магазинов исправлена (была от чужого товара): прежний ответ сервера был про старую цену, ждём ответа про новую
            if v[0] != e['rv']:
                continue
            e.pop('rv')
        mn, pr = v[1], e.get('pr')   # пока в файле лежит старая закупка, ниже неё не опускаем (втрое выше цены — она испорчена)
        if isinstance(pr, (int, float)) and mn < pr <= 3 * max(v[0], e.get('r') or 0):
            mn = int(-(-pr // 1))
        if e.get('rs') and mn > 2 * e['rs']:
            rep['up2'].append([i, nm(i), e['rs']])
            continue
        if e.get('rs') and mn > e['rs']:
            rep['up'].append([i, nm(i), e['rs']])   # новую границу в открытый отчёт не пишем
        e['mn'] = mn
    rep['bad'] = [[i, nm(i)] for i in d.get('bad') or []]
    # 3. что доделать руками у добавленных товаров: найти цены магазинов и фото точной модели (правило Артёма 24.12.2026)
    for a in patch.get('add') or []:
        e = retail.get((a or {}).get('id')) or {}
        if e and not e.get('off') and (a.get('q') or 0) > 0:
            need = ([] if e.get('shops') else ['цена']) + ([] if a.get('img') else ['фото'])
            if need:
                rep['todo'].append([a['id'], e.get('name') or a.get('n'), (e.get('art') or ''), need])
    return rep


def main(source=None):
    p = lambda n: os.path.join(ROOT, n)
    rd = lambda n: json.load(open(p(n), encoding='utf-8'))
    catalog, patch, retail = rd(CATALOG), rd(PATCH), rd(RETAIL)
    ids = [x['id'] for x in catalog['items']]
    try:
        d = check(json.load(open(source, encoding='utf-8')) if source else fetch(), ids)
    except (ValueError, TypeError) as e:
        print('::warning::Галки из 1С не проверены, состав сайта прежний: %s' % e)
        return 0
    before = json.dumps([patch, retail], ensure_ascii=False)
    rep = apply(catalog, patch, retail, d)
    if json.dumps([patch, retail], ensure_ascii=False) != before:
        for n, v in ((PATCH, patch), (RETAIL, retail)):
            json.dump(v, open(p(n), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    json.dump(rep, open(p(REPORT), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('галки 1С на %s: убрано %d, вернулось %d, новых %d, ждут цену %d, ниже себестоимости %d, ждут разрешения %d, подозрительно много снято %d, доделать фото или цену %d, поднято до закупки %d, больше чем вдвое (не подняты) %d, закупка испорчена %d'
          % tuple([d.get('t')] + [len(rep[k]) for k in ('off', 'back', 'new', 'noprice', 'low', 'wait', 'hold_off', 'todo', 'up', 'up2', 'bad')]))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else None))
