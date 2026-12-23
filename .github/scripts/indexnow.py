"""IndexNow: сообщает Bing и Яндексу, какие страницы franmer-shop.ru добавлены, изменены или удалены.
Ключ — файл <ключ>.txt в корне сайта. Bing передаёт адреса и в поиск ChatGPT.
Запуск: python3 .github/scripts/indexnow.py <старый_коммит>   — страницы, изменённые после этого коммита
        python3 .github/scripts/indexnow.py --all           — все адреса из sitemap.xml"""
import glob, json, os, re, subprocess, sys, urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SITE = 'https://franmer-shop.ru/'
HOST = 'franmer-shop.ru'
ENGINES = ['https://www.bing.com/indexnow', 'https://yandex.com/indexnow']


def key():
    for f in glob.glob(os.path.join(ROOT, '*.txt')):
        k = os.path.basename(f)[:-4]
        if re.fullmatch(r'[0-9a-f]{32}', k) and open(f).read().strip() == k:
            return k
    sys.exit('нет файла ключа IndexNow')


def urls_all():
    return re.findall(r'<loc>([^<]+)</loc>', open(os.path.join(ROOT, 'sitemap.xml'), encoding='utf-8').read())


def urls_since(rev):
    out = subprocess.run(['git', 'diff', '--name-only', rev, 'HEAD'], cwd=ROOT, capture_output=True, text=True).stdout.split()
    res = []
    for f in out:
        if f == 'index.html':
            res.append(SITE)
        elif re.fullmatch(r'(tovar/)?[a-z0-9-]+\.html', f) and not f.startswith('_'):
            res.append(SITE + f)
    skip = ('google', 'yandex_')  # файлы подтверждения сайта поисковикам не страницы
    return [u for u in res if not u[len(SITE):].startswith(skip)]


def main():
    a = sys.argv[1] if len(sys.argv) > 1 else '--all'
    urls = urls_all() if a == '--all' else urls_since(a)
    if not urls:
        print('IndexNow: новых страниц нет'); return
    body = json.dumps({'host': HOST, 'key': key(), 'keyLocation': SITE + key() + '.txt', 'urlList': urls[:10000]}).encode()
    for e in ENGINES:
        try:
            req = urllib.request.Request(e, data=body, headers={'Content-Type': 'application/json; charset=utf-8'})
            with urllib.request.urlopen(req, timeout=30) as r:
                print('IndexNow', e, r.status, len(urls), 'адресов')
        except Exception as ex:
            body = ''
            try: body = ex.read().decode('utf-8', 'replace')[:500]
            except Exception: pass
            print('IndexNow', e, 'ошибка:', getattr(ex, 'code', ex), body)


if __name__ == '__main__':
    main()
