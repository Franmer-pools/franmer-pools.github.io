/* FRANMER сервер v161: сначала обычный адрес (443, через «вахтёра»), при неудаче старый порт 8443 */
(function(){if(window.__FRF)return;var H='https:/'+'/vm2612045462.vds.ru',B8=H+':8443',K='fr-b8',of=window.fetch.bind(window),BAD={401:1,404:1,405:1,421:1,502:1,504:1};
function p8(){try{return Date.now()-(+sessionStorage.getItem(K)||0)<6e5}catch(e){return false}}
function k8(){try{sessionStorage.setItem(K,String(Date.now()))}catch(e){}}
window.__FRF=function(p,o){o=o||{};if(p8())return of(B8+p,o);
return of(H+p,o).then(function(r){if(BAD[r.status])throw 0;return r}).catch(function(e){if(o.signal&&o.signal.aborted)throw e;return of(B8+p,o).then(function(r){k8();return r})})};})();
/* FRANMER live stock */
(function () {
  if (window.__frLive) return; window.__frLive = 1;
  var API = 'https:/' + '/vm2612045462' + '.vds' + '.ru:8443';
  var of = window.fetch.bind(window);
  function tm(ms) { var c = new AbortController(); setTimeout(function () { c.abort(); }, ms); return c.signal; }
  function api(path, ms) {
    return window.__FRF(path, { cache: 'no-store', signal: tm(ms) }).then(function (r) {
      if (!r.ok) throw new Error(r.status); return r;
    });
  }
  window.fetch = function (u, o) {
    var s = typeof u === 'string' ? u : '';
    if (/(^|\/)patch\.json$/.test(s)) return Promise.all([of(u, o).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }),
      api('/q.json', 6000).then(function (r) { return r.json(); }).catch(function () { return null; })]).then(function (a) {
      var d = a[0], q = a[1] && a[1].q; window.__frT = a[1] && a[1].t || '';   /* цены и товары с сайта, количество живьём из 1С */
      if (q) { d.set = d.set || {}; Object.keys(q).forEach(function (id) { if (typeof q[id] === 'number') (d.set[id] = d.set[id] || {}).q = q[id]; });
        (d.add || []).forEach(function (x) { if (x && typeof q[x.id] === 'number') x.q = q[x.id]; }); }
      return new Response(JSON.stringify(d), { headers: { 'Content-Type': 'application/json' } });
    });
    return of(u, o);
  };
  function msg(el, t) { var e = document.getElementById(el); if (e) { e.hidden = false; e.textContent = t; } }
  function check() {
    var L = (typeof lines === 'function') ? lines() : [];
    var need = L.filter(function (l) { return l.x && l.x.q > 0; });
    if (!need.length) return Promise.resolve([]);
    var ids = need.map(function (l) { return l.x.id; }).slice(0, 40).join(',');
    return api('/stock?ids=' + ids, 9000).then(function (r) { return r.json(); }).then(function (d) {
      var q = d.q || {}, bad = [];
      need.forEach(function (l) {
        var v = whole(l.x, q[l.x.id]);
        if (typeof v !== 'number' || v >= l.n) return;
        l.x.q = v;
        bad.push(v > 0 ? '«' + l.x.n + '»: осталось ' + v + ' ' + ed(l.x) : '«' + l.x.n + '»: этого товара уже нет — его только что забрали');
        try { setQ(l.x.id, v); } catch (e) {}
      });
      return bad;
    }).catch(function () { return []; });
  }
  var pass = false, busy = false;
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || f.id !== 'of' || location.pathname.indexOf('/users') >= 0) return;
    if (pass) { pass = false; return; }
    e.preventDefault(); e.stopImmediatePropagation();
    if (busy) return; busy = true;
    check().then(function (bad) {
      busy = false;
      if (bad.length) {
        try { drawCart(); } catch (x) {}
        msg('oerr', 'Пока вы оформляли заказ, остаток изменился. ' + bad.join('; ') + '. Корзину поправили — проверьте и отправьте ещё раз.');
        return;
      }
      pass = true;
      if (f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event('submit', { cancelable: true }));
    });
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#omake') : null;
    if (!b || typeof pmMake !== 'function') return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (busy) return; busy = true; b.disabled = true;
    check().then(function (bad) {
      busy = false; b.disabled = false;
      if (bad.length) {
        var ci = document.getElementById('ocl'), cv = ci ? ci.value : '';
        try { pmDraw(); } catch (x) {}
        ci = document.getElementById('ocl'); if (ci) ci.value = cv;
        msg('oclerr', 'Остаток изменился. ' + bad.join('; ') + '. Заказ поправили — проверьте и нажмите ещё раз.');
        return;
      }
      pmMake();
    });
  }, true);
})();
{
const PRIMER=/(^|\.)githack\.com$/.test(location.hostname)&&/[?&]primer=1/.test(location.search);/* только копия: учебная цена для картинки */
const $0=id=>document.getElementById(id);/* корзину и меню в шапку ставит shapka.js; здесь запас, если тот файл не загрузился */if(!$0('cartb'))document.querySelector('.mast .wrap').insertAdjacentHTML('beforeend','<button class="cartb" id="cartb" aria-label="Корзина"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h2l2.4 11h11L21 7H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg><b id="cartn" hidden></b></button>');
$0('catalog').insertAdjacentHTML('beforebegin','<div class="bar" id="bar"><div class="wrap"><label class="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="q" type="search" placeholder="Название, модель или артикул" autocomplete="off" aria-label="Поиск"><button class="x" id="qx" hidden aria-label="Очистить">×</button></label><div class="flags" id="flags"></div></div></div>');$0('ttl').insertAdjacentHTML('afterend','<select id="sort" aria-label="Сортировка"><option value="ph">Рекомендуемые</option><option value="lo">Сначала дешевле</option><option value="hi">Сначала дороже</option><option value="az">По названию</option></select>');document.body.insertAdjacentHTML('beforeend','<div class="cartbar" id="cartbar" hidden><button id="cartgo"><span id="cartbt">Корзина</span><span>Оформить →</span></button></div><dialog id="cdlg" aria-labelledby="ch"><div class="dtop"><span id="ch" tabindex="-1" autofocus>Корзина</span><button type="button" class="ib shr" id="cshare" aria-label="Поделиться заказом" title="Поделиться" hidden><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 6.5L12 2.5l4 4M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"/></svg></button><button class="ib" id="cclose" aria-label="Закрыть">×</button></div><div class="dbody"><div id="cbody"></div><div id="cask"></div><form class="of" id="of" novalidate hidden><label>Имя<input id="oname" autocomplete="name" autocapitalize="words" required></label><label>Телефон<input id="ophone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="+7"></label><label>Электронная почта (для чека)<input id="omail" type="email" autocomplete="email"></label><div class="ship" id="oship" hidden><h4>Как получить заказ</h4><div class="shno calm" id="ohol" hidden><b></b><p></p></div><div class="way" id="owy"><label class="wh"><input type="radio" name="osw" id="osy" checked><b>Привезёт Яндекс Доставка</b><em id="owyp"></em></label><div class="wb yd"><label for="ocity">Город</label><textarea id="ocity" rows="1" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Начните писать название города" role="combobox" aria-expanded="false" aria-controls="ocil"></textarea><div class="adl" id="ocil" role="listbox" hidden></div><p class="ors" id="ors"><b hidden>Доставка по России.</b> Введите город, и мы покажем цену доставки.</p><div class="ostr" id="ostr" hidden><label for="oaddr">Улица и дом</label><textarea id="oaddr" rows="1" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Улица, дом, квартира" role="combobox" aria-expanded="false" aria-controls="oadl"></textarea><div class="adl" id="oadl" role="listbox" hidden></div></div><div class="shno" id="oshno" role="alert" hidden><b>Яндекс сюда не возит</b><p>Укажите другой адрес или заберите заказ сами со склада.</p><button type="button" id="oself">Заберу сам</button></div><p class="vq" id="owcars">Выберите машину</p><div class="shs" id="oshs"><label class="shc v"><input type="radio" name="osh" id="oscar"><span class="sn"><b>Обычная машина</b></span><em></em><svg class="vh" viewBox="0 0 120 64" aria-hidden="true"><ellipse cx="60" cy="58" rx="52" ry="4" fill="#dfe5f0"/><path d="M8 44c0-9 5-12 16-14l14-3 13-13c3-3 6-4 10-4h20c5 0 8 1 11 5l9 12 7 2c5 2 7 5 7 10v8c0 3-2 5-5 5H13c-3 0-5-2-5-5z" fill="#2670d6"/><path d="M44 27l10-10c2-2 4-3 7-3h7v13zM72 14h8c4 0 6 1 8 4l7 9H72z" fill="#dcebff"/><rect x="8" y="37" width="8" height="5" rx="2.5" fill="#ffd66b"/><circle cx="32" cy="50" r="10" fill="#1b2437"/><circle cx="32" cy="50" r="4.5" fill="#c9d2e4"/><circle cx="90" cy="50" r="10" fill="#1b2437"/><circle cx="90" cy="50" r="4.5" fill="#c9d2e4"/></svg><span class="vd"><b>До 20 кг.</b> Одна небольшая коробка, до 100 × 50 × 50 см.</span></label><label class="shc v"><input type="radio" name="osh" id="ostruck"><span class="sn"><b>Грузовая машина</b></span><em></em><svg class="vh" viewBox="0 0 120 64" aria-hidden="true"><ellipse cx="60" cy="59" rx="57" ry="4" fill="#dfe5f0"/><rect x="38" y="3" width="79" height="46" rx="5" fill="#2670d6"/><path d="M56 3v46M75 3v46M96 3v46" stroke="#1f5fba" stroke-width="2"/><path d="M4 51V34c0-3 1-5 3-7l7-11c2-3 4-4 7-4h14v39z" fill="#1852aa"/><path d="M12 29l6-9c1-2 2-2 4-2h8v11z" fill="#dcebff"/><rect x="3" y="38" width="7" height="5" rx="2.5" fill="#ffd66b"/><rect x="4" y="48" width="113" height="5" rx="2" fill="#1b2437"/><circle cx="24" cy="52" r="9.5" fill="#1b2437"/><circle cx="24" cy="52" r="4" fill="#c9d2e4"/><circle cx="96" cy="52" r="9.5" fill="#1b2437"/><circle cx="96" cy="52" r="4" fill="#c9d2e4"/></svg><span class="vd"><b>До 700 кг.</b> Крупное и тяжёлое, до 260 × 130 × 150 см.</span></label></div><div class="shs oreg" id="oreg" hidden></div><div class="rgh" id="orgh" hidden></div><p class="vw" id="oshw">Если груз не поместится или окажется тяжёлым, водитель может отказаться. Деньги будут возвращены вам на карту за минусом стоимости подачи.</p><p class="shn" id="oshn"></p></div></div><div class="way" id="owp"><label class="wh"><input type="radio" name="osw" id="os0"><b>Заберу сам</b><em>0 ₽</em></label><div class="wb wp"><i class="pk">Со склада, <a href="https://yandex.ru/maps/?whatshere%5Bpoint%5D=37.438300%2C55.633330&amp;whatshere%5Bzoom%5D=18&amp;ll=37.438300%2C55.633330&amp;z=18" target="_blank" rel="noopener">БЦ «Румянцево»</a></i><i class="pk">Пн–пт с 10:00 до 18:00, суббота и воскресенье выходные</i><i class="pk" id="oholp" hidden></i><i class="pk">Киевское ш., 22-й км, д. 4, стр. 1, блок А, этаж 6, склад № 411А</i></div></div></div><label><span id="ocoml">Адрес доставки или комментарий</span><textarea id="ocom" rows="1"></textarea></label><p class="err" id="oerr" hidden></p><div class="osum" id="osum" hidden></div><div class="opm" id="opm" role="radiogroup" aria-labelledby="opmh" hidden><h4 id="opmh">Как оплатить</h4><label class="shc"><input type="radio" name="opm" value="SBP" checked><span class="sn"><b>СБП</b><i>через приложение банка</i></span></label><label class="shc"><input type="radio" name="opm" value="BankCard"><span class="sn"><b>Картой</b><i>МИР, VISA, MasterCard</i></span></label></div><button type="button" class="paygo" id="opay" hidden><b></b><span></span></button><div class="obtn" id="oobtn"><button class="go" type="submit">Отправить заказ</button></div><p class="ohow" id="ovoz" style="font-size:12.5px" hidden>Передумаете: 7 дней на <a href="pravila-oplaty-i-vozvrata.html#vozvrat" target="_blank" rel="noopener">возврат</a>, обратная доставка за ваш счёт.</p><p class="ohow" id="ohowp" hidden>Оплачивая заказ, вы принимаете условия <a href="oferta.html" target="_blank" rel="noopener">оферты</a>. Перед оплатой сайт сам проверяет наличие и цену.</p><p class="ohow" id="ohow">Заказ придёт менеджеру на почту, он перезвонит и подтвердит наличие и цену. Если не получится отправить, позвоните +7 (495) 565-32-70.</p><div class="done" id="odone" hidden></div></form></div></dialog><dialog id="dlg"><div class="dtop"><span id="dpos" tabindex="-1" autofocus></span><button class="ib" id="close" aria-label="Закрыть">×</button></div><div class="dph" id="dph"></div><div class="dbody" id="dbody"></div></dialog>');
const $=id=>document.getElementById(id);
const SL={"pump": "nasosy-dlya-basseyna.html", "filter": "filtry-dlya-basseyna.html", "treat": "dezinfekciya-vody-basseyna.html", "chem": "himiya-dlya-basseyna.html", "water": "skimmery-forsunki-dlya-basseyna.html", "light": "prozhektory-dlya-basseyna.html", "electrical": "avtomatika-dlya-basseyna.html", "heat": "teploobmenniki-i-nagrevateli-dlya-basseyna.html", "jets": "protivotoki-i-gidromassazh-dlya-basseyna.html", "cover": "pokryvala-dlya-basseyna.html", "access": "lestnicy-dlya-basseyna.html", "plumbing": "armatura-dlya-basseyna.html", "p": "zapchasti-dlya-basseyna.html", "u": "bu-oborudovanie-dlya-basseyna.html", "s": "rasprodazha-oborudovaniya-dlya-basseyna.html", "spare": "zapchasti-dlya-basseyna.html"},B=document.body.dataset;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rub=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
const ICON='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="10" width="36" height="28"/><path d="M6 30c5-4 9-4 12 0s8 4 12 0 8-4 12 0"/><circle cx="17" cy="20" r="3"/></svg>';
const PAGE=24;
let D,G={},list=[],shown=PAGE;
const st={q:'',flags:new Set(B.f?[B.f]:[]),g:B.g||'all',sort:'ph'};
const FL=[['u','Б/у','sale'],['p','Запчасти','']];
const spec=x=>!!x.sa&&x.rp!=null;
const hasPh=x=>!!x.img;
const FT={u:x=>!!x.u&&!spec(x),s:x=>spec(x),pr:x=>price(x)!=null,p:x=>!!x.p};
const old=x=>!spec(x)&&x.np!=null?x.np:null;
let RT={};
/* ЕДИНИЦЫ (Артём 29.12, 22:15: на сайт идут и товары в метрах и упаковках). ed: «м» или «упак», как в карточке 1С; нет поля — «шт», и у таких товаров ничего не меняется.
   shag — сколько метров добавляет одно нажатие: 1 — кабель и гибкая труба, больше — жёсткая труба, это длина палки. ШАГ МЕНЯЕТСЯ ТОЛЬКО В ДАННЫХ ТОВАРА. Количество везде в единицах 1С: 5 палок по 3 м это 15 */
const ed=x=>x.ed==='м'||x.ed==='упак'?x.ed:'шт',mt=x=>x.ed==='м',shg=x=>mt(x)&&Number.isInteger(x.shag)&&x.shag>1?x.shag:1,rod=x=>shg(x)>1,
 /* остаток, который можно продать: целые метры и целые палки, вниз */
 whole=(x,q)=>ed(x)==='шт'||typeof q!=='number'?q:Math.floor(Math.floor(q+1e-6)/shg(x))*shg(x),
 /* набранное руками: до целой палки вверх, 10 м при палке 3 м станут 12 */
 step=(x,n)=>Math.ceil(n/shg(x)-1e-9)*shg(x),
 per=x=>ed(x)==='шт'?'':'<small class="per"> за '+(mt(x)?'м':'упаковку')+'</small>',perT=x=>ed(x)==='шт'?'':', цена за 1 '+(mt(x)?'м':'упаковку'),
 rodT=x=>rod(x)?'<small class="rod">Палка '+shg(x)+' м</small>':'';
// цена сайта: готовая, из montazh/retail.json
const price=x=>{if(PRIMER&&x.id==='146b5d5a841186')return 10000;const r=RT[x.id];if(!r||r.off||!r.r)return null;/* rs — розница по Своду правил +10% (Артём 11.12), считает .github/scripts/nacenka.py *//* не ниже закупки: проверяет сервер, сюда приходит готовая rs */return Math.round(r.rs||r.r)};
function pic(x,big){
  if(!hasPh(x))return '<div class="nop">'+ICON+'<span>Фото скоро будет</span></div>';
  return '<img '+(big?'':'loading="lazy" ')+'src="'+esc(x.img)+'" alt="'+esc(x.n)+'" onerror="this.outerHTML=\'<div class=nop><span>Фото скоро будет</span></div>\'">';
}
/* скидка всегда настоящая, её считает nacenka.py. С чем сравнили, покупателю не пишем: «это для меня запись, но не для людей» (Артём 26.12) */
function discount(x,p){
  const r=RT[x.id], base=r?.rs_old;
  if(!r||!Number.isSafeInteger(base)||base<2||p!==r.rs||p>=base)return null;
  if(x.u||r.u)return FT.u(x)&&r.u&&r.rs===Math.floor(base/2)?{base,sd:50,t:'Расчётная цена без скидки'}:null;
  return r.sd>0&&(r.st==='m'||r.st==='r')?{base,sd:r.sd,t:''}:null;
}
const sdTag=d=>'<span class="sdt">−'+d.sd+'%</span>';
function usedComparison(x,p,unit=false){
  const d=discount(x,p);if(!d)return '';
  return '<span class="sdl">'+(d.t?d.t+(unit?' за '+ed(x)+(ed(x)==='шт'?'.':''):'')+' ':'')+'<s class="used-reference">'+rub(d.base)+'</s> '+sdTag(d)+(unit?' <strong>'+rub(p)+'/'+ed(x)+(ed(x)==='шт'?'.':'')+'</strong>':'')+'</span>';
}
function sdMini(x,p){const d=discount(x,p);return d?'<span class="sdm"><s>'+rub(d.base)+'</s> '+sdTag(d)+'</span>':''}
function prHtml(x,cls,big){
  const p=price(x);
  if(p!=null)return '<p class="'+cls+'">'+usedComparison(x,p)+rub(p)+per(x)+'</p>';
  return '<p class="'+cls+' none">Цена по запросу</p>';
}
/* 21.12 поиск по первым буквам: «контроль» находит «Контроллер», «насосы» — «Насос» (Артём 21.12) */
const nrm=s=>String(s??'').toLowerCase().replace(/ё/g,'е');
function hit(h,t){if(h.includes(t))return true;if(t.length<4)return false;const need=Math.max(4,t.length-2);
  return h.split(/[^0-9a-zа-я]+/).some(wd=>{let k=0;while(k<wd.length&&k<t.length&&wd[k]===t[k])k++;return k>=need})}
/* артикул (Артём 26.12: «добавь везде на сайт артикулы»): поле a в patch.json, его готовит .github/scripts/artikuly.py. Ищем и слитно, и с пробелами, точками, дефисами; русские буквы, похожие на латинские, приравниваем */
const KIR=Object.fromEntries([...'авекмнорстхуё'].map((c,i)=>[c,'abekmhopctxye'[i]])),artK=s=>[...String(s??'').toLowerCase()].map(c=>KIR[c]||c).join('').replace(/[^0-9a-zа-я]/g,''),
  artHit=(x,q)=>{if(!x.a)return false;const k=artK(q);return k.length>=3&&/\d/.test(k)&&x.a.split(', ').some(a=>artK(a).includes(k))},
  artLine=(x,c)=>x.a?'<'+(c==='ca'?'div':'span')+' class="art '+c+'">Артикул '+esc(x.a)+'</'+(c==='ca'?'div':'span')+'>':'';
function match(x){
  if(st.g!=='all'&&x.g!==st.g)return false;
  for(const f of st.flags){if(f==='s'&&!spec(x))return false;if(f==='pr'&&price(x)==null)return false;if(f==='u'&&(!x.u||spec(x)))return false;if(f==='p'&&!x.p)return false}
  if(st.q&&!artHit(x,st.q)){const w=nrm(st.q).split(/\s+/).filter(Boolean),h=nrm(x.n+' '+(x.c||'')+' '+(x.u&&!spec(x)?'б/у бу':'')+' '+G[x.g]);if(!w.every(t=>hit(h,t)||artHit(x,t)))return false}
  return true;
}
function card(x,i){
  return '<div class="card store-card"><a class="open" href="'+esc(x.href+tq())+'" data-i="'+i+'"><div class="card-head"><div class="nm">'+esc(x.n)+'</div><div class="meta"><span>'+esc(G[x.g])+'</span>'+(x.c?'<span>· '+esc(x.c)+'</span>':'')+(x.u?'<span class="card-condition">Б/у</span>':'')+'</div>'+artLine(x,'ca')+'</div><div class="ph">'+pic(x)+'</div><div class="body card-value">'+prHtml(x,'pr')+stk(x,'stk')+'</div></a><div class="buy" data-id="'+esc(x.id)+'">'+buyHtml(x)+'</div></div>';
}
/* Адрес страницы товара: то же правило, что slug() в .github/scripts/seo_build.py. Карточка в каталоге — настоящая ссылка, её видят поисковики */
const TRL=Object.fromEntries([...'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'].map((c,i)=>[c,'a b v g d e e zh z i y k l m n o p r s t u f h c ch sh sch  y  e yu ya'.split(' ')[i]]));
const tovar=x=>{const s=[...String(x.n).toLowerCase()].map(c=>c in TRL?TRL[c]:c).join('').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,70).replace(/-+$/,'');return 'tovar/'+(s?s+'-':'')+x.id.slice(0,6)+'.html'};
function render(){
  list=D.items.filter(match);
  const s=st.sort,by=(a,b)=>a.n.localeCompare(b.n,'ru');
  list.sort(s==='ph'?(a,b)=>(!!a.u&&!spec(a))-(!!b.u&&!spec(b))||spec(b)-spec(a)||hasPh(b)-hasPh(a)||(price(b)!=null)-(price(a)!=null)||by(a,b):s==='az'?by:(a,b)=>{const pa=price(a),pb=price(b);if(pa==null)return pb==null?by(a,b):1;if(pb==null)return -1;return s==='lo'?pa-pb:pb-pa});
  if(st.q&&/\d/.test(st.q)){const A=list.filter(x=>artHit(x,st.q));if(A.length)list=[...A,...list.filter(x=>!A.includes(x))]}   // нашли по артикулу: он первым
  const v=list.slice(0,shown);
  $('grid').innerHTML=v.length?v.map(card).join(''):'<div class="empty">Ничего не нашлось. Попробуйте другое слово или снимите фильтры.</div>';
  $('ttl').textContent=st.flags.has('u')&&st.g==='all'?'Б/у оборудование':st.flags.has('p')&&st.g==='all'?'Запчасти для бассейна':st.g==='all'?(st.flags.has('s')?'Распродажа':'Весь каталог'):G[st.g];
  const left=list.length-v.length;$('more').hidden=left<=0;$('more').textContent='Показать ещё';
  ctrls();
}
function ctrls(){
  $('flags').innerHTML=(st.g!=='all'?'<button class="pill grp" data-g="all">'+esc(G[st.g])+'<b aria-label="Снять раздел">×</b></button>':'')+FL.filter(([k])=>k!=='s'||D.items.some(spec)).map(([k,t,c])=>'<button class="pill '+c+'" data-f="'+k+'" aria-pressed="'+st.flags.has(k)+'">'+t+'<span class="cnt">('+D.items.filter(x=>(st.g==='all'||x.g===st.g)&&FT[k](x)).length+')</span></button>').join('');
}
function tiles(){
  const rep={};D.items.forEach(x=>{if(x.img&&(!rep[x.g]||(x.pz&&!rep[x.g].pz)))rep[x.g]=x});Object.entries({"pump":"2244ff4c63a1b2","filter":"146b5d5a841186","treat":"0dab6e92712bd1","chem":"29641a57604c09","water":"2dfdf8f6f89485","light":"40c142fe34f46f","electrical":"ca79fdadf9c0ba","heat":"a1027399e87862","jets":"c36e90ab0bb912","cover":"ae759468d50b1f","access":"67ea0369024c27","plumbing":"0aa3484898b065","spare":"1ae3bc67dff89d"}).forEach(([g,i])=>{const y=D.items.find(z=>z.id===i&&z.img);if(y)rep[g]=y});
  const has={};D.items.forEach(x=>has[x.g]=(has[x.g]||0)+1);const cn=n=>'<span class="cnt">('+n+')</span>',here=location.pathname.split('/').pop()||'./',cur=h=>h===here||(h==='./'&&here==='index.html')?' aria-current="page"':'';
  $('tiles').innerHTML='<a class="tile all" href="./"'+cur('./')+'><span class="ti"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/></svg></span>Весь каталог'+cn(D.items.length)+'</a>'
   +D.groups.filter(g=>has[g.id]).map(g=>'<a class="tile" href="'+(SL[g.id]||'./')+'"'+cur(SL[g.id])+'><span class="ti">'+(rep[g.id]?'<img loading="lazy" src="'+esc(rep[g.id].img)+'" alt="">':'')+'</span>'+(g.id==='spare'?'Запчасти'+cn(D.items.filter(FT.p).length):esc(g.name)+cn(has[g.id]))+'</a>').join('')
   +'<a class="tile sale" href="'+SL.u+'"'+cur(SL.u)+'><span class="ti">Б/у</span>Б/у оборудование'+cn(D.items.filter(FT.u).length)+'</a>';
}
/* Адрес открытого товара (Артём 30.12: «везде franmer-shop.ru… Я просил тебя сделать на все свои ссылки»). Товар поверх корзины и запасное окно тоже ставят в строку адрес своей страницы tovar/…
   HM — адрес страницы под товаром, он же лежит в history.state.hm; закрыли товар или нажали «Назад» — возвращается. Пока адрес чужой, <base> держит пути к картинкам и данным прежними,
   а canonical и заголовок показывают товар: их берёт «Поделиться» самого браузера. ROOT — папка сайта, от адресной строки больше не зависит */
