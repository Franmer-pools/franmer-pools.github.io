"""Артикулы товаров (Артём 26.12: «добавь везде на сайт артикулы»). Один источник для всего сайта: поле a в patch.json.
Берётся артикул из 1С (retail.json, art); artikuly.json добавляет недостающие и заменяет незаводские. Новый товар получает артикул сам.
Поле a читают каталог, поиск, корзина, заказ (app.js), страница товара (seo_build.py) и сервер заказов. Запускается из seo_build.py."""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
KIR = str.maketrans('АВЕКМНОРСТХЕ', 'ABEKMHOPCTXE')


def lat(a):
    """Русские буквы, набранные вместо таких же латинских: Р-5012 — это P-5012. АТ и АС — русские марки, их не трогаем."""
    a = re.sub(r'\s+', ' ', str(a)).strip()
    if re.match(r'(?:АТ|АС)\b|(?:АТ|АС)\d', a):
        return a
    b = a.translate(KIR)
    return b if not re.search('[А-Яа-яЁё]', b) else a


def pick(i, r, own):
    if i in own:
        return own[i]['a']
    out = []
    for a in r.get('art') or []:
        a = lat(a)
        if a and a not in out and not re.match(r'(?:НФ|НФ00|00-)', a, re.I):   # НФ-… — код карточки в 1С, не артикул
            out.append(a)
    return ', '.join(out)[:60]


def run(root):
    rd = lambda f: json.load(open(os.path.join(root, f), encoding='utf-8'))
    own = json.load(open(os.path.join(HERE, 'artikuly.json'), encoding='utf-8'))['set']
    cat, pt, rt = rd('catalog.json'), rd('patch.json'), rd('montazh/retail.json')
    was = json.dumps(pt, ensure_ascii=False)
    add = {x['id']: x for x in pt.get('add') or [] if x and x.get('id')}
    st = pt.setdefault('set', {})
    for i in [x['id'] for x in cat['items']] + [k for k in add if k not in {x['id'] for x in cat['items']}]:
        a = pick(i, rt.get(i) or {}, own)
        t = add[i] if i in add and i not in {x['id'] for x in cat['items']} else st.get(i)
        if a:
            if t is None:
                t = st[i] = {}
            t['a'] = a
        elif t and 'a' in t:
            del t['a']
    if json.dumps(pt, ensure_ascii=False) != was:
        json.dump(pt, open(os.path.join(root, 'patch.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
