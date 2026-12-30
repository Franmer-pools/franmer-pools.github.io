#!/usr/bin/env python3
"""Список дел раздела «В работе», пока сервер не обновлён. Файл svodka/dela.json открыт всем: без клиентов, сумм, имён, сделок, кодов.
Из корня сайта, потом коммит:
  python3 -I svodka/dela.py stoit polosy sboi-1c        поставлено сейчас (или: stoit@10:37 polosy)
  python3 -I svodka/dela.py server|stavitsya|delayu|plan|otvet|zhdem imya …
  python3 -I svodka/dela.py proveren                    ничего не поменялось, список сверен
  python3 -I svodka/dela.py novoe imya "Название" [ksenia]    новое дело, состояние «в плане»
  python3 -I svodka/dela.py ubrat imya"""
import datetime, json, os, re, sys
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dela.json')
ST = 'stoit stavitsya server delayu plan otvet zhdem'.split()
now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).strftime('%Y-%m-%dT%H:%M')
def main(a):
    d = json.load(open(P, encoding='utf-8')); by = {x['id']: x for x in d['L']}
    if not a:
        sys.exit(__doc__ + '\n\n' + '\n'.join('%-12s %-10s %s  %s' % (x['id'], x['s'], x['t'][5:].replace('T', ' '), x['n']) for x in d['L']))
    c, t = a[0], now
    m = re.fullmatch(r'(\w+)@(\d\d:\d\d)', c)
    if m:
        c, t = m.group(1), now[:11] + m.group(2)
    if c in ST or c == 'ubrat':
        no = [i for i in a[1:] if i not in by]
        if no or not a[1:]:
            sys.exit('нет такого имени: %s. Есть: %s' % (', '.join(no) or '(не названо)', ', '.join(by)))
        if c == 'ubrat':
            d['L'] = [x for x in d['L'] if x['id'] not in a[1:]]
        for i in a[1:]:
            if by[i]['s'] != c:
                by[i].update(s=c, t=t)
    elif c == 'novoe' and len(a) >= 3:
        i, n = a[1], a[2]
        if not re.fullmatch(r'[a-z0-9-]{2,40}', i) or i in by:
            sys.exit('имя: латиница, цифры, дефис, и новое')
        if not 3 <= len(n) <= 90 or re.search(r'[@₽$/\\<>]|\d{3}|руб|тыс', n):
            sys.exit('название до 90 знаков, без сумм, номеров, ссылок и почты: файл открыт всем')
        d['L'].insert(0, {'id': i, 'n': n, 's': 'plan', 't': now, 'ad': now, 'k': 'od' if 'ksenia' in a[3:] else 'o'})
    elif c != 'proveren':
        sys.exit(__doc__)
    d['at'] = now
    s = '{"at": %s, "L": [\n%s\n]}\n' % (json.dumps(now), ',\n'.join(json.dumps(x, ensure_ascii=False) for x in d['L']))
    open(P + '.new', 'w', encoding='utf-8').write(s); os.replace(P + '.new', P)
    print('готово: список на %s, дел %d' % (now[11:], len(d['L'])))
main(sys.argv[1:])
