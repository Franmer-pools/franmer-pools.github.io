"""SEO франмер-шоп: из каталога, patch.json и реестра цен (montazh/retail.json) собирает
- страницу на каждый товар в продаже: tovar/<адрес>.html (фото, цена, наличие, разметка товара);
- список товаров со ссылками прямо в коде главной и разделов (робот видит его без скриптов);
- sitemap.xml со всеми страницами и llms.txt для нейросетей.
Цена — та же формула, что price() в app.js: розница из реестра, не ниже закупки. Запуск: python3 .github/scripts/seo_build.py"""
import json, re, os, html, datetime, glob, math, hashlib
import podbor
import artikuly
import imena
import kartochka

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SITE = 'https://franmer-shop.ru/'
TEL, TELH = '+74955653270', '+7 (495) 565-32-70'
ADDR = 'БЦ «Румянцево», Киевское ш., 22-й км, д. 4, стр. 1, блок А, этаж 6, склад № 411А'
# Точка в Яндекс Картах: въезд в здание с края блока А
MAPU = 'https://yandex.ru/maps/?whatshere%5Bpoint%5D=37.438300%2C55.633330&amp;whatshere%5Bzoom%5D=18&amp;ll=37.438300%2C55.633330&amp;z=18'
SL = {"pump": "nasosy-dlya-basseyna.html", "filter": "filtry-dlya-basseyna.html", "treat": "dezinfekciya-vody-basseyna.html",
      "chem": "himiya-dlya-basseyna.html", "water": "skimmery-forsunki-dlya-basseyna.html", "light": "prozhektory-dlya-basseyna.html",
      "electrical": "avtomatika-dlya-basseyna.html", "heat": "teploobmenniki-i-nagrevateli-dlya-basseyna.html",
      "jets": "protivotoki-i-gidromassazh-dlya-basseyna.html", "cover": "pokryvala-dlya-basseyna.html", "access": "lestnicy-dlya-basseyna.html",
      "plumbing": "armatura-dlya-basseyna.html", "spare": "zapchasti-dlya-basseyna.html"}
FPAGE = {"u": "bu-oborudovanie-dlya-basseyna.html", "s": "rasprodazha-oborudovaniya-dlya-basseyna.html", "p": "zapchasti-dlya-basseyna.html"}
TR = dict(zip('абвгдеёжзийклмнопрстуфхцчшщъыьэюя', ['a', 'b', 'v', 'g', 'd', 'e', 'e', 'zh', 'z', 'i', 'y', 'k', 'l', 'm', 'n', 'o', 'p', 'r', 's', 't', 'u', 'f', 'h', 'c', 'ch', 'sh', 'sch', '', 'y', '', 'e', 'yu', 'ya']))
def golos():   # кнопка «Поговорить» (golos.js, 24.12): без этой строки ночная пересборка сняла бы её со страниц товаров
    p = os.path.join(ROOT, 'golos.js')
    return '<script src="../golos.js?v=%s" defer></script>' % hashlib.sha256(open(p, 'rb').read()).hexdigest()[:7] if os.path.exists(p) else ''


GOLOS = golos()
SHAPKA = '<script src="../shapka.js?v=%s" defer></script>' % hashlib.sha256(open(os.path.join(ROOT, 'shapka.js'), 'rb').read()).hexdigest()[:7]   # корзина и меню в шапке, общий файл для всех страниц
TOVAR = '<script src="../tovar.js?v=%s" defer></script>' % hashlib.sha256(open(os.path.join(ROOT, 'tovar.js'), 'rb').read()).hexdigest()[:7]   # «В корзину» и количество прямо на странице товара (26.12)
VBU = {f: hashlib.sha256(open(os.path.join(ROOT, f), 'rb').read()).hexdigest()[:7] for f in ('bu.css', 'bu.js')}   # б/у: отметка и окошко с условиями (30.12)
E = lambda s: html.escape(str(s if s is not None else ''), quote=True)


# Счётчик Яндекс Метрики магазина (№ 115008371) — код как в Метрике, на всех страницах витрины
METRIKA = '''<!-- Yandex.Metrika counter -->
<script type="text/javascript">
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=115008371', 'ym');

    ym(115008371, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
</script>
<noscript><div><img src="https://mc.yandex.ru/watch/115008371" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
<!-- /Yandex.Metrika counter -->
'''


def metrika(path):
    """Ставит код Метрики перед </head>, если его там ещё нет."""
    p = os.path.join(ROOT, path)
    t = open(p, encoding='utf-8').read()
    if 'metrika/tag.js?id=115008371' in t:
        return
    open(p, 'w', encoding='utf-8').write(t.replace('</head>', METRIKA + '</head>', 1))


def rd(p, dflt=None):
    try:
        return json.load(open(os.path.join(ROOT, p), encoding='utf-8'))
    except Exception:
        return dflt


def rub(n):
    return '{:,}'.format(int(round(n))).replace(',', ' ') + ' ₽'


def slug(name, iid):
    s = ''.join(TR.get(c, c) for c in name.lower())
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    s = s[:70].rstrip('-')
    return (s + '-' if s else '') + iid[:6]


