"""Закупочных цен в этом репозитории быть не должно: он открытый (Артём 26.12.2026 «Такого не должно быть. И точка»).
python3 .github/scripts/zakupka_strazh.py           проверить; нашлась закупка — код 1 и список файлов без самих чисел
python3 .github/scripts/zakupka_strazh.py --chistit убрать её из данных сайта; что само не убирается — код 1
Зовётся перед каждой записью на сайт (save_site.py) и после каждой чужой выкладки (zakupka-strazh.yml)."""
import json, os, re, sys

DATA = ('montazh/retail.json', 'patch.json', 'catalog.json')
KEYS = ('pr', 'zak', 'zakup', 'zakupka', 'cost', 'purchase')   # поля с закупкой в данных о товарах
EXT = ('.json', '.js', '.html', '.xml', '.txt', '.md', '.csv', '.tsv', '.py')
KEY = re.compile(r'''["'](?:%s)["']\s*:\s*["']?\d''' % '|'.join(KEYS))
MIN = re.compile(r'data-min="\d')
TXT = re.compile(r'(закупк[а-яё]*|себестоимост[а-яё]*)([\s:=—–-]{1,3})(\d[\d \u00a0.,]*)', re.I)
NOTE = re.compile(r'(?:20[12]\d|\d{1,2}\.\d{1,2})')   # «закупка 24.12» — дата, а не цена


def text(s):
    """Число после слова «закупка» в пояснениях отчётов не пишем."""
    return TXT.sub(lambda m: m.group(0) if NOTE.match(m.group(3)) else m.group(1), s) if isinstance(s, str) else s


def entry(e):
    """Запись о товаре без закупки. r, поднятая до закупки, возвращается к цене магазинов: границу держит сервер (mn)."""
    if not isinstance(e, dict):
        return e
    for k in KEYS:
        e.pop(k, None)
    if e.get('plan') == 'закупка':
        e.pop('plan')
        if e.get('rs'):
            e['r'] = e['rs']
    p = [s.get('p') for s in e.get('shops') or [] if s.get('p')]
    if e.get('plan') in ('A', 'B') and p and e.get('r'):   # только вниз: ниже средней r ставили руками
        e['r'] = min(e['r'], round(sum(p) / len(p)))
    if e.get('plan') in ('1С', 'интернет') and e.get('r1c') and e.get('r'):
        e['r'] = min(e['r'], max(e['r1c'], e.get('net') or 0))
    if 'why' in e:
        e['why'] = text(e['why']).replace(', стоит по закупке', '')
    return e


def clean(root='.'):
    n = 0
    for f in DATA:
        q = os.path.join(root, f)
        s = open(q, encoding='utf-8').read()
        d = json.loads(s)
        if f.endswith('retail.json'):
            for e in d.values():
                entry(e)
        else:
            for x in d.get('items', []) + d.get('add', []) + list((d.get('set') or {}).values()):
                if [x.pop(k) for k in KEYS if k in x]:
                    x['pz'] = 1   # закупка известна серверу: товар виден в кабинете
        if d != json.loads(s):
            open(q, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')))
            n += 1
    return n


def find(root='.'):
    out = []
    for d, ds, fs in os.walk(root):
        ds[:] = [x for x in ds if x != '.git']
        for f in fs:
            q = os.path.join(d, f)
            if not f.endswith(EXT) or f == 'zakupka_strazh.py':
                continue
            s = open(q, encoding='utf-8', errors='ignore').read()
            why = []
            if KEY.search(s):
                why.append('поле с закупкой')
            if MIN.search(s):
                why.append('data-min')
            if f.endswith('.json') and any(not NOTE.match(m.group(3)) for m in TXT.finditer(s)):
                why.append('число после слова «закупка»')
            if f == 'retail.json' and '"закупка"' in s:
                why.append('отметка «цена равна закупке»')
            if why:
                out.append((os.path.relpath(q, root), ', '.join(why)))
    return out


if __name__ == '__main__':
    if '--chistit' in sys.argv:
        print('почищено файлов:', clean())
    bad = find()
    for f, w in bad:
        print('ЗАКУПКА В ОТКРЫТОМ ФАЙЛЕ:', f, '—', w)
    if bad:
        sys.exit(1)
    print('закупки в открытых файлах нет')
