"""Цена сайта franmer-shop.ru — одно место на весь сайт.

Правило Артёма (16.12.2026): «Средняя цена по рынку минус 15% на все» — «Да, заменяет всё».
Цена сайта = среднее арифметическое цен магазинов из поля shops реестра минус 15%, для всех позиций.
Заменяет прежние «+10% к рознице» (11.12) и розницу 1С для цены сайта. Ниже закупки (pr) не опускается.
Позиция без цен магазинов — «Тогда смотришь нашу розницу, да, и минус тоже 15%» (16.12): розница r минус 15%.
Для б/у (u=1) отдельное правило: скидка 50% от расчётной обычной цены сайта.
rs_old сохраняет цену до скидки, rs — окончательная цена; округление вниз до рубля.
На б/у скидка имеет приоритет над ограничением закупки.
Итог — поле rs: его показывают витрина, страницы товаров и файл для Яндекс Товаров.
Минимальная цена компании и закупка не меняются.

Запускается при каждой ночной проверке и при каждом изменении реестра цен (workflow night-prices.yml).
"""
import json

SKIDKA = 15           # процентов от средней цены по рынку
RETAIL = 'montazh/retail.json'


def market_mean(e):
    ps = [s.get('p') for s in (e.get('shops') or []) if isinstance(s, dict)]
    ps = [p for p in ps if isinstance(p, (int, float)) and p > 0]
    return sum(ps) / len(ps) if ps else None


def regular_site_price(e):
    """Цена сайта: средняя по рынку (нет рынка — наша розница r) минус 15%, не ниже закупки. None — снять цену."""
    if not e or e.get('off') or not e.get('r'):
        return None
    m = market_mean(e)
    if m is None:
        m = e['r']
    v = round(m * (100 - SKIDKA) / 100)
    if (e.get('pr') or 0) > 1 and v < e['pr']:
        v = round(e['pr'])
    return v


def site_price(e):
    base = regular_site_price(e)
    return max(1, base // 2) if base is not None and e.get('u') else base


def apply(rt):
    n = 0
    for e in rt.values():
        before = (e.get('rs'), e.get('rs_old'))
        base = regular_site_price(e)
        if base is None:
            e.pop('rs', None)
            e.pop('rs_old', None)
        elif e.get('u'):
            e['rs_old'] = base
            e['rs'] = max(1, base // 2)
        else:
            e.pop('rs_old', None)
            e['rs'] = base
        n += before != (e.get('rs'), e.get('rs_old'))
    return n


if __name__ == '__main__':
    rt = json.load(open(RETAIL, encoding='utf-8'))
    n = apply(rt)
    if n:
        json.dump(rt, open(RETAIL, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('средняя по рынку минус %d%%, б/у −50%% от обычной цены сайта: обновлено цен сайта %d из %d' % (SKIDKA, n, len(rt)))
