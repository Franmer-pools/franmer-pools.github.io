"""Подробная карточка товара (Артём 26.12.2026, для всех товаров с 29.12.2026). Данные: kartochki/<код товара>.json, вид: kartochka.css и kartochka.js.
seo_build.py зовёт vstavit() для каждой страницы: порядок и вид общие для всех, у товара с файлом данных добавляются его блоки.
В данных у каждой цифры ключ источника из "istochniki"; источники печатаются одной строкой в «Все характеристики»."""
import hashlib, html, json, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
E = lambda s: html.escape(str(s), quote=True)
rub = lambda n: '{:,}'.format(int(round(n))).replace(',', ' ') + ' ₽'


def ver(f):
    return hashlib.sha256(open(os.path.join(ROOT, f), 'rb').read()).hexdigest()[:7]


def foto(x):
    f = (x.get('img') or '').replace('img/', 'img-fit/', 1)
    return f if f and os.path.exists(os.path.join(ROOT, f)) else x.get('img')


def ist(d, keys):
    """Строка «Источник» под блоком: только те документы, на которых держатся его цифры."""
    used = {c for k in keys if k for c in k}
    L = list(dict.fromkeys(t for k, t in d['istochniki'].items() if k in used))
    return '<p class="kt-i">%s: %s</p>' % ('Источники' if len(L) > 1 else 'Источник', E('; '.join(L))) if L else ''


def src(row, i):
    return row[i] if len(row) > i else ''


def spisok(L, cls=''):
    return '<ul class="kt-l %s">%s</ul>' % (cls, ''.join('<li>%s</li>' % E(r[0]) for r in L))


def dokupit(d, items):
    by = {x['id']: x for x in items}
    out, keys = '', []
    for r in d.get('dokupit') or []:
        x = by.get(r.get('id'))
        if not x:   # показываем только то, что есть на складе (Артём 29.12.2026: про то, чего нет, писать незачем)
            continue
        keys.append(r.get('i', ''))
        pic = '<img src="../%s" alt="" width="72" height="72" loading="lazy">' % E(foto(x)) if x.get('img') else ''
        out += '<li><a href="%s">%s<span class="kt-t"><b>%s</b><span>%s</span><em>%s</em></span></a></li>' % (
            E(x['url'].split('/')[-1]), pic, E(r['t']), E(r['k']), rub(x['price']))
    return ('<div class="kt-p"><h2>%s</h2><ul class="kt-d">%s</ul>%s</div>' % (E(d.get('d_h', 'Покупается отдельно, в цену не входит')), out, ist(d, keys))) if out else ''


def istochniki(d):
    """Откуда данные: одна строка в конце «Все характеристики» вместо подписи под каждым блоком (30.12.2026)."""
    n = {'glavnoe': 2, 'shagi': 1, 'vazhno': 1, 'voprosy': 2}
    keys = [src(r, i) for k, i in n.items() for r in d.get(k) or []] + [src(r, 2) for g in d.get('harakteristiki') or [] for r in g['s']]
    return ist(d, keys)


def vse(rows, d=None):
    """«Все характеристики»: сложены на всех экранах, текст остаётся в странице для поиска. rows: пары из dl под ценой."""
    dl = lambda L: '<dl>%s</dl>' % ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % r for r in L)
    G = [(E(g['g']), [(E(r[0]), E(r[1])) for r in g['s']]) for g in (d or {}).get('harakteristiki') or []]
    bylo = {r for _, L in G for r in L}   # одну и ту же строку дважды не пишем
    G = [g for g in G + [('Общее', [r for r in rows if r not in bylo])] if g[1]]
    if not G:
        return istochniki(d) if d else ''
    return '<details class="kt-all"><summary>Все характеристики</summary>%s%s</details>' % (
        ''.join('<div class="kt-x"><h3>%s</h3>%s</div>' % (g, dl(L)) for g, L in G), istochniki(d) if d else '')


def glavnoe(d):
    return '<ul class="kt-g">%s</ul>' % ''.join('<li><b>%s</b><span>%s</span></li>' % (E(r[0]), E(r[1])) for r in d['glavnoe']) if d and d.get('glavnoe') else ''


DL = re.compile(r'(</div></div>)<dl>(.*?)</dl>', re.S)   # строки 1С под ценой (seo_build.page)


