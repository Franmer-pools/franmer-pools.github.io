"""Сохраняет итог проверки цен на сайт. Если за время проверки сайт кто-то обновил, берёт свежий сайт,
переносит на него новые цены и остатки по каждому товару и заново собирает страницы и файл Яндекса.
24.12.2026: раньше здесь был git pull --rebase, он падал на собранных файлах («Prices failed»), и цены дня терялись.
Запуск из корня: save_site.py <коммит начала> <подпись>"""
import json, os, subprocess, sys, time
import zakupka_strazh as strazh

DATA = ('montazh/retail.json', 'patch.json')   # эти файлы правят и люди, и проверка: сливаем по товарам
REPORTS = ('montazh/price-night.json', 'montazh/ostatki-night.json', 'montazh/galka-night.json',
           'montazh/price-ostalnye.json', 'montazh/adresa-ostalnye.json')   # отчёты самой проверки
PAGES = ('tovar', 'sitemap.xml', 'llms.txt', 'yandex-tovary.xml', 'yandex-tovary-moskva.xml', 'google-tovary.xml', 'index.html',
         './*-dlya-basseyna.html', './*-basseyna.html', './rasprodazha-oborudovaniya-dlya-basseyna.html')
BUILD = ('nacenka.py', 'seo_build.py', 'yml_feed.py')
GONE = object()


def git(*a, ok=True):
    r = subprocess.run(('git',) + a, capture_output=True, text=True)
    if ok and r.returncode:
        raise SystemExit('git %s: %s' % (a[0], r.stderr.strip()))
    return r


def by_id(v):
    return isinstance(v, list) and v and all(isinstance(x, dict) and x.get('id') for x in v)


def merge(base, mine, theirs):
    """Три версии одного значения. Правка с одной стороны берётся; если правили обе, главнее то, что уже выложено на сайт."""
    if mine == base or mine == theirs:
        return theirs
    if theirs == base:
        return mine
    if isinstance(mine, dict) and isinstance(theirs, dict):
        b, out = base if isinstance(base, dict) else {}, {}
        for k in list(theirs) + [k for k in mine if k not in theirs]:
            v = merge(b.get(k, GONE), mine.get(k, GONE), theirs.get(k, GONE))
            if v is not GONE:
                out[k] = v
        return out
    if by_id(mine) and by_id(theirs):
        d = lambda v: {x['id']: x for x in v} if by_id(v) else {}
        return list(merge(d(base), d(mine), d(theirs)).values())
    return theirs


def show(ref, f):
    r = git('show', '%s:%s' % (ref, f), ok=False)
    return json.loads(r.stdout) if r.returncode == 0 else {}


def commit(msg):
    strazh.clean()   # закупке в открытых файлах не место (Артём 26.12.2026)
    bad = strazh.find()
    if bad:
        raise SystemExit('закупка в открытом файле, на сайт не сохраняю: %s' % bad)
    for f in DATA + REPORTS + PAGES:
        git('add', '-A', '--', f, ok=False)
    if git('diff', '--cached', '--quiet', ok=False).returncode == 0:
        return False
    git('commit', '-q', '-m', msg)
    return True


def main(base, msg):
    if not commit(msg):
        print('без изменений')
        return 0
    for n in range(5):
        if git('push', '-q', 'origin', 'HEAD:main', ok=False).returncode == 0:
            print('сохранено на сайт' + (', перенесено на свежий сайт: %d' % n if n else ''))
            return 0
        mine = {f: json.load(open(f, encoding='utf-8')) for f in DATA}
        rep = {f: open(f, encoding='utf-8').read() for f in REPORTS if os.path.exists(f)}
        time.sleep(3 * n)
        git('fetch', '-q', 'origin', 'main')
        old = {f: show(base, f) for f in DATA}
        base = git('rev-parse', 'FETCH_HEAD').stdout.strip()
        print('сайт обновили во время проверки, беру свежий:', base[:7])
        git('reset', '-q', '--hard', base)
        for f in DATA:
            new = merge(old[f], mine[f], json.load(open(f, encoding='utf-8')))
            with open(f, 'w', encoding='utf-8') as h:
                json.dump(new, h, ensure_ascii=False, separators=(',', ':'))
        for f, t in rep.items():
            with open(f, 'w', encoding='utf-8') as h:
                h.write(t)
        for s in BUILD:
            if subprocess.run([sys.executable, '.github/scripts/' + s]).returncode:
                print('::warning::%s не отработал' % s)
        if not commit(msg):
            print('на свежем сайте менять нечего')
            return 0
    print('::error::не удалось сохранить: сайт обновляли пять раз подряд')
    return 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1], sys.argv[2]))