const ROOT=new URL('./',location.href).href,CAN=document.querySelector('link[rel="canonical"]'),CAN0=CAN&&CAN.href,TT0=document.title,tq=()=>TEST&&!COPY?'?test=1':'';
let HM=null;
function based(h,x){HM=h||null;let b=document.getElementById('tbase');if(h){if(!b){b=document.createElement('base');b.id='tbase';document.head.prepend(b)}b.href=h}else if(b)b.remove();
  if(CAN)CAN.href=h&&x?'https://franmer-shop.ru/'+x.href:CAN0;document.title=h&&x?x.n+(x.u?' (б/у)':'')+' | FRANMER':TT0}
function adr(x,s,push){const h=HM||location.href;s={...s};if(x&&x.href)s.hm=h;else delete s.hm;history[push?'pushState':'replaceState'](Object.keys(s).length?s:null,'',s.hm?ROOT+x.href+tq():h);based(s.hm,x)}
addEventListener('popstate',()=>{const s=history.state||{},l=Array.isArray(s.lay)&&s.lay[s.lay.length-1];based(s.hm,s.hm&&byId[l&&l.p||s.win])});
/* «Поделиться» у товара (Артём 26.12): в кнопке полный адрес страницы товара, само нажатие обрабатывает shapka.js */
const shrBtn=x=>'<button type="button" class="shb" data-share="'+esc(ROOT+x.href)+'" data-name="'+esc(x.n+(x.u?' (б/у)':''))+'"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 6.5L12 2.5l4 4M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"/></svg><span>Поделиться</span></button>';
/* Товар открывается своей страницей tovar/… (Артём 26.12: «на каждый товар страница», «это просто всплывает»). Это окно только запасное:
   товар уже продаётся, а страницу ещё не собрали (собирает утренняя проверка), сюда ведёт 404.html */
function open(x){
  const ph=$('dph');ph.classList.remove('z');ph.innerHTML=pic(x,1);
  let cap=x.cap||'';if(x.u&&hasPh(x))cap+=(cap?'. ':'')+'На фото модель, а не сам б/у товар';
  $('dbody').innerHTML='<h2>'+esc(x.n)+'</h2>'+artLine(x,'ca')+'<div class="chips"><span>'+esc(G[x.g])+'</span>'+(x.c?'<span>'+esc(x.c)+'</span>':'')+(x.u?'<span class="u">Б/у</span>':'')+(x.p?'<span>Запчасть</span>':'')+'</div>'+(x.u?'<a class="bu-p" href="'+esc(ROOT)+'bu-tovary.html" data-bu><b>Это товар б/у</b><span>Он уже был в употреблении, на нём есть следы износа. До покупки попросите у менеджера свежие фото.</span><em>Что важно знать и телефон</em></a>':'')+'<div class="detail-value">'+prHtml(x,'dpr',1)+stk(x,'stk dstk')+'</div>'+(cap&&hasPh(x)?'<p class="cap">'+esc(cap)+'</p>':'')+'<div class="buy" data-id="'+esc(x.id)+'" style="padding:12px 0 0">'+buyHtml(x)+'</div>';
  $('dpos').innerHTML=shrBtn(x);const d=$('dlg');if(!d.open)d.showModal();fitD();ecm('detail',[{x,n:1}]);
  adr(x,{...history.state,win:x.id});
}
/* 12.12: карточка товара целиком в экране — фото занимает место, которое осталось от текста (Артём 11.12) */
function fitD(){const d=$('dlg');if(!d.open)return;d.style.setProperty('--dr',(d.querySelector('.dtop').offsetHeight+$('dbody').offsetHeight)+'px')}
window.addEventListener('resize',fitD);
/* #t=код — прежние ссылки: ведём на страницу товара. #p=адрес — страницы нет (404.html): показываем окно или говорим, что товар закончился */
function goHash(){if(!D)return;const m=/^#t=([0-9a-f]{6,40})$/.exec(location.hash);if(m){const x=D.items.find(x=>x.id===m[1]);if(x)location.replace(ROOT+x.href+tq());return}
  const p=/^#p=([a-z0-9-]+)$/.exec(location.hash);if(!p)return;const k=D.items.filter(x=>x.id.slice(0,6)===p[1].slice(-6)),x=k.find(x=>x.href==='tovar/'+p[1]+'.html');
  if(!x&&k.length===1)return location.replace(ROOT+k[0].href+tq());   // товар переименовали: у него новый адрес
  history.replaceState(history.state,'',location.pathname+location.search);if(x)return open(x);
  if(!$('pgone'))$('grid').insertAdjacentHTML('beforebegin','<p class="empty" id="pgone">Этот товар закончился. Посмотрите, что есть на складе сейчас.</p>');$('catalog').scrollIntoView({block:'start',behavior:'auto'})}
window.addEventListener('hashchange',goHash);
/* Карточка — обычная ссылка на страницу товара. Перед уходом запоминаем место в этом шаге истории: «Назад» вернёт к той же карточке, даже если браузер загрузит каталог заново */
const spotSave=id=>{const c=$('grid').querySelector('.buy[data-id="'+id+'"]');history.replaceState({...history.state,spot:{id,y:Math.round(scrollY),top:c?Math.round(c.closest('.card').getBoundingClientRect().top):null,n:shown,s:st.sort,f:[...st.flags],g:st.g,q:st.q}},'')};
$('grid').onclick=e=>{if(cartClick(e))return;const c=e.target.closest('.open');if(c&&!(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))spotSave(list[+c.dataset.i].id)};
const spotTake=()=>{const s=history.state&&history.state.spot;if(!s)return null;const h={...history.state};delete h.spot;history.replaceState(Object.keys(h).length?h:null,'');return s};
let spot=null;{const s=spotTake(),n=performance.getEntriesByType('navigation')[0];if(s&&n&&n.type==='back_forward')spot=s}
function spotPut(){if(!spot||spot.g!==st.g){spot=null;return}shown=Math.max(PAGE,+spot.n||0);st.sort=spot.s;$('sort').value=spot.s;st.flags.clear();(spot.f||[]).forEach(f=>st.flags.add(f));st.q=spot.q||'';$('q').value=st.q;$('qx').hidden=!st.q}
function spotGo(){if(!spot)return;const s=spot;let stop=0;for(const t of['touchstart','wheel','keydown','pointerdown'])addEventListener(t,()=>stop=1,{passive:true,once:true});
  const to=()=>{if(stop)return;const c=s.top!=null&&$('grid').querySelector('.buy[data-id="'+s.id+'"]'),y=c?scrollY+c.closest('.card').getBoundingClientRect().top-s.top:s.y;if(Math.abs(scrollY-y)>2)scrollTo({top:y,behavior:'instant'})};
  to();[100,300,700,1300,2200].forEach(t=>setTimeout(to,t))}
/* вернулись на сохранённую браузером страницу: место на месте, а корзину могли изменить на странице товара */
const cartRead=()=>{let c={};try{c=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return}if(JSON.stringify(c)!==JSON.stringify(Object.fromEntries(Object.entries(C).filter(e=>e[1]>0)))){C=c;if(D)syncCart()}};
addEventListener('pageshow',e=>{if(e.persisted){spotTake();cartRead()}});addEventListener('storage',e=>{if(e.key===KEY)cartRead()});
$('flags').onclick=e=>{const g=e.target.closest('[data-g]');if(g){location.href='./#catalog';return}const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;if(st.flags.has(f))st.flags.delete(f);else{['u','s','p'].forEach(k=>st.flags.delete(k));st.flags.add(f)}shown=PAGE;render()};
let t;$('q').oninput=e=>{clearTimeout(t);$('qx').hidden=!e.target.value;t=setTimeout(()=>{st.q=e.target.value.trim();shown=PAGE;render();window.sugDraw&&sugDraw()},150)};
$('qx').onclick=e=>{e.preventDefault();$('q').value='';$('qx').hidden=true;st.q='';render();$('q').focus();window.sugDraw&&sugDraw()};
$('sort').onchange=e=>{st.sort=e.target.value;shown=PAGE;render()};
/* 21.12 живой список под поиском: от 3 букв сразу показывает совпадения, тап открывает товар (Артём 21.12) */
{const SN=6,box=document.createElement('div');box.id='sug';box.hidden=true;box.setAttribute('role','listbox');document.body.append(box);
 document.head.insertAdjacentHTML('beforeend','<style>#sug{position:fixed;z-index:30;background:#fff;border-radius:16px;box-shadow:0 2px 14px rgba(17,41,146,.09);overflow:auto;overscroll-behavior:contain;padding:6px}#sug button{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;text-align:left;padding:8px;border-radius:12px;font:inherit;color:var(--ink,#1c1c1c);min-height:56px}#sug button:active,#sug button:hover{background:var(--soft,#eef2ff)}#sug .si{flex:none;width:44px;height:44px;border-radius:10px;overflow:hidden;background:#f3f5fa;display:grid;place-items:center}#sug .si img{width:100%;height:100%;object-fit:contain}#sug .si .nop{font-size:0}#sug .si svg{width:22px;height:22px;color:#9aa6c0}#sug .st{flex:1;min-width:0}#sug .sn{display:block;font-size:15px;font-weight:500;line-height:1.3}#sug .sp{display:block;margin-top:2px;font-size:15px;font-weight:800;line-height:1.3}#sug .sp.none{font-weight:500;color:var(--mut,#6b6b6b)}#sug .sall{justify-content:center;min-height:46px;font-weight:700;color:var(--acc,#334cdb)}#sug .s0{padding:14px 10px;color:var(--mut,#6b6b6b);font-size:15px}</style>');
 const qi=$('q');let on=false;
 function place(){if(box.hidden)return;const r=qi.closest('.search').getBoundingClientRect(),vh=(window.visualViewport?visualViewport.height:innerHeight);
   box.style.left=Math.max(8,r.left)+'px';box.style.width=Math.min(r.width,innerWidth-16)+'px';box.style.top=(r.bottom+6)+'px';box.style.maxHeight=Math.max(120,vh-r.bottom-14)+'px'}
 function hide(){box.hidden=true;on=false}
 window.sugDraw=function(){const q=qi.value.trim();if(document.activeElement!==qi||q.replace(/\s/g,'').length<3){hide();return}
   const v=list.slice(0,SN);
   box.innerHTML=v.length?v.map((x,i)=>{const p=price(x);return '<button type="button" role="option" data-si="'+i+'"><span class="si">'+pic(x)+'</span><span class="st"><span class="sn">'+esc(x.n)+'</span>'+artLine(x,'sa')+'<span class="sp'+(p==null?' none':'')+'">'+(p==null?'Цена по запросу':rub(p)+per(x)+sdMini(x,p))+'</span></span></button>'}).join('')+(list.length>SN?'<button type="button" class="sall" data-sall>Показать все '+list.length+' →</button>':''):'<div class="s0">Ничего не нашлось. Попробуйте другое слово.</div>';
   box.hidden=false;on=true;place()};
 let down=false;box.addEventListener('pointerdown',()=>{down=true;setTimeout(()=>down=false,1500)});
 box.addEventListener('click',e=>{const b=e.target.closest('[data-si]');if(b){const i=+b.dataset.si;hide();down=false;spotSave(list[i].id);location.href=ROOT+list[i].href+tq();return}
   if(e.target.closest('[data-sall]')){hide();down=false;const c=$('catalog');if(c)c.scrollIntoView({block:'start',behavior:'auto'})}});
 qi.addEventListener('focus',()=>sugDraw());
 qi.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==qi&&!down)hide()},150));
 qi.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Enter')hide()});
 addEventListener('resize',place);addEventListener('scroll',place,{passive:true});if(window.visualViewport){visualViewport.addEventListener('resize',place);visualViewport.addEventListener('scroll',place)}}
$('more').onclick=()=>{shown+=PAGE;render()};
$('close').onclick=()=>$('dlg').close();
$('dlg').addEventListener('close',()=>{const s=history.state;if(s&&s.win){const n={...s};delete n.win;adr(null,n)}});
$('dbody').onclick=e=>{cartClick(e)};
/* 21.12: стрелок нет — у товара одно фото, окно не листает соседние товары (Артём 21.12) */
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('dph').onclick=()=>{if($('dph').querySelector('img'))$('dph').classList.toggle('z')};
new IntersectionObserver(([e])=>$('bar').classList.toggle('on',!e.isIntersecting),{rootMargin:'-1px 0px 0px 0px'}).observe($('cats'));
// ---- cart
const GAS='https://script.google.com/macros/s/AKfycbwkwFJGMzx2fakoDG8mlBKtMT6h0z2dU0w5IsoudFFoMh-F-V0a2IB55ne48pYEebbtZQ/exec',COPY=/(^|\.)githack\.com$/.test(location.hostname)/* копия для проверки: заказы только с пометкой ТЕСТ */,TEST=COPY||/[?&]test=1(&|$)/.test(location.search),KEY='franmer-cart';
let C={};try{C=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){C={}}
const byId={};
function save(){try{localStorage.setItem(KEY,JSON.stringify(Object.fromEntries(Object.entries(C).filter(e=>e[1]>0))))}catch(e){}}
const stk=(x,cls)=>{
  if(!Number.isFinite(x.q))return '<p class="'+cls+'" style="color:var(--muted)">Наличие уточняется</p>';
  if(x.q<=0)return '<p class="'+cls+'" style="color:var(--red)">Закончился</p>';
  return '<p class="'+cls+'">В наличии: '+x.q+' '+ed(x)+rodT(x)+'</p>';
};
function buyHtml(x){const n=C[x.id]||0;if(!n&&x.q<=0)return '';return n?'<div class="qty"><button data-dec="'+esc(x.id)+'" aria-label="Меньше">−</button><span>В корзине: '+n+(ed(x)==='шт'?'':' '+ed(x))+'</span><button data-inc="'+esc(x.id)+'" aria-label="Больше">+</button></div>':'<button class="add" data-add="'+esc(x.id)+'">В корзину</button>'}
/* 21.12 отметки для Метрики (электронная торговля): смотрел товар, положил в корзину, заказал — для вечерней сводки Артёму; имени и телефона здесь нет */
function ecm(k,L,f){try{window.dataLayer=window.dataLayer||[];const o={products:L.map(({x,n})=>{const p=price(x),r={id:x.id,name:x.n,category:G[x.g]||'',quantity:n||1};if(p!=null)r.price=p;return r})};if(f)o.actionField=f;window.dataLayer.push({ecommerce:{currencyCode:'RUB',[k]:o}})}catch(e){}}
function setQ(id,n){if(!byId[id])return;const was=C[id]||0;if(n>0)C[id]=Math.min(step(byId[id],n),mt(byId[id])?whole(byId[id],999):Infinity,Number.isFinite(byId[id].q)?byId[id].q:99);else delete C[id];if(!C[id])delete C[id];const d=(C[id]||0)-was;if(d>0)ecm('add',[{x:byId[id],n:d}]);save();syncCart()}
/* минус на одной штуке в корзине: товар стоит с нулём ZERO мс и сам пропадает, плюс возвращает его (Артём 23.12). Ноль не считается ни в сумме, ни в заказе, ни в оплате */
const ZERO=4000,ZT={};
function zeroQ(id){C[id]=0;save();syncCart();clearTimeout(ZT[id]);ZT[id]=setTimeout(()=>{if(C[id]!==0)return;delete C[id];if(!$('cbody').querySelector('.rbox'))syncCart()},ZERO)}
function cartClick(e){const b=e.target.closest('[data-add],[data-inc],[data-dec],[data-rm]');if(!b)return false;
  const id=b.dataset.add||b.dataset.inc||b.dataset.dec||b.dataset.rm,d=byId[id]?shg(byId[id]):1;
  if(b.dataset.add||b.dataset.inc)setQ(id,(C[id]||0)+d);else if(b.dataset.dec){if(C[id]===d&&b.closest('.cl'))zeroQ(id);else setQ(id,(C[id]||0)-d)}else setQ(id,0);return true}
function lines(z){return Object.keys(C).filter(id=>byId[id]&&(z||C[id]>0)).map(id=>({x:byId[id],n:C[id]}))}
function totals(){let s=0,ask=0,q=0;lines().forEach(({x,n})=>{q+=mt(x)?1:n;const p=price(x);if(p==null)ask++;else s+=p*n});return{s,ask,q}}
function syncCart(){
  document.querySelectorAll('.buy[data-id]').forEach(el=>{const x=byId[el.dataset.id];if(x)el.innerHTML=buyHtml(x)});
  const t=totals();$('cartn').hidden=!t.q;$('cartn').textContent=t.q;
  $('cartbar').hidden=!t.q;document.body.classList.toggle('hc',!!t.q);
  /* метры на значке не складываем: такая строка — один товар. Список таких товаров нужен шапке и страницам товаров, у них каталога нет */
  const M=lines().filter(l=>mt(l.x)).map(l=>l.x.id);try{if(M.length)localStorage.setItem('franmer-m',JSON.stringify(M));else localStorage.removeItem('franmer-m')}catch(e){}
  $('cartbt').textContent='Корзина · '+t.q+' '+(M.length?(t.q%10===1&&t.q%100!==11?'товар':t.q%10>1&&t.q%10<5&&(t.q%100<12||t.q%100>14)?'товара':'товаров'):'шт')+(t.s?' · '+rub(t.s):'');
  if($('cdlg').open)drawCart();
}
/* «Поделиться» вместо «Скопировать заказ» (Артём 23.12, 19:20Z): системное окно телефона, в тексте только товары, количество и сумма */
function shareText(){const t=totals();
  return 'Заказ на сайте franmer-shop.ru\n\n'+lines().map(({x,n},i)=>{const p=price(x);return (i+1)+'. '+x.n+(x.u?' (б/у)':'')+(x.a?', арт. '+x.a:'')+', '+n+' '+ed(x)+', '+(p==null?'цена по запросу':rub(p*n))}).join('\n')
   +'\n\nИтого: '+rub(t.s)+(t.ask?' и '+t.ask+' поз. с ценой по запросу':'')}
const canShare=typeof navigator.share==='function';
/* метры вписывают в поле: нажимать «+» пятьдесят раз никто не будет. Пока человек пишет, поле не перерисовываем */
const qField=(x,n)=>mt(x)?'<label class="qm"><input type="text" inputmode="numeric" maxlength="3" autocomplete="off" data-qm="'+esc(x.id)+'" value="'+n+'" aria-label="Сколько метров"><i>м</i></label>':'<span>'+n+' '+ed(x)+'</span>';
function qmSet(i){const id=i.dataset.qm,x=byId[id],n=+i.value.replace(/\D/g,'');if(!x)return;if(!n)i.value=C[id]||shg(x);else if(n!==C[id]){setQ(id,n);if(!$('cdlg').open)syncCart()}}
$('cbody').addEventListener('change',e=>{if(e.target.dataset.qm&&!PAY.busy)qmSet(e.target)});
$('cbody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.qm){e.preventDefault();e.target.blur()}});
$('cbody').addEventListener('focusin',e=>{if(e.target.dataset.qm)e.target.select()});
$('cbody').addEventListener('input',e=>{if(e.target.dataset.qm){const v=e.target.value.replace(/\D/g,'');if(v!==e.target.value)e.target.value=v}});
/* оплаченный заказ виден в корзине 30 дней: номер и вход на его экран */
function zakLine(){const z=zakLS().find(x=>x.st==='paid'&&/^[\w-]{16,64}$/.test(x.t)&&(!x.at||Date.parse(x.at)>Date.now()-30*864e5));if(!z)return;const a=document.createElement('a');a.className='ozak';a.href=ROOT+'zakaz.html';/* код не в ссылке: страницу записывает Вебвизор, а zakaz.html сам знает последний заказ */a.innerHTML='<b></b><span>Открыть</span>';a.firstChild.textContent='Ваш заказ № '+z.no+' оплачен';$('cbody').prepend(a)}
function drawCart(){
  const L=lines(),t=totals(),fi=document.activeElement,fm=fi&&fi.dataset&&fi.dataset.qm&&$('cbody').contains(fi)?[fi.dataset.qm,fi.value,fi.selectionStart]:null;
  $('of').hidden=!L.length;$('cshare').hidden=!canShare||!L.length;
  payDraw(t);
  const V=lines(1);if(!V.length){$('cbody').innerHTML='<p class="cempty">Корзина пуста. Добавьте товары кнопкой «В корзину».</p>';zakLine();return}
  $('cbody').innerHTML='<ul class="cl">'+V.map(({x,n})=>{const p=price(x);return '<li'+(n?'':' class="z"')+'><div class="cim" data-lp="'+esc(x.id)+'">'+(x.img?'<img src="'+esc(x.img)+'" alt="">':'')+'</div><div class="cn" data-lp="'+esc(x.id)+'" role="button" tabindex="0">'+(x.u?'<b class="bu-l">Б/у</b> ':'')+esc(x.n)+artLine(x,'cn-a')+(usedComparison(x,p,true)||(ed(x)==='шт'||p==null?'':'<span class="sdl"><strong>'+rub(p)+'/'+ed(x)+'</strong></span>'))+rodT(x)+'</div><div class="cr"><div class="qty"><button data-dec="'+esc(x.id)+'" aria-label="Меньше"'+(n?'':' disabled')+'>−</button>'+qField(x,n)+'<button data-inc="'+esc(x.id)+'" aria-label="Больше">+</button></div>'+stkSum(x,n,p==null?'Цена по запросу':rub(p*n))+'<button class="rm" data-rm="'+esc(x.id)+'">Убрать</button></div></li>'}).join('')+'</ul>'
   +'<div class="ctot"><span>Итого</span><span>'+rub(t.s)+'</span></div>'+(t.ask?'<p class="cask">Плюс '+t.ask+' поз. с ценой по запросу: её назовёт менеджер.</p>':'');
  zakLine();
  if(fm){const i=$('cbody').querySelector('[data-qm="'+fm[0]+'"]');if(i){i.value=fm[1];i.focus({preventScroll:true});try{i.setSelectionRange(fm[2],fm[2])}catch(e){}}}
}
/* ОСТАТКИ (Артём 24.12, 15:30 и 15:32Z). Главное: не продать того, чего нет. При входе остатки загружаются со списком товаров; в корзине проверяются незаметно, она никого не ждёт;
   на «Оплатить» проверка обязательна: /stock?ids=… спрашивает 1С в этот момент (свободный остаток Основного склада, юрлица сложены), одним запросом на всю корзину.
   STK.q — ответы 1С по товарам корзины; msg — что показано над кнопкой: go проверяем, short не хватает, ok всё есть, fix корзину исправили, fail 1С не ответила, unk товар проверить не удалось */
const STK={q:{},msg:null,sig:'',seq:0},stkSig=()=>JSON.stringify(lines().map(l=>[l.x.id,l.n]));
const stkAsk=(ids,ms)=>{const P=[];for(let i=0;i<ids.length;i+=40)P.push(ids.slice(i,i+40));const c=new AbortController(),tm=setTimeout(()=>c.abort(),ms);
  return Promise.all(P.map(p=>window.__FRF('/stock?ids='+p.join(','),{cache:'no-store',signal:c.signal}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}))).finally(()=>clearTimeout(tm)).then(A=>{const q={};A.forEach(j=>{if(!j||typeof j.q!=='object'||!j.q)throw Error('q');Object.assign(q,j.q)});return q})};
