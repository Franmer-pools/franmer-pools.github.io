"""Полное имя товара для покупателя (Артём 29.12.2026: «не полностью влазит наименование товаров»). Один источник для всего сайта: поле imya в patch.json.
Откуда обрывки: «Наименование» в 1С режется на 100 знаках, у б/у ещё на четыре короче, потому что «Б/у » снято.
Правило одно на все товары: имя обрезано — берём полное из 1С (retail.json, name) без страны в конце; полного нет или оно про другое — берём имя из imena.json;
нет и там — убираем недописанный хвост. Имя, вписанное руками (n в patch.json, set), обрезанным не считаем. Лишние запятые, пробелы и опечатки правятся у всех.
Адрес страницы считается по старому имени n, поэтому не меняется. Поле imya читают app.js и seo_build.py (страницы, списки, llms.txt, файлы Яндекса и Google).
Запускается из seo_build.py."""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
STRANY = ('Австралия|Австрия|Беларусь|Бельгия|Болгария|Великобритания|Венгрия|Германия|Голландия|Греция|Дания|Израиль|Индия|Испания|Италия|Канада|Китай|Корея|Южная Корея|'
          'Литва|Латвия|Нидерланды|Норвегия|ОАЭ|Польша|Португалия|Россия|Румыния|Сербия|Словакия|Словения|США|Тайвань|Турция|Финляндия|Франция|Хорватия|Чехия|Швейцария|Швеция|ЮАР|Япония')
OBREZ = 94   # 100 знаков 1С минус «Б/у », пробел и запятая на конце


def obrezano(n):
    return len(n) >= OBREZ or n.count('(') != n.count(')') or bool(re.search(r'[,(]\s*$', n))


def chistka(t, opechatki):
    t = re.sub(r'\s+', ' ', t.replace('\u200b', ''))
    t = re.sub(r'\s+,', ',', t)
    t = re.sub(r',(?:\s*,)+', ',', t)
    for a, b in opechatki.items():
        t = re.sub(r'(?<!\w)%s(?!\w)' % re.escape(a), b, t)
    return re.sub(r'[\s,#]+$', '', t).strip()


def polnoe(n, full, own=None, ruchnoe=False, opechatki={}):
    """n — имя в каталоге, full — «Полное наименование» 1С, own — имя из imena.json."""
    t = n
    if own:
        t = own
    elif not ruchnoe and obrezano(n):
        ws = lambda s: re.sub(r'\s+', ' ', s.replace('\u200b', '')).strip()
        f = re.sub(r'^б/у\s+', '', ws(full or ''), flags=re.I)
        cel = f.startswith(ws(n)) and len(f) > len(ws(n))
        if cel:
            t = re.sub(r'[,\s]*\((?:%s)\)\s*$' % STRANY, '', f)
        elif t.count('(') > t.count(')'):
            t = t[:t.rindex('(')]                       # полного нет: недописанная скобка
        elif len(n) >= 99 and not re.search(r'[,)"»]\s*$', n) and ', ' in n:
            t = n.rsplit(', ', 1)[0]                    # и недописанное слово в конце
        t = re.sub(r'[\s,]+$', '', t)
        if cel and t.count('(') == t.count(')') + 1:    # в самой 1С скобку не закрыли
            t += ')'
    return chistka(t, opechatki)


def run(root):
    rd = lambda f: json.load(open(os.path.join(root, f), encoding='utf-8'))
    own = json.load(open(os.path.join(HERE, 'imena.json'), encoding='utf-8'))
    cat, pt, rt = rd('catalog.json'), rd('patch.json'), rd('montazh/retail.json')
    was = json.dumps(pt, ensure_ascii=False)
    st = pt.setdefault('set', {})
    vkat = {x['id']: x for x in cat['items']}
    add = {x['id']: x for x in pt.get('add') or [] if x and x.get('id') and x['id'] not in vkat}
    n = 0
    for i, x in list(vkat.items()) + list(add.items()):
        t = add[i] if i in add else st.get(i)
        ruch = i not in add and bool((t or {}).get('n'))
        name = t['n'] if ruch else x['n']
        w = polnoe(name, (rt.get(i) or {}).get('name'), (own['set'].get(i) or {}).get('n'), ruch, own['opechatki'])
        if w and w != name:
            if t is None:
                t = st[i] = {}
            t['imya'] = w
            n += 1
        elif t and 'imya' in t:
            del t['imya']
    if json.dumps(pt, ensure_ascii=False) != was:
        json.dump(pt, open(os.path.join(root, 'patch.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    return n
