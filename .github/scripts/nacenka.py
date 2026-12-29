"""Цена сайта franmer-shop.ru — одно место на весь сайт.

Правило Артёма (24.12.2026): «Мы будем рисовать среднюю розничную цену из 3 сайтов выдачи… давай сделаем минус 20%
от розницы. Сплошняком на все оборудование будем ставить в каталогах, в корзинах, везде». Заменяет «минус 15%» (16.12).

Новый товар: зачёркнутая цена rs_old = средняя цен магазинов из поля shops, цена сайта rs = на 20% ниже.
  st = 'm' — средняя цена в магазинах; st = 'r' — магазинов нет, зачёркнута розничная цена из 1С (r при plan «1С»).
  sd — процент, который видит покупатель. Он всегда считается от настоящей цены rs, рисовать больше нельзя.
       Цена, зачёркнутая цена и процент всегда из одного расчёта (Артём 26.12.2026: «появилось почему-то 19%… У нас вроде как было на все 20»).
       Подписи к зачёркнутой цене на сайте нет: «это для меня как бы запись, но не для людей» (Артём 26.12.2026).
  lk — скидка, которую Артём или Ксения назначили группе в «Сводке», разделы «Ликвид» и «Неликвид»: 5, 10, 15, 20, 30 или 50 (Артём 25.12.2026);
       ставит likvid.py, она главнее 20%.
  Ниже закупки цена не опускается: Артём 24.12.2026 «Подними до закупки», «ниже закупки не будем пока».
  Закупки здесь нет и быть не должно: репозиторий открытый. rc — цена по правилу; сервер FRANMER ночью сверяет её с закупкой
  и отвечает mn — ниже этой цены не ставить (galka_1c.py). Подешевел рынок, а новую цену сервер ещё не сверил: стоит прежняя
  сверенная пара «средняя и цена», целиком, поэтому процент остаётся 20. Новая пара встаёт после ответа сервера.
  bh — последние пары [цена по правилу, средняя, процент, день]. Нет подходящей пары или она старше HOLD_DAYS: цену держит
  закупка, тогда процент честный, меньше 20.
  Если mn не ниже средней, скидки нет: rs_old, sd и st не пишутся.
Нет ни магазинов, ни розницы 1С: цена прежняя (r минус 15%), без скидки.
Б/у (u=1): скидка 50% от расчётной обычной цены (средняя минус 15%), как раньше; ограничение по закупке на неё не действует.
Итог — поле rs: его показывают витрина, страницы товаров, корзина, чат, оплата и файл для Яндекс Товаров.

Запускается при каждой ночной проверке и при каждом изменении реестра цен (workflow night-prices.yml).
"""
import datetime, json

SKIDKA = 20           # процентов от средней цены магазинов, новый товар
BASE15 = 15           # расчётная обычная цена: основа для б/у и для товара, которому не с чем сравнить
MIN_SHOW = 3          # скидку меньше 3% не рисуем
HOLD_DAYS = 7         # сколько дней держим сверенную пару, если сервер молчит
RETAIL = 'montazh/retail.json'


def lik(e):
    v = e.get('lk')
    return v if v in (5, 10, 15, 20, 30, 50) and not e.get('u') else None


def pct(e):
    return lik(e) or SKIDKA


def rnd(v):
    return int(v + 0.5)


def market_mean(e):
    ps = [s.get('p') for s in (e.get('shops') or []) if isinstance(s, dict)]
    ps = [p for p in ps if isinstance(p, (int, float)) and p > 0]
    return sum(ps) / len(ps) if ps else None


def floor(e, v):
    return v if e.get('u') else max(v, e.get('mn') or 0)


def compare_base(e):
    """С чем сравниваем: (цена, 'm') — средняя магазинов, (цена, 'r') — розница 1С, None — сравнить не с чем."""
    m = market_mean(e)
    if m is not None:
        return rnd(m), 'm'
    r, net = e.get('r'), e.get('net')
    # net — цена, раньше найденная в интернете: если наша розница сильно выше неё, «скидка» от розницы была бы дутой
    if e.get('plan') == '1С' and r and not (net and net * 1.2 < r):
        return rnd(r), 'r'
    if lik(e) and e.get('plan') == '1С' and r and e.get('r1c') == r:   # скидку назначил Артём: считаем её от нашей розницы из 1С
        return rnd(r), 'r'
    return None


