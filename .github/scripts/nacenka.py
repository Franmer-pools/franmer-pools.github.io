"""Цена сайта franmer-shop.ru — одно место на весь сайт.

Правило Артёма (16.12.2026): «Средняя цена по рынку минус 15% на все» — «Да, заменяет всё».
Цена сайта = среднее арифметическое цен магазинов из поля shops реестра минус 15%, для всех позиций.
Заменяет прежние «+10% к рознице» (11.12) и розницу 1С для цены сайта. Ниже закупки (pr) не опускается.
Позиция без цен магазинов — «Тогда смотришь нашу розницу, да, и минус тоже 15%» (16.12): розница r минус 15%.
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


def site_price(e):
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


def apply(rt):
    n = 0
    for e in rt.values():
        rs = site_price(e)
        if rs is None:
            if 'rs' in e:
                del e['rs']; n += 1
        elif e.get('rs') != rs:
            e['rs'] = rs; n += 1
    return n


if __name__ == '__main__':
    rt = json.load(open(RETAIL, encoding='utf-8'))
    n = apply(rt)
    if n:
        json.dump(rt, open(RETAIL, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('средняя по рынку минус %d%%: обновлено цен сайта %d из %d' % (SKIDKA, n, len(rt)))