def korotko_dl(page, d):
    """Под корзиной остаётся главное: крупные цифры из карточки, а без них до четырёх строк. Остальное в «Все характеристики» (Артём 30.12.2026: кнопка терялась среди текста)."""
    m = DL.search(page)
    if not m:
        print('характеристики под ценой не нашлись')
        return page
    rows = re.findall(r'<dt>(.*?)</dt><dd>(.*?)</dd>', m.group(2), re.S)
    pod, rest = glavnoe(d), rows
    if not pod:
        def ves(r):   # чем меньше, тем выше; «б/у» и «запчасть» покупатель должен видеть сразу
            return {'Страна': 1, 'Состояние': 2 if r[1] == 'Новый' else 0, 'Раздел': 3, 'Артикул': 4}.get(r[0], 0)
        main = rows if len(rows) <= (4 if d else 6) else sorted(rows, key=ves)[:4]   # короткий список целиком: ради двух строк не прячем
        rest = [r for r in rows if r not in main]
        pod = '<dl>%s</dl>' % ''.join('<dt>%s</dt><dd>%s</dd>' % r for r in main)
    if d:
        page = page.replace('<!--vse-->', vse(rest, d), 1)
    elif rest:
        pod += vse(rest)
    return DL.sub(lambda m: m.group(1) + pod, page, count=1)


def blok(d, items):
    h = '<div class="kt">'
    h += ''.join('<p class="kt-k">%s</p>' % E(t) for t in d['korotko'])
    h += dokupit(d, items)   # списка «что в коробке» нет: наши коробки не вскрывали, покупатель ждал бы всё перечисленное (Артём 29.12.2026)
    if d.get('shagi'):
        h += '<div class="kt-p"><h2>Как применять</h2><ol class="kt-s">%s</ol></div>' % ''.join('<li>%s</li>' % E(r[0]) for r in d['shagi'])
    h += '<!--vse-->'
    if d.get('vazhno'):   # меры безопасности не прячем
        h += '<div class="kt-p"><h2>Важно до покупки</h2>%s</div>' % spisok(d['vazhno'], 'kt-v')
    if d.get('voprosy'):
        h += '<div class="kt-p"><h2>Частые вопросы</h2>%s</div>' % ''.join(
            '<details class="kt-q"><summary>%s</summary><p>%s</p></details>' % (E(r[0]), E(r[1])) for r in d['voprosy'])
    return h + '</div>'


def plashka(page, i):
    """Жёлтая плашка над ценой: товар только часть большого изделия. Один текст на всех, его выбрал Артём 29.12.2026.
    Кому ставить: kartochki/plashki.json, «товары»: код -> [что продаём, от чего часть]."""
    if i not in PLASHKI['товары']:
        return page
    chto, k = PLASHKI['товары'][i]
    ves, chego = PLASHKI['целое'][k]
    return page.replace('<div class="kup">', '<div class="kt-n"><b>%s</b><span>%s</span></div><div class="kup">' % (
        E('Это часть, а не ' + ves), E('В товаре только %s. Остальные части %s в цену не входят.' % (chto, chego))), 1)


def stil(page):
    """Вид страницы товара и нижняя полоска с корзиной: на каждой странице, одним шаблоном."""
    page = page.replace('</head>', '<link rel="stylesheet" href="../kartochka.css?v=%s">\n</head>' % ver('kartochka.css'), 1)
    return page.replace('</body>', '<script src="../kartochka.js?v=%s" defer></script></body>' % ver('kartochka.js'), 1)


with open(os.path.join(ROOT, 'kartochki', 'plashki.json'), encoding='utf-8') as _f:
    PLASHKI = json.load(_f)


def vstavit(page, x, items):
    p = os.path.join(ROOT, 'kartochki', x['id'] + '.json')
    if x['id'] in PLASHKI['товары']:
        page = plashka(page, x['id'])
    if not os.path.exists(p):
        return stil(korotko_dl(page, None))
    d = json.load(open(p, encoding='utf-8'))
    a, b = page.find('<section class="ptext"><h2>О товаре</h2>'), page.find('<h2>Как купить</h2>')
    if a < 0 or b < a or '</h1>' not in page or '</head>' not in page:
        print('подробная карточка не встала, на странице поменялись места вставки:', x['id'])
        return stil(korotko_dl(page, None))
    page = page[:a] + '<section class="ptext pkt">' + blok(d, items) + page[b:]
    for old, new in d.get('zamena') or []:   # строка из имени 1С, которая расходится с документом завода
        if old not in page:
            print('подробная карточка, нечего заменить:', x['id'], old)
        page = page.replace(old, new)
    return stil(korotko_dl(page, d))