/* товара нет ни одной штуки — его нет и на сайте; в корзине строка остаётся с пометкой, пока покупатель сам не решит */
function stkTake(q,cart){let gone=0;Object.entries(q).forEach(([id,v])=>{if(typeof v!=='number')return;const x=byId[id];if(!x)return;v=whole(x,v);x.q=v;if(cart)STK.q[id]=v});
  if(D){const n=D.items.length;D.items=D.items.filter(x=>!(typeof x.q==='number'&&x.q<=0));gone=n-D.items.length;if(gone){render();liveNums()}}}
const stkLeft=(q,x)=>x&&ed(x)!=='шт'?'осталось '+q+' '+ed(x):(q%10===1&&q%100!==11?'осталась ':q%10>=2&&q%10<=4&&(q%100<12||q%100>14)?'остались ':'осталось ')+q,
  stkShort=()=>lines().filter(l=>typeof STK.q[l.x.id]==='number'&&STK.q[l.x.id]<l.n).map(l=>({x:l.x,n:l.n,q:Math.max(0,STK.q[l.x.id])}));
function stkSum(x,n,t){const q=STK.q[x.id];return typeof q!=='number'||q>=n||!n?'<span class="sum">'+t+'</span>':q<=0?'<span class="sum so">Закончился</span>':'<span class="sum so2">'+t+'<small>'+stkLeft(q,x)+' из '+n+'</small></span>'}
function stkQuiet(){const ids=lines().map(l=>l.x.id);if(!ids.length||PAY.busy)return;const my=++STK.seq;
  stkAsk(ids,12000).then(q=>{if(my!==STK.seq||PAY.busy)return;const was=JSON.stringify(stkShort().map(s=>[s.x.id,s.q]));stkTake(q,1);if($('cdlg').open&&!$('of').hidden&&!$('cbody').querySelector('.rbox')&&was!==JSON.stringify(stkShort().map(s=>[s.x.id,s.q])))drawCart()}).catch(()=>{})}
function stkBox(){let e=$('ostk');if(!e){e=document.createElement('div');e.id='ostk';e.className='ostk';$('opay').before(e)}return e}
function stkDraw(){const e=stkBox(),S=stkShort();let m=STK.msg;if(m==='short'&&!S.length||m&&m!=='short'&&m!=='go'&&m!=='fail'&&STK.sig!==stkSig())m=STK.msg=null;
  e.hidden=!m;e.className='ostk '+(m||'');if(!m)return false;e.setAttribute('role',m==='short'||m==='fail'||m==='unk'?'alert':'status');
  const T={go:['Проверяем остатки на складе','Это займёт пару секунд.'],ok:['Всё есть на складе','Проверили только что.'],fix:['Корзину исправили','Проверьте сумму и нажмите «Оплатить» ещё раз.'],
   fail:['Не получилось проверить остатки','Склад сейчас не ответил, поэтому оплату не открываем. Нажмите «Оплатить» ещё раз.'],
   unk:['Наличие пока не проверить','Склад не показал остаток: '+(STK.unk||'')+'. Уберите этот товар из корзины или попробуйте позже.'],
   short:[S.every(s=>!s.q)?(S.length>1?'Эти товары закончились':'Этот товар закончился'):'На складе столько нет','']}[m];
  e.innerHTML='<b class="sh">'+(m==='go'?'<span class="spin"></span>':'')+T[0]+'</b>'+(T[1]?'<p>'+esc(T[1])+'</p>':'')+(m==='short'?'<ul>'+S.map(s=>'<li><span>'+esc(s.x.n)+(s.x.u?' (б/у)':'')+'</span><b>'+(s.q?stkLeft(s.q,s.x)+' из '+s.n:'закончился')+'</b></li>').join('')+'</ul><button type="button" class="sfix">'+(S.length===lines().length&&S.every(s=>!s.q)?'Убрать из корзины':'Исправить корзину')+'</button>':'');
  const b=e.querySelector('.sfix');if(b)b.onclick=()=>{S.forEach(s=>setQ(s.x.id,s.q));STK.msg='fix';STK.sig=stkSig();drawCart()};
  return m==='short'}
const stkSay=m=>{STK.msg=m;STK.sig=stkSig();payDraw(totals());if(m!=='go')try{$('ostk').scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}};
function check(){const err=!$('oname').value.trim()?'Укажите имя.':((v=>v.replace(/\D/g,'').length<(v.startsWith('+7')?11:10))($('ophone').value.trim())?'Укажите телефон, чтобы мы могли перезвонить.':PAY.on&&!askW()&&!FOK.omail($('omail').value.trim())?'Укажите электронную почту, на неё придёт чек об оплате.':'');if(/почту/.test(err)){need('omail');$('omail').scrollIntoView({block:'center',behavior:'smooth'})}$('oerr').hidden=!err;$('oerr').textContent=err;return !err}
/* 22.12 заказ принимает сервер FRANMER в России (имя, телефон, почта и комментарий остаются на нём). Не ответил за 18 секунд — заказ уходит как раньше, через Google, с пометкой srv: по ней Артёму приходит письмо о сбое. Вернуть прежнюю отправку: OWN=false */
const OWN=true,ajax=(f,ms,ctl)=>{const c=new AbortController(),tm=setTimeout(()=>c.abort(),ms),ab=()=>c.abort();ctl.signal.addEventListener('abort',ab);return f(c.signal).then(r=>r.json().catch(()=>({}))).finally(()=>{clearTimeout(tm);ctl.signal.removeEventListener('abort',ab)})},
  post=(b,sg)=>({method:'POST',signal:sg,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)});
let RID='',RK='';
function sendOrder(o,ctl){
  const google=b=>ajax(sg=>fetch(GAS,post(b,sg)),25000,ctl);
  if(!OWN)return google(o);
  const k=JSON.stringify(o);if(k!==RK){RK=k;RID=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')} /* повторное нажатие с тем же заказом второго не заведёт */
  const rid=RID;
  return ajax(sg=>window.__FRF('/stock?shz=new',post(Object.assign({rid},o),sg)),18000,ctl).catch(()=>({})).then(j=>{
    if(j.success!==true)return google(Object.assign({rid,srv:j.why||'net'},o));
    if(!j.mail)google({kind:'zk',id:rid,test:o.test,com:o.comment?1:0,items:o.items}).catch(()=>{}); /* сервер заказ сохранил, но сам до Google не достучался: письмо без имени и телефона отправляет сайт */
    return j}).then(j=>{if(j&&(j.success===true||j.success==='true'))RK='';return j});
}
let sending=false;
$('of').addEventListener('submit',e=>{e.preventDefault();if($('oobtn').hidden||sending)return;const m0=missing();if(m0)return point(m0);if(askW()){const se=shipErr();if(se)return payErr(se)}if(!check())return;const an=askNote(),ng=(askW()||{}).w==='nogo';
  const go=$('of').querySelector('.go'),t=totals();
  sending=true;go.disabled=true;go.innerHTML='<span class="spin"></span>Отправляю…';$('odone').hidden=true;
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),45000);
  const fail=why=>{const d=$('odone');d.hidden=false;d.className='rbox no';d.setAttribute('role','alert');d.innerHTML='<svg class="ic" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="48" fill="#e3262f"/><path d="M33 33l30 30M63 33L33 63" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></svg><h3>Заказ не отправлен</h3><p></p><p>Товары остались в корзине. Нажмите «Отправить заказ» ещё раз.</p>';d.querySelector('p').textContent=why;try{d.scrollIntoView({block:'start',behavior:'smooth'})}catch(err){}};
  let req;
  try{req=sendOrder({test:TEST,dost:SHIP.on?dostInfo():undefined,name:$('oname').value.trim(),phone:$('ophone').value.trim(),email:$('omail').value.trim(),comment:an?(an+($('ocom').value.trim()?'\nПишет покупатель: '+$('ocom').value.trim():'')).slice(0,1000):$('ocom').value.trim(),
      items:lines().map(({x,n})=>({id:x.id,n:x.n+(x.u?' (б/у)':'')+(x.a?', арт. '+x.a:'')+perT(x),q:n,p:price(x),img:x.img||'',a:''/* артикул уже в названии: так он точно виден Тае в письме */}))},ctl)}catch(err){req=Promise.reject(err)}
  req.then(j=>{
    if(j&&(j.success===true||j.success==='true')){const ph=$('ophone').value.trim();if(!TEST)ecm('purchase',lines(),{id:'z'+Date.now()});C={};save();syncCart();
      const d=document.createElement('div');d.className='rbox ok';d.setAttribute('role','status');d.innerHTML='<svg class="ic" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="48" fill="#2f8a3e"/><path d="M27 50l14 14 28-31" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><h3>Заказ отправлен</h3><p>'+(ng?'Проверим, сможем ли доставить, и сообщим цену по номеру <b></b>. Платить сейчас не нужно.':an?'Посчитаем доставку и сообщим вам по номеру <b></b>. Платить сейчас не нужно.':'Менеджер перезвонит по номеру <b></b> и подтвердит наличие и цену.')+'</p><button type="button" class="rb">Готово</button>';d.querySelector('b').textContent=ph;d.querySelector('.rb').onclick=()=>$('cdlg').close();$('cbody').replaceChildren(d);$('cdlg').querySelector('.dbody').scrollTop=0;$('cdlg').scrollTop=0}
    else fail(j&&j.message?'Сервис отправки ответил: '+j.message:'Сервис отправки ответил ошибкой.');
  }).catch(e=>fail(e&&e.name==='AbortError'?'Сервис отправки не ответил.':'Нет связи с сервисом отправки.')).finally(()=>{clearTimeout(tm);sending=false;go.disabled=false;go.textContent='Отправить заказ'});
});
$('cbody').onclick=e=>{if(!PAY.busy)cartClick(e)};
const cartShow=()=>{drawCart();$('odone').hidden=true;$('odone').className='done';$('oerr').hidden=true;if(!$('cdlg').open)$('cdlg').showModal();stkQuiet()};
/* слои поверх корзины: карточка товара, каталог, другой товар (Артём 24.12, 10:39Z, образец Яндекс Еда). Каждый слой — шаг в истории браузера:
   «Назад» на экране, жест айфона и смахивание вниз возвращают ровно на один шаг. Корзина под слоем открыта, поэтому имя, адрес и машина на месте.
   history.state.lay: нет — корзина закрыта, [] — корзина, [{p:товар} или {g:раздел,q:поиск,n:сколько показать}, …] — слои */
const lay=()=>{const L=history.state&&history.state.lay;return Array.isArray(L)?L:null},layPut=(L,push)=>{const t=L[L.length-1],s={...history.state,lay:L};delete s.win;adr(t&&t.p&&byId[t.p],s,push)};
const openCart=from=>{if(!D)return;cartShow();if(!lay())layPut([],from!==1)};
{document.body.insertAdjacentHTML('beforeend','<dialog id="ldlg" aria-label="Товары"><div class="dtop" tabindex="-1" autofocus><button type="button" class="lb" id="lback"><i aria-hidden="true">‹</i>Назад</button><button type="button" class="lb lc" id="lcart">Корзина<b id="lcn"></b></button></div><div class="lbody" id="lbody"></div></dialog>');
 const W=$('ldlg'),B=$('lbody'),PER=24,POS=[];let going=0,INF=null,infQ=null,leave=0;
 const top_=()=>{const L=lay();return L&&L.length?L[L.length-1]:null},
  /* назад на n шагов; пока браузер не ответил, второе нажатие не считаем, иначе перескочим */
  back=n=>{if(Date.now()<going)return;going=Date.now()+700;history.go(-n)},
  toCart=()=>{const L=lay();if(L&&L.length)back(L.length)},
  go=s=>{const L=lay();if(!L)layPut([],1);const M=lay();POS[M.length]=M.length?W.scrollTop:0;layPut([...M,s],1);draw(0)},
  sec=()=>D.groups.filter(g=>D.items.some(x=>x.g===g.id)),
  tile=x=>'<div class="lt"><button type="button" data-lp="'+esc(x.id)+'"><span class="li">'+pic(x)+'</span><span class="ln">'+esc(x.n)+(x.u?' <b class="lu">б/у</b>':'')+'</span>'+artLine(x,'la')+'<b class="lpr">'+sdMini(x,price(x))+rub(price(x))+per(x)+'</b></button><div class="buy" data-id="'+esc(x.id)+'">'+buyHtml(x)+'</div></div>',
  same=x=>D.items.filter(y=>y.g===x.g&&y.id!==x.id&&!!y.p===!!x.p&&hasPh(y)).slice(0,8);
 /* описание с размерами — из базы знаний чата, там, где оно есть; веса у товаров в 1С нет */
 const info=x=>{const e=$('linf');if(!e)return;const t=INF&&INF[x.id]&&INF[x.id].t;e.hidden=!t;if(t)e.lastChild.textContent=t;
  if(!INF&&!infQ)infQ=fetch('agent/franmer-shop/tovary.json').then(r=>r.ok?r.json():{}).catch(()=>({})).then(j=>{INF=j||{};infQ=null;const s=top_();if(s&&s.p&&byId[s.p])info(byId[s.p])})};
 function prod(x){let cap=x.cap||'';if(x.u&&hasPh(x))cap+=(cap?'. ':'')+'На фото модель, а не сам б/у товар';const S=same(x),r=[['Артикул',x.a||''],['Страна',x.c||''],['Состояние',x.u?'Б/у':'Новый']].filter(v=>v[1]);
  B.innerHTML='<div class="lph">'+pic(x,1)+shrBtn(x)+'</div>'+(cap&&hasPh(x)?'<p class="lcap">'+esc(cap)+'</p>':'')+'<h2>'+esc(x.n)+'</h2>'+(x.u?'<a class="bu-p" href="'+esc(ROOT)+'bu-tovary.html" data-bu><b>Это товар б/у</b><span>Он уже был в употреблении, на нём есть следы износа. До покупки попросите у менеджера свежие фото.</span><em>Что важно знать и телефон</em></a>':'')+'<div class="lpay"><div>'+prHtml(x,'lpr')+stk(x,'stk')+'</div><div class="buy" data-id="'+esc(x.id)+'">'+buyHtml(x)+'</div></div><div class="linf" id="linf" hidden><h3>О товаре</h3><p></p></div><dl class="lch">'+r.map(v=>'<div><dt>'+v[0]+'</dt><dd>'+esc(v[1])+'</dd></div>').join('')+'</dl>'
   +(S.length?'<h3>Ещё в разделе «'+esc(G[x.g])+'»</h3><div class="lrow">'+S.map(tile).join('')+'</div>':'')+'<div class="lgo"><button type="button" data-lg="'+esc(x.g)+'">Весь раздел</button><button type="button" data-lg="all">Весь каталог</button></div>';info(x);ecm('detail',[{x,n:1}])}
 const found=s=>{const w=nrm(s.q||'').split(/\s+/).filter(Boolean);return D.items.filter(x=>(s.g==='all'||x.g===s.g)&&(!w.length||artHit(x,s.q)||(h=>w.every(t=>hit(h,t)||artHit(x,t)))(nrm(x.n+' '+(x.c||'')+' '+(x.u?'б/у бу':'')+' '+G[x.g])))).sort((a,b)=>hasPh(b)-hasPh(a)||(!!a.p)-(!!b.p)||a.n.localeCompare(b.n,'ru'))};
 function goods(s){const F=found(s),n=s.n||PER;$('lgr').innerHTML=F.length?F.slice(0,n).map(tile).join(''):'<p class="lno">Ничего не нашлось. Попробуйте другое слово.</p>';$('lmore').hidden=F.length<=n}
 function cat(s){B.innerHTML='<div class="lsec">'+[{id:'all',name:'Весь каталог'},...sec()].map(g=>'<button type="button" data-lg="'+esc(g.id)+'" aria-pressed="'+(g.id===s.g)+'">'+esc(g.name)+'</button>').join('')+'</div><input type="search" id="lq" placeholder="Название или артикул" aria-label="Найти товар" autocomplete="off" enterkeyhint="search"><div class="lgr" id="lgr"></div><button type="button" class="lmore" id="lmore">Показать ещё</button>';
  $('lq').value=s.q||'';goods(s);const o=B.querySelector('.lsec [aria-pressed=true]');if(o)o.parentNode.scrollLeft=o.offsetLeft-14;
  let t;$('lq').oninput=e=>{clearTimeout(t);t=setTimeout(()=>{const L=lay(),c=top_();if(!c||!c.g||!$('lq'))return;const v={g:c.g,q:$('lq').value.trim()};layPut([...L.slice(0,-1),v]);goods(v)},150)};
  $('lq').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
  $('lmore').onclick=()=>{const L=lay(),c=top_(),v={...c,n:(c.n||PER)+PER};layPut([...L.slice(0,-1),v]);goods(v)}}
 function draw(y){const s=top_();W.style.transform='';if(!s||s.p&&!byId[s.p]){if(W.open)W.close();return}
  if(!W.open){const a=document.activeElement;if(a&&a.blur)a.blur()/* иначе при возврате откроется клавиатура */}
  s.p?prod(byId[s.p]):cat(s);cnt();if(!W.open)W.showModal();W.scrollTop=y||0}
 const cnt=()=>{const q=totals().q;$('lcn').textContent=q||'';$('lcn').hidden=!q};window.layCnt=cnt;
 addEventListener('popstate',()=>{going=0;const L=lay(),lv=Date.now()<leave;leave=0;if(!D)return;
  /* корзину закрыли и тут же открыли снова, а шаг назад пришёл только сейчас: не закрываем, ставим шаг заново */
  if(!L&&lv&&$('cdlg').open)return layPut([],1);
  if(!L){if(W.open)W.close();if($('cdlg').open)$('cdlg').close();return}
  if(!$('cdlg').open)cartShow();draw(POS[L.length])});
 /* закрыли крестиком, клавишей или касанием мимо: убираем и свои шаги из истории */
 $('cdlg').addEventListener('close',()=>{const L=lay();if(!L||$('cdlg').open||Date.now()<leave)return;leave=Date.now()+1000;history.go(-1-L.length)});
 W.addEventListener('cancel',e=>{e.preventDefault();back(1)});
 W.addEventListener('close',()=>{const L=lay();if(L&&L.length)history.go(-L.length)});
 $('lback').onclick=()=>back(1);$('lcart').onclick=toCart;
 W.addEventListener('click',e=>{if(e.target===W)return toCart();if(cartClick(e)){cnt();return}const p=e.target.closest('[data-lp]'),g=e.target.closest('[data-lg]');
  if(p){if(byId[p.dataset.lp])go({p:p.dataset.lp})}else if(g){const c=top_();if(!(c&&c.g===g.dataset.lg))go({g:g.dataset.lg})}});
 /* в корзине нажимаются фото и название, у выбора машины — фото */
 const tap=e=>{const p=e.target.closest('[data-lp]');if(p&&byId[p.dataset.lp]){e.preventDefault();go({p:p.dataset.lp})}};
 $('cbody').addEventListener('click',tap);$('cbody').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-lp]'))tap(e)});
 /* смахнуть вниз с самого верха: на шаг назад */
 {let y0=null,x0=0,d=0;const end=()=>{if(y0===null)return;y0=null;W.style.transition='transform .2s';if(d>110)back(1);W.style.transform='';setTimeout(()=>W.style.transition='',220)};
  W.addEventListener('touchstart',e=>{d=0;y0=e.touches.length===1&&W.scrollTop<=0&&!e.target.closest('input')?e.touches[0].clientY:null;x0=e.touches[0].clientX},{passive:true});
  W.addEventListener('touchmove',e=>{if(y0===null)return;const t=e.touches[0],dy=t.clientY-y0;if(!d&&(dy<8||Math.abs(t.clientX-x0)>dy)){if(dy<-4||Math.abs(t.clientX-x0)>8)y0=null;return}d=Math.max(0,dy);if(e.cancelable)e.preventDefault();W.style.transform='translateY('+d+'px)'},{passive:false});
  W.addEventListener('touchend',end);W.addEventListener('touchcancel',()=>{d=0;end()})}
 /* страницу обновили или вернулись на неё: открываем то же место */
 addEventListener('franmer:ready',()=>{if(lay()&&!/[?&]pay=/.test(location.search)){cartShow();layPut(lay());draw(0)}},{once:true})}
$('cartb').onclick=openCart;$('cartgo').onclick=openCart;
/* нажали корзину на странице товара (shapka.js): открываем её здесь. Своего шага в истории не ставим: закрыли корзину — вернулись на страницу товара */
addEventListener('franmer:ready',()=>{let k;try{k=sessionStorage.getItem('fr-korzina');sessionStorage.removeItem('fr-korzina')}catch(e){}if(k&&!$('cdlg').open)openCart(1)},{once:true});
$('cshare').onclick=()=>{if(!lines().length)return;try{const r=navigator.share({title:'Заказ FRANMER',text:shareText()});if(r&&r.catch)r.catch(()=>{})}catch(e){}}; /* закрыл окно «Поделиться» — ничего не делаем */
$('cclose').onclick=()=>$('cdlg').close();
$('cdlg').onclick=e=>{if(e.target===$('cdlg'))$('cdlg').close()};
// ---- оплата картой и СБП: сумму считает сервер, деньги принимает страница банка. Кнопка видна, только когда сервер ответил, что оплата включена.
/* ПЕРЕКЛЮЧАТЕЛИ (Артём 23.12, 19:21Z: «Делай рабочую версию, просто она не будет работать, потому что ничего не подключено. А так пусть все кнопки жмутся»).
   SHOW — вся корзина с «Оплатить» видна, хотя банк не подключён: кнопка нажимается и ничего не делает. Банк ответит серверу — станет настоящей сама.
   CARS — выбор машины и галочка. Пока банк не подключён, цены машин примерные (EST), Яндекс не спрашиваем, «не возит» не показываем никогда.
   SEND — «Отправить заказ» письмом. ВЕРНУТЬ ЗАКАЗЫ ПИСЬМОМ: SEND=true и поднять ?v= у app.js на страницах. PICK — карточка склада, когда машины выключены. */
const SHOW=true,CARS=true,SEND=false,PICK=true,EST={car:1500,truck:3000};
/* SUG — подсказки адреса из реестра (DaData через наш сервер). От банка и Яндекса не зависят: сервер ответил «ключа нет» или промолчал — поле остаётся обычным вводом.
   ВЫКЛАДЫВАТЬ ТОЛЬКО ПОСЛЕ сервера с /stock?ship=suggest. DDN — подпись под списком: на бесплатном тарифе DaData показывает в подсказках своё имя. */