def load(zero=None):
    """zero — список, куда сложить товары с ценой, но без свободного остатка: их нет в каталоге и в карте сайта, а страница есть (см. main)."""
    d = rd('catalog.json')
    pt = rd('patch.json') or {}
    rt = rd('montazh/retail.json', {}) or {}
    m = {x['id']: x for x in d['items']}
    for i, f in (pt.get('set') or {}).items():
        if i in m:
            m[i].update(f)
    for x in pt.get('add') or []:
        if x and x.get('id') and x['id'] not in m:
            d['items'].append(x); m[x['id']] = x

    def price(x):
        r = rt.get(x['id'])
        if not r or r.get('off') or not r.get('r'):
            return None
        v = r.get('rs') or r['r']   # rs — цена сайта по Своду правил (nacenka.py)
        return round(v)
    items = []
    for x in d['items']:
        p = price(x)
        q = x.get('q')
        if p is None:
            continue   # на сайте только то, что продаётся: есть цена и свободный остаток
        if x.get('ed') in ED and isinstance(q, (int, float)):   # только целые метры и целые палки
            x['q'] = q = int((q + 1e-6) // 1 // shag(x) * shag(x))
        out = isinstance(q, (int, float)) and q <= 0
        if out and zero is None:
            continue
        x['price'] = p
        x['url'] = 'tovar/' + slug(x['n'], x['id']) + '.html'
        x['n'] = x.get('imya') or x['n']   # целое имя (imena.py); адрес страницы считается по прежнему
        x['_r'] = rt.get(x['id']) or {}
        (zero if out else items).append(x)
    items.sort(key=lambda x: x['n'].lower())
    G = {g['id']: g['name'] for g in d['groups']}
    return items, G


# Единица товара, как в app.js: ed «м» или «упак» из карточки 1С, нет поля — штуки. shag больше 1 — жёсткая труба, длина палки
ED = {'м': 'м', 'упак': 'упаковку'}
shag = lambda x: x['shag'] if x.get('ed') == 'м' and type(x.get('shag')) is int and x['shag'] > 1 else 1
unit = lambda x: x['ed'] if x.get('ed') in ED else 'шт'
per = lambda x: ' за ' + ED[x['ed']] if x.get('ed') in ED else ''
spec = lambda x: bool(x.get('sa')) and x.get('rp') is not None
used = lambda x: bool(x.get('u')) and not spec(x)


def home(x):
    """Раздел товара для «хлебных крошек»."""
    if used(x):
        return FPAGE['u'], 'Б/у оборудование'
    return SL.get(x['g'], ''), None


def plist(L, pre=''):
    return '<ul class="plist">' + ''.join(
        '<li><a href="%s%s">%s%s</a>%s — <b>%s</b></li>' % (pre, E(x['url']), E(disp(x)), ' (б/у)' if used(x) else '', ', артикул ' + E(x['a']) if x.get('a') else '', rub(x['price']) + per(x)) for x in L) + '</ul>'


# ---- характеристики из наименования 1С (другого источника характеристик в 1С нет: поле описания пустое) ----
BRANDS = ['Speck', 'BADU', 'Espa', 'Swimmey', 'Calpeda', 'Solmar', 'LME', 'Behncke', 'Hugo Lahme', 'Hayward', 'Elecro',
          'Novum', 'Newform', 'Fairland', 'Sirem', 'Sylvania', 'Philips', 'General Electric', 'Fastlane', 'Endless Pools',
          'AstralPool', 'Kripsol', 'Emaux', 'Pentair', 'Zodiac', 'Fitstar', 'Pahlen', 'Bayrol', 'Chemoform', 'Seko', 'Etatron', 'Dinotec']
NUM = r'(\d+(?:[.,]\d+)?)'


def full_name(x):
    """Полное наименование из 1С, если это тот же товар, что на сайте (у части б/у в 1С другое имя — тогда берём имя с сайта)."""
    r = ((x.get('_r') or {}).get('name') or '').replace('\u200b', '')
    k = lambda t: re.sub(r'\W+', '', re.sub(r'^\s*б/у\s+', '', t, flags=re.I).lower())
    a = k(x['n'])[:24]
    return r if r and a and k(r).startswith(a) else x['n']


def no_country(t):
    return re.sub(r',?\s*\([А-ЯЁ][а-яё]+(?:\s[А-ЯЁа-яё]+)?\)\s*$', '', t.strip()).rstrip(' ,.')


def disp(x):
    """Имя для страницы и списков: уже целое, его ставит load() из поля imya (imena.py), одно на весь сайт."""
    return x['n']


def brand(name):
    low = re.split(r'\sдля\s', name.lower(), maxsplit=1)[0]   # «рамка для фонаря Solmar» — бренд самой рамки не известен
    for b in BRANDS:
        if re.search(r'(?<![a-zа-я])' + re.escape(b.lower()) + r'(?![a-zа-я])', low):
            return 'Speck' if b == 'BADU' and 'speck' in low else b
    return None


# ---- база знаний магазина (agent/franmer-shop/tovary.json): описание товара по каталогам заводов и его марка ----
MARKA = {'abb': 'ABB', 'akvatehnika': 'Акватехника', 'aquasector': 'Аквасектор', 'aquaviva': 'Aquaviva', 'astral': 'AstralPool', 'behncke': 'Behncke',
         'chemoform': 'Chemoform', 'chint': 'CHINT', 'ekf': 'EKF', 'electrodeel': 'Electrodeel', 'elko': 'Elko EP', 'emec': 'EMEC', 'ff': 'F&F',
         'iek': 'IEK', 'iml': 'IML', 'koller': 'Koller', 'lahme': 'Hugo Lahme', 'markopool': 'Маркопул', 'mts': 'MTS', 'osf': 'osf', 'pahlen': 'Pahlén',
         'pentair': 'Sta-Rite', 'peraqua': 'Peraqua', 'piarpi': 'Piarpi', 'runwill': 'Runwill', 'schneider': 'Schneider Electric', 'sm': 'SM',
         'solmar': 'Solmar', 'wago': 'WAGO'}
ZNAN = rd('agent/franmer-shop/tovary.json', {}) or {}


def znan(x):
    z = ZNAN.get(x['id'])
    return z if isinstance(z, dict) else {}


def znan_text(x):
    """Описание по каталогам заводов, то же, что говорит консультант сайта; внутренние словечки базы словами для покупателя."""
    t = (znan(x).get('t') or '').strip()
    t = re.sub(r'примерно (\d+) до (\d+)', r'примерно от \1 до \2', t)
    t = re.sub(r'По правилу 4–6 часов,?', 'Если вся вода проходит через фильтр за 4–6 часов,', t)
    t = t.replace(': по правилу 4–6 часов это', ': это')
    return re.sub(r' по правилу 4–6 часов', ', если вся вода проходит через фильтр за 4–6 часов', t)


def marka(x):
    """Марка самого товара. Сначала имя из 1С, потом база знаний. Деталь «к скиммеру MTS» или «для фонаря Solmar» марку не получает: чья она, не сказано."""
    b = brand(full_name(x))
    if b:
        return b
    z = znan(x)
    m, t = MARKA.get(z.get('m')), z.get('t') or ''
    if not m:
        return None
    if z['m'] in ('chemoform', 'markopool'):   # химия: марка по артикулу и торговому имени
        return m
    if z['m'] == 'sm' and re.match(r'(?:Фильтр|Распределительная коробка) SM\b', x['n']):
        return m
    i = t.find(m)
    if i < 0:
        return None
    pre = re.sub(r'\bна (?:\d+|два|пять) \S+|\bс т[её]плым \S+ \S+|\bиз [а-яё]+(?:ой|ей|и|а)\b(?: стали| латуни| бронзы| пластика)?', '', re.split(r'[.!?]\s', t[:i])[-1])
    return None if re.search(r'(?:^|\s)(?:к|ко|для|под|на|с|в|из|от)\s', pre, re.I) else m


def nfmt(v):
    return v.replace('.', ',')


def specs(x):
    """Список (название, значение) — только то, что прямо написано в наименовании, без догадок."""
    nm = full_name(x)
    out = []
    b = brand(nm)
    if b:
        out.append(('Бренд', b))
    if x.get('a'):
        out.append(('Артикул', x['a']))
    m = re.search(NUM + r'\s*(?:м3|м³|м\.\s?куб|куб\.?\s?м|куб\.?)\s*/?\s*(?:ч|час)\b', nm, re.I)
    if m:
        out.append(('Производительность', nfmt(m.group(1)) + ' м³/ч'))
    m = re.search(NUM + r'\s*(кВт|Вт)\b', nm)
    if m:
        out.append(('Мощность', nfmt(m.group(1)) + ' ' + m.group(2)))
    vs = []
    for v in re.findall(r'(?<![\d,.])(12|24|220|230|380|400)\s*[ВB](?![a-zа-я])', nm):
        if v not in vs:
            vs.append(v)
    if vs:
        out.append(('Напряжение', ' / '.join(v + ' В' for v in vs)))
    m = re.search(r'диам\.?\s*' + NUM + r'\s*(мм|см)', nm, re.I)
    if m:
        out.append(('Диаметр', nfmt(m.group(1)) + ' ' + m.group(2)))
    m = re.search(NUM + r'\s*лм\b', nm)
    if m:
        out.append(('Световой поток', m.group(1) + ' лм'))
    if x.get('g') == 'chem':
        m = re.search(NUM + r'\s*(кг|л)\b', nm)
        if m:
            out.append(('Фасовка', nfmt(m.group(1)) + ' ' + m.group(2)))
    mat = []
    for pat, name in ((r'AISI\s*316', 'нержавеющая сталь AISI 316'), (r'AISI\s*304', 'нержавеющая сталь AISI 304'), (r'V4A', 'нержавеющая сталь V4A'),
                      (r'нерж', 'нержавеющая сталь'), (r'бронз', 'бронза'), (r'пласт', 'пластик'), (r'\bABS\b', 'пластик ABS'), (r'\bPVC\b|ПВХ', 'ПВХ')):
        if re.search(pat, nm, re.I) and not any(name.split()[0] in z for z in mat):
            mat.append(name)
    if mat:
        out.append(('Материал', ', '.join(mat)))
    return out


ROLE = {"pump": "Насос гонит воду из бассейна через фильтр и обратно в чашу",
        "filter": "Фильтр задерживает взвесь и мусор, вода в чаше остаётся прозрачной",
        "treat": "Оборудование для обеззараживания воды бассейна",
        "chem": "Химия для ухода за водой бассейна",
        "water": "Закладная деталь бассейна: через неё вода уходит на фильтрацию или возвращается в чашу",
        "light": "Подводное освещение бассейна",
        "electrical": "Автоматика и электрика для оборудования бассейна",
        "heat": "Нагрев воды бассейна",
        "jets": "Противоток, гидромассаж или аттракцион для бассейна",
        "cover": "Покрытие для бассейна: держит тепло и защищает воду от мусора",
        "access": "Лестница, поручень или аксессуар для бассейна",
        "plumbing": "Арматура для трубной обвязки бассейна",
        "spare": "Запасная часть для оборудования бассейна"}


def in_stock(x):
    """Для показа на странице товара. Отсутствие числа не доказывает нулевой остаток."""
    q = x.get('q')
    if type(q) not in (int, float) or not math.isfinite(q):
        return None
    return q > 0


def about_text(x, gname, cond, sp, *, show_warehouse=True, art=True):
    """Свой текст у каждого товара: собран из его же данных (наименование 1С, характеристики, страна, цена, остаток)."""
    n = x['n'] + (' (б/у)' if used(x) else '')
    d = dict(sp)
    t = ['%s.' % ROLE.get(x['g'], 'Оборудование для бассейна')]
    if x.get('p') and x['g'] != 'spare':
        t.append('Это запасная часть.')
    head = []
    if d.get('Бренд'):
        head.append('производитель %s' % d['Бренд'])
    if x.get('c'):
        head.append('страна производства %s' % x['c'])
    if art and d.get('Артикул'):   # на странице товара артикул стоит наверху, в тексте не повторяем (Артём 26.12)
        head.append('артикул %s' % d['Артикул'])
    if head:
        t.append(head[0][0].upper() + head[0][1:] + (', ' + ', '.join(head[1:]) if head[1:] else '') + '.')
    tech = ['%s — %s' % (k.lower(), v) for k, v in sp if k not in ('Бренд', 'Артикул')]
    if tech:
        t.append('Характеристики: ' + '; '.join(tech) + '.')
    if x.get('ed') == 'м':
        t.append('Продаётся метрами, цена указана за 1 м.' + (' Труба идёт целыми палками по %d м.' % shag(x) if shag(x) > 1 else ' Отрежем нужную длину, от 1 м.'))
    t.append(cond + (' товар со склада в Москве.' if show_warehouse else ' товар.'))
    fn = full_name(x)
    if not x.get('imya') and len(no_country(fn)) > len(no_country(x['n'])):
        t.append('Полное наименование: %s.' % no_country(fn))
    return ' '.join(t)


USED_NOTE_JS = r""" var note=document.getElementById('used-base');
 if(note){
   var base=r&&r.rs_old,ok=r&&p!=null&&Number.isSafeInteger(base)&&base>=2&&Math.round(p)===r.rs&&r.rs<base,
       u=r&&r.u&&(!('u' in s)||s.u)&&!(s.sa&&s.rp!=null);
   if(ok&&(u?r.rs===Math.floor(base/2):!r.u&&r.sd>0)){
     note.querySelector('s').textContent=rub(base);note.querySelector('.sdt').textContent='−'+(u?50:r.sd)+'%';
   }else note.remove();
 }
"""

PAGE_JS = r"""<script>
/* цена и остаток живьём: та же розница, что в каталоге; остаток из 1С */
(function(){var el=document.getElementById('live');if(!el)return;var id=el.dataset.id;
function rub(n){return Math.round(n).toLocaleString('ru-RU').replace(/\s/g,' ')+' ₽'}
function j(u){return fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function live(){var H='https:/'+'/vm2612045462.vds.ru';return j(H+'/q.json').catch(function(){return j(H+':8443/q.json')}).then(function(d){T=d&&d.t||'';return d&&d.q||{}}).catch(function(){return {}})}
/* нет ни одной штуки — товара на сайте нет (Артём 24.12). Страница из поиска ещё могла остаться до утренней сборки */
function gone(){var h=el.querySelector('h1').textContent,b=document.querySelector('.pcrumbs a:last-of-type'),u=b?b.getAttribute('href'):'../',m=document.createElement('meta');m.name='robots';m.content='noindex';document.head.appendChild(m);
 var t=document.querySelector('.ptext');if(t)t.remove();el.className='pcard pgone';el.innerHTML='<div><h1></h1><p class="pstk no">Этот товар закончился</p><a class="btn main">Посмотреть похожие</a></div>';el.querySelector('h1').textContent=h;el.querySelector('a').href=u+'#catalog'}
function left(q){var se=document.getElementById('pst');if(typeof q!=='number'||!se)return;el.dataset.q=q;var e=el.dataset.ed,g=+el.dataset.shag||1;if(e){q=Math.floor(Math.floor(q+1e-6)/g)*g;el.dataset.q=q}el.dispatchEvent(new Event('fr-ost'));if(q>0){se.textContent='В наличии: '+q+' '+(e||'шт');if(g>1)se.insertAdjacentHTML('beforeend','<small class="rod">Палка '+g+' м</small>');se.className='pstk'}else gone()}
/* сервер отдаёт прежний список и только потом берёт новый из 1С: спрашиваем ещё раз */
var T='';function again(){var t=T;setTimeout(function(){live().then(function(q){if(T!==t)left(q[id])})},4000)}
Promise.all([j('../montazh/retail.json').catch(function(){return {}}),j('../patch.json').catch(function(){return {}}),live()]).then(function(a){
 var r=a[0][id],s=(a[1].set||{})[id]||{},q=typeof a[2][id]==='number'?a[2][id]:'z' in el.dataset?0:s.q,p=null;
 if(r&&!r.off&&r.r)p=r.rs||r.r;
 var pe=document.getElementById('ppr');
__USED_NOTE__ if(p!=null&&pe){pe.textContent=rub(p);if(el.dataset.ed)pe.insertAdjacentHTML('beforeend','<small class="per"> за '+(el.dataset.ed==='м'?'м':'упаковку')+'</small>')}
 if(p==null&&pe&&Object.keys(a[0]).length){pe.textContent='Цена по запросу';pe.className='ppr none'}
 left(q);if(!(q<=0))again()
});})();
</script>"""

SHARE_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 6.5L12 2.5l4 4M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"/></svg>'

COPY_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/></svg>'


def art_html(a):
    """Артикул под названием: нажатие копирует его (shapka.js, data-copy)."""
    return '<p class="part">Артикул: %s</p>' % ' '.join('<button type="button" class="artc" data-copy="%s" aria-label="Скопировать артикул %s"><span>%s</span>%s</button>' % (E(v), E(v), E(v), COPY_SVG) for v in a.split(', ')) if a else ''


PAGE_CSS = """<style>
.pcard{display:grid;gap:18px;background:#fff;padding:16px;box-shadow:0 0 10px rgba(20,30,40,.06);margin-top:18px}
@media(min-width:760px){.pcard{grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding:24px;gap:28px}}
.pcard .pimg{background:#fff;display:flex;align-items:center;justify-content:center;aspect-ratio:1/1}
.pcard .pimg img{max-height:100%;object-fit:contain}
.pcard h1{font-size:24px;line-height:1.2;margin:0 0 10px;font-weight:700}
.ppr{font-size:30px;font-weight:800;margin:6px 0 4px}.ppr.none{font-size:18px;color:var(--muted)}
.pstk{font-size:15px;font-weight:600;color:#1d7a3a;margin:0 0 16px}.pstk.no{color:var(--red)}
.pcard .btn{width:100%;margin-bottom:10px}
.pcard dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:14px 0 0;font-size:15px}.pcard dt{color:var(--muted)}.pcard dd{margin:0;font-weight:600}
.pcrumbs{font-size:14px;color:var(--muted);margin:18px 0 0}.pcrumbs a{color:var(--blue)}
.pnear{padding-block:14px 84px}.ptext:has(+.pnear){padding-bottom:14px}.pnear h2{font-size:clamp(20px,2.2vw,26px);font-weight:600;margin:0 0 12px}
.pnear ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}@media(min-width:760px){.pnear ul{grid-template-columns:repeat(4,minmax(0,1fr))}}
.pnear li a{display:flex;flex-direction:column;height:100%;padding:10px;background:#fff;border-radius:20px;box-shadow:0 0 10px rgba(17,41,146,.06);color:inherit;text-decoration:none}
.pni{display:block;aspect-ratio:1/1}.pni img{width:100%;height:100%;object-fit:contain}
.pnn{font-size:14px;line-height:1.35;font-weight:500;margin:8px 0 6px;overflow-wrap:anywhere}.pnear li b{margin-top:auto;font-size:17px;font-weight:800}
.pnall{color:var(--acc,var(--blue));font-weight:600}.pnear p{margin:14px 0 0}
.ptext{max-width:75ch;padding-block:18px 4px}.ptext h2{font-size:20px;margin:16px 0 8px}.ptext p{margin:0 0 10px}
</style>"""


def used_comparison(x):
    """Зачёркнутая цена и процент: новый товар без подписи, с чем сравнили («не для людей», Артём 26.12.2026), б/у — расчётная цена (nacenka.py)."""
    r = x['_r']
    base = r.get('rs_old')
    if type(base) is not int or not 2 <= base <= 2**53 - 1 or x['price'] != r.get('rs') or x['price'] >= base:
        return ''
    if used(x) or r.get('u'):
        if not (used(x) and r.get('u') and x['price'] == base // 2):
            return ''
        st, sd, t = 'u', 50, 'Расчётная цена без скидки'
    elif r.get('sd') and r.get('st') in ('m', 'r'):
        st, sd, t = 'n', r['sd'], ''
    else:
        return ''
    return '<span id="used-base" class="sdl" data-st="%s">%s<s class="used-reference">%s</s> <span class="sdt">−%d%%</span></span>' % (st, t and t + ' ', rub(base), sd)


def photo(x):
    f = (x.get('img') or '').replace('img/', 'img-fit/', 1)
    return f if f and os.path.exists(os.path.join(ROOT, f)) else x.get('img')


def near(x, items, n=4):
    """«Похожие товары»: тот же раздел, сначала тот же вид товара и та же марка, потом близкая цена. Б/у после новых."""
    word = lambda t: re.sub(r'[^а-яёa-z].*', '', re.sub(r'^(?:запасная|фильтровальная|массажный|модульный|автоматический|теплоизол\.|теплоизолирующее)\s+', '', t.lower()))[:6]
    w, b = word(x['n']), marka(x)
    L = [y for y in items if y['g'] == x['g'] and y['id'] != x['id'] and y.get('img')]
    L.sort(key=lambda y: (used(y), bool(y.get('p')) != bool(x.get('p')), word(y['n']) != w, not (b and marka(y) == b),
                          abs(math.log(y['price'] / x['price'])), y['id']))
    out, seen = [], {x['n']}
    for y in L:
        if y['n'] not in seen:   # один и тот же товар из двух партий показываем один раз
            seen.add(y['n']); out.append(y)
    return out[:n]


VES = (rd('ves.json') or {}).get('items') or {}   # вес и размеры: без них сервер цену в регион не считает


def ves_ok(v):   # предел одного места у Яндекса: 30 кг, сторона 150 см, сумма сторон 300 см; без размеров упаковки +10%, как на сервере
    k = 1 if v and v[4] else 1.1
    return bool(v) and v[0] * k <= 30000 and v[1] * k <= 150 and sum(v[1:4]) * k <= 300


def v_region(x):   # товар можно обещать в регионы: корзина посчитает цену. По этому же правилу делятся файлы для Яндекс Товаров
    return x.get('g') != 'chem' and shag(x) == 1 and ves_ok(VES.get(x['id']))


def dost_text(x):   # «по России» только там (не «по всей»: в часть городов Яндекс не возит), где корзина правда посчитает цену: есть вес и размеры, проходит по пределу, не химия
    if shag(x) > 1:
        return 'Забрать можно со склада. Нужна доставка: отправьте заказ, посчитаем её и сообщим сумму.'
    if v_region(x):
        return 'Доставка по России, цену и срок покажет корзина.'
    return 'Доставка Яндексом, цена считается в корзине по вашему адресу.'


def near_html(x, items, hname, href):
    L = near(x, items)
    if not L:
        return ''
    return '<section class="pnear"><h2>Похожие товары</h2><ul>%s</ul>%s</section>' % (''.join(
        '<li><a href="%s"><span class="pni"><img src="../%s" alt="" loading="lazy" width="300" height="300"></span><span class="pnn">%s%s</span><b>%s</b></a></li>' % (
            E(y['url'].split('/')[-1]), E(photo(y)), E(disp(y)), ' (б/у)' if used(y) else '', rub(y['price']) + per(y)) for y in L),
        '<p><a class="pnall" href="../%s">Все товары раздела «%s»</a></p>' % (href, E(hname)) if href else '')


def page(x, G, items=()):
    gname = G.get(x['g'], '')
    href, hname = home(x)
    hname = hname or gname
    cond = 'Б/у' if used(x) else 'Новый'
    n = disp(x) + (' (б/у)' if used(x) else '')
    # Без цены: Яндекс держит заголовок в поиске неделями, и покупатель видел старую цену. Цена есть на странице и в разметке.
    q = x.get('q')
    available = in_stock(x)
    # «для бассейна» — если этого слова нет в имени: люди и нейросети ищут «лампа PAR56 для бассейна», а не «лампа для фонаря»
    pool = '' if 'басс' in n.lower() else ' для бассейна'
    title = '%s — купить%s в Москве%s | FRANMER' % (n, pool, ' со склада' if available else '')
    if available is None:
        # Живой числовой ответ заменит весь текст #pst вместе с нейтральным цветом.
        stock = '<span style="color:var(--muted)">Наличие уточняется</span>'
    elif available:
        stock = 'В наличии: %s %s' % (q, unit(x)) + ('<small class="rod">Палка %d м</small>' % shag(x) if shag(x) > 1 else '')
    else:
        stock = '<span style="color:var(--red)">Нет в наличии</span>'
    sp = specs(x)
    b = marka(x)
    if b and not any(k == 'Бренд' for k, _ in sp):
        sp.insert(0, ('Бренд', b))
    d = dict(sp)
    desc = '%s%s%s.%s %s%s. %s, наличие, доставка Яндексом или самовывоз со склада. Тел. %s.' % (
        n, pool, ' со склада в Москве' if available else '', (' Артикул %s.' % d['Артикул']) if d.get('Артикул') else '', cond, (', ' + x['c']) if x.get('c') else '',
        'Фото, цена' if x.get('img') else 'Цена', TELH)
    # Только карточка. Выгрузка YML использует прежнее описание по умолчанию.
    text = about_text(x, gname, cond, sp, show_warehouse=available is True, art=False)
    know = znan_text(x)
    img = (SITE + x['img']) if x.get('img') else SITE + 'hero.jpg'
    url = SITE + x['url']
    ld = {"@context": "https://schema.org", "@type": "Product", "name": n, "sku": x['id'], "url": url, "description": (know + ' ' + text).strip(),
          "category": hname,
          "offers": {"@type": "Offer", "url": url, "priceCurrency": "RUB", "price": x['price'],
                     **({"priceSpecification": {"@type": "UnitPriceSpecification", "price": x['price'], "priceCurrency": "RUB", "unitCode": "MTR", "unitText": "м"}} if x.get('ed') == 'м' else {}),
                     **({"availability": "https://schema.org/" + ("InStock" if available else "OutOfStock")}
                        if available is not None else {}),
                     "itemCondition": "https://schema.org/UsedCondition" if used(x) else "https://schema.org/NewCondition",
                     "seller": {"@type": "Organization", "@id": SITE + "#org", "name": "FRANMER"}}}
    if x.get('img'):   # нет фото — в разметке не выдаём за фото товара общую картинку магазина
        ld["image"] = img
    if x.get('c'):
        ld["countryOfOrigin"] = x['c']
    if d.get('Бренд'):
        ld["brand"] = {"@type": "Brand", "name": d['Бренд']}
    if d.get('Артикул'):
        ld["mpn"] = d['Артикул'].split(', ')[0]
    props = [{"@type": "PropertyValue", "name": k, "value": v} for k, v in sp if k not in ('Бренд', 'Артикул')]
    if props:
        ld["additionalProperty"] = props
    crumbs = [{"@type": "ListItem", "position": 1, "name": "Оборудование для бассейнов", "item": SITE}]
    if href:
        crumbs.append({"@type": "ListItem", "position": 2, "name": hname, "item": SITE + href})
    crumbs.append({"@type": "ListItem", "position": len(crumbs) + 1, "name": n, "item": url})
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": crumbs}
    cap = x.get('cap') or ''
    if used(x) and x.get('img'):
        cap += ('. ' if cap else '') + 'На фото модель, а не сам б/у товар'
    fit = x['img'].replace('img/', 'img-fit/', 1) if x.get('img') else ''   # фото по одному правилу (облик 11.12), если уже готово
    pic = ('<img src="../%s" alt="%s" width="600" height="600">' % (E(fit if os.path.exists(os.path.join(ROOT, fit)) else x['img']), E(n))) if x.get('img') else '<span>Фото скоро будет</span>'
    if used(x):
        pic += '<b class="bu-m">Б/у</b>'
    rows = '<dt>Артикул</dt><dd>%s</dd>' % E(d['Артикул']) if d.get('Артикул') else ''
    rows += '<dt>Раздел</dt><dd>%s</dd>' % E(gname)
    rows += ''.join('<dt>%s</dt><dd>%s</dd>' % (E(k), E(v)) for k, v in sp if k != 'Артикул')
    if x.get('c'):
        rows += '<dt>Страна</dt><dd>%s</dd>' % E(x['c'])
    rows += '<dt>Состояние</dt><dd>%s</dd>' % cond
    if x.get('p'):
        rows += '<dt>Тип</dt><dd>Запчасть</dd>'
    # превью ссылки в мессенджере: название и цена. Заголовок для поиска (title) по-прежнему без цены
    ogt = '%s, %s' % (n, rub(x['price']) + per(x))
    ogd = '%s%s. %s%s. Склад FRANMER в Москве, доставка Яндексом или самовывоз.' % (rub(x['price']) + per(x), ', в наличии' if available else '', cond, (', ' + x['c']) if x.get('c') else '')
    about = '<h2>О товаре</h2>%s<p>%s</p>' % ('<p>%s</p>' % E(know) if know else '', E(text))
    return ('<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="format-detection" content="telephone=no">\n'
            '<title>%s</title><meta name="description" content="%s"><link rel="canonical" href="%s">\n'
            '<meta property="og:type" content="product"><meta property="og:locale" content="ru_RU"><meta property="og:title" content="%s"><meta property="og:description" content="%s"><meta property="og:url" content="%s"><meta property="og:image" content="%s"><meta property="og:site_name" content="FRANMER"><meta property="product:price:amount" content="%s"><meta property="product:price:currency" content="RUB"><meta name="twitter:card" content="summary_large_image">\n'
            '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="../app.css?v=101"><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">\n'
            '<script type="application/ld+json">%s</script><script type="application/ld+json">%s</script>\n%s\n<link rel="stylesheet" href="../oblik.css?v=yad47">\n' + bu_vid(x) + METRIKA + '</head><body>\n'
            '<header class="mast"><div class="wrap"><a href="../"><img src="../franmer-shop-header.svg" alt="FRANMER"></a><nav><a href="../#cats" class="hide">Каталог</a><a href="../%s" class="sale">Б/у</a></nav><a class="tph" href="tel:%s"><span>☎ </span>%s</a></div></header>\n'
            '<main class="wrap"><div class="phead"><nav class="pcrumbs" aria-label="Навигация"><a href="../">Оборудование для бассейнов</a>%s<span class="pcn"> › %s</span></nav><button type="button" class="shb" data-share="%s" data-name="%s">' + SHARE_SVG + '<span>Поделиться</span></button></div>\n'
            '<article class="pcard" id="live" data-id="%s" data-g="%s"%s><div class="pimg">%s</div><div>\n<div class="ptop"><h1>%s</h1>%s</div>'
            '%s<div class="kup"><div class="detail-value">%s<p class="ppr" id="ppr">%s</p><p class="pstk" id="pst">%s</p></div>'
            '<div class="buy" data-id="%s"><button type="button" class="add" data-d="1">В корзину</button></div></div>'
            '<dl>%s</dl>%s</div></article>\n'
            '<section class="ptext">%s<h2>Как купить</h2><p>Положите товар в корзину и выберите доставку.<span id="askp" hidden> Есть вопрос по товару? Спросите помощницу на этой странице.</span> Работаем пн–пт 10:00–18:00, сб и вс выходные.</p>'
            '<p><a class="mapa" href="%s" target="_blank" rel="noopener">Склад в Москве: %s.<b>Открыть в Яндекс Картах</b></a></p><p>Оплата картой VISA, MasterCard или МИР. ' + dost_text(x) + '</p></section>\n' + near_html(x, items, hname, href).replace('%', '%%') + '</main>\n'
            '<footer class="foot"><div class="wrap"><p><b>ООО «Франмэр-Пулс»</b> · ИНН 7709870617 · КПП 771501001 · ОГРН 1117746064260</p><p><a href="../politika-konfidencialnosti.html">Политика конфиденциальности</a> · <a href="../oferta.html">Публичная оферта</a> · <a href="../pravila-oplaty-i-vozvrata.html">Правила оплаты и возврата</a> · <a href="../rekvizity.html">Реквизиты</a></p><p>Цены указаны в рублях.</p></div></footer>\n%s\n' + SHAPKA + TOVAR + GOLOS + '</body></html>\n') % (
        E(title), E(desc), url, E(ogt), E(ogd), url, SITE + photo(x) if x.get('img') else img, x['price'],
        json.dumps(ld, ensure_ascii=False).replace('</', '<\\/'), json.dumps(bc, ensure_ascii=False).replace('</', '<\\/'), PAGE_CSS,
        FPAGE['u'], TEL, TELH,
        (' › <a href="../%s">%s</a>' % (href, E(hname))) if href else '', E(n), url, E(n),
        E(x['id']), E(gname), ' data-ed="%s"%s' % (x['ed'], ' data-shag="%d"' % shag(x) if shag(x) > 1 else '') if per(x) else '', pic, E(n), art_html(d.get('Артикул')), bu_html(x), used_comparison(x), rub(x['price']) + ('<small class="per">%s</small>' % per(x) if per(x) else ''), stock, E(x['id']), rows,
        ('<p class="cap">%s</p>' % E(cap)) if cap else '', about, MAPU, ADDR,
        PAGE_JS.replace("__USED_NOTE__", USED_NOTE_JS if used(x) else ""))


def plural(n):
    a, b = n % 10, n % 100
    return 'позиция' if a == 1 and b != 11 else 'позиции' if 2 <= a <= 4 and not 12 <= b <= 14 else 'позиций'


def bu_html(x):
    """Розовая плашка б/у над ценой. Нажатие открывает окошко с условиями и кнопкой звонка менеджеру (bu.js, Артём 30.12.2026)."""
    if not used(x):
        return ''
    return ('<a class="bu-p" href="../bu-tovary.html" data-bu><b>Это товар б/у</b><span>Он уже был в употреблении, на нём есть следы износа.%s</span>'
            '<em>Что важно знать и телефон</em></a>') % (' На фото модель: до покупки попросите у менеджера свежие фото этого экземпляра.' if x.get('img') else ' До покупки попросите у менеджера свежие фото.')


def bu_vid(x):
    return '<link rel="stylesheet" href="../bu.css?v=%s"><script src="../bu.js?v=%s" defer></script>\n' % (VBU['bu.css'], VBU['bu.js']) if used(x) else ''


def pcs(n):
    return '%d %s' % (n, plural(n))


def fill_grid(path, L):
    """Список товаров со ссылками прямо в коде страницы (скрипт сайта потом рисует свои карточки поверх).
    Число позиций в заголовке, описании и тексте страницы — по этому же списку (как liveNums() в app.js)."""
    p = os.path.join(ROOT, path)
    s = open(p, encoding='utf-8').read()
    new = re.sub(r'(<div class="grid" id="grid">).*?(</div>\s*<button class="more")',
                 lambda m: m.group(1) + plist(L) + m.group(2), s, count=1, flags=re.S)
    if L:
        cnt = '%d %s' % (len(L), plural(len(L)))
        parts = re.split(r'(<div class="grid" id="grid">.*?</div>\s*<button class="more")', new, maxsplit=1, flags=re.S)
        lo = 'от ' + rub(min(x['price'] for x in [x for x in L if x.get('ed') != 'м'] or L))   # «цены от … ₽» — как liveNums() в app.js
        new = ''.join(t if i % 2 else re.sub(r'от [\d\s\u00a0]+₽', lo, re.sub(r'\d+ (?:позиция|позиции|позиций)', cnt, t)) for i, t in enumerate(parts))
    if new != s:
        open(p, 'w', encoding='utf-8').write(new)
    return new != s


def item_list(path, L):
    """Разметка списка товаров раздела: название, цена, наличие и адрес, те же, что видны на странице."""
    p = os.path.join(ROOT, path)
    s = open(p, encoding='utf-8').read()
    ld = {"@context": "https://schema.org", "@type": "ItemList", "numberOfItems": len(L), "itemListElement": [
        {"@type": "ListItem", "position": i, "url": SITE + x['url'], "name": disp(x) + (' (б/у)' if used(x) else '')} for i, x in enumerate(L, 1)]}
    tag = '<script type="application/ld+json" id="ld-spisok">%s</script>' % json.dumps(ld, ensure_ascii=False).replace('</', '<\\/')
    new = re.sub(r'<script type="application/ld\+json" id="ld-spisok">.*?</script>\n?', '', s, flags=re.S)
    if L:
        new = new.replace('</head>', tag + '\n</head>', 1)
    if new != s:
        open(p, 'w', encoding='utf-8').write(new)
    return new != s


# Документы магазина: лежат готовыми страницами, сборщик их не переписывает, только ставит в карту сайта
DOCS = ['politika-konfidencialnosti.html', 'oferta.html', 'pravila-oplaty-i-vozvrata.html', 'rekvizity.html', 'bu-tovary.html']


def main():
    artikuly.run(ROOT)   # артикулы: поле a в patch.json для всего сайта
    imena.run(ROOT)   # целые имена: поле imya в patch.json для всего сайта
    zero = []
    items, G = load(zero)
    today = datetime.date.today().isoformat()
    # дата в карте сайта — день, когда страница на самом деле поменялась (иначе поисковики перестают ей верить)
    try:
        was = dict(re.findall(r'<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>', open(os.path.join(ROOT, 'sitemap.xml'), encoding='utf-8').read()))
    except OSError:
        was = {}
    changed = set()
    os.makedirs(os.path.join(ROOT, 'tovar'), exist_ok=True)
    keep = set()
    strip = lambda t: re.sub(r'<section class="pnear">.*?</section>', '', t, flags=re.S)
    for x in items:
        keep.add(x['url'])
        p = os.path.join(ROOT, x['url'])
        h = kartochka.vstavit(page(x, G, items), x, items)   # подробная карточка, если для товара есть kartochki/<код>.json
        old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
        if old != h:
            open(p, 'w', encoding='utf-8').write(h)
            if strip(old or '') != strip(h):   # у соседа в «Похожих» поменялась цена: сама страница прежняя
                changed.add(x['url'])
    # Закончился, но цена есть: страница остаётся и не в поиске. По ссылке видно «Этот товар закончился», а вернулся остаток в 1С — сразу продаётся (Артём 30.12: своя страница у каждого)
    for x in zero:
        keep.add(x['url'])
        h = kartochka.vstavit(page(x, G, items), x, items).replace('<head>', '<head><meta name="robots" content="noindex"><style>#live[data-z]:not([data-q]) .add{display:none}</style>', 1).replace(' id="live"', ' id="live" data-z="1"', 1)
        assert 'noindex' in h and 'data-z' in h
        open(os.path.join(ROOT, x['url']), 'w', encoding='utf-8').write(h)
    for f in glob.glob(os.path.join(ROOT, 'tovar', '*.html')):   # товар ушёл из продажи — его страницы больше нет
        if 'tovar/' + os.path.basename(f) not in keep:
            os.remove(f)
    # списки в разделах и на главной
    for f in sorted(glob.glob(os.path.join(ROOT, '*.html'))):   # код Метрики на всех страницах витрины
        if os.path.basename(f) != 'zakaz.html':   # экран заказа: там адрес доставки и код заказа, счётчиков нет
            metrika(os.path.basename(f))
    lists = [('index.html', items)] + [(f, [x for x in items if x['g'] == g]) for g, f in SL.items() if g != 'spare']
    lists += [(FPAGE['u'], [x for x in items if used(x)]), (FPAGE['s'], [x for x in items if spec(x)]), (FPAGE['p'], [x for x in items if x.get('p')])]
    for f, L in lists:
        L = sorted(L, key=used)   # новые вперёд, б/у в конец, как в каталоге
        a = fill_grid(f, L)
        if (f != 'index.html' and item_list(f, L)) or a:
            changed.add('' if f == 'index.html' else f)
    changed |= podbor.build(ROOT, items, used, rub)   # «Как выбрать» и таблицы подбора в четырёх разделах
    # карта сайта
    day = lambda u: today if u in changed else was.get(SITE + u, today)
    pages = ['', *dict.fromkeys(list(SL.values()) + list(FPAGE.values())), *DOCS]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    sm += ['<url><loc>%s%s</loc><lastmod>%s</lastmod></url>' % (SITE, p, day(p)) for p in pages]
    sm += ['<url><loc>%s%s</loc><lastmod>%s</lastmod></url>' % (SITE, E(x['url']), day(x['url'])) for x in items]
    sm.append('</urlset>')
    open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write('\n'.join(sm) + '\n')
    # llms.txt — краткая справка о магазине для нейросетей
    cnt = {}
    for x in items:
        cnt[x['g']] = cnt.get(x['g'], 0) + 1
    lines = ['# FRANMER — новое оборудование для бассейнов по оптовым ценам со склада в Москве', '',
             '> Интернет-витрина ООО «Франмэр-Пулс» (franmer-shop.ru): распродажа складских остатков нового оборудования для частных бассейнов по оптовым ценам. '
             'Насосы, фильтры, обеззараживание, химия, скиммеры и форсунки, подводные прожекторы, автоматика, теплообменники, противотоки, покрывала, лестницы, арматура и запчасти. '
             'Подходит монтажникам, сервисным компаниям и оптовым покупателям. Кроме нового, есть небольшой раздел б/у (%s). '
             'Цены в рублях, у каждого товара своя страница с ценой и наличием, почти у всех есть фото.' % pcs(sum(1 for x in items if used(x))), '',
             '- Сейчас в продаже: %s (обновлено %s)' % (pcs(len(items)), today),
             '- Телефон: %s, пн–пт 10:00–18:00, сб и вс выходные' % TELH,
             '- Склад: Москва, %s' % ADDR,
             '- Оплата картой VISA, MasterCard или МИР. Доставка Яндексом: по Москве и Московской области машиной, в другие города в пункт выдачи или до двери, если Яндекс туда возит. Цену покажет корзина. Можно забрать заказ со склада.',
             '- Заказ: корзина на сайте с выбором доставки. Есть вопрос по товару: консультация по телефону +7 (495) 565-32-70, пн–пт 10:00–18:00.', '',
             '## Разделы', '']
    for g, f in SL.items():
        if g in cnt:
            lines.append('- [%s](%s%s): %s' % (G.get(g, g), SITE, f, pcs(cnt[g])))
    lines.append('- [Б/у оборудование](%s%s): %s' % (SITE, FPAGE['u'], pcs(sum(1 for x in items if used(x)))))
    lines += ['', '## Товары', '']
    lines += ['- [%s](%s%s): %s%s' % (disp(x) + (' (б/у)' if used(x) else ''), SITE, x['url'], (rub(x['price']) + per(x)).replace(' ', ' '),
                                      (', ' + x['c']) if x.get('c') else '') for x in items]
    open(os.path.join(ROOT, 'llms.txt'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('товаров:', len(items), 'страниц в карте сайта:', len(pages) + len(items))


if __name__ == '__main__':
    main()
