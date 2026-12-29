"""Подробная карточка товара (Артём 26.12.2026, для всех товаров с 29.12.2026). Данные: kartochki/<код товара>.json, вид: kartochka.css и kartochka.js.
seo_build.py зовёт vstavit() для каждой страницы; у товара без файла данных страница не меняется.
В данных у каждой цифры ключ источника из "istochniki"; под каждым блоком печатаются его источники."""
import hashlib, html, json, os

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


def blok(d, items):
    h = '<div class="kt">'
    h += ''.join('<p class="kt-k">%s</p>' % E(t) for t in d['korotko'])
    if d.get('glavnoe'):
        h += '<ul class="kt-g">%s</ul>' % ''.join('<li><b>%s</b><span>%s</span></li>' % (E(r[0]), E(r[1])) for r in d['glavnoe'])
        h += ist(d, [src(r, 2) for r in d['glavnoe']])
    h += dokupit(d, items)   # списка «что в коробке» нет: наши коробки не вскрывали, покупатель ждал бы всё перечисленное (Артём 29.12.2026)
    if d.get('shagi'):
        h += '<div class="kt-p"><h2>Как применять</h2><ol class="kt-s">%s</ol>%s</div>' % (
            ''.join('<li>%s</li>' % E(r[0]) for r in d['shagi']), ist(d, [src(r, 1) for r in d['shagi']]))
    if d.get('harakteristiki'):
        h += '<div class="kt-p"><h2>Характеристики</h2>%s</div>' % ''.join(
        '<details open class="kt-x"><summary>%s</summary><dl>%s</dl>%s</details>' % (
            E(g['g']), ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % (E(r[0]), E(r[1])) for r in g['s']), ist(d, [src(r, 2) for r in g['s']]))
        for g in d['harakteristiki'])
    if d.get('vazhno'):
        h += '<div class="kt-p"><h2>Важно до покупки</h2>%s%s</div>' % (spisok(d['vazhno'], 'kt-v'), ist(d, [src(r, 1) for r in d['vazhno']]))
    if d.get('voprosy'):
        h += '<div class="kt-p"><h2>Частые вопросы</h2>%s%s</div>' % (''.join(
        '<details class="kt-q"><summary>%s</summary><p>%s</p></details>' % (E(r[0]), E(r[1])) for r in d['voprosy']), ist(d, [src(r, 2) for r in d['voprosy']]))
    # на телефоне длинные характеристики сложены, открыта первая группа
    return h + '</div><script>if(innerWidth<760)document.querySelectorAll(".kt-x:not(:first-of-type)").forEach(function(e){e.open=false})</script>'


def plashka(page, i):
    """Жёлтая плашка над ценой: товар только часть большого изделия. Один текст на всех, его выбрал Артём 29.12.2026.
    Кому ставить: kartochki/plashki.json, «товары»: код -> [что продаём, от чего часть]."""
    if i not in PLASHKI['товары']:
        return page
    chto, k = PLASHKI['товары'][i]
    ves, chego = PLASHKI['целое'][k]
    return page.replace('<div class="detail-value">', '<div class="kt-n"><b>%s</b><span>%s</span></div><div class="detail-value">' % (
        E('Это часть, а не ' + ves), E('В товаре только %s. Остальные части %s в цену не входят.' % (chto, chego))), 1)


def stil(page):
    return page.replace('</head>', '<link rel="stylesheet" href="../kartochka.css?v=%s">\n</head>' % ver('kartochka.css'), 1)


with open(os.path.join(ROOT, 'kartochki', 'plashki.json'), encoding='utf-8') as _f:
    PLASHKI = json.load(_f)


def vstavit(page, x, items):
    p = os.path.join(ROOT, 'kartochki', x['id'] + '.json')
    if x['id'] in PLASHKI['товары']:
        page = plashka(page, x['id'])
    if not os.path.exists(p):   # подробной карточки нет: у части большого изделия плашка всё равно стоит
        return stil(page) if x['id'] in PLASHKI['товары'] else page
    d = json.load(open(p, encoding='utf-8'))
    a, b = page.find('<section class="ptext"><h2>О товаре</h2>'), page.find('<h2>Как купить</h2>')
    if a < 0 or b < a or '</h1>' not in page or '</head>' not in page:
        print('подробная карточка не встала, на странице поменялись места вставки:', x['id'])
        return page
    page = page[:a] + '<section class="ptext pkt">' + blok(d, items) + page[b:]
    for old, new in d.get('zamena') or []:   # строка из имени 1С, которая расходится с документом завода
        if old not in page:
            print('подробная карточка, нечего заменить:', x['id'], old)
        page = page.replace(old, new)
    page = stil(page)
    return page.replace('</body>', '<script src="../kartochka.js?v=%s" defer></script></body>' % ver('kartochka.js'), 1)
