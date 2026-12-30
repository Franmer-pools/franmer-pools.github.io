"""Файл с товарами для Яндекс Товаров (формат YML): yandex-tovary.xml в корне сайта.

Те же товары и те же цены, что на сайте: список и цена берутся из seo_build.load()
(цена = поле rs реестра, по Своду правил, см. nacenka.py). Пересобирается вместе со страницами товаров.
В файл идут только товары с фото: без картинки Яндекс товар не показывает.
yandex-tovary-moskva.xml: товары, доставку которых в регионы корзина не считает (химия, тяжёлые, без веса), регион продажи Москва и область.
Артём 29.12.2026, «Показать и заполнить»: остальные товары показываем и в регионах, куда возит Яндекс.
Товар без остатка из 1С в файл не идёт: в файле все товары «в наличии», а на странице было бы «Наличие уточняется».
"""
import datetime, os, sys
from xml.sax.saxutils import escape as X
sys.path.insert(0, os.path.dirname(__file__))
import seo_build as S

OUT = os.path.join(S.ROOT, 'yandex-tovary.xml')
OUT_MSK = os.path.join(S.ROOT, 'yandex-tovary-moskva.xml')
SPLIT = True   # файл «Москва» подключён в кабинете 29.12.2026: его товары в общий файл не идут


def main():
    items, G = S.load()
    build(OUT, [x for x in items if S.v_region(x)] if SPLIT else items, G)
    build(OUT_MSK, [x for x in items if not S.v_region(x)], G)


def build(out, items, G):
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).strftime('%Y-%m-%dT%H:%M+03:00')
    used_groups = sorted({x['g'] for x in items if x.get('img')})
    o = ['<?xml version="1.0" encoding="UTF-8"?>',
         '<yml_catalog date="%s">' % now, '<shop>',
         '<name>FRANMER</name>', '<company>ООО «Франмэр-Пулс»</company>', '<url>%s</url>' % S.SITE,
         '<currencies><currency id="RUR" rate="1"/></currencies>', '<categories>']
    cid = {g: i + 1 for i, g in enumerate(used_groups)}
    for g in used_groups:
        o.append('<category id="%d">%s</category>' % (cid[g], X(G.get(g, g))))
    o.append('</categories>')
    o.append('<offers>')
    n = skipped = nostock = 0
    for x in items:
        if not x.get('img'):
            skipped += 1
            continue
        if x.get('ed') == 'м':   # цена за метр: в фиде её примут за цену товара целиком
            skipped += 1
            continue
        if not S.in_stock(x):
            nostock += 1
            continue
        sp = dict(S.specs(x))
        cond = 'Б/у' if S.used(x) else 'Новый'
        name = x['n'] + (' (б/у)' if S.used(x) else '')
        desc = S.about_text(x, G.get(x['g'], ''), cond, S.specs(x))
        o.append('<offer id="%s" available="true">' % X(x['id']))
        o.append('<name>%s</name>' % X(name))
        if sp.get('Бренд'):
            o.append('<vendor>%s</vendor>' % X(sp['Бренд']))
        if sp.get('Артикул'):
            o.append('<vendorCode>%s</vendorCode>' % X(sp['Артикул']))
        o.append('<url>%s</url>' % X(S.SITE + x['url']))
        o.append('<price>%d</price>' % x['price'])
        o.append('<currencyId>RUR</currencyId>')
        o.append('<categoryId>%d</categoryId>' % cid[x['g']])
        o.append('<picture>%s</picture>' % X(S.SITE + x['img']))
        o.append('<description>%s</description>' % X(desc))
        if x.get('c'):
            o.append('<country_of_origin>%s</country_of_origin>' % X(x['c']))
        if S.used(x):
            o.append('<condition type="preowned"><quality>good</quality><reason>Был в употреблении, есть следы износа. На фото модель, свежие фото самого товара спросите у менеджера до покупки</reason></condition>')   # good — самое низкое из трёх состояний Яндекса: «заметные следы использования или дефекты»
        o.append('</offer>')
        n += 1
    o += ['</offers>', '</shop>', '</yml_catalog>', '']
    open(out, 'w', encoding='utf-8').write('\n'.join(o))
    print('%s: товаров %d, без фото не включено %d, без остатка %d' % (os.path.basename(out), n, skipped, nostock))


if __name__ == '__main__':
    main()
    try:   # файл для Google собирается следом; его сбой файлу Яндекса не мешает
        import google_feed
        google_feed.main()
    except (Exception, SystemExit) as e:
        print('::warning::google-tovary.xml не обновлён: %s' % e)