const SUG=true,DDN='Подсказки: DaData';
/* REAL — настоящая цена Яндекса по адресу (сервер, /stock?ship=quote), от банка не зависит. Не ответили — так и пишем, выдуманную цену не показываем.
   ВЫКЛАДЫВАТЬ ТОЛЬКО ПОСЛЕ сервера с пакетом ceny-yandeksa. false — вернуть примерные цены EST. */
const REAL=true;
const PAY={on:COPY,busy:false},PK='franmer-pay',ZK='fr-zak',zakLS=()=>{try{const a=JSON.parse(localStorage.getItem(ZK)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
// ---- доставка: самовывоз или Яндекс Доставка. Машину выбирает покупатель, сайт выбор не проверяет. Цену с наценкой считает сервер, здесь её только показываем.
const est=()=>!PAY.on&&!REAL;
/* y — способ: доставка Яндексом (стоит сразу, Артём 24.12, 08:53Z) или самовывоз; s — машина, её выбирает покупатель. Переключение способа адрес и машину не стирает */
/* c — выбранный город, a — город с улицей и домом (Артём 29.12: «если я выбрал город Туапсе, то я не должен в городе Туапсе выбирать сразу же и улицу»). До пункта выдачи хватает города */
const SHIP={on:CARS,y:true,c:null,a:null,q:null,key:'',at:0,s:'',seq:0,busy:false},SV={car:'Обычная машина',truck:'Грузовая машина',pvz:'В пункт выдачи',door:'До двери'},SI={car:'oscar',truck:'ostruck'};
/* HOL — склад закрыт на праздники (Артём 30.12, 15:39: «склад будет не работать до 11 января. Ну, точнее, 11 он начинает работать»). Время московское, в день open надписи исчезают сами.
   31.12 он отдельно не назвал, пока считаем нерабочим: from — первый закрытый день. Те же дни стоят на сервере, RG_ZOFF в regiony-server: он тогда сам отсчитывает срок и присылает zab; старый сервер праздников не знает, дни добавляет сайт */
const HOL={last:'2026-12-30',open:'2027-01-11',s:'11 января'},msk=n=>new Date((window.__NOW||Date.now())+108e5+(n||0)*864e5).toISOString(),
 hol=()=>{const t=msk();return t.slice(0,10)>=HOL.open||t.slice(0,10)<HOL.last?'':t<HOL.last+'T18'?'today':'shut'},
 zwait=off=>{for(let n=+msk().slice(11,13)>=16?2:1;n<40;n++){const d=msk(n).slice(0,10),w=new Date(d).getUTCDay();if(w&&w<6&&!(off&&d>HOL.last&&d<HOL.open))return n}return 0},
 holDays=(n,j)=>n&&hol()&&!j.zab?n+zwait(true)-zwait(false):n;
function holDraw(){const h=hol(),y=SHIP.on&&SHIP.y,pay=PAY.on&&!askW();$('ohol').hidden=$('oholp').hidden=!h;if(!h)return;
  /* оплата открыта (Артём 30.12, 17:05: «сейчас вы можете оплатить, допустим, товар вывезем не раньше такого-то числа»): говорим это первым. Пока оплаты нет, этого не обещаем */
  const day=pay?'этой даты':HOL.s,w=!y?(h==='today'&&!pay?'После 18:00 забрать':'Забрать')+' заказ можно с '+day+'.':far()?'Отправим заказ не раньше '+day+'. Срок доставки уже с учётом праздников.':SHIP.c?'Машина приедет не раньше '+day+'.':'Доставка начнётся с '+day+'.';
  $('ohol').querySelector('b').textContent=pay?'Оплатить можно сейчас':h==='today'?'Сегодня склад работает до 18:00, потом откроется '+HOL.s:'Склад откроется '+HOL.s;
  $('ohol').querySelector('p').textContent=(pay?'Склад работает с '+HOL.s+'. ':'')+w;
  $('oholp').innerHTML='<b>Склад откроется '+HOL.s+'</b>'}
/* REG — доставка в регионы (Артём 29.12: «пусть будет Яндекс», «Да, делай»). Москва и область считаются машинами, как раньше. Любой другой адрес: пункт выдачи или до двери, «Доставка в другой день» Яндекса.
   Цену даёт только сервер (/stock?ship=region). Он старый или молчит: спрашиваем машины, как раньше, а выдуманной цены не показываем */
const isReg=v=>!!v&&!/^(россия,?\s*)?((г\.?|город)\s*)?(москва|зеленоград)(?![а-яё])|^(россия,?\s*)?московская обл/i.test(v.trim()),reg=()=>SHIP.rg,
 /* нужна ли улица: Москва и область всегда, регион только до двери (или если сервер без дома не считает) */
 far=()=>!COPY&&!!SHIP.c&&!SHIP.c.home&&isReg(SHIP.c.v),wantA=()=>!!SHIP.c&&(!far()||!!reg()&&!regWhy(reg())&&(SHIP.s==='door'||reg().why==='addr'||SHIP.srv!==2&&!!SHIP.a)),
 dn=n=>'От '+n+(n%10===1&&n%100!==11?' дня':' дней'),nmz=L=>{const a=(L||[]).slice(0,3).map(n=>'«'+n+'»').join(', ');return a+((L||[]).length>3?' и ещё '+(L.length-3):'')};
/* Отказов покупателю нет (Артём 29.12, 20:42: «Так не хочу я, чтобы такие ответы клиентам писал сайт»). Не посчитать цену (нет веса, большой товар, Яндекс не ответил) — заказ уходит без оплаты, доставку посчитает менеджер.
   askW — такой ли сейчас заказ и почему. regWhy — заказ из одной химии: в регионы её не отправляем, только со склада */
const onlyChem=j=>{const L=lines();return L.every(l=>l.x.g==='chem')||(j.names||[]).length>=L.length};
function regWhy(j){if(j.why==='chem'&&onlyChem(j))return['Химию можно забрать со склада','В регионы мы её не отправляем: '+nmz(j.names)+'.','Химию в регионы не отправляем. Выберите «Заберу сам».'];
  /* оплата включена: заказа без оплаты больше нет (координатор 30.12, 11:14), предлагаем самовывоз или другой адрес */
  if(!PAY.on||SHIP.busy)return null;const end='Выберите «Заберу сам» или другой адрес.',N=(j.names||[]).length?': '+nmz(j.names):'';
  if(j.why==='chem')return['Химию в регионы не отправляем','Уберите её из корзины'+N+'. Или заберите весь заказ со склада.','Уберите химию из корзины или выберите «Заберу сам».'];
  if(j.why==='ves')return['Доставку этого заказа посчитать нельзя','Не знаем вес и размеры'+N+'. Заберите заказ со склада или уберите этот товар.',end];
  if(/^(big|far)$/.test(j.why))return['Не можем привезти этот заказ','Яндекс не берёт его в ваш город'+N+'. Заберите заказ со склада или укажите другой адрес.',end];
  return j.ok&&j.pvz.no&&j.door.no?['Яндекс сюда не возит','Укажите другой адрес или заберите заказ сами со склада.',end]:null}
function askW(){const j=far()?reg():null;if(PAY.on||!j||!SHIP.on||!SHIP.y||j.why==='addr'||regWhy(j))return null;
  if(j.ok&&(j.pvz.ok||j.door.ok||j.door.need))return null;
  const w=/^(ves|big|far|chem)$/.test(j.why)?j.why:j.ok&&j.pvz.no&&j.door.no?'nogo':'';return{w,names:j.names||[],door:w==='nogo'||w==='big'&&(j.names||[]).length>0}}
/* пометка для письма Тае: город, способ, почему не посчитано */
function askNote(){const A=askW();if(!A)return '';const cut=L=>{const a=L.slice(0,5).map(n=>'«'+(n.length>60?n.slice(0,60)+'…':n)+'»').join(', ');return a+(L.length>5?' и ещё '+(L.length-5):'')},
  V=A.w==='ves'?A.names:SHIP.ru?lines().filter(l=>!SHIP.ru[l.x.id]&&l.x.g!=='chem').map(l=>l.x.n):[],
  W={big:'Тяжелее или больше, чем Яндекс берёт: '+(A.names.length?cut(A.names):'весь заказ вместе')+'.',far:'В этот регион Яндекс берёт только до 15 кг: '+(A.names.length?cut(A.names):'весь заказ вместе')+'.',chem:'Химию в регионы не отправляем, покупателю сказано забрать её со склада: '+cut(A.names)+'.',nogo:'Яндекс по этому адресу не возит, проверить, сможем ли доставить.','':'Яндекс не ответил, цена не посчиталась.'}[A.w];
  return 'Доставка в регион: '+SHIP.c.v+', '+(SHIP.s==='door'?'курьером до двери':'в пункт выдачи')+'. Доставку посчитать и сообщить покупателю. Заказ не оплачен.'+(W?' '+W:'')+(V.length?' Нет веса или размеров: '+cut(V)+'.':'')}
function regDraw(){const on=far(),j=on?reg():null,A=askW(),W=j?regWhy(j)||(A&&[A.w==='nogo'?'Проверим, сможем ли доставить, и сообщим цену':'Стоимость доставки посчитаем и сообщим вам','Сейчас платить не нужно.'+(A.w==='chem'?' Химию в регионы не отправляем, её можно забрать со склада: '+nmz(A.names)+'. Остальное отправим.':'')]):null,no_=!!W&&!A,B=$('oreg');const nc=!SHIP.c&&!est();$('oshs').hidden=$('oshw').hidden=on||nc;$('owcars').innerHTML=on?'Куда привезти':'Выберите машину'+(SHIP.c&&!SHIP.a&&!est()?'<small>Введите улицу и дом, покажем цену</small>':'');$('owcars').hidden=nc||on&&(!j||!j.ok&&!A)||no_;B.hidden=!on||!j||!j.ok&&!A||no_;$('orgh').hidden=B.hidden;$('oshno').classList.toggle('calm',!!W);$('oself').hidden=!!A;
  const b=$('oshno');if(!b._h)b._h=b.querySelector('b').textContent,b._p=b.querySelector('p').textContent;b.querySelector('b').textContent=W?W[0]:b._h;b.querySelector('p').textContent=W?W[1]:b._p;
  $('osy').nextElementSibling.textContent=A&&A.w==='nogo'?'Доставка':'Привезёт Яндекс Доставка';if(!on)return;$('oshno').hidden=!W;if(!j){$('oshn').textContent=SHIP.busy?'Считаем доставку…':'';return}
  const n=$('oshn'),bad=!W&&!SHIP.busy&&(!j.ok||!j.pvz.ok&&!j.door.ok&&!j.door.need);n.textContent=A&&A.w===''&&!SHIP.busy?'Сейчас цену посчитать не получилось.':bad?(j.why==='addr'?'':'Не удалось посчитать доставку.'):A?'':!W&&j.ok&&!SHIP.busy&&(j.pvz.ok||j.door.ok)?(SHIP.a?'Стоимость посчитана по вашему адресу.':'Стоимость посчитана по вашему городу.')+' '+(j.heavy?'Груз длинный или тяжёлый, поэтому доставка дороже обычной посылки. В цене весь путь: забор со склада, дорога и страховка.'+(j.truck?'':' Срок может измениться.'):'Срок считает Яндекс, он может измениться.'):'';
  if((bad||A&&A.w===''&&!SHIP.busy)&&j.why!=='addr'){const r=document.createElement('button');r.type='button';r.className='shre';r.textContent='Посчитать ещё раз';r.onclick=()=>{SHIP.key='';SHIP.q=null;$('oerr').hidden=true;payDraw(totals())};n.append(r)}
  if(B.hidden)return;const P=j.pts||[],p=P.find(x=>x.id===j.pt),card=(k,t,d)=>{const r=j[k],no=!r.ok&&!r.need&&!SHIP.busy;return '<label class="shc v rg'+(no?' no':'')+'"><input type="radio" name="osr" data-k="'+k+'"'+(SHIP.s===k&&!no?' checked':'')+(no?' disabled':'')+'><span class="sn"><b>'+t+'</b></span><em>'+(SHIP.busy&&!(r.need&&!SHIP.a)?'считаю…':r.ok?rub(r.sum):r.need?'':r.no?(k==='pvz'&&!P.length?(j.heavy?'не поместится':SHIP.a?'пункта нет':''):'не возит'):'не посчитана')+'</em><span class="vd">'+d+'</span></label>'};
  const acard=(k,t,d,no)=>'<label class="shc v rg'+(no?' no':'')+'"><input type="radio" name="osr" data-k="'+k+'"'+(SHIP.s===k&&!no?' checked':'')+(no?' disabled':'')+'><span class="sn"><b>'+t+'</b></span><em>'+(no?(A.w==='nogo'?'пункта нет':'не поместится'):A.w==='nogo'?'<small>уточним</small>':'<small>посчитаем</small>')+'</em><span class="vd">'+d+'</span></label>';
  const h=A?acard('pvz','В пункт выдачи',A.w==='nogo'?'Рядом с вашим адресом пункта нет.':A.door?'Для этого заказа подойдёт курьер.':'Подберём ближайший пункт и сообщим его адрес.',A.door)+acard('door','Курьером до двери',A.w==='nogo'?'Проверим доставку по вашему адресу.':'Привезём по вашему адресу.'):card('pvz','В пункт выдачи',(j.pvz.days?'<b>'+dn(j.pvz.days)+'.</b> ':'')+(j.heavy?'Пункты выдачи такой груз не принимают.':!P.length&&j.pvz.no&&!SHIP.a?'Введите улицу и дом, поищем пункт рядом.':'Пункт Яндекс Маркета, хранят 7 дней.')+(p?'<span class="rgp"><b>'+esc(p.a)+'</b>'+(p.h?'<br>'+esc(p.h):'')+(p.km!=null?'<br>'+String(p.km).replace('.',',')+' км от вашего адреса':'')+'<br><a href="'+esc(regMap(p))+'" target="_blank" rel="noopener">Показать на карте</a></span>':''))
   +(P.length>1?'<div class="rgw"><button type="button" class="rgm" aria-expanded="'+!!SHIP.pts+'">'+(SHIP.pts?'Свернуть список':'Выбрать другой пункт')+'</button>'+(SHIP.pts?'<div class="rgl">'+P.map((x,i)=>'<button type="button" data-p="'+esc(x.id)+'"'+(x.id===j.pt?' class="on"':'')+'><i>'+(i+1)+'</i><span><b>'+esc(x.a)+'</b>'+(x.h?esc(x.h):'')+(x.km!=null?' · '+String(x.km).replace('.',',')+' км':'')+'</span></button>').join('')+'</div>':'')+'</div>':'')
   +card('door','Курьером до двери',(j.door.days?'<b>'+dn(j.door.days)+'.</b> ':'')+(j.door.need&&!SHIP.a?'Введите улицу и дом, покажем цену.':j.truck?'Отдельная грузовая машина от склада до вашего адреса.':j.heavy?'Привезут по вашему адресу, перед приездом позвонят.':'Курьер позвонит заранее и поднимет на этаж.'));
  /* порядок доставки стоит после улицы и комментария */
  const w=A?'<b>Как это будет</b><ol><li>Вы отправляете заказ.</li><li>'+(A.w==='nogo'?'Мы проверим наличие и сможем ли доставить, и сообщим вам цену.':'Мы проверим наличие, посчитаем доставку и сообщим вам сумму.')+'</li><li>После оплаты упакуем и отправим заказ.</li></ol>':'<b>Как это будет</b><ol><li>Вы оплачиваете товар и доставку вместе.</li><li>Мы упакуем заказ и передадим его Яндексу.</li>'+(SHIP.s==='door'?'<li>'+(j.truck?'Водитель':'Курьер')+' позвонит и привезёт заказ.</li><li>Проверьте, что '+(j.heavy?'груз целый':'коробка целая')+'.</li>':'<li>Яндекс пришлёт СМС, когда заказ можно забрать.</li><li>В пункте назовите код из СМС и проверьте заказ.</li>')+'</ol>',O=$('orgh');if(O._x!==w){O._x=w;O.innerHTML=w}
  if(B._x!==h){B._x=h;const l=B.querySelector('.rgl'),y=l?l.scrollTop:0;B.innerHTML=h;const l2=B.querySelector('.rgl');if(l2)l2.scrollTop=y}}
/* карту Яндекса в рамку не ставим: в ней реклама чужих бассейнов. Вместо неё список и ссылка на Яндекс Карты */
const regMap=p=>'https:/'+'/yandex.ru/maps/?pt='+p.lon.toFixed(6)+','+p.lat.toFixed(6)+'&z=16&l=map';
/* пункт только рядом с покупателем. 29.12: для Ялты в Крыму Яндекс отдал пункт у тёзки в Тульской области, 1 046 км, для Кирова Калужской области пункты вятского Кирова.
   Есть адрес: сервер считает километры, берём до NEAR км. Известен только город: точка должна лежать в его регионе (границы областей с запасом, amCharts) и называться так же; для посёлков тёзок много, там сразу просим улицу и дом.
   Рядом пунктов нет, а до двери цена есть: Яндекс мог понять адрес как город-тёзку, такой цене тоже не верим. Сервер ответил near — всё это он уже проверил сам */
const NEAR=50,RGB='адыгея|майкоп|43.8,38.6,45.2,40.8;башкортостан|уфа|51.6,53.2,56.5,59.9;бурятия|улан-удэ|50,98.7,57.2,117;респ алтай|горно-алтайск|49.1,84,52.6,89.9;дагестан|махачкала|41.2,45.2,45,48.5;ингушетия|магас|42.6,44.6,43.6,45.3;кабардино|нальчик|42.9,42.5,43.9,44.5;калмыкия|элиста|44.8,41.7,48.2,47.6;карачаево|черкесск|43.2,40.7,44.5,42.9;карелия|петрозаводск|60.6,29.3,66.7,38;коми|сыктывкар|59.2,45.4,68.4,66.2;марий|йошкар-ола|55.8,45.7,57.3,50.2;мордовия|саранск|53.7,42.3,55.2,46.7;саха |якутск|55.5,105.5,76.2,162.8;осетия|владикавказ|42.6,43.4,43.8,45;татарстан|казань|54.1,47.3,56.7,54.2;тыва|кызыл|49.8,88.8,53.8,99.2;удмурт|ижевск|55.9,51.1,58.5,54.4;хакасия|абакан|51.3,87.9,55.4,91.8;чеченск|грозный|42.5,44.9,44,46.6;чуваш|чебоксары|54.6,46,56.4,48.4;алтайский|барнаул|50.6,77.9,54.4,87.1;краснодарский|краснодар|43.4,36.6,46.9,41.9;красноярский|красноярск|51.8,76.2,81.3,113.9;приморский|владивосток|42.3,130.4,48.5,139;ставропольский|ставрополь|43.6,40.9,46.2,45.7;хабаровский|хабаровск|46.7,130.4,62.5,147.3;амурская|благовещенск|48.9,119.6,57.1,134.9;архангельская|архангельск|60.7,35.5,81.8,69;астраханская|астрахань|45.4,45,48.9,49.2;белгородская|белгород|49.8,35.3,51.4,39.4;брянская|брянск|51.9,31.3,54,35.3;владимирская|владимир|55.1,38.4,56.8,42.9;волгоградская|волгоград|47.4,41.3,51.3,47.4;вологодская|вологда|58.5,34.8,61.6,47.1;воронежская|воронеж|49.6,38.2,52.1,43;ивановская|иваново|56.3,39.4,57.7,43.8;иркутская|иркутск|51.1,95.6,64.3,119.1;калининградская|калининград|54.3,19.8,55.3,22.9;калужская|калуга|53.3,33.5,55.3,37.2;камчатский|петропавловск-камчатский|50.9,155.6,64.9,174.4;кемеровская|кемерово|52.2,84.5,56.9,89.4;кировская|киров|56.1,46.3,61.1,53.9;костромская|кострома|57.3,40.4,59.6,47.6;курганская|курган|54.2,62,56.9,68.7;курская|курск|51,34.1,52.5,38.6;ленинградская|гатчина|58.4,27.7,61.4,35.7;липецкая|липецк|51.9,37.8,53.6,40.8;магаданская|магадан|58.8,144.8,66.3,163.5;мурманская|мурманск|66.1,28.4,70,41.4;нижегородская|нижний новгород|54.5,41.8,58.1,47.8;новгородская|великий новгород|56.9,29.7,59.4,36.5;новосибирская|новосибирск|53.3,75.1,57.2,85.1;омская|омск|53.4,70.4,58.6,76.3;оренбургская|оренбург|50.5,50.8,54.4,61.6;орловская|орел|52,34.8,53.6,38.1;пензенская|пенза|52.3,42.1,54,47;пермский|пермь|56.1,51.8,61.7,59.5;псковская|псков|55.6,27.4,59,31.5;ростовская|ростов-на-дону|46,38.2,50.2,44.4;рязанская|рязань|53.3,38.7,55.3,42.7;самарская|самара|51.8,48,54.7,52.6;саратовская|саратов|49.8,42.6,52.8,50.9;сахалинская|южно-сахалинск|43.7,141.6,54.4,156.5;свердловская|екатеринбург|56.1,57.3,62,66.2;смоленская|смоленск|53.4,30.8,56,35.4;тамбовская|тамбов|51.6,40,53.8,43.3;тверская|тверь|55.6,30.8,58.8,38.4;томская|томск|55.7,75,61,89.4;тульская|тула|53,35.9,54.8,38.9;тюменская|тюмень|55.1,64.9,60,75.2;ульяновская|ульяновск|52.6,45.9,54.9,50.3;челябинская|челябинск|52,57.1,56.4,63.4;забайкальский|чита|49.1,107.7,58.4,122.1;ярославская|ярославль|56.5,37.4,58.9,41.2;санкт-петербург|санкт-петербург|59.6,29.4,60.3,30.8;еврейская|биробиджан|47.7,130.5,49.5,134.9;ненецкий|нарьян-мар|65.8,43.3,70.5,65.7;ханты|ханты-мансийск|58.6,59.2,65.7,86;чукотский|анадырь|61.8,157.8,71.6,190.3;ямало|салехард|62.2,62.1,73.5,86;крым|симферополь|44.4,32.5,46.2,36.6;севастополь|севастополь|44.4,33.4,44.8,33.9;донецкая|донецк|46.9,36.5,49.2,39.1;луганская|луганск|47.8,37.8,50.1,40.2;запорожская|мелитополь|46.1,34.1,48.1,37.2;херсонская|геническ|45.8,31.8,47.6,35.1'.split(';').map(x=>{const[r,c,b]=x.split('|');return{r:new RegExp('(^| )'+r),c,b:b.split(',').map(Number)}}),
 lowE=v=>v.toLowerCase().replace(/ё/g,'е'),
 /* регион адреса; у областных центров реестр области не пишет («г Киров»), узнаём по самому городу */
 rgOf=v=>{const h=lowE(v).split(', ')[0];return/^г /.test(h)?RGB.find(x=>x.c===h.slice(2)):RGB.find(x=>x.r.test(h))},
 ptNear=p=>{if(typeof p.km==='number')return p.km<=NEAR;const c=SHIP.c;if(!c||/^s:/.test(c.k||''))return false;const R=rgOf(c.v),n=lowE(c.v).split(', ').pop().replace(/^(г|пгт|рп|дп|кп|п|с|д|ст-ца|село|деревня|поселок|станица) /,''),b=R&&R.b,lon=p.lon<-100?p.lon+360:p.lon;
  return!!b&&p.lat>b[0]-.2&&p.lat<b[2]+.2&&lon>b[1]-.3&&lon<b[3]+.3&&lowE(p.a).includes(n)};
/* копия для проверки: адреса и цены учебные, это НЕ цены Яндекса. 0 — по адресу не возят, -1 — не ответили */
const DA=[['Москва, ул. Тверская, д. 13',1364,2727],['Московская обл., г. Химки, ул. Московская, д. 15',2000,4000],['Республика Саха (Якутия), г. Верхоянск, ул. Ленина, д. 1',0,0],['Учебный адрес, где Яндекс не ответил',-1,-1]];
const plus10=v=>Math.round(v*1.1);
function demoQuote(v){const r=DA.find(x=>x[0]===v)||[v,-1,-1],f=n=>n>0?{ok:true,sum:plus10(n)}:{ok:false,no:n===0};return{car:f(r[1]),truck:f(r[2])}}
const shipQ=k=>SHIP.q&&SHIP.q[k],shipCar=()=>SHIP.s&&shipQ(SHIP.s)&&shipQ(SHIP.s).ok?shipQ(SHIP.s).sum:0,shipSum=()=>SHIP.y?shipCar():0;
const shipBad=r=>r.no?'не возит сюда':r.addr?'нужен дом':'не посчитана';
/* машина выбрана, а отвезти нельзя: отметку снимаем и оплату не даём, пока не выбран самовывоз, другая машина или другой адрес */
function shipStop(){if(!SHIP.on||!SHIP.y||!SHIP.c||!SHIP.q)return '';if(askW())return '';if(reg()){const j=reg(),W=regWhy(j),r=SHIP.s&&shipQ(SHIP.s);if(W)return W[2];if(j.why==='addr')return SHIP.a?'Выберите улицу и номер дома из подсказок.':'';if(!j.ok||!j.pvz.ok&&!j.door.ok&&!j.door.need)return 'Не удалось посчитать доставку. Нажмите «Посчитать ещё раз» или выберите «Заберу сам».';return r&&!r.ok&&!r.need?'Выберите другой способ доставки.':''}
  const r=shipQ(SHIP.s||'car');if(r.ok)return '';
  if(r.addr)return 'Выберите улицу и номер дома из подсказок.';
  if(shipQ('car').ok||shipQ('truck').ok)return SHIP.s?(r.no?'Эта машина сюда не поедет.':'Цена этой машины не посчитана.')+' Выберите другую машину или «Заберу сам».':'';
  return (r.no?'Яндекс сюда не возит':'Цена доставки не посчитана')+'. Выберите «Заберу сам» или укажите другой адрес.'}
/* какой сервер: 2 — подсказки отдельно города и улицы, регион считается по городу; 0 — прежний. Обещаем доставку по России, только когда сервер её и правда считает и у всех товаров корзины известен вес */
const shipSrv=()=>SHIP.srvp||(SHIP.srvp=COPY?Promise.resolve(0):shipApi('/stock?ship=region',null,1500,5000).then(j=>{SHIP.srv=j&&j.v==='rg2'?2:0;if(!SHIP.srv||!j.on)again();
   if(SHIP.srv&&j.on)fetch('ves.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{SHIP.ru=d.items;if($('cdlg').open)payDraw(totals())}).catch(()=>{});return SHIP.srv}).catch(()=>{again();return SHIP.srv||0})),
 /* сервер перезапускался или связь моргнула: ответ не запоминаем навсегда, спросим снова */
 again=()=>setTimeout(()=>{SHIP.srvp=null},15000);
const LONGV='<b>До 1 400 кг.</b> Кузов длиной 3,8 м, трубы и другой длинный груз.';
function shipDraw(){wayDraw();shipSrv();
  $('ostr').hidden=!wantA();$('ors').hidden=!!SHIP.c;$('ors').firstElementChild.hidden=!SHIP.ru||!lines().every(l=>SHIP.ru[l.x.id]&&l.x.g!=='chem');regDraw();if(far())return;
  for(const k in SI){const c=$(SI[k]),b=c.parentNode,r=shipQ(k),no=!!(r&&!r.ok);c.checked=SHIP.s===k&&!no;c.disabled=no;b.classList.toggle('no',no);b.classList.toggle('far',!!(r&&r.no));
    b.querySelector('em').innerHTML=r?(r.ok?(est()?'<small>примерно</small>':'')+rub(r.sum):shipBad(r)):(SHIP.busy?'считаю…':'')}
  /* LONG — груз длиннее 2,6 м (Артём 30.12: «Кто-то приедет, заберет даже на какой-то большой машине»): обычная машина не подходит, грузовая берётся с большим кузовом */
  const lg=!!(SHIP.long&&SHIP.q);if(lg&&shipQ('car').no)$('oscar').parentNode.querySelector('em').textContent='не поместится';
  const tr=$('ostruck').parentNode,tv=tr.querySelector('.vd'),tb=tr.querySelector('.sn b');if(!tv._x)tv._x=tv.innerHTML;tb.textContent=lg?'Большая грузовая машина':SV.truck;{const h=lg?LONGV:tv._x;if(tv._y!==h){tv._y=h;tv.innerHTML=h}}
  const both=SHIP.q&&!shipQ('car').ok&&!shipQ('truck').ok;
  const nogo=both&&shipQ('car').no&&shipQ('truck').no;$('oshno').hidden=!nogo;$('oaddr').classList.toggle('far',!!nogo);
  $('oshn').textContent=(lg&&shipQ('truck').ok?'Груз длинный, поэтому нужна большая машина. ':'')+(both&&!nogo?(shipQ('car').addr?'':'Цена доставки не посчитана: Яндекс сейчас не ответил. Можно забрать заказ самому.'):SHIP.q&&!nogo&&!est()?'Стоимость доставки посчитана по вашему адресу. До отправки она может измениться.':'')+(COPY?' Копия для проверки: цены доставки учебные.':'');
  if(both&&!nogo&&!shipQ('car').addr){const r=document.createElement('button');r.type='button';r.className='shre';r.textContent='Посчитать ещё раз';r.onclick=()=>{SHIP.key='';SHIP.q=null;$('oerr').hidden=true;payDraw(totals())};$('oshn').append(r)}
}
/* раскрыты оба блока, подсвечен всегда ровно один */
function wayDraw(){const y=SHIP.y,d=shipCar();$('osy').checked=y;$('os0').checked=!y;$('owy').classList.toggle('on',y);$('owp').classList.toggle('on',!y);$('owyp').textContent=''}
/* цена машины от количества не зависит, пока груз влезает в обычный кузов: больше 20 штук, 500 кг или длинное — спрашиваем с количеством */
const carKg=I=>I.reduce((n,x)=>{const r=SHIP.ru&&SHIP.ru[x.id];return n+x.q*(r&&r[0]>0?+r[0]:0)},0),carKey=(a,I)=>a+'|'+JSON.stringify(SHIP.long||I.reduce((n,x)=>n+x.q,0)>5||carKg(I)>15e3?I:I.map(x=>x.id));
function shipAsk(){if(est()){SHIP.q={car:{ok:true,sum:EST.car},truck:{ok:true,sum:EST.truck}};return}
  /* регион считаем уже по городу, машины только по адресу с домом */
  if(!SHIP.c||!far()&&!SHIP.a){SHIP.q=null;SHIP.key='';SHIP.rg=null;SHIP.busy=false;return}
  /* цена зависит только от адреса; старше десяти минут считаем заново. Сбой сами не повторяем, только по кнопке */
  const adr=SHIP.a?SHIP.a.q||SHIP.a.v:SHIP.c.v,rg=far(),I=lines().map(({x,n})=>({id:x.id,q:n})),key=rg?adr+'|'+JSON.stringify(I)+'|'+(SHIP.pt||''):carKey(adr,I);if(key===SHIP.key&&(SHIP.busy||SHIP.q&&Date.now()-SHIP.at<6e5))return;
  const my=++SHIP.seq,kin=rg&&SHIP.rg&&SHIP.rcity===SHIP.c.v&&(SHIP.rg.ok||/^(ves|big|far|chem)$/.test(SHIP.rg.why)&&SHIP.rit===JSON.stringify(I)),same=kin&&SHIP.radr===adr;SHIP.key=key;SHIP.at=Date.now();SHIP.q=null;SHIP.busy=true;if(!same){if(!kin)SHIP.rg=null;SHIP.pts=false;if(SHIP.pt){SHIP.pt='';SHIP.key=rg?adr+'|'+JSON.stringify(I)+'|':key}}if(rg!==/^(pvz|door)$/.test(SHIP.s))SHIP.s='';
  /* сбой, «занято» или нет ответа: сами спрашиваем ещё дважды, покупатель видит «Считаем доставку…». Потом «Не удалось посчитать» и кнопка (Артём 29.12: регионы работают, «подключаем» больше не пишем) */
  const body=rg&&Object.assign({a:adr,items:I,pt:SHIP.pt||''},SHIP.a?{}:{c:1}),t0=Date.now(),good=j=>!!j&&/^rg[12]$/.test(j.v)&&(j.ok===true?[j.pvz,j.door].some(r=>r&&(r.ok||r.no||r.need)):/^(msk|chem|ves|far|big|addr)$/.test(j.why)),
   askR=n=>my!==SHIP.seq?0:shipApi('/stock?ship=region',body,12000,30000).catch(()=>null).then(j=>good(j)?j:n<2&&Date.now()-t0<3e4?new Promise(r=>setTimeout(r,n?6000:2000)).then(()=>askR(n+1)):{v:'rg2',ok:false,why:''});
  /* далёкие пункты убираем; если цена была до такого или ближний заказ не берёт, спрашиваем до следующего ближнего */
  const vet=(j,n)=>{if(my!==SHIP.seq||!j.ok||j.near||!Array.isArray(j.pts))return j;const P=j.pts,G=P.filter(ptNear),i=G.findIndex(p=>p.id===j.pt),no={ok:false,no:true};j.pts=G;
   if(!G.length){j.pvz=no;if(SHIP.a&&j.door&&j.door.ok&&(P.length||/^г\.? /.test(SHIP.c.v)))j.door=no;return j}
   const x=i<0?G[0]:j.pvz&&j.pvz.no&&!SHIP.pt?G[i+1]:null;if(x&&n<3){body.pt=x.id;return askR(0).then(z=>vet(z,n+1))}if(i<0)j.pvz=no;return j};
  if(rg){new Promise(r=>setTimeout(r,same?450:0)).then(()=>askR(0)).then(j=>vet(j,0)).then(j=>{if(my!==SHIP.seq)return;
    if(j.why==='msk'){SHIP.c.home=true;SHIP.key='';return payDraw(totals())}
    const g=r=>r&&r.ok===true&&r.sum>0?{ok:true,sum:Math.round(r.sum),days:holDays(+r.days||0,j)}:{ok:false,no:!!(r&&r.no),need:!!(r&&r.need)};j.ok=j.ok===true;j.pvz=g(j.pvz);j.door=g(j.door);SHIP.busy=false;SHIP.radr=adr;SHIP.rcity=SHIP.c.v;SHIP.rit=JSON.stringify(I);SHIP.rg=j;SHIP.q={pvz:j.pvz,door:j.door};{const A=askW();if(SHIP.s&&(A?A.door&&SHIP.s==='pvz':!j[SHIP.s].ok&&!j[SHIP.s].need))SHIP.s='';if(!SHIP.s&&j.ok&&!j.pvz.ok&&j.pvz.no&&(j.door.need||j.door.ok))SHIP.s='door'}payDraw(totals())});return}
  shipCars(adr,my,I)}
/* цены машин: только Москва и область */
function shipCars(key,my,I){(COPY?new Promise(r=>setTimeout(()=>r(demoQuote(SHIP.a.v)),500)):shipApi('/stock?ship=quote',{a:key,items:I},9000,24000)).catch(()=>null).then(j=>{if(my!==SHIP.seq)return;
    const g=r=>r&&r.ok===true&&r.sum>0?{ok:true,sum:Math.round(r.sum)}:{ok:false,no:!!(r&&r.no===true),addr:!!(j&&j.why==='addr')};SHIP.busy=false;SHIP.rg=null;SHIP.q={car:g(j&&j.car),truck:g(j&&j.truck)};SHIP.long=!!(j&&j.long);SHIP.key=carKey(key,I);if(SHIP.s&&!SHIP.q[SHIP.s])SHIP.s='';if(SHIP.long)SHIP.s=SHIP.q.truck.ok?'truck':'';payDraw(totals())})}
/* комментарий к адресу стоит сразу под адресом (Артём 24.12); без доставки поле на прежнем месте внизу */
const comPlace=sh=>{const l=$('ocom').closest('label'),a=$('ostr'),r=sh&&far(),t=sh?(r?$('orgh'):$('oshno')):$('oerr');if(l.nextElementSibling!==t)t.before(l);if(sh&&a.nextElementSibling!==l)l.before(a);l.hidden=sh&&SHIP.y&&!wantA()};
/* длинный адрес и комментарий видны целиком: поле растёт вниз */
const grow=()=>{for(const k of['ocity','oaddr','ocom']){const e=$(k);if(!e.offsetParent)continue;e.style.height='auto';e.style.height=e.scrollHeight+'px'}};
$('ocom').addEventListener('input',grow);addEventListener('resize',grow);if(document.fonts)document.fonts.ready.then(grow);
/* телефон: +7 подставляется сам. Набрали или подставили с 8, 7, +7 или без кода: лишней цифры нет. Чужой код (+375…) не трогаем */
const ph7=v=>{const p=v.lastIndexOf('+'),raw=p<0?v:v.slice(p);let d=raw.replace(/\D/g,'');if(p>=0&&!d.startsWith('7'))return d?raw.trim():v.trim();if(!d)return '';
  if(p>=0)d=d.slice(1);else if(/^[78]/.test(d)&&d.length!==10)d=d.slice(1);
  if(d.length>10)d=/^[78](9|49[5689]|80|812)/.test(d)?d.slice(1,11):d.slice(0,10);
  return '+7'+(d?' '+d.slice(0,3):'')+(d.length>3?' '+d.slice(3,6):'')+(d.length>6?'-'+d.slice(6,8):'')+(d.length>8?'-'+d.slice(8):'')};
{const t=$('ophone');t.addEventListener('input',e=>{if(/^delete/.test(e.inputType||'')||t.selectionStart!==null&&t.selectionStart<t.value.length)return;const v=ph7(t.value);if(v||!t.value.trim())t.value=v==='+7'?'+7 ':v});
 t.addEventListener('blur',()=>{const v=ph7(t.value);t.value=/^\+7?$/.test(v)?'':v})}
function shipErr(){if(!SHIP.on||!SHIP.y)return '';
  if(!SHIP.c)return $('ocity').value.trim()?'Выберите город из подсказок.':'Укажите город.';
  if(wantA()&&!SHIP.a)return $('oaddr').value.trim()?'Выберите улицу и номер дома из подсказок.':'Укажите улицу и дом.';
  if(SHIP.busy)return 'Считаем доставку, подождите пару секунд.';
  const st=shipStop();if(st)return st;if(!SHIP.s)return reg()?'Выберите, куда привезти заказ.':'Выберите машину.';if(askW())return '';
  if(!shipSum())return 'Доставку по этому адресу не посчитать. Выберите «Заберу сам» или укажите другой адрес.';
  if($('oagc')&&!$('oagc').checked)return 'Поставьте галочку «Согласен с условиями доставки».';
  return ''}
const shipInfo=()=>{if(!SHIP.on||!shipSum())return null;const i={s:SHIP.s,addr:SHIP.a&&SHIP.s!=='pvz'?SHIP.a:{v:SHIP.c.v},sum:shipSum()};if(reg())i.ask={a:SHIP.radr,c:SHIP.radr===SHIP.c.v?1:0};/* о чём спрашивали цену: сервер спросит то же и сверит */if(SHIP.s==='pvz'){const p=(reg().pts||[]).find(x=>x.id===reg().pt);if(p)i.pt={id:p.id,a:p.a}}return i};
/* способ получения для письма о заказе */
const dostInfo=()=>{const i=shipInfo();if(askW())return{t:SHIP.s,sum:0,adr:SHIP.s==='door'&&SHIP.a?SHIP.a.v:SHIP.c.v,pt:''};return i?{t:i.s,sum:i.sum,adr:i.addr.v,pt:i.pt?i.pt.a:''}:{t:'self'}};
/* поля корзины (Артём 24.12, 08:27Z): пустое с тонкой голубой обводкой, заполнено верно — зелёная с сиянием и галочкой. Красного нет, ошибки говорит кнопка.
   Одно правило на все поля (Артём 24.12, 10:30Z: «галочка должна пропадать»): пересчёт при каждой правке; стало неполным — галочки нет сразу. FOK[поле](значение, закончил): «закончил» — человек вышел из поля и с тех пор не правил */
let addrOk=()=>false,cityOk=()=>false,nameOk=(v,done)=>true;const FOK={oname:(v,done)=>(v.match(/\p{L}/gu)||[]).length>1&&nameOk(v,done),ophone:v=>{const d=v.replace(/\D/g,'').length;return v.startsWith('+7')?d===11:v.startsWith('+')?d>9&&d<16:d>9&&d<12},omail:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),ocity:()=>cityOk(),oaddr:()=>addrOk(),ocom:v=>v.length>0};
for(const k in FOK){const e=$(k),w=document.createElement('span');w.className='fw';e.replaceWith(w);w.append(e)}
/* выбор из подсказок на айфоне (Артём 24.12, 10:36Z: нажал на адрес, а он «не попадает», со второго раза попал). После выбора клавиатура айфона может дописать своё исправление последнего слова поверх выбранного:
   полсекунды держим выбранное. И гасим призрачное нажатие, которое приходит следом туда, где только что была строка списка */
const PICK_=(inp,v)=>{const t=Date.now();inp._pk={v,t};for(const ms of[0,120,450])setTimeout(()=>{if(inp._pk&&inp._pk.t===t&&!inp.value.startsWith(v))inp.value=v;if(ms===450&&inp._pk&&inp._pk.t===t)inp._pk=null;fieldsDraw()},ms)},
 late_=inp=>{const p=inp._pk;if(!p||Date.now()-p.t>450)return false;/* дописывает сам — не мешаем */if(inp.value.startsWith(p.v)||p.v.startsWith(inp.value)){inp._pk=null;return false}inp.value=p.v;return true};
let ghost=0;for(const t of['mousedown','click'])document.addEventListener(t,e=>{if(Date.now()<ghost&&e.isTrusted){e.preventDefault();e.stopPropagation()}},true);
/* поле ждёт заполнения: подсветить, но клавиатуру не открывать — она открывается только от нажатия на само поле (Артём 24.12, 10:36Z) */
const need=id=>$(id).parentNode.classList.add('need');
/* пропущенное (Артём 29.12, 21:25: «она должна мне поднимать вверх и подсвечивать уже розовенькой окантовкой с размытием, а не синей»). Нажали «Оплатить», «Отправить заказ» или выбор, который пока недоступен:
   первое сверху незаполненное поднимаем на середину экрана и подсвечиваем розовым с подписью. Просто заполняют в другом порядке — не мешаем. Клавиатуру сами не открываем */
function missing(){const v=k=>$(k).value.trim(),F=(k,a,b)=>FOK[k](v(k),true)?null:[k,v(k)?b:a];
  const m=(v('oname')?null:['oname','Впишите имя'])||(v('ophone').replace(/\D/g,'').length<(v('ophone').startsWith('+7')?11:10)?['ophone',v('ophone').replace(/\D/g,'').length>1?'Проверьте номер, не хватает цифр':'Впишите телефон']:null)||(PAY.on&&!askW()?F('omail','Впишите почту, на неё придёт чек','Проверьте почту, на неё придёт чек'):null);
  /* б/у в корзине: одна отметка на весь заказ (Артём 30.12: «чтобы отметка была тоже»), нужна при любой доставке и при самовывозе */
  const u=$('obuc')&&!$('obur').hidden&&!$('obuc').checked?['obuc','Поставьте галочку']:null;
  if(m)return m;if(!SHIP.on||!SHIP.y||est())return u;
  if(!SHIP.c)return['ocity',v('ocity')?'Выберите город из подсказок':'Впишите город'];
  if(wantA()&&!SHIP.a)return['oaddr',v('oaddr')?'Выберите улицу и номер дома из подсказок':'Впишите улицу и дом'];
  if(!SHIP.busy&&!SHIP.s&&!shipStop())return['owcars',reg()?'Выберите, куда привезти заказ':'Выберите машину'];
  return shipSum()&&$('oagc')&&!$('oagc').checked?['oagc','Поставьте галочку']:u}
const missBox=k=>k==='owcars'?(far()?$('oreg'):$('oshs')):k==='oagc'?$('oagr'):k==='obuc'?$('obur'):$(k).parentNode;
function missOff(){document.querySelectorAll('#of .miss').forEach(e=>e.classList.remove('miss'));document.querySelectorAll('#of .mst').forEach(e=>e.remove())}
function point(m){missOff();const b=missBox(m[0]),t=document.createElement('p');t.className='mst';t.setAttribute('role','alert');t.textContent=m[1];b.classList.add('miss');b._k=m[0];b.after(t);$('oerr').hidden=true;
  const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName))a.blur();
  /* второй раз — когда клавиатура айфона уже убралась и экран стал выше */
  const go=()=>b.isConnected&&b.classList.contains('miss')&&b.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});go();setTimeout(go,420)}
/* заполнили — розовое гаснет */
function missDraw(){const b=document.querySelector('#of .miss');if(!b)return;const k=b._k,ok=k==='owcars'?!!SHIP.s||!b.offsetParent:k==='oagc'||k==='obuc'?$(k).checked||b.hidden:b.classList.contains('ok')||!b.offsetParent||k==='oname'&&!!$('oname').value.trim()&&document.activeElement!==$('oname');if(ok)missOff()}
function fieldsDraw(){for(const k in FOK){const e=$(k),v=e.value.trim();if(document.activeElement!==e)e._was=v;e.parentNode.classList.toggle('ok',!!v&&FOK[k](v,e._was===v))}missDraw()}
for(const t of['input','change','focusin','focusout'])$('of').addEventListener(t,e=>{if(t==='input'||t==='focusin')e.target.parentNode.classList.remove('need');if(t==='input')fieldsDraw();setTimeout(fieldsDraw)});addEventListener('pageshow',()=>setTimeout(()=>{fieldsDraw();grow()},100));
/* ---- подсказки: город отдельно, улица и дом отдельно (Артём 29.12). Обе строки устроены одинаково: SUGF(поле, список, что делать).
   o.min — с какой буквы искать, o.ask(q) — список [{v — что видно, h:false — улица ещё без дома}], o.pick(x) — выбрано, o.typed(q) — правят, o.plain(q) — подсказки не ответили, o.none(q) — ничего не нашлось */
const NOTE=t=>Object.assign(document.createElement('p'),{textContent:t}),SUGL=(w,b)=>shipApi('/stock?ship='+w,b,1500,9000).then(j=>{if(!j||!j.ok||!Array.isArray(j.list))throw 0;return j.list.filter(x=>x&&typeof x.v==='string')});
function SUGF(inp,box,o){let tm,L=[],n=0,seen=0,gen=0,again='',got='',wt,held=null,late=null;
 /* сбой подсказки не выключает: следующая буква спрашивает снова (запись Артёма с айфона 24.12) */
 const off=!SUG,away=()=>{const a=document.activeElement;return a!==inp&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&!/^(radio|checkbox)$/.test(a.type)},
  hide=()=>{box.hidden=true;inp.setAttribute('aria-expanded','false')},
  say=t=>{L=[];box.replaceChildren(NOTE(t));box.hidden=false;inp.setAttribute('aria-expanded','true')},
  wait=my=>{clearTimeout(wt);wt=setTimeout(()=>{if(my!==n||away()||L.length&&!box.hidden||held)return;say(o.wait)},900)};
 const show=v=>{if(held){late=v;return}if(!v.length)return est()?hide():say(o.none(inp.value.trim()));L=v;
  box.replaceChildren(...v.map(x=>{const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.setAttribute('role','option');b.textContent=x.v;b._x=x;b.onclick=()=>pick(x);return b}));
  if(DDN){const p=NOTE(DDN);p.className='ddn';box.append(p)}box.hidden=false;inp.setAttribute('aria-expanded','true')};
 /* выбрали улицу без дома: курсор остаётся в поле, сразу показываем её дома. Домов нет: просим дописать номер, чужих улиц не показываем */
 const kids=x=>{const my=++n;gen++;hide();if(off)return;wait(my);const place=/^(г|гор|с|д|п|пгт|рп|обл|р-н|тер|снт|мкр|поселение|деревня|поселок|село) |(обл|край|р-н|респ)$/i.test(x.v.split(', ').pop());
   o.kids(x,place).catch(()=>[]).then(l=>{if(my!==n)return;clearTimeout(wt);if(away())return;if(l.length)return show(l);say(place?'Теперь допишите улицу и номер дома.':'Теперь допишите номер дома.')})};
 const pick=x=>{n++;gen++;clearTimeout(tm);clearTimeout(wt);late=null;inp.parentNode.classList.remove('need');const more=x.h===false;got=inp.value=x.v+(more?', ':'');PICK_(inp,got);hide();o.pick(x,more);if(more)kids(x);else inp.blur()};
 /* подсказок нет: принимаем так, как набрали */
 const plain=q=>{hide();L=[];if(!est()&&q&&inp.value.trim()===q)o.plain(q)};
 const find=q=>{const my=++n;if(q.length<o.min&&!COPY)return hide();if(off)return plain(q);
   wait(my);const g=gen;
   /* связь медленная: ответ на прежние буквы тоже показываем, если слово просто дописывают */
   o.ask(q).then(l=>{const now=inp.value.trim().toLowerCase();if(g!==gen||my<seen||my!==n&&!(l.length&&now.startsWith(q.toLowerCase())))return;seen=my;again='';clearTimeout(wt);if(!away())show(l.slice(0,7))})
    .catch(()=>{if(my!==n)return;clearTimeout(wt);plain(q);if(again!==q){again=q;setTimeout(()=>{if(my===n&&inp.value.trim()===q&&!away())find(q)},2500)}})};
 inp.oninput=()=>{if(late_(inp))return;if(/\n/.test(inp.value))inp.value=inp.value.replace(/\s*\n\s*/g,' ');grow();$('oerr').hidden=true;n++;got='';clearTimeout(tm);clearTimeout(wt);const q=inp.value.trim();o.typed(q);if(!q)hide();else tm=setTimeout(()=>find(q),300);payDraw(totals())};
 inp.onfocus=()=>{const q=inp.value.trim();if(COPY&&!q||q&&inp.value!==got)find(q)};
 inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(est()){clearTimeout(tm);n++;hide()}else if(!box.hidden&&L.length)pick(L[0])}else if(e.key==='Escape'&&!box.hidden){gen++;e.preventDefault();hide()}};
 document.addEventListener('click',e=>{if(!e.target.closest('#oship'))hide()});
 /* айфон: кнопка в списке фокус не берёт, он уходит на окно корзины. Закрываем список только при переходе в другое поле, иначе нажатие по строке пропадает (Артём 24.12, 07:40Z) */
 document.addEventListener('focusin',()=>{if(away())hide()});
 box.addEventListener('mousedown',e=>e.preventDefault());
 /* касание: выбираем, когда палец поднят на той же строке и не сдвинулся; провёл пальцем — это прокрутка. Пока палец на списке, список под ним не меняется */
 const free=()=>{held=null;if(late){const v=late;late=null;show(v)}};
  box.addEventListener('touchstart',e=>{const t=e.touches[0],b=e.target.closest('button');held=e.touches.length===1&&b?{b,x:t.screenX,y:t.screenY}:{}},{passive:true});
  box.addEventListener('touchmove',e=>{const t=e.touches[0];if(held&&held.b&&Math.hypot(t.screenX-held.x,t.screenY-held.y)>12)held={}},{passive:true});
  box.addEventListener('touchcancel',free);
  box.addEventListener('touchend',e=>{const b=held&&held.b;if(b&&b._x){if(e.cancelable)e.preventDefault();ghost=Date.now()+400;held=null;pick(b._x)}else free()});
 return{hide,clear(){n++;gen++;clearTimeout(tm);clearTimeout(wt);got=inp.value='';hide()}}}
{const DC=[...new Set(DA.map(x=>x[0].split(/, (?=ул\.|где )/)[0]))],low=v=>v.toLowerCase().replace(/ё/g,'е'),drop=()=>{SHIP.seq++;SHIP.busy=false;SHIP.key=''};
 /* прежний сервер отдаёт адреса вперемешку: оставляем часть до города включительно («Краснодарский край, г Туапсе») */
 const cityOf=v=>{const P=v.split(', ');let k=-1;P.forEach((p,i)=>{if(/^(г|пгт|рп|дп|кп|с|д|п|ст-ца|ст|х|аул|сл|село|деревня|пос[её]лок|станица|хутор)\.? (?!\d)/i.test(p))k=i});return k<0?'':P.slice(0,k+1).join(', ')};
 const cities=(q,l)=>{const w=low(q).split(/[\s,.]+/).filter(t=>t.length>1&&!/^(обл|край|респ|гор|пгт)/.test(t)),o=new Set();for(const x of l){const c=cityOf(x.v);if(c&&w.every(t=>low(c).split(/[\s,-]+/).some(p=>p.startsWith(t)||t.includes('-')&&low(c).includes(t))))o.add(c)}return[...o].map(v=>({v}))};
 const cAsk=q=>COPY?Promise.resolve(DC.filter(v=>low(v).includes(low(q))).map(v=>({v}))):shipSrv().then(two=>two?SUGL('city',{q}):SUGL('suggest',{q:'г '+q}).then(l=>{const r=cities(q,l);return r.length?r:SUGL('suggest',{q}).then(l=>cities(q,l))}));
 let base='',bv='';
 const setC=c=>{if(!SHIP.c||SHIP.c.v!==c.v){drop();SHIP.rg=SHIP.q=null;SHIP.pt='';SHIP.a=null;base='';S.clear()}SHIP.c=c;payDraw(totals());if(wantA()&&!SHIP.a)need('oaddr')};
 cityOk=()=>!!SHIP.c&&$('ocity').value.trim()===SHIP.c.v;
 const K=SUGF($('ocity'),$('ocil'),{min:2,wait:'Ищу город…',ask:cAsk,pick:x=>setC({v:x.v,k:x.k||''}),plain:q=>setC({v:q,p:1}),
  typed:q=>{if(SHIP.c&&SHIP.c.v!==q){drop();SHIP.c=SHIP.a=SHIP.rg=SHIP.q=null;base='';S.clear()}},
  none:q=>COPY?'На копии работают только учебные города: Москва, Химки, Верхоянск (туда не возят).':/[\d,]/.test(q)?'Здесь нужен только город. Улицу и дом укажете ниже.':'Такой город не нашёлся. Проверьте название.'});
 /* улица ищется только внутри выбранного города, сам город в строке не повторяем */
 const inC=l=>{let c=SHIP.c?SHIP.c.v+', ':'';/* город принят как набран («Тверь»), а подсказки снова отвечают: берём его полное имя из первой строки */if(SHIP.c&&SHIP.c.p){const g=l.map(x=>cityOf(x.v)).find(g=>g&&low(g).split(', ').pop().endsWith(low(SHIP.c.v)));if(g)c=g+', '}return l.filter(x=>x.v.startsWith(c)&&x.v.length>c.length||SHIP.srv===2&&!SHIP.c.p&&x.v!==SHIP.c.v).map(x=>({v:x.v.startsWith(c)?x.v.slice(c.length):x.v,f:x.v,h:x.h}))},
  sAsk=q=>{if(!SHIP.c)return Promise.resolve([]);const c=SHIP.c;if(COPY)return Promise.resolve(inC(DA.filter(x=>x[0].startsWith(c.v+', ')).map(x=>({v:x[0]}))).filter(x=>low(q).split(/[\s,.]+/).every(t=>low(x.v).includes(t))));return(SHIP.srv===2&&c.k?SUGL('street',{k:c.k,q}):SUGL('suggest',{q:c.v+', '+q})).then(l=>SHIP.c===c?inC(l):[])};
 const flat=q=>base&&q.startsWith(base)&&/^([\s,]|$)/.test(q.slice(base.length))&&!/^[\s,]+(к|корп|корпус|стр|строение|лит|литера?|вл|соор)\.?\s*[\dа-я]*\d/i.test(q.slice(base.length))?{v:bv+q.slice(base.length),q:bv}:null;
 addrOk=()=>{const a=SHIP.a,r=shipQ('car');return !!(a&&base&&(a.q===bv||a.v===bv)&&!(reg()&&reg().why==='addr')&&!(r&&(r.addr||r.no&&shipQ('truck').no)))};
 const S=SUGF($('oaddr'),$('oadl'),{min:1,wait:'Ищу улицу…',ask:sAsk,
  /* «, д» в запросе значит «дальше дом» (проверено на живой DaData 24.12); в поле эту букву не пишем */
  kids:(x,place)=>sAsk(x.v+(place?' ':', д')).then(l=>l.filter(y=>y.v.startsWith(x.v+', '))),
  pick:(x,more)=>{if(more){SHIP.a=null;base=''}else{base=x.v;bv=x.f;SHIP.a={v:x.f}}payDraw(totals())},
  plain:q=>{if(SHIP.a||!SHIP.c)return;SHIP.a={v:SHIP.c.v+', '+q};payDraw(totals())},
  typed:q=>{const f=flat(q);if(!f&&!far())drop();SHIP.a=f},
  none:()=>'Такая улица не нашлась. Проверьте название и номер дома.'});
 const hide=()=>{K.hide();S.hide()};
 for(const k of['car','truck'])$(SI[k]).onchange=()=>{$('oerr').hidden=true;SHIP.s=k;SHIP.y=true;payDraw(totals());if(SHIP.c&&!SHIP.a)point(['oaddr','Впишите улицу и дом'])};
 $('oreg').addEventListener('click',e=>{const l=e.target.closest('.shc.no');if(l&&SHIP.c&&!SHIP.a&&wantA())point(['oaddr','Впишите улицу и дом'])});
 $('oreg').addEventListener('change',e=>{const k=e.target.dataset.k;if(k){$('oerr').hidden=true;SHIP.s=k;SHIP.y=true;payDraw(totals());if(wantA()&&!SHIP.a)need('oaddr')}});
 $('oreg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();SHIP.y=true;if(b.dataset.p){SHIP.pts=false;SHIP.s='pvz';if(b.dataset.p!==reg().pt){SHIP.pt=b.dataset.p;reg().pt=SHIP.pt}}else SHIP.pts=!SHIP.pts;payDraw(totals())});
 for(const k of['ocity','oaddr','ocom'])$(k).addEventListener('focus',()=>{if(SHIP.on&&!SHIP.y){SHIP.y=true;payDraw(totals())}});
 /* оба блока раскрыты всегда, нажатие только ставит галочку и рамку (Артём 24.12, 10:34Z: «как будто я куда-то перескочил»). Нажатый блок остаётся на том же месте экрана */
 const way=y=>{const e=$(y?'owy':'owp'),at=e.getBoundingClientRect().top;$('oerr').hidden=true;hide();SHIP.y=y;payDraw(totals());const D=$('cdlg'),P=$('of').style,miss=()=>Math.round(e.getBoundingClientRect().top-at);P.paddingBottom='';D.scrollTop+=miss();/* окно докручено до конца, а форма стала короче: добираем пустым местом внизу */const m=miss();if(m>0){P.paddingBottom=m+parseFloat(getComputedStyle($('of')).paddingBottom)+'px';D.scrollTop+=m}};
 $('osy').onchange=()=>way(true);$('os0').onchange=()=>way(false);$('oself').onclick=()=>{way(false);$('os0').focus({preventScroll:true});$('owp').scrollIntoView({block:'center'})}}
/* NAM — поле «Имя» (Артём 24.12: 08:29Z «Да, сделай», 10:24Z «чтобы они выдвигались вниз… написал Артем, пробел, и сразу список пропал», 10:25Z про отчество и большую букву, 10:30Z про галочку).
   До четырёх строк списком ПОД полем: раздвигают форму и ничего не закрывают. Имя — из списка частых имён (порядок от частых к редким, на глаз), отчество собирается из мужских имён, в том числе редких,
   фамилия — из реестра (DaData через наш сервер, /stock?ship=fio). Слово вписано целиком (е и ё одна буква) или поставлен пробел — список пропадает. Своё остаётся как написано, сбой молчит */
const NAM=true,NMS='Александр Сергей Елена Татьяна Андрей Дмитрий Алексей Ольга Наталья Анна Екатерина Ирина Владимир Светлана Николай Михаил Иван Евгений Мария Анастасия Юлия Игорь Юрий Максим Виктор Галина Людмила Олег Валентина Надежда Марина Денис Роман Антон Виталий Павел Артём Илья Константин Вячеслав Владислав Виктория Ксения Кирилл Вадим Валерий Дарья Любовь Вера Лариса Алла Оксана Анатолий Василий Никита Станислав Руслан Тимур Георгий Григорий Пётр Борис Егор Даниил Степан Фёдор Лев Матвей Тимофей Евгения Александра Алина Полина Кристина Елизавета София Софья Диана Вероника Маргарита Алёна Валерия Яна Инна Нина Тамара Артур Марат Рустам Ренат Альберт Эдуард Леонид Геннадий Аркадий Семён Яков Глеб Марк Захар Богдан Арсений Ярослав Святослав Раиса Зинаида Жанна Карина Арина Регина Милана Алиса Варвара Ульяна Ева Василиса Лидия Антонина Эльвира Эльмира Гульнара Лилия Альбина Армен Арсен Давид Карен Тигран Ильдар Айдар Дамир Амир Магомед Ахмед Рашид Родион Всеволод Герман Макар Мирон Роберт Филипп Наталия Данила Ангелина Камила Снежана Роза Майя'.split(' ');
/* мужские имена, которых нет выше: редких в подсказку имени не даём, а отчество от них нужно */
const NMR='Ян Адам Азамат Азат Азиз Айк Айрат Акоп Али Алим Альфред Амаяк Анвар Ара Арам Арарат Ардашес Аркан Арманд Арнольд Арсений Арташес Архип Асад Аслан Ашот Багдасар Баграт Баграм Бахтияр Бахыт Булат Вазген Валентин Вальтер Ваган Вагаршак Вагиф Вадим Вардан Вартан Велимир Вениамин Виген Викентий Виль Влас Володар Всеслав Гагик Гайк Гамлет Гарик Гарегин Гаяз Гейдар Генрих Гиви Гурген Гурам Давлат Далер Дамир Данил Демид Демьян Джамал Джемал Джон Дорофей Ерванд Еремей Ефим Ефрем Жорж Заур Зураб Ибрагим Игнат Игнатий Ильгиз Ильяс Иннокентий Иосиф Ипполит Исаак Искандер Исмаил Казимир Каренин Карл Карлен Карп Касим Клим Климент Константин Корней Корюн Лаврентий Лазарь Левон Леон Леонтий Лука Мамед Мамука Манвел Мансур Марлен Мартин Мартирос Мгер Мечислав Микаэл Минас Мкртич Моисей Мурад Мурат Муса Мухаммад Назар Наиль Нарек Натан Нерсес Нестор Никифор Никодим Нодар Норайр Нурлан Овсеп Оганес Октай Омар Оскар Остап Отар Павел Паруйр Патвакан Петрос Платон Прохор Равиль Размик Раис Рамаз Рамиз Рамиль Расим Рауф Рафаэль Рафик Рем Рифат Ришат Рубен Рудольф Рушан Савва Савелий Саид Самвел Самуил Саркис Севак Севастьян Семён Серафим Сергей Серж Серго Соломон Спартак Степан Сурен Тагир Таир Талгат Тарас Теймураз Терентий Тимерлан Тихон Тофик Трофим Умар Фарид Фарух Федот Феликс Фарит Фома Фрунзик Хачатур Хачик Цолак Шалва Шамиль Эдгар Эдвард Эльдар Эльчин Эмиль Эмин Эммануил Эрик Эрнест Юлиан Юлий Юсуф Яков Якуб Янис'.split(' '),NMK='Макс Влад Стас Алекс Ник Саша Дима Миша Паша Коля Вася Юра Лёша Серёжа Женя Катя Аня Оля Таня Лена Наташа Ира Света Маша Даша Настя Юля Вика Люда Люба Надя Галя Лиза Соня Ксюша Рита Костя Слава Гена Боря Гриша Рома Лёня Толя Витя Валера Петя Федя Стёпа Сеня Тёма Ваня Илюша Лиана Нелли Нелля Анжела Анжелика Рузанна Армине Ануш Асмик Гаяне Карине Лусине Наира Нарине Сусанна Эмма Эльза Инесса Изабелла Виолетта Влада Злата Мила Майя Нонна Римма Рената Роксана Стефания Таисия Тая Фаина Эвелина Элина Юлиана Ядвига'.split(' ');
if(NAM&&!COPY){const inp=$('oname'),lab=inp.closest('label'),wrap=document.createElement('div'),box=Object.assign(document.createElement('div'),{id:'onadl',className:'nmc',hidden:true});wrap.className='nmw';lab.before(wrap);lab.htmlFor='oname';wrap.append(lab,inp.parentNode,box);
 box.setAttribute('role','listbox');box.setAttribute('aria-label','Подсказки имени');for(const[k,v]of[['role','combobox'],['aria-expanded','false'],['aria-controls','onadl'],['aria-autocomplete','list']])inp.setAttribute(k,v);
 let tm,n=0,held=null,down=false,ct;const D=$('cdlg'),here=()=>document.activeElement===inp,away=()=>{const a=document.activeElement;return a!==inp&&/^(INPUT|TEXTAREA)$/.test(a.tagName)},low=v=>v.replace(/\s+/g,' ').trim().toLowerCase().replace(/ё/g,'е'),
 /* список сворачивается — форма едет вверх. Поле, куда человек уже перешёл, держим на том же месте экрана */
 hide=()=>{held=null;clearTimeout(ct);if(box.hidden)return;const e=document.activeElement,k=e&&e!==inp&&D.contains(e)&&(box.compareDocumentPosition(e)&4)?e:null,y=k&&k.getBoundingClientRect().top;box.hidden=true;inp.setAttribute('aria-expanded','false');fieldsDraw();if(k)D.scrollTop+=k.getBoundingClientRect().top-y},stop=()=>{n++;clearTimeout(tm);hide()},
 /* пока палец на экране, форму не двигаем: иначе касание попадёт мимо */
 soon=()=>{n++;clearTimeout(tm);clearTimeout(ct);ct=setTimeout(()=>down?soon():hide(),120)};
 /* отчество от имени */
 const PX={'Никита':'Никитич','Илья':'Ильич','Лука':'Лукич','Фома':'Фомич','Кузьма':'Кузьмич','Савва':'Саввич','Данила':'Данилович','Муса':'Мусаевич','Шалва':'Шалвович','Мамука':'Мамукович','Павел':'Павлович','Лев':'Львович','Пётр':'Петрович','Яков':'Яковлевич','Дмитрий':'Дмитриевич','Георгий':'Георгиевич','Али':'Алиевич','Гиви':'Гивиевич','Серго':'Сергоевич','Ара':'Араевич'};
 const otch=(x,f)=>{let v=PX[x];if(!v){if(/ий$/.test(x))v=x.slice(0,-2)+'ьевич';else if(/[йь]$/.test(x))v=x.slice(0,-1)+'евич';else if(/[жшчщц]$/.test(x))v=x+'евич';else if(/[аеёиоуыэюя]$/.test(x))return'';else v=x+'ович'}
  return!f?v:/[ое]вич$/.test(v)?v.slice(0,-2)+'на':/(Иль|Лук|Фом|Кузьм)ич$/.test(v)?v.slice(0,-2)+'инична':v.slice(0,-2)+'ична'};
 const MA=['Никита','Илья','Данила','Савва','Лука','Фома','Кузьма','Муса','Шалва','Мамука','Ара'],fem=x=>/[ая]$/.test(x)&&!MA.includes(x)||x==='Любовь'||x==='Армине'||x==='Нелли',men=[...new Set([...NMS.filter(x=>!fem(x)),...NMR])],KN=new Set([...NMS,...NMR,...NMK].map(low)),
  isO=w=>/(?:[ое]вич|[ое]вна|ична|(?:иль|никит|лук|фом|кузьм|савв)ич)$/.test(w),isF=w=>/(?:ов|ев|ин|ын|ова|ева|ина|ына|ск(?:ий|ая|ой)|цк(?:ий|ая|ой)|их|ых|ко|ук|юк|ян|янц|дзе|швили|ич)$/.test(w);
 let wait=false;
 /* имя дописано? Пока человек печатает — только точное знакомое имя (и целые слова после него); вышел из поля — засчитываем и редкое. Одинокий обрывок частого имени («Арт») не засчитываем и тогда */
 nameOk=(v,done)=>{done=done&&box.hidden;const p=low(v).split(' '),l=p[p.length-1],k=p.slice(0,-1).some(x=>KN.has(x));
  if(p.length===1)return KN.has(l)||done&&!NMS.some(x=>low(x).startsWith(l));
  return done||(k?isO(l)||isF(l)||l.length>2&&box.hidden&&!wait:KN.has(l)||isO(l))};
 /* v — [что вписать, что на строке] */
 let late=null;const show=(v,by)=>{if(held){late=[v,by];return}if(!v.length||away())return hide();
  box.replaceChildren(...v.map(([x,t])=>{const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.setAttribute('role','option');b.textContent=t;b._x=x;b.onclick=()=>pick(x);return b}));if(by)box.append(Object.assign(document.createElement('small'),{textContent:by}));clearTimeout(ct);box.hidden=false;inp.setAttribute('aria-expanded','true');fieldsDraw();
  /* список ушёл под клавиатуру — подвинуть, чтобы он был виден вместе с полем */
  const vv=window.visualViewport,d=box.getBoundingClientRect().bottom+8-(vv?vv.offsetTop+vv.height:innerHeight),m=inp.getBoundingClientRect().top-D.getBoundingClientRect().top-80;if(d>0&&m>0)D.scrollTop+=Math.min(d,m)};
 const pick=x=>{stop();inp.value=x;PICK_(inp,x);fieldsDraw()};
 /* каждое слово с большой буквы. Значение меняем, только если буква правда маленькая: лишняя перезапись сбивает на айфоне подчёркивание, отмену и выделение */
 const big=v=>v.replace(/(^|[\s-])(\p{Ll})/gu,(m,a,b)=>{const c=b.toUpperCase();return a+(c.length===b.length?c:b)}),fix=()=>{const c=big(inp.value);if(c===inp.value)return;const a=inp.selectionStart,b=inp.selectionEnd,f=here();inp.value=c;if(f)inp.setSelectionRange(a,b)};
 for(const t of['compositionend','change'])inp.addEventListener(t,fix);
 const uniq=L=>L.filter((x,i)=>L.findIndex(y=>low(y[1])===low(x[1]))===i);
 /* каждое слово ищем сразу по именам, фамилиям и отчествам, в любом порядке и с каждой буквой заново (Артём 24.12, 11:09–11:11Z: «любых совпадений с любыми фамилиями, именами или отчествами», «Артем» — имя, «Артемо» — Артемов, Артемович).
    Чего в списке ещё нет, то и предлагаем: имя уже вписано — ищем фамилию и отчество, и так далее. Строк до четырёх */
 const ALLN=[...new Set([...NMS,...NMR,...NMK])],SEEN=new Map();
 /* реестр: чтобы он искал фамилии, а не только имена, перед словом ставим имя: уже вписанное или любое подходящее по роду. Ответ короче пяти строк — это всё, что есть: дальше отбираем сами и сервер не дёргаем */
 const reg=(nm,w)=>{for(let k=w.length;k>1;k--){const v=SEEN.get(nm+' '+w.slice(0,k));if(v&&(k===w.length||v.all))return Promise.resolve(v.l.filter(x=>low(x).startsWith(w)))}
   return shipApi('/stock?ship=fio',{q:nm?nm+' '+w:w},1500,6000).then(j=>{if(!j||!j.ok||!Array.isArray(j.list))throw 0;const l=[];
    for(const x of j.list)if(typeof x==='string')for(const t of x.trim().split(/\s+/))if(low(t)!==low(nm)&&low(t).startsWith(w)&&!l.some(y=>low(y)===low(t)))l.push(big(t));
    if(SEEN.size>300)SEEN.clear();SEEN.set(nm+' '+w,{l,all:j.list.length<5});return l})};
 inp.addEventListener('input',e=>{if(late_(inp))return;if(!e.isComposing)fix();const my=++n,q=inp.value.replace(/\s+/g,' ').trimStart();clearTimeout(tm);wait=false;late=null;if(low(q).length<2||!/^\p{L}+([ '’-]+\p{L}+)* ?$/u.test(q))return hide();
  const p=q.split(' '),last=p[p.length-1],w=low(last),pre=p.slice(0,-1),lp=pre.map(low);if(p.length>3||w.length<2)return hide();
  const put=x=>[[...pre,x].join(' '),x],nm=lp.find(x=>KN.has(x)),hasO=lp.some(isO),sur=lp.find(x=>x!==nm&&!isO(x)),
   /* род: по имени, отчеству или фамилии; у одного слова не знаем */
   nmx=nm&&ALLN.find(x=>low(x)===nm),g=nmx?(fem(nmx)?'f':'m'):hasO?(lp.some(x=>/на$/.test(x)&&isO(x))?'f':'m'):sur?(/(?:[оеи]в|ин|ын)а$|ая$/.test(sur)?'f':/(?:[оеи]в|ин|ын|ий|ой)$/.test(sur)?'m':''):'',
   ex=!nm&&(NMS.find(x=>low(x)===w)||!NMS.some(x=>low(x).startsWith(w))&&ALLN.find(x=>low(x)===w)),L=[];
  if(!nm){const ok=x=>low(x).startsWith(w)&&low(x)!==w&&(!g||(g==='f')===fem(x)),a=NMS.filter(ok),b=!ex&&!a.length&&w.length>3?[...NMR,...NMK].filter(ok):[];if(ex)L.push(ex);L.push(...[...a,...b].slice(0,ex?1:w.length<4&&!pre.length?3:2))}
  const N=L.length;
  if(!hasO&&!isO(w)&&(w.length>3||nm||ex||sur||!N)){const O=[];for(const f of g?[g==='f']:[false,true])for(const x of men){const v=otch(x,f);if(v&&low(v).startsWith(w)&&!O.some(y=>low(y)===low(v)))O.push(last+v.slice(last.length))}
   if(!g)O.sort((a,b)=>/на$/.test(a)-/на$/.test(b));
   /* редкое отчество, которого нет в списке: «…ов» и «…ев» дописываем сами */
   const m=!O.length&&w.length>5&&pre.length&&w.match(/^(.+[ое]в)(?:и|н)?$/);if(m)O.push(big(m[1])+(g==='f'?'на':'ич'));
   if(!g&&O.length>1){const y=O.find(x=>/на$/.test(x));L.push(O[0],...(y&&!N&&low(y).slice(0,-2)===low(O[0]).slice(0,-2)?[y]:O.slice(1,N?1:2)))}else L.push(...O.slice(0,N?1:2))}
  const out=(A,by)=>{A=uniq(A.map(put)).slice(0,4);const same=A.some(x=>low(x[1])===w);
    /* слово дописано. Первое: пока есть, чем продолжить, список остаётся до пробела. Дальше — пропадает сразу */
    if(same&&(pre.length||A.length<2))return hide();show(A.filter(x=>low(x[1])!==w||x[1]===ex),by)};
  out(L);if(sur&&(nm||N)||isO(w)||w.length<3||away())return;wait=true;
  const fin=G=>{if(my!==n)return;wait=false;if(G.length)out([...L.slice(0,3),...G],'DaData');fieldsDraw()},none=()=>[];
  tm=setTimeout(()=>{(sur?Promise.resolve([]):reg(nmx||(g==='f'||!g&&/(?:[оеи]в|ин|ын)а$/.test(w)?'Анна':'Иван'),w)).catch(none)
    /* ни имени, ни фамилии: спрашиваем ещё раз одним словом, вдруг это редкое имя */
    .then(G=>G.length||N||nm||my!==n?G:reg('',w).catch(none)).then(fin)},250)});
 /* закрываем: имя целиком, пробел, выбор, другое поле, касание мимо. Снова откроется, только когда имя правят */
 inp.addEventListener('keydown',e=>{if(e.key==='Enter')stop();else if(e.key==='Escape'&&!box.hidden){e.preventDefault();stop()}});
 /* клавиатуру убрали — список остаётся, по нему можно нажать; ушли в другое поле — закрываем */
 document.addEventListener('focusin',()=>{if(away())soon()});
 let at=null;document.addEventListener('pointerdown',e=>{down=true;at={x:e.screenX,y:e.screenY}},true);
 document.addEventListener('pointercancel',()=>{down=false},true);
 document.addEventListener('pointerup',e=>{down=false;if(!box.hidden&&e.target!==inp&&!box.contains(e.target)&&at&&Math.hypot(e.screenX-at.x,e.screenY-at.y)<12)soon()},true);
 box.addEventListener('mousedown',e=>e.preventDefault());
 /* касание: выбираем, когда палец поднят на той же строке и не сдвинулся; провёл пальцем — это прокрутка */
 box.addEventListener('touchmove',e=>{const t=e.touches[0];if(held&&at&&Math.hypot(t.screenX-at.x,t.screenY-at.y)>12)held=null},{passive:true});
 box.addEventListener('touchstart',e=>{held=e.touches.length===1?e.target.closest('button'):null},{passive:true});box.addEventListener('touchcancel',()=>free());
 const free=()=>{held=null;if(late){const v=late;late=null;show(...v)}};
 box.addEventListener('touchend',e=>{const b=held;if(b){held=null;late=null;if(e.cancelable)e.preventDefault();ghost=Date.now()+400;pick(b._x)}else free()})}
/* подсказки и цена: сначала обычный адрес сервера; молчит или сбой — сразу второй путь, берём первый ответ. Запомненный запасной порт (см. начало файла) тут не ловушка: основной путь пробуем всегда */
const shipApi=(path,body,next,ms)=>new Promise((res,rej)=>{const H='https:/'+'/vm2612045462.vds.ru',K='fr-b8',cs=[];let sp=0;try{sp=Date.now()-(+sessionStorage.getItem(K)||0)<6e5}catch(e){}
  const P=sp?[':8443','']:['',':8443'];let k=0,bad=0,t2;const tm=setTimeout(()=>end(rej),ms);let fin=false;
  const end=(f,v)=>{if(fin)return;fin=true;clearTimeout(tm);clearTimeout(t2);cs.forEach(c=>c.abort());f(v)};
  const go=()=>{if(fin||k>1)return;const port=P[k++],c=new AbortController();cs.push(c);clearTimeout(t2);if(k<2)t2=setTimeout(go,next);
    fetch(H+port+path,body?{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}:{cache:'no-store',signal:c.signal}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{if(!port)try{sessionStorage.removeItem(K)}catch(e){}end(res,j)}).catch(()=>{if(fin)return;if(++bad>1)end(rej);else go()})};
  go()});
const payApi=(path,body,ms)=>{const c=new AbortController(),tm=setTimeout(()=>c.abort(),ms||20000);
  return window.__FRF(path,body?{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}:{cache:'no-store',signal:c.signal}).then(r=>r.json()).finally(()=>clearTimeout(tm))};
/* 23.12 МАКЕТ, только на копии: заказ с двух складов. Чей склад списываем, туда и платёж за товар вместе с доставкой. Название получателя на сайте не пишем: покупатель увидит его на странице банка (Артём 23.12, 18:33Z).
   Товар есть у обеих: фирмы чередуются (здесь по счётчику в браузере, в работе — на сервере). Нет целиком ни у одной: два платежа, доставка целиком в первом.
   Деление включается отдельно: SPLIT, на копии ?delenie=0 выключает. Остатки по фирмам учебные: треть у второй. ?primer=1 — учебная цена товара 10 000 ₽ для картинки. */
const QP=new URLSearchParams(location.search),FK='franmer-kopiya-firma';
/* фразу выбрал Артём 23.12, 18:28Z */const FR2=COPY?'Товар лежит на двух складах, поэтому оплата двумя частями.':null,SPLIT=COPY&&QP.get('delenie')!=='0';
const onB=x=>Math.floor((x.q||0)/3),onA=x=>(x.q||0)-onB(x),fits=(L,f)=>L.every(l=>l.n<=f(l.x));
const turn=()=>{try{return localStorage.getItem(FK)==='1'?1:0}catch(e){return 0}},nextTurn=()=>{try{localStorage.setItem(FK,turn()?'0':'1')}catch(e){}};
/* 0 или 1 — продавец, -1 — целиком нет ни у одной, null — не копия или пусто */
function seller(){const L=lines();if(!COPY||!L.length)return null;if(PRIMER)return 1;const a=fits(L,onA),b=fits(L,onB);return a&&b?turn():a?0:b?1:-1}
/* деление выключено, а целиком нет ни у одной: говорим, сколько можно купить одним платежом */
function lack(){if(SPLIT||seller()!==-1)return '';const L=lines(),w=f=>L.reduce((s,l)=>s+price(l.x)*Math.min(l.n,f(l.x)),0),f=w(onA)>=w(onB)?onA:onB;
  return 'Такого количества сейчас нет. Можно купить: '+L.filter(l=>l.n>f(l.x)).map(l=>l.x.n+', '+f(l.x)+' '+ed(l.x)).join('; ')+'. Уменьшите количество.'}
function twoParts(){if(!SPLIT||seller()!==-1)return null;const L=lines(),A=L.map(l=>({x:l.x,n:Math.min(l.n,onA(l.x)),of:l.n})),B=L.map((l,i)=>({x:l.x,n:l.n-A[i].n,of:l.n})),d=SHIP.on?shipSum():0;
  return[A,B].map((K,i)=>{K=K.filter(l=>l.n>0);return{L:K,s:K.reduce((s,l)=>s+price(l.x)*l.n,0)+(i?0:d),d:i?0:d}})}
function partsHtml(P,paid){return '<ol class="p2">'+P.map((p,i)=>'<li class="'+(i<paid?'ok':i===paid?'now':'')+'"><i>'+(i<paid?'✓':i+1)+'</i><div><b>Часть '+(i+1)+'</b><span>'+(lines().length===1?p.L[0].n+' '+ed(p.L[0].x)+' из '+p.L[0].of:p.L.map(l=>esc(l.x.n)+', '+l.n+' '+ed(l.x)).join('<br>'))+'</span>'+(p.d?'<em>с доставкой за '+rub(p.d)+'</em>':'')+'</div><div class="r"><b>'+rub(p.s)+'</b>'+(paid==null?'':'<span>'+(i<paid?'Оплачено':'Не оплачено')+'</span>')+'</div></li>').join('')+'</ol>'}
function payTwo(P,paid,bad){const all=paid>=2,z=P[0].s+P[1].s;
  if(all){const h=partsHtml(P,2);C={};save();syncCart();const d=payBox('ok','Весь заказ оплачен',['Заказ № ТЕСТ на '+rub(z)+'.','Вопросы по заказу: +7 (495) 565-32-70.'],[['Готово',payClose]]);d.querySelector('h3').insertAdjacentHTML('afterend',h);return}
  const d=payBox(bad?'no':'wait',bad?'Часть '+(paid+1)+' не оплачена':'Осталось оплатить часть 2',[],[]);
  d.insertAdjacentHTML('beforeend',partsHtml(P,paid)+'<button type="button" class="p2go"><b>Оплатить часть '+(paid+1)+': '+rub(P[paid].s)+'</b><span>картой или по СБП</span></button><p class="cpy">Вопросы по заказу: +7 (495) 565-32-70.</p>');d.querySelector('.p2go').onclick=()=>bankTwo(P,paid)}
function bankTwo(P,paid){payBox('wait','Здесь откроется страница банка',['Часть '+(paid+1)+' из 2, к оплате '+rub(P[paid].s)+'.','Это копия для проверки, деньги не списываются.'],[['Оплата прошла',()=>payTwo(P,paid+1)],['Не прошла',()=>paid?payTwo(P,paid,true):payShow({st:'fail'})]])}
function twoDraw(on){let e=$('opart');if(!e){e=document.createElement('div');e.id='opart';e.className='p2w';$('opay').before(e)}
  const P=on?twoParts():null,no=on?lack():'';e.hidden=!P&&!no;e.classList.toggle('no',!!no);if(no)e.textContent=no;if(!P)return null;e.innerHTML='<h4>'+FR2+'</h4>'+partsHtml(P);return P}
const HOW=$('ohow').textContent;
/* способ оплаты: СБП первым и сразу выбран (Артём 29.12, 23:44: «СБП должно быть наверху»). На странице Робокассы порядок поменять нельзя, поэтому выбирают здесь, а она открывается с выбранным способом (IncCurrLabel, в подпись не входит).
   Названия — из её GetCurrencies для нашего магазина; СБП там до 1 000 000 ₽, дороже остаётся карта */
const SBPMAX=1e6,opmQ=v=>$('opm').querySelector('[value='+v+']'),payBy=()=>opmQ('SBP').checked?'SBP':'BankCard';let opmMine=false;
$('opm').addEventListener('change',()=>{opmMine=true;payDraw(totals())});
function opmDraw(z){const e=opmQ('SBP'),no=z>SBPMAX;e.disabled=no;e.parentNode.classList.toggle('no',no);e.parentNode.querySelector('i').textContent=no?'до 1 000 000 ₽':'через приложение банка';if(no)opmQ('BankCard').checked=true;else if(!opmMine)e.checked=true;$('opm').hidden=$('opay').hidden||tgOn(z)}
function payDraw(t){fieldsDraw();holDraw();const can=t.s>0&&!t.ask,on=(PAY.on||SHOW)&&can,snd=SEND&&!(PAY.on&&can);$('opay').hidden=!on;const real=PAY.on&&can;$('ohowp').hidden=!real;$('ohow').hidden=real;$('ohow').textContent=snd?HOW:'Вопросы и заказ по телефону: +7 (495) 565-32-70.';
  const sh=on&&SHIP.on;if(sh&&SHIP.y)shipAsk();const A=sh?askW():null;if(A){$('opay').hidden=$('ohowp').hidden=true;$('ohow').hidden=false;$('ohow').textContent='Сейчас платить не нужно. '+(A.w==='nogo'?'Проверим, сможем ли доставить, и сообщим цену.':'Посчитаем доставку и сообщим вам.')}const d=sh?shipSum():0;const po=PICK&&!sh&&can;$('oship').hidden=!sh&&!po;$('oship').classList.toggle('po',po);$('oship').querySelector('h4').textContent=po?'Можно забрать самому':'Как получить заказ';if(po){$('owp').classList.add('on');$('os0').checked=true}$('osum').hidden=!sh;$('oobtn').hidden=!snd&&!A;$('ocoml').textContent=sh?'Комментарий к адресу':'Адрес доставки или комментарий';$('ocom').placeholder=sh?'Подъезд, этаж, как проехать':'';comPlace(sh);grow();$('cdlg').classList.toggle('sh',sh);
  if(sh){shipDraw();const D=d,w=!SHIP.y?'Самовывоз со склада':D?(SHIP.s==='pvz'?'Доставка в пункт выдачи':SHIP.s==='door'?'Доставка до двери':'Доставка, '+SV[SHIP.s].toLowerCase()):'Доставка',r=!SHIP.y?'0 ₽':D?rub(D):SHIP.busy?'считаю…':!SHIP.c?'укажите город':wantA()&&!SHIP.a?'укажите улицу и дом':A?(A.w==='nogo'?'уточним':'посчитаем'):shipStop()?(reg()?(reg().why==='addr'?'нужен дом':reg().why==='chem'?'только со склада':'не посчитана'):shipBad(shipQ(SHIP.s||'car'))):reg()?'выберите, куда':'выберите машину';
    $('osum').innerHTML='<p><span>Товары</span><b>'+rub(t.s)+'</b></p><p'+(D?' class="dl"':'')+'><span>'+w+'</span><b>'+(D&&est()?'<small>примерно</small>':'')+r+'</b></p><p class="all"><span>'+(A?'Итого без доставки':'Итого')+'</span><b>'+(D&&est()?'<small>примерно</small>':'')+rub(t.s+D)+'</b></p>'}
  if(!PAY.busy){$('opay').querySelector('b').textContent='Оплатить '+rub(t.s+d);opmDraw(t.s+d);$('opay').querySelector('span').innerHTML=(d?'<b class="dp">с доставкой</b>':'')+(payBy()==='SBP'?'по СБП':'банковской картой');
    const P=twoDraw(on);if(P)$('opay').querySelector('b').textContent='Оплатить часть 1: '+rub(P[0].s);
    const st=sh?shipStop():'',ask=sh&&SHIP.y&&!d&&!st?shipErr():'';let e=$('ostop');if(!e){e=document.createElement('p');e.id='ostop';e.className='ostop';e.setAttribute('role','status');$('opay').before(e)}
    /* согласие с условиями доставки: только при доставке Яндексом, по умолчанию не стоит (Артём 23.12, 19:09Z) */
    let g=$('oagr');if(!g){g=document.createElement('label');g.id='oagr';g.className='agr';g.innerHTML='<input type="checkbox" id="oagc"><span>Согласен с <a href="pravila-oplaty-i-vozvrata.html#dostavka-yandeksom" target="_blank" rel="noopener">условиями доставки</a></span>';e.before(g);$('oagc').onchange=()=>{$('oerr').hidden=true;payDraw(totals())}}
    let bu=$('obur');if(!bu){bu=document.createElement('label');bu.id='obur';bu.className='agr';bu.innerHTML='<input type="checkbox" id="obuc"><span>Знаю, что беру товар б/у со следами износа. <a href="bu-tovary.html" data-bu>Что важно знать</a></span>';e.before(bu);$('obuc').onchange=()=>{$('oerr').hidden=true;payDraw(totals())}}
    bu.hidden=!lines().some(l=>l.x.u);if(bu.hidden)$('obuc').checked=false;
    g.hidden=!d;const na=!!d&&!$('oagc').checked;const nr=!!st&&!!reg()&&reg().why==='chem';e.classList.toggle('soft',!!ask||nr);e.classList.toggle('calm',!!ask||nr);
    /* строки «поставьте галочку» нет (Артём 30.12: «Розовым обводится. Такой это было красивее»): нажал «Оплатить» без неё — плашка подсвечивается розовым, как пустое поле */
    e.hidden=!st&&!ask;e.textContent=st?(nr?'':'Оплатить пока нельзя. ')+st:ask?ask:'';if(st||ask){$('opay').querySelector('b').textContent='Оплатить';$('opart').hidden=true}
    const short_=on&&stkDraw();if(A&&!sending)$('of').querySelector('.go').disabled=short_;$('opay').disabled=on&&(short_||!!lack()||!!st||SHIP.busy&&!!ask);missDraw();tgDraw(t.s+d)}
  $('ovoz').hidden=$('opay').hidden;if(sh)grow()}
function payErr(m){$('oerr').hidden=false;$('oerr').textContent=m;try{$('oerr').scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}}
const PIC={ok:'<circle cx="48" cy="48" r="48" fill="#2f8a3e"/><path d="M27 50l14 14 28-31" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',no:'<circle cx="48" cy="48" r="48" fill="#e3262f"/><path d="M33 33l30 30M63 33L33 63" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>',wait:'<circle cx="48" cy="48" r="48" fill="#2670d6"/><path d="M48 26v24l15 10" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'};
function payBox(k,h,ps,bs){const d=document.createElement('div');d.className='rbox '+(k==='ok'?'ok':'pay');d.setAttribute('role','status');d.innerHTML='<svg class="ic" viewBox="0 0 96 96" aria-hidden="true">'+PIC[k]+'</svg><h3></h3>';d.querySelector('h3').textContent=h;
  ps.forEach(t=>{const p=document.createElement('p');p.textContent=t;d.append(p)});
  bs.forEach(([t,f])=>{const b=document.createElement('button');b.type='button';b.className='rb';b.textContent=t;b.onclick=f;d.append(b)});
  $('of').hidden=true;$('cbody').replaceChildren(d);if(!$('cdlg').open)$('cdlg').showModal();$('cdlg').querySelector('.dbody').scrollTop=0;return d}
const payBack=()=>drawCart(),payClose=()=>$('cdlg').close();
function payShow(j){
  if(j.st==='paid'){window.__FRF('/q.json',{cache:'no-store'}).then(r=>r.json()).then(q=>{if(q&&q.q)stkTake(q.q)}).catch(()=>{});if(!TEST&&!j.test)ecm('purchase',lines(),{id:'p'+j.no});{const z=zakLS().find(x=>x.t===j.t);/* пока шла оплата, набрали другую корзину: её не трогаем */if(!z||!z.items||z.items.map(i=>i.id+i.q).sort().join()===lines().map(l=>l.x.id+l.n).sort().join())C={}}SHIP.c=SHIP.a=SHIP.q=SHIP.rg=null;SHIP.key='';SHIP.s='';$('ocity').value=$('oaddr').value='';for(const k of['oagc','obuc'])if($(k))$(k).checked=false;save();syncCart();try{localStorage.removeItem(PK)}catch(e){}
    if(j.t&&!COPY){try{const a=zakLS(),z=a.find(x=>x.t===j.t);if(z){z.st='paid';z.no=j.n||j.no}else a.unshift({t:j.t,st:'paid',no:j.n||j.no});localStorage.setItem(ZK,JSON.stringify(a.slice(0,10)))}catch(e){}payBox('ok','Оплата прошла',['Открываем ваш заказ…'],[]);return location.replace(ROOT+'zakaz.html#'+j.t)}
    const d=payBox('ok','Оплата прошла',[(j.test?'Это пробный платёж, деньги не списаны. ':'')+'Заказ № '+j.no+' на '+rub(j.sum)+' оплачен.',j.ship?'Доставка: '+(SV[j.ship.s]||'').toLowerCase()+', '+j.ship.v+'.':'Самовывоз со склада.'],[['Готово',payClose]]);if(j.ship)d.querySelectorAll('p')[1].className='dl'}
  else if(j.st==='fail'){try{localStorage.removeItem(PK)}catch(e){}payBox('no','Оплата не прошла',['Банк не подтвердил оплату. Товары остались в корзине.'],[['Вернуться в корзину',payBack]])}
  else payBox('wait','Ждём ответ банка',['Банк ещё не подтвердил оплату. Если вы уже заплатили, второй раз платить не нужно.'],[['Проверить ещё раз',()=>payCheck(j.t)]]);
}
/* no — вернулись со страницы оплаты без подтверждения: один раз спрашиваем сервер и говорим, что оплата не прошла */
/* код заказа отправляем в теле запроса: в адресе он остался бы в журнале сервера. Сервер ещё старый (до ZK_V 2) — спрашиваем по-прежнему */
const zakAsk=(t,ms)=>payApi('/stock?pay=status',{t},ms).then(j=>j&&j.st?j:Promise.reject()).catch(()=>payApi('/stock?pay=status&t='+encodeURIComponent(t),null,ms));
function payCheck(t,n,no){n=n||0;if(!n)payBox('wait','Проверяем оплату',['Это займёт несколько секунд.'],[]);
  zakAsk(t).catch(()=>({st:'wait'})).then(j=>{
    if((!j||!j.st||j.st==='wait')&&n<(no?1:8))return setTimeout(()=>payCheck(t,n+1,no),3000);
    if(no&&(!j||!j.st||j.st==='wait'))return payShow({st:'fail'});
    payShow(Object.assign({st:'wait'},j,{t}))})}
function payDemo(t){const P=twoParts();if(P)return bankTwo(P,0);
  const i=shipInfo(),z=t.s+(i?i.sum:0);payBox('wait','Здесь откроется страница банка',['К оплате '+rub(z)+(i?', из них доставка '+rub(i.sum):'')+'. Покупатель выберет карту или СБП.','Это копия для проверки, деньги не списываются.'],[
  ['Оплата прошла',()=>{nextTurn();payShow({st:'paid',no:'ТЕСТ',sum:z,ship:i&&{s:i.s,v:i.addr.v}})}],['Не прошла',()=>payShow({st:'fail'})]])}
/* не хватает адреса или машины: кнопка ведёт туда */
$('opay').onclick=()=>{const m0=PAY.busy||sending?null:missing();if(m0)return point(m0);if(PAY.busy||sending||!check())return;const se=shipErr();if(se)return payErr(se);
  const b=$('opay').querySelector('b'),done=()=>{PAY.busy=false;$('opay').disabled=false;payDraw(totals())};
  PAY.busy=true;STK.seq++;$('opay').disabled=true;b.textContent='Проверяем остатки…';STK.msg='go';STK.sig=stkSig();stkDraw();
  /* надпись держим не меньше 0,9 с: 1С обычно отвечает быстрее, чем её успевают прочитать */
  Promise.all([stkAsk(lines().map(l=>l.x.id),15000),new Promise(r=>setTimeout(r,900))]).then(([q])=>{stkTake(q,1);
    const U=lines().filter(l=>typeof q[l.x.id]!=='number');PAY.busy=false;
    if(stkShort().length){drawCart();return stkSay('short')}
    if(U.length){STK.unk=U.map(l=>l.x.n).join('; ');done();return stkSay('unk')}
    if(COPY){STK.msg=null;stkDraw();return payDemo(totals())}
    if(!PAY.on){done();return stkSay('ok')} /* банк ещё не подключён: проверка настоящая, дальше страницы оплаты пока нет */
    STK.msg=null;stkDraw();payGo(b,done)}).catch(()=>{done();stkSay('fail')})};
/* «Тянулка» (Артём 30.12, 10:06: «А может так сделать?», «Тянулку», «Сразу на сбп»): плашку СБП тянут вправо до конца, и открывается оплата. Карта ниже отдельной кнопкой.
   10:49: «если дедушка пытается на кнопку нажать… она должна как-то сразу подсветиться… розовым… и написать ему: потяните вправо», «И выкладывай на рабочий»: простое нажатие не платит, плашка розовеет, бегунок показывает движение.
   Со второго нажатия под ней обычная кнопка: кому тянуть трудно, заплатит ей. Enter и пробел работают сразу. Кнопка та же #opay, порядок проверок не менялся: пока PAY.busy, второе движение ничего не делает.
   Видна всем; что происходит после движения, решает PAY.on, как у прежней «Оплатить». Знак СБП — готовый файл с сайта Робокассы (img/sbp-znak.png), не менять: цвета, пропорции, белый фон и поля по правилам СБП */
const TG=true,tgOn=z=>TG&&(PAY.on||SHOW)&&z<=SBPMAX;
const tgO=$('opay'),tgK=document.createElement('i'),tgF=document.createElement('u'),tgC=document.createElement('button');
tgK.className='tgk';tgK.setAttribute('aria-hidden','true');tgK.innerHTML='<img src="'+ROOT+'img/sbp-znak.png" alt="" width="56" height="24" draggable="false"><svg viewBox="0 0 12 20" width="11" height="18"><path d="M2.5 3l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';tgF.className='tgf';
tgC.type='button';tgC.id='opcard';tgC.className='opcard';tgC.hidden=true;tgC.textContent='Оплатить картой';
const tgA=document.createElement('button');tgA.type='button';tgA.id='opalt';tgA.className='opcard opalt';tgA.hidden=true;tgA.textContent='Не получается? Оплатить по СБП';
tgA.onclick=()=>{if(PAY.busy||sending)return;tgBack();tgO.onclick()};
tgC.onclick=()=>{if(PAY.busy||sending)return;opmQ('BankCard').checked=true;opmMine=true;tgO.onclick();tgBack()};
/* проверка не прошла и оплата не началась: выбор снова СБП, чтобы плашка вела туда, куда написано */
function tgBack(){if(tgOn(0)&&!PAY.busy&&!opmQ('SBP').disabled){opmQ('SBP').checked=true;opmMine=false}}
function tgDraw(z){const on=tgOn(z)&&!tgO.hidden;tgO.classList.toggle('tg',on);tgC.hidden=!on;tgA.hidden=!on||tgN<2;if(!on){tgCalm();tgO.removeAttribute('aria-label');if(tgK.parentNode){tgK.remove();tgF.remove()}tgO.style.removeProperty('--x');return}
  if(!tgK.parentNode)tgO.prepend(tgF,tgK);if(!tgC.parentNode)tgO.after(tgA,tgC);
  tgBack();tgC.disabled=tgA.disabled=tgO.disabled;if(!tgM)tgSet(0);
  const b=tgO.querySelector('b'),p=b.textContent;tgO.setAttribute('aria-label',/^Оплатить/.test(p)?p+' по СБП'+(tgO.querySelector('.dp')?', с доставкой':''):p);
  const s=tgO.querySelector(':scope>span');s.innerHTML='Потяните вправо <i class="tga" aria-hidden="true"></i>';if(tgO.disabled)tgCalm();if(tgH){b.textContent=tgH;s.textContent=''}}
/* подсказка после простого нажатия или недотянутого движения */
let tgH='',tgN=0,tgT=0;
function tgCalm(){clearTimeout(tgT);tgH='';tgO.classList.remove('hint')}
function tgHint(t){tgN++;tgCalm();tgH=t;void tgO.offsetWidth;tgO.classList.add('hint');payDraw(totals());tgT=setTimeout(()=>{tgCalm();payDraw(totals())},9000);
  let l=$('tgl');if(!l){l=document.createElement('p');l.id='tgl';l.className='tgl';l.setAttribute('role','status');tgO.after(l)}l.textContent='';setTimeout(()=>l.textContent=t,50)}
/* нажали: пустое поле или нет города — ведём туда, как раньше; всё заполнено — показываем, как тянуть */
const tgTap=t=>{if(PAY.busy||sending||tgO.disabled)return;if(missing()||shipErr())return tgO.onclick();tgHint(t||'Потяните ползунок вправо')};
let tgM=null,tgMute=0;const tgW=()=>tgO.clientWidth-tgK.offsetWidth-8,tgSet=x=>tgO.style.setProperty('--x',Math.round(x)+'px');
{ /* край экрана: на айфоне отсюда начинается жест «назад», поэтому касание у самого края забираем себе */
  tgO.addEventListener('touchstart',e=>{if(tgO.classList.contains('tg')&&e.touches.length===1&&e.touches[0].clientX<40&&!tgO.disabled){e.preventDefault();if(tgM)tgM.edge=true;else tgEdge=true}},{passive:false});let tgEdge=false;
  tgO.addEventListener('pointerdown',e=>{if(!tgO.classList.contains('tg')||tgO.disabled||PAY.busy||e.button||tgM)return;tgM={id:e.pointerId,x:e.clientX,y:e.clientY,d:0,on:false,edge:tgEdge,knob:!!e.target.closest('.tgk')||e.clientX-tgO.getBoundingClientRect().left<tgK.offsetWidth+16};tgEdge=false});
  addEventListener('pointermove',e=>{const m=tgM;if(!m||e.pointerId!==m.id||!m.knob)return;const d=e.clientX-m.x;
    if(!m.on){if(Math.abs(d)<6||Math.abs(e.clientY-m.y)>Math.abs(d))return;m.on=true;m.lock=!!missing()||!!shipErr();try{tgO.setPointerCapture(m.id)}catch(x){}tgO.classList.add('drag')}
    m.d=Math.max(0,Math.min(tgW(),d));tgSet(m.lock?Math.min(14,m.d/6):m.d)});
  const end=ok=>e=>{const m=tgM;if(!m||e.pointerId!==m.id)return;tgM=null;tgO.classList.remove('drag');
    if(m.on){tgMute=Date.now();const full=ok&&m.d>=tgW()*.86;if(full&&!m.lock){tgCalm();tgSet(tgW());tgO.onclick();if(!PAY.busy)tgSet(0)}else{tgSet(0);if(ok&&m.d>(m.lock?30:12))tgTap('Потяните вправо до конца')}}
    else if(!m.knob&&ok&&Math.abs(e.clientX-m.x)>24&&Math.abs(e.clientY-m.y)<24){tgMute=Date.now();tgTap()}
    else if(m.edge&&ok&&Math.abs(e.clientX-m.x)<10&&Math.abs(e.clientY-m.y)<10){tgMute=Date.now();tgTap()}};
  addEventListener('pointerup',end(true));addEventListener('pointercancel',end(false));
  /* после движения браузер ещё присылает обычное нажатие: его пропускаем, иначе недотянутая плашка всё равно открыла бы оплату */
  tgO.addEventListener('click',e=>{if(Date.now()-tgMute<400){e.stopImmediatePropagation();e.preventDefault()}else if(e.detail&&tgO.classList.contains('tg')){e.stopImmediatePropagation();e.preventDefault();tgTap()}},true)} /* detail 0 — Enter, пробел: платят сразу */
/* запоминаем, что оплачивают: экран заказа (zakaz.html) покажет товары и тогда, когда человек вернулся из банка в другое окно */
function zakSave(t){try{localStorage.setItem(PK,t);const a=zakLS().filter(x=>x.t!==t);a.unshift({t,at:msk().slice(0,16),dost:Object.assign(dostInfo(),{days:(SHIP.q&&SHIP.s&&SHIP.q[SHIP.s]||{}).days||0}),items:lines().map(({x,n})=>({id:x.id,n:x.n+(x.u?' (б/у)':''),q:n,p:price(x),a:x.a||'',img:x.img||''}))});localStorage.setItem(ZK,JSON.stringify(a.slice(0,10)))}catch(e){}}
function payGo(b,done){const t=totals();PAY.busy=true;$('opay').disabled=true;b.textContent='Открываю оплату…';
  payApi('/stock?pay=new',{test:TEST,...(RAZ?{one:RAZ}:{}),name:$('oname').value.trim(),phone:$('ophone').value.trim(),email:$('omail').value.trim(),comment:$('ocom').value.trim(),ship:shipInfo(),sum:t.s+(shipInfo()?shipInfo().sum:0),items:lines().map(({x,n})=>({id:x.id,q:n}))}).then(j=>{
    if(j&&j.ok&&/^https:\/\/([a-z0-9-]+\.)*(alfabank\.ru|rbsuat\.com)\//.test(j.url)){zakSave(j.t);(window.top||window).location.href=j.url/* при свёрнутом разговоре сайт открыт в рамке, а страница банка в рамке может не показаться */;return}
    /* Робокасса: её страница открывается отправкой формы, адрес только этот */
    if(j&&j.ok&&j.form&&j.form.action==='https:/'+'/auth.robokassa.ru/Merchant/Index.aspx'){zakSave(j.t);const f=document.createElement('form');f.method='POST';f.action=j.form.action;f.target='_top';f.acceptCharset='UTF-8';f.hidden=true;
      for(const k in j.form.fields){const i=document.createElement('input');i.type='hidden';i.name=k;i.value=j.form.fields[k];f.append(i)}{const i=document.createElement('input');i.type='hidden';i.name='IncCurrLabel';i.value=payBy();f.append(i)}document.body.append(f);f.submit();setTimeout(()=>{f.remove();done()},15000);return}
    done();
    if(j&&j.why==='stock'){stkTake(j.q||{},1);drawCart();return stkSay('short')}
    if(j&&j.why==='nostock')return stkSay('fail');
    if(j&&j.why==='razonly')return payErr('По этой ссылке можно оплатить только один товар, 1 штуку, самовывозом. Откройте ссылку ещё раз, корзина соберётся сама.');
    if(j&&j.why==='raz')return payErr('Эта ссылка больше не действует. Сделайте новую на закрытой странице.');
    if(j&&j.why==='hold')return payErr('Этот товар прямо сейчас оплачивает другой покупатель. Если он передумает, товар освободится: попробуйте ещё раз через '+(j.min||20)+' минут.');
    if(j&&j.why==='ship'){SHIP.key='';payDraw(totals());return payErr('Цена доставки изменилась. Мы её пересчитали, проверьте сумму и нажмите «Оплатить» ещё раз.')}
    if(j&&j.why==='price')return payErr('Цена изменилась. Обновите страницу и проверьте сумму.');
    payErr('Не получилось открыть оплату. Попробуйте ещё раз через пару минут.');
  }).catch(()=>{done();payErr('Нет связи с сервисом оплаты. Попробуйте ещё раз через пару минут.')})};
/* RAZ — разовая ссылка на одну настоящую оплату (Артём 30.12: «я хочу протестировать, что-то оплатить»). Её делает владелец на закрытой странице, код стоит после # и сразу убирается из адреса.
   По ней оплата открыта только в этой вкладке: один товар, одна штука, самовывоз. Всё решает сервер (raz-server), без верного кода сайт ведёт себя как обычно */
let RAZ='';try{const m=location.hash.match(/^#raz=([\w-]{20,64})$/);if(m){sessionStorage.setItem('fr-raz',m[1]);history.replaceState(history.state,'',location.pathname+location.search)}RAZ=TEST?'':sessionStorage.getItem('fr-raz')||''}catch(e){}
const razEnd=()=>{RAZ='';try{sessionStorage.removeItem('fr-raz')}catch(e){}};
function razGo(id){const go=()=>{if(!byId[id])return;C={[id]:1};save();syncCart();if(!$('cdlg').open)$('cartb').click();else drawCart()};D?go():window.addEventListener('franmer:ready',go,{once:true})}
if(!COPY)payApi('/stock?pay=ready'+(TEST?'&test=1':'')+(RAZ?'&one='+encodeURIComponent(RAZ):''),null,8000).then(j=>{if(RAZ&&!(j&&j.on&&j.raz)){razEnd();if(j&&j.on===false){const f=()=>setTimeout(()=>payBox('fail','Эта ссылка больше не действует',['По ней уже заплатили или закончился её срок. Сделайте новую на закрытой странице.'],[]),300);D?f():window.addEventListener('franmer:ready',f,{once:true})}}if(j&&j.on){PAY.on=true;$('omail').required=true;SHIP.on=CARS&&!!j.ship;SHIP.q=null;SHIP.key='';if($('cdlg').open&&!$('of').hidden)drawCart();if(RAZ&&j.raz)razGo(j.raz)}}).catch(()=>{});
window.addEventListener('franmer:ready',()=>{const u=new URL(location.href),q=window.__RKQ?new URLSearchParams(window.__RKQ):u.searchParams,rk=q.get('InvId')&&q.get('Shp_t'),t=q.get('pay')||rk;if(!t||!/^[\w-]{16,64}$/.test(t))return;
 /* возврат из Робокассы: подпись приходит только после оплаты; верим не ей, а серверу */
 const no=!!rk&&!q.get('SignatureValue');for(const k of['pay','OutSum','InvId','SignatureValue','Culture','IsTest','Shp_t'])q.delete(k);if(!window.__RKQ)history.replaceState(history.state,'',u.href);window.__RKQ='';payCheck(t,0,no)},{once:true});
/* не вернулись со страницы оплаты сами (СБП: банк открыл своё приложение, человек потом зашёл на сайт заново): спрашиваем сервер и открываем заказ */
{let at=0;const look=()=>{let t='';try{t=localStorage.getItem(PK)||''}catch(e){}if(COPY||PAY.busy||!/^[\w-]{16,64}$/.test(t)||window.__RKQ||new URL(location.href).searchParams.get('Shp_t')||Date.now()-at<4000)return;const z=zakLS().find(x=>x.t===t);if(z&&Date.parse(z.at)<Date.now()-3*864e5)return;at=Date.now();
  zakAsk(t,15000).then(j=>{if(!j||localStorage.getItem(PK)!==t)return;if(j.st==='paid')payShow(Object.assign({},j,{t}));else if(j.st==='fail')localStorage.removeItem(PK)}).catch(()=>{})};
 window.addEventListener('franmer:ready',()=>setTimeout(look,600),{once:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)look()});addEventListener('pageshow',e=>{if(e.persisted)look()})}
function liveNums(){ /* число позиций и «от … ₽» в тексте страницы — по живому каталогу */
  const L=D.items.filter(x=>(!B.g||x.g===B.g)&&(!B.f||!FT[B.f]||FT[B.f](x)));if(!L.length)return;
  const n=L.length,a=n%10,b=n%100,w=a===1&&b!==11?'позиция':a>=2&&a<=4&&(b<12||b>14)?'позиции':'позиций',P=L.filter(x=>ed(x)!=='м'),lo=rub(Math.min(...(P.length?P:L).map(price)));
  document.querySelectorAll('.hero p,.seo p').forEach(p=>p.childNodes.forEach(t=>{if(t.nodeType===3)t.nodeValue=t.nodeValue.replace(/\d+ (позиция|позиции|позиций)/g,n+' '+w).replace(/от [\d\s]+₽/g,'от '+lo)}));
}
// Выбор раздела без перезагрузки. Прямые ссылки остаются обычными страницами.
(() => {
  const cat=$('catalog'), tabs=$('tiles');
  if(!cat||!tabs)return;
  const initial=B.f||B.g||'all';
  const key=()=>new URL(HM||location.href).searchParams.get('section')||initial;
  const valid=k=>k==='all'||Object.hasOwn(SL,k);
  let current=initial;
  const nav=performance.getEntriesByType('navigation')[0];
  const fresh=!nav||nav.type==='navigate';
  const anchor=fresh&&location.hash==='#catalog';
  const direct=fresh&&!location.hash&&(initial!=='all'||(key()!==initial&&valid(key())));
  // Defer the native fragment jump until the list and the sticky toolbar exist.
  if(anchor)cat.removeAttribute('id');
  const restore=()=>{if(!cat.id)cat.id='catalog'};
  let pending=anchor||direct?'direct':null, revision=0;
  function stop(){pending=null;revision++}
  for(const name of ['wheel','touchstart','pointerdown','keydown','pagehide','hashchange'])
    window.addEventListener(name,stop,{passive:true});
  // Reserve the same slots as the final links while JSON is in flight.
  for(const a of tabs.querySelectorAll('a.tile')){
    if(!a.querySelector('.ti')){
      a.insertAdjacentHTML('afterbegin','<span class="ti" aria-hidden="true"></span>');
      a.insertAdjacentHTML('beforeend','<span class="cnt" aria-hidden="true">&nbsp;</span>');
    }
  }
  // shop-layout.js measures the sticky header and delays ready for initial fonts.
  const bar=$('bar');
  let catalogReady=false;
  function show(){
    if(!pending||!catalogReady)return;
    const id=++revision;
    requestAnimationFrame(()=>{
      if(id!==revision)return;
      const auto=pending==='direct';
      stop();
      if(auto&&scrollY>1)return;
      const title=$('ttl');
      if(!auto){title.tabIndex=-1;title.focus({preventScroll:true})}
      const style=getComputedStyle(bar);
      const inset=(parseFloat(style.top)||0)+(style.position==='sticky'?bar.getBoundingClientRect().height:0);
      const top=Math.max(0,Math.round(scrollY+cat.getBoundingClientRect().top-inset));
      if(Math.abs(top-scrollY)>1)
        window.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
  }
  function requestCatalog(){pending='user';show()}
  function mark(){
    for(const a of tabs.querySelectorAll('a.tile')){
      const on=current==='all'?a.classList.contains('all'):a.pathname==='/'+SL[current];
      if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    }
  }
  function select(k){
    if(!valid(k))return;
    current=k;
    clearTimeout(t);
    $('q').value=st.q=''; $('qx').hidden=true;
    st.flags.clear();st.g='all';
    if(['u','p','s'].includes(k))st.flags.add(k);else st.g=k;
    shown=PAGE;
    if(D){render();mark()}
  }
  function choose(k){
    const u=new URL(location.href);u.hash='';
    if(k===initial)u.searchParams.delete('section');else u.searchParams.set('section',k);
    if(u.href!==location.href)history.pushState(null,'',u.href);
    select(k);
    requestCatalog();
  }
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest('a[href]');
    if(!a||a.target||a.hasAttribute('download')||a.origin!==location.origin)return;
    let k=a.matches('.tile.all')?'all':Object.keys(SL).find(id=>a.pathname==='/'+SL[id]&&!a.hash&&!a.search);
    if(!k&&a.getAttribute('href')==='#catalog'){
      e.preventDefault();requestCatalog();return;
    }
    if(!k)return;
    e.preventDefault();
    const menu=a.closest('details');if(menu)menu.open=false;
    choose(k);
  });
  window.addEventListener('popstate',()=>{
    stop();
    if(key()!==current)select(key());
  });
  if(key()!==initial)select(key());
  function ready(){restore();mark();catalogReady=true;show()}
  // Register after shop-layout.js. Cached data may have arrived before the deferred scripts.
  window.addEventListener('DOMContentLoaded',()=>{
    if(!D){window.addEventListener('franmer:ready',ready,{once:true});return}
    if(!document.fonts){ready();return}
    Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,1500))]).then(ready);
  },{once:true});
  window.addEventListener('franmer:failed',restore,{once:true});
  $('flags').addEventListener('click',e=>{
    if(e.target.closest('[data-g]')){e.stopImmediatePropagation();choose('all')}
  },true);
})();
Promise.all([fetch('catalog.json').then(r=>r.json()),fetch('patch.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null),fetch('montazh/retail.json',{cache:'no-store'}).then(r=>r.ok?r.json():{}).catch(()=>({}))]).then(([d,pt,rt])=>{RT=rt||{};
  if(pt){const m={};d.items.forEach(x=>m[x.id]=x);Object.entries(pt.set||{}).forEach(([id,f])=>{if(m[id])Object.assign(m[id],f)});(pt.add||[]).forEach(x=>{if(!m[x.id])d.items.push(x)})}
  d.items.forEach(x=>x.href=tovar(x));   // адрес считается по имени из каталога, до замены на полное, как в seo_build.py
  /* 29.12: 1С режет «Наименование» на 100 знаках. Полное имя для всего сайта собирает imena.py (поле imya в patch.json), здесь только берём его */
  d.items.forEach(x=>{if(x.imya)x.n=x.imya});
  d.items=d.items.filter(x=>price(x)!=null);d.items.forEach(x=>{x.q=whole(x,x.q)});d.items.forEach(x=>{if(x.q===0&&C[x.id]>0){byId[x.id]=x;STK.q[x.id]=0}}); // закончилось, пока лежало в корзине: строка остаётся с пометкой
  d.items=d.items.filter(x=>!(typeof x.q==='number'&&x.q<=0));   // на сайте только товар со свободным остатком из 1С
  D=d;D.groups.forEach(g=>G[g.id]=g.name);D.items.forEach(x=>byId[x.id]=x);D.items.forEach(x=>{if(mt(x)&&C[x.id]>0)C[x.id]=Math.min(step(x,C[x.id]),x.q||Infinity,whole(x,999))});
  tiles();spotPut();render();syncCart();goHash();liveNums();spotGo();window.dispatchEvent(new Event('franmer:ready'));
  /* сервер отдаёт список остатков сразу, но прежний, и только тогда берёт из 1С новый. Поэтому при входе спрашиваем ещё раз: проданное исчезает. Дальше, пока человек ходит по странице, остатки не трогаем */
  const again=k=>setTimeout(()=>window.__FRF('/q.json',{cache:'no-store'}).then(r=>r.json()).then(j=>{if(!j||!j.q)return;if(j.t!==window.__frT){window.__frT=j.t;Object.keys(STK.q).forEach(id=>delete j.q[id]);stkTake(j.q);return}if(k<2&&Date.now()-Date.parse(j.t+'+03:00')>15e4)again(k+1)}).catch(()=>{}),k?8000:4000);again(0);
}).catch(()=>{window.dispatchEvent(new Event('franmer:failed'));$('grid').innerHTML='<div class="empty">Каталог не загрузился. Обновите страницу.</div>'});
/* новую версию сайта раз в минуту проверяет shapka.js; здесь — когда нельзя перезагружать и что вернуть потом: сколько товаров было показано, порядок и отметки */
window.__frBusy=()=>PAY.busy||sending||!!SHIP.s||!SHIP.y;
window.__frKeep=()=>({n:shown,s:st.sort,f:[...st.flags],g:st.g});
window.__frPut=k=>{if(!D||k.g!==st.g)return;shown=Math.max(PAGE,+k.n||0);st.sort=k.s;$('sort').value=k.s;st.flags.clear();(k.f||[]).forEach(f=>st.flags.add(f));render()};
}
