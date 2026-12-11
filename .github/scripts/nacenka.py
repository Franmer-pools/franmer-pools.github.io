"""Наценка сайта franmer-shop.ru — одно место на весь сайт.

Правило Артёма (11.12.2026): «Да, +10% ко всем» — «по сохраненному своду правил все происходит плюс 10%».
Розница по Своду правил (поле r реестра: розница 1С / поставщик / средняя 3 сайтов, не ниже закупки)
остаётся как есть, сверху +10%. Итог — поле rs: его показывают витрина, страницы товаров и файл для Яндекс Товаров.
Минимальная цена компании и закупка не меняются.

Запускается при каждой ночной проверке и при каждом изменении реестра цен (workflow night-prices.yml).
"""
import json

NACENKA = 10          # процентов к рознице по Своду правил
RETAIL = 'montazh/retail.json'


def site_price(e):
    """Цена сайта для одной позиции реестра: розница по Своду (не ниже закупки) + наценка."""
    if not e or e.get('off') or not e.get('r'):
        return None
    v = e['r']
    if (e.get('pr') or 0) > 1 and v < e['pr']:
        v = e['pr']
    return round(v * (100 + NACENKA) / 100)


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
    print('наценка %d%%: обновлено цен сайта %d из %d' % (NACENKA, n, len(rt)))
