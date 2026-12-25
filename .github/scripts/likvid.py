"""Скидки папки «Ликвид» (кабинет Артёма и Ксении) на сайт. Артём 25.12.2026: «На каждую группу своя».
Сервер /q.json?lk=1 отвечает, что поменять: {товар: [скидка 5/10/15/20/30/50 или 0 — как у всех, цена, ниже которой нельзя]}.
Здесь ставим поля lk и mn в реестр цен, цену считает nacenka.py. Нет ответа или он странный: ничего не меняем."""
import json, sys, urllib.request
HOST = 'https://vm2612045462.vds.ru'
RETAIL = 'montazh/retail.json'


def ask():
    for u in (HOST + '/q.json?lk=1', HOST + ':8443/q.json?lk=1'):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'franmer-likvid'}), timeout=60) as r:
                d = json.loads(r.read(4 << 20).decode('utf-8'))
            if d.get('ok') and d.get('lk') == 1:
                return d
        except Exception as e:
            print('не ответил:', u, type(e).__name__)
    return None


def apply(rt, d):
    ch = {i: v for i, v in (d.get('set') or {}).items() if i in rt}
    if len(ch) > max(5, len(rt) // 2):
        raise SystemExit('слишком много товаров сразу: %d, не меняю' % len(ch))
    for i, v in ch.items():
        if not (isinstance(v, list) and len(v) == 2 and v[0] in (0, 5, 10, 15, 20, 30, 50) and isinstance(v[1], int) and v[1] > 0) or rt[i].get('u'):
            raise SystemExit('странный ответ по товару %s: %s' % (i, v))
    for i, (pc, mn) in ch.items():
        if pc:
            rt[i]['lk'] = pc
        else:
            rt[i].pop('lk', None)
        rt[i]['mn'] = mn
    return len(ch)


if __name__ == '__main__':
    d = ask()
    if not d:
        print('сервер не ответил, цены прежние'); sys.exit(0)
    rt = json.load(open(RETAIL, encoding='utf-8'))
    n = apply(rt, d)
    if n:
        json.dump(rt, open(RETAIL, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('скидка ликвида: поменялось товаров %d' % n)
