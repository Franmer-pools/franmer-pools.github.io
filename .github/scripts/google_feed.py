"""Файл с товарами для Google Merchant Center: google-tovary.xml в корне сайта (бесплатный показ в «Покупках»).

Список товаров из seo_build.load(), а название, цена, наличие и описание с готовой страницы товара, поэтому запускать
после seo_build.py. Пересобирается вместе с файлом для Яндекса (yml_feed.py). В файл пишутся только поля из списка ниже: закупки, остатка в штуках и
данных покупателей там нет.

Не попадают (Google требует, чтобы фото показывало именно этот товар, и отклоняет товар без фото):
- товар без фото;
- товар без остатка из 1С;
- б/у: на фото модель, а не сама вещь;
- подпись к фото говорит, что на нём другой товар, другой цвет или больше, чем продаётся.
"""
import collections, json, os, re, sys
from xml.sax.saxutils import escape as X
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import seo_build as S

OUT = os.environ.get('GOOGLE_FEED_OUT') or os.path.join(S.ROOT, 'google-tovary.xml')
CHUZHOE = re.compile(r'похож|у нас |не входит|не форма|не подтвержд|цвет на фото|цвет уточн|не состояни|не фактическ', re.I)


def reason(x):
    if not x.get('img'):
        return 'без фото'
    if S.in_stock(x) is not True:
        return 'без остатка'
    if S.used(x):
        return 'б/у'
    if x.get('ed') == 'м':   # цена за метр: в фиде её примут за цену товара целиком
        return 'в метрах'
    if CHUZHOE.search(x.get('cap') or ''):
        return 'фото не этого товара'
    return None


def stranica(x):
    """Разметка товара с его готовой страницы: её же читает Google, поэтому название, цена, наличие и текст совпадают сами."""
    try:
        t = open(os.path.join(S.ROOT, x['url']), encoding='utf-8').read()
    except OSError:
        return None
    for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, re.S):
        d = json.loads(m)
        if isinstance(d, dict) and d.get('@type') == 'Product':
            return d
    return None


def item(x, d, G):
    f = [('g:id', x['id']), ('g:title', d['name'][:150]), ('g:description', d['description'][:5000]),
         ('g:link', d['url']), ('g:image_link', S.SITE + S.photo(x)),
         ('g:availability', 'in_stock'), ('g:price', '%d.00 RUB' % d['offers']['price']), ('g:condition', 'new'),
         ('g:product_type', G.get(x['g'], ''))]
    b, a = (d.get('brand') or {}).get('name'), d.get('mpn') or ''
    if b:
        f.append(('g:brand', b))
        if a and not re.match(r'0{3,}', a):   # код завода только вместе с маркой; 0000177 и подобные — внутренний номер
            f.append(('g:mpn', a[:70]))
    return '<item>\n' + ''.join('<%s>%s</%s>\n' % (k, X(str(v)), k) for k, v in f if v) + '</item>'


def main():
    items, G = S.load()
    out, net = [], collections.Counter()
    for x in items:
        r = reason(x)
        d = None if r else stranica(x)
        if not r and (not d or not d.get('image') or d['offers'].get('availability') != 'https://schema.org/InStock' or d['offers'].get('price') != x['price']):
            r = 'страница не готова'
        if r:
            net[r] += 1
        else:
            out.append(item(x, d, G))
    if not out:
        raise SystemExit('google-tovary.xml: ни одного товара, файл не трогаю')
    text = '\n'.join(['<?xml version="1.0" encoding="UTF-8"?>', '<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">', '<channel>',
                      '<title>FRANMER</title>', '<link>%s</link>' % S.SITE, '<description>Оборудование для бассейнов со склада в Москве</description>',
                      *out, '</channel>', '</rss>', ''])
    open(OUT, 'w', encoding='utf-8').write(text)
    print('google-tovary.xml: товаров %d из %d, не вошли: %s' % (len(out), len(items), ', '.join('%s %d' % z for z in net.most_common()) or 'нет'))


if __name__ == '__main__':
    main()