def regular_site_price(e):
    """Расчётная обычная цена: средняя магазинов (нет — r) минус 15%, не ниже mn. None — снять цену."""
    if not e or e.get('off') or not e.get('r'):
        return None
    m = market_mean(e)
    return floor(e, round((e['r'] if m is None else m) * (100 - (lik(e) or BASE15)) / 100))


def rule_price(e):
    """Цена нового товара по правилу до сверки с закупкой: её читает сервер. None — б/у или цены нет. Снятым товарам тоже: вернутся с готовой границей."""
    if not e or e.get('u') or not e.get('r'):
        return None
    b = compare_base(e)
    if b:
        return rnd(b[0] * (100 - pct(e)) / 100)
    return round(e['r'] * (100 - (lik(e) or BASE15)) / 100)


def held(e, today=None):
    """Сверенная сервером пара [цена, средняя, процент, день], на которой держится mn. None — mn держит закупка."""
    day = (today or datetime.date.today()) - datetime.timedelta(days=HOLD_DAYS)
    for h in e.get('bh') or []:
        if h[0] == e.get('mn') and h[2] == pct(e) and rnd(h[1] * (100 - h[2]) / 100) == h[0] and h[3] >= day.isoformat():
            return h
    return None


def remember(e, today=None):
    """Записать сегодняшнюю пару: завтра сервер ответит именно на неё."""
    b = compare_base(e) if not e.get('u') and e.get('r') else None
    if not b:
        e.pop('bh', None)
        return
    day = (today or datetime.date.today()).isoformat()
    new = [rnd(b[0] * (100 - pct(e)) / 100), b[0], pct(e), day]
    old = [h for h in e.get('bh') or [] if h[:3] != new[:3]]
    keep = [h for h in old if h[0] == e.get('mn')][-1:]
    e['bh'] = keep + [h for h in old if h not in keep][-2:] + [new]


def quote(e, today=None):
    """{'rs': цена, 'rs_old': зачёркнутая, 'sd': процент, 'st': 'm'|'r'} — без скидки только rs. None — снять цену."""
    reg = regular_site_price(e)
    if reg is None:
        return None
    if e.get('u'):
        return {'rs': max(1, reg // 2), 'rs_old': reg}
    b = compare_base(e)
    if b is None:
        return {'rs': reg}
    old, st = b
    pc = pct(e)
    v = rnd(old * (100 - pc) / 100)
    p = floor(e, v)
    if p > v and held(e, today):
        p, old, pc = held(e, today)[:3]
        v = p
    sd = pc if p == v else int((1 - p / old) * 100)
    if p >= old or sd < MIN_SHOW:
        return {'rs': p}
    return {'rs': p, 'rs_old': old, 'sd': sd, 'st': st}


def site_price(e):
    q = quote(e)
    return q and q['rs']


def apply(rt):
    n = 0
    for e in rt.values():
        e.pop('pr', None)   # закупке в открытом файле не место
        F = ('rs', 'rs_old', 'sd', 'st', 'rc')
        before = [e.get(k) for k in F + ('bh', 'sk')]
        e.pop('sk', None)   # свой процент товара больше не нужен: закупку сторожит сервер (26.12.2026)
        remember(e)
        q = quote(e) or {}
        if rule_price(e):
            q['rc'] = rule_price(e)
        for k in F:
            if k in q:
                e[k] = q[k]
            else:
                e.pop(k, None)
        n += before != [e.get(k) for k in F + ('bh', 'sk')]
    return n


if __name__ == '__main__':
    rt = json.load(open(RETAIL, encoding='utf-8'))
    n = apply(rt)
    if n:
        json.dump(rt, open(RETAIL, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('средняя магазинов минус %d%%, б/у −50%%: обновлено цен сайта %d из %d, со скидкой %d' % (
        SKIDKA, n, len(rt), sum(1 for e in rt.values() if e.get('sd'))))
