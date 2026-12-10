/* FRANMER sha256 for http */
(function(){var C=window.crypto;if(!C||C.subtle)return;function h(b){var K=[],H=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],i,j,n=2,c=0;while(c<64){for(j=2;j*j<=n;j++)if(n%j==0)break;if(j*j>n){K[c++]=(Math.pow(n,1/3)%1)*4294967296|0}n++}b=Array.prototype.slice.call(b);var l=b.length*8;b.push(128);while(b.length%64!=56)b.push(0);for(i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);function r(x,y){return(x>>>y)|(x<<(32-y))}for(i=0;i<b.length;i+=64){var w=[],a=H.slice(0);for(j=0;j<64;j++){if(j<16)w[j]=(b[i+j*4]<<24)|(b[i+j*4+1]<<16)|(b[i+j*4+2]<<8)|b[i+j*4+3];else{var s0=r(w[j-15],7)^r(w[j-15],18)^(w[j-15]>>>3),s1=r(w[j-2],17)^r(w[j-2],19)^(w[j-2]>>>10);w[j]=(w[j-16]+s0+w[j-7]+s1)|0}var t1=(a[7]+(r(a[4],6)^r(a[4],11)^r(a[4],25))+((a[4]&a[5])^(~a[4]&a[6]))+K[j]+w[j])|0,t2=((r(a[0],2)^r(a[0],13)^r(a[0],22))+((a[0]&a[1])^(a[0]&a[2])^(a[1]&a[2])))|0;a=[(t1+t2)|0].concat(a.slice(0,7));a[4]=(a[4]+t1)|0}for(j=0;j<8;j++)H[j]=(H[j]+a[j])|0}var o=new Uint8Array(32);for(j=0;j<32;j++)o[j]=(H[j>>2]>>>(24-8*(j&3)))&255;return o.buffer}try{Object.defineProperty(C,'subtle',{value:{digest:function(x,d){return Promise.resolve(h(new Uint8Array(d.buffer||d)))}},configurable:true})}catch(e){}})();
/* FRANMER сервер v161: сначала обычный адрес (443, через «вахтёра»), при неудаче старый порт 8443 */
/* FRANMER 09.12 v2203: сервер — напрямую (443, затем 8443); если ни то ни другое не отвечает — через туннель Cloudflare (адрес даёт сервис кабинета ?p=tun). Данные везде только с личным кодом. */
(function(){if(window.__FRF)return;var H='https:/'+'/vm2612045462.vds.ru',B8=H+':8443',K='fr-b8',KT='fr-tu',of=window.fetch.bind(window),BAD={401:1,404:1,405:1,421:1,502:1,503:1,504:1},GS='https://script.google.com/macros/s/AKfycbwkwFJGMzx2fakoDG8mlBKtMT6h0z2dU0w5IsoudFFoMh-F-V0a2IB55ne48pYEebbtZQ/exec',TR=/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/;
function p8(){try{return Date.now()-(+sessionStorage.getItem(K)||0)<6e5}catch(e){return false}}
function k8(){try{sessionStorage.setItem(K,String(Date.now()))}catch(e){}}
function gt(){try{var v=JSON.parse(sessionStorage.getItem(KT)||'null');if(v&&TR.test(v.u)&&Date.now()-v.t<6e5)return v.u}catch(e){}return ''}
function st(u){try{if(u)sessionStorage.setItem(KT,JSON.stringify({u:u,t:Date.now()}));else sessionStorage.removeItem(KT)}catch(e){}}
function hp(b,ms){var c=new AbortController();setTimeout(function(){c.abort()},ms);return of(b+'/health',{cache:'no-store',signal:c.signal}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j||!j.ok)throw 0;return b})}
var TP=null;function tu(){return TP||(TP=of(GS+'?p=tun',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){var u=j&&j.u;return TR.test(u||'')?u:''}).catch(function(){return ''}).then(function(u){if(!u)TP=null;return u}))}
var DEC=(function(){var t=gt();if(t)return Promise.resolve(t);return new Promise(function(res){var n=0,dn=0;function ok(b){if(!dn){dn=1;if(b===B8)k8();res(b)}}function no(){if(++n<2||dn)return;tu().then(function(u){if(!u)return ok('');hp(u,8000).then(function(b){st(b);ok(b)},function(){ok('')})})}
hp(H,4000).then(ok,no);setTimeout(function(){if(!dn)hp(B8,4000).then(ok,no);else no()},1200)})})();
function vt(p,o,e){return tu().then(function(u){if(!u)throw e;return of(u+p,o).then(function(r){st(u);return r})})}
function ch(p,o){if(p8())return of(B8+p,o).catch(function(e){if(o.signal&&o.signal.aborted)throw e;return vt(p,o,e)});
return of(H+p,o).then(function(r){if(BAD[r.status])throw 0;return r}).catch(function(e){if(o.signal&&o.signal.aborted)throw e;return of(B8+p,o).then(function(r){k8();return r}).catch(function(e2){if(o.signal&&o.signal.aborted)throw e2;return vt(p,o,e2)})})}
window.__FRF=function(p,o){o=o||{};return DEC.then(function(b){if(b&&b!==H)return of(b+p,o).catch(function(e){if(o.signal&&o.signal.aborted)throw e;if(TR.test(b)){st('');TP=null}return ch(p,o)});return ch(p,o)})};
window.__FRbase=function(){return DEC};})();
/* FRANMER 08.12: переключатель «Рабочая / Тестовая» база 1С (Фигма 31–34, Н15–Н16). Выбор хранится в fr_db; с «Тестовой» запросы кабинета к серверу идут с db=t. Витрина всегда рабочая. */
(function(){if(window.__frDb||!window.__FRF)return;window.__frDb=1;
var K='fr_db',P=/^\/(clients|visits|an|shipments)(\?|$)/,of=window.__FRF;
function on(){try{return localStorage.getItem(K)==='t'}catch(e){return false}}
var S=/mgr\.html/.test(location.pathname),T=on(),bar,er;
function msg(m){if(!er||!m)return;er.textContent=m;er.hidden=false}
window.__FRF=function(p,o){if(!T||!P.test(p))return of(p,o);
var q=p+(p.indexOf('?')<0?'?':'&')+'db=t';
return of(q,o).then(function(r){try{r.clone().json().then(function(j){if(j&&j.message&&(!r.ok||j.ok===false||j.live===false))msg(String(j.message))}).catch(function(){if(!r.ok)msg('Тестовая 1С сейчас не отвечает.')})}catch(e){}return r},function(e){if(!(o&&o.signal&&o.signal.aborted))msg('Тестовая 1С сейчас не отвечает.');throw e})};
var c=document.createElement('style');c.textContent=
'.dbs{position:relative;z-index:30;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px max(5vw,16px);background:#fff;box-shadow:0 1px 3px rgba(15,31,46,.08);font:400 15px/1.2 "Exo 2",Arial,sans-serif;color:#0f1e2e}'+
'.dbs.t{background:#FFD666;box-shadow:none}.dbs .l{display:flex;align-items:center;gap:8px}.dbs .d{width:8px;height:8px;border-radius:50%;background:#e02424}'+
'.dbs .r{display:flex;align-items:center;gap:10px}.dbs .o{opacity:.5}.dbs .a{font-weight:600;opacity:1}.dbs.t .l b{font-weight:600}'+
'.dbs button{position:relative;width:51px;height:31px;flex:none;border:0;border-radius:16px;background:#D5DDE6;padding:0;cursor:pointer;transition:background .2s}'+
'.dbs button i{position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.18);transition:left .2s}'+
'.dbs.t button{background:#34C759}.dbs.t button i{left:22px}'+
'.dbs.s{font-size:11px;padding:6px 12px;gap:8px}.dbs.s .r{gap:6px}.dbs.s button{width:38px;height:23px;border-radius:12px}.dbs.s button i{width:19px;height:19px}.dbs.s.t button i{left:17px}.dbs.s .d{width:6px;height:6px}'+
'.dbs .dbsite{display:inline-flex;align-items:center;height:24px;padding:0 10px;border:1px solid #c3ccd6;border-radius:12px;color:#5b6b7c;font:500 13px/1 "Exo 2",Arial,sans-serif;text-decoration:none;white-space:nowrap;-webkit-tap-highlight-color:transparent}.dbs.s .dbsite{height:20px;padding:0 8px;font-size:11px}'+/* v2207 Артём 09.12: «отдельную кнопочку наверху… в верхнем левом углу… в окантовке серой… сайт» — клиентская витрина */
'.dbse{margin:0;padding:8px max(5vw,16px);background:#fff4d6;color:#b42318;font:600 14px/1.3 "Exo 2",Arial,sans-serif}.dbse[hidden]{display:none}';
document.head.appendChild(c);
bar=document.createElement('div');bar.className='dbs'+(T?' t':'')+(S?' s':'');
bar.innerHTML='<span class="l"><a class="dbsite" href="/">Сайт</a>'+(T?'<span class="d"></span><b>ТЕСТОВАЯ БАЗА 1С</b>':'')/* v2208 Артём 09.12 «Убери»: подпись «База 1С» убрана, на её месте «Сайт» */+'</span><span class="r"><span class="'+(T?'o':'a')+'">Рабочая</span><button type="button" role="switch" aria-checked="'+T+'" aria-label="Тестовая база 1С"><i></i></button><span class="'+(T?'a':'o')+'">Тестовая</span></span>';
er=document.createElement('p');er.className='dbse';er.hidden=true;
bar.querySelector('button').onclick=function(){try{if(T)localStorage.removeItem(K);else localStorage.setItem(K,'t')}catch(e){}location.reload()};
var b=document.body;function up(){if(b.firstElementChild!==bar){b.insertBefore(er,b.firstChild);b.insertBefore(bar,er)}}up();try{new MutationObserver(up).observe(b,{childList:true})}catch(e){}
})();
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
      var d = a[0], q = a[1] && a[1].q;   /* цены и товары с сайта, количество живьём из 1С */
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
        var v = q[l.x.id];
        if (typeof v !== 'number' || v >= l.n) return;
        l.x.q = v;
        bad.push(v > 0 ? '«' + l.x.n + '»: осталось ' + v + ' шт' : '«' + l.x.n + '»: этого товара уже нет — его только что забрали');
        (bad.chg = bad.chg || []).push([l.x.n, v]);
        try { setQ(l.x.id, v); } catch (e) {}
      });
      return bad;
    }).catch(function () { return []; });
  }
  /* v201: видимая полоска «Остаток изменился» при «Оформить» (Артём 08.12 «пусть… будет всплывать небольшая полосочка, что изменилось, остаток»). Без обводки, слабая тень. */
  function stkBar(chg) {
    if (!chg.length) return;
    var b = document.getElementById('pmstk');
    if (!b) {
      document.head.insertAdjacentHTML('beforeend', '<style>#pmstk{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);width:min(480px,calc(100vw - 20px));z-index:9999;background:#fff;border:0;border-radius:12px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:12px 40px 12px 14px;font:600 15px/1.35 inherit;color:#1d2430;cursor:pointer}#pmstk p{margin:0}#pmstk p+p{margin-top:4px}#pmstk i{position:absolute;right:14px;top:10px;font-style:normal;color:#9aa3ad;font-size:20px;line-height:1}#pmstk[hidden]{display:none}</style>');
      b = document.createElement('div'); b.id = 'pmstk'; b.setAttribute('role', 'status');
      b.addEventListener('click', function () { b.hidden = true; });
      document.body.appendChild(b);
    }
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    b.innerHTML = chg.map(function (c) { return '<p>Остаток изменился: ' + esc(c[0]) + ' — ' + (c[1] > 0 ? 'теперь ' + c[1] + ' шт' : 'больше нет в наличии') + '</p>'; }).join('') + '<i aria-hidden="true">×</i>';
    b.hidden = false; clearTimeout(b._t); b._t = setTimeout(function () { b.hidden = true; }, 12000);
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
        var ci = document.getElementById('ocl'), cv = ci ? ci.value : '', si = document.getElementById('ospec'), sv = si ? si.value : '';
        try { pmDraw(); } catch (x) {}
        ci = document.getElementById('ocl'); if (ci) ci.value = cv;
        si = document.getElementById('ospec'); if (si) si.value = sv;
        msg('oclerr', 'Остаток изменился. ' + bad.join('; ') + '. Заказ поправили — проверьте и нажмите ещё раз.');
        stkBar(bad.chg || []);
        return;
      }
      pmMake();
    });
  }, true);
})();
{
const $0=id=>document.getElementById(id);document.querySelector('.mast .wrap').insertAdjacentHTML('beforeend','<button class="cartb" id="cartb" aria-label="Заказ"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h2l2.4 11h11L21 7H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg><b id="cartn" hidden></b></button>');$0('catalog').insertAdjacentHTML('beforebegin','<div class="bar" id="bar"><div class="wrap"><label class="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="q" type="search" placeholder="Поиск оборудования" autocomplete="off" aria-label="Поиск"><button class="x" id="qx" hidden aria-label="Очистить">×</button></label><div class="flags" id="flags"></div></div></div>');$0('ttl').insertAdjacentHTML('afterend','<select id="sort" aria-label="Сортировка"><option value="ph">Рекомендуемые</option><option value="lo">Сначала дешевле</option><option value="hi">Сначала дороже</option><option value="az">По названию</option></select>');document.body.insertAdjacentHTML('beforeend','<div class="cartbar" id="cartbar" hidden><button id="cartgo"><span id="cartbt">Корзина</span><span>Открыть →</span></button></div><dialog id="cdlg" aria-labelledby="ch"><div class="dtop"><span id="ch">Корзина</span><button class="ib" id="cclose" aria-label="Закрыть">×</button></div><div class="dbody"><div id="cbody"></div><form class="of" id="of" novalidate hidden><label>Имя<input id="oname" autocomplete="name" required></label><label>Телефон<input id="ophone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="+7"></label><label>Эл. почта, если удобно<input id="omail" type="email" autocomplete="email"></label><label>Адрес доставки или комментарий<textarea id="ocom" rows="2"></textarea></label><p class="err" id="oerr" hidden></p><div class="obtn"><button class="go" type="submit">Отправить заказ</button><button type="button" id="ocopy">Скопировать заказ</button></div><p class="ohow">Заказ придёт менеджеру на почту, он перезвонит и подтвердит наличие и цену. Если не получится отправить, позвоните +7 (495) 545-49-60.</p><div class="done" id="odone" hidden></div></form></div></dialog><dialog id="dlg"><div class="dtop"><span id="dpos"></span><button class="ib" id="prev" aria-label="Предыдущий">‹</button><button class="ib" id="next" aria-label="Следующий">›</button><button class="ib" id="close" aria-label="Закрыть">×</button></div><div class="dph" id="dph"></div><div class="dbody" id="dbody"></div></dialog>');
const $=id=>document.getElementById(id);
const BASE='../';
const PK='franmer-partner',PMK='franmer-pmode',ONK='franmer-pno',SALT='franmer-p1:';
const CODES={"f4715e294bd97a6613427707ad1e780cf6763ad991936a00fe4e9b38a46ac8f9": "Артём (проверка)", "1931767be3fb9aa9471fb07759040e160b112485100859c7dc0ee36a1d2c4cef": "Монтажник 1", "b0f70d3141190067ea4aec2067f55da07daded047f73302abb0062ec000b13b9": "Монтажник 2", "4e19677e0aca3caf61b7beafb8a54636bde94b76ec024b6428f839589b40fee6": "Монтажник 3", "397df0125c4776d3be8417b5cd63d9c3b84c361f56dadcb6f4facae7b86f024e": "Монтажник 4", "88b5607aa43d5d017f303ee47342ba01098ec80748d0e2249a9e3e1d3bac0475": "Монтажник 5"};
let PU=null;try{PU=JSON.parse(localStorage.getItem(PK)||'null')}catch(e){}
/* v2174: корзина, клиент, скидки и «Мои заказы» — свои у каждого профиля (Артём 09.12: выбранное под владельцем висело у монтажника) */
const NS=PU&&(PU.n||PU.e!=null)?'~'+(PU.r||'')+'~'+(PU.e!=null?PU.e:'')+'~'+(PU.n||''):'',OK2='franmer-porders'+NS;
if(NS)try{const o=localStorage.getItem('franmer-porders');if(o&&!localStorage.getItem(OK2))localStorage.setItem(OK2,o);['franmer-porders','franmer-pcart','franmer-pocl','franmer-pdisc'].forEach(k=>localStorage.removeItem(k))}catch(e){}
if(PU&&PU.r==='m')location.replace('mgr.html'); /* менеджер: кабинет = виджет аналогов */
if(PU&&!CODES[PU.h]&&!PU.s)PU=null;
let PM='cab';try{if(sessionStorage.getItem(PMK)==='site')PM='site'}catch(e){}
let R={};
function pmCls(){const b=document.body;b.classList.toggle('pm-lock',!PU);b.classList.toggle('pm-site',PM==='site');b.classList.toggle('pm-cab',PM!=='site')}
const LOCK='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
document.querySelector('.mast .wrap').insertAdjacentHTML('beforeend','<button class="pmback" id="pmback" aria-label="Кабинет">'+LOCK+'</button>');
document.querySelector('.mast').insertAdjacentHTML('afterend','<div class="pmbar" id="pmbar"><div class="wrap"><span class="pmwho">Кабинет: <b id="pmname"></b></span><span class="pmbtns"><button id="pmtask">Задачи из 1С</button><button id="pmord">Заказы<b id="pmon"></b></button><button id="pmsite" class="go">Сайт для клиента</button><button id="pmout">Выйти</button></span></div><p class="wrap pmnote" id="pmnote"></p></div>');
window.__PMpos=P=>{if(!P)return '';if(P.cl)return 'Для Клода';if(P.o)return 'Владелец';const G={d:'Генеральный директор',i:'Инженер',s:'Сервисник',a:'Оператор',m:'Менеджер',b:'Монтажник',t:'Строитель'};return G[P.g]||(P.r==='a'?'Оператор':P.r==='m'?'Менеджер':'Сотрудник')};/* v216: должность под «FRANMER» — по группе кода (слово Артёма 08.12) */
document.body.insertAdjacentHTML('beforeend','<div id="plog"><div class="pbox"><span class="plg"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg></span><p class="pfr">FRANMER</p><form id="pf" novalidate><label>Личный код<input id="pcode" inputmode="numeric" autocomplete="off" maxlength="12"></label><button class="go" type="submit">Войти</button><p class="err" id="perr" hidden></p></form><p class="pfoot">Код выдаёт FRANMER: <span >+7 (495) 545-49-60</span></p></div></div><dialog id="odlg" aria-labelledby="oh"><div class="dtop"><span id="oh">Заказы</span><button class="ib" id="oclose" aria-label="Закрыть">×</button></div><div class="dbody" id="obody"></div></dialog>');
pmCls();
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}
const retail=x=>{const r=R[x.id];if(!r||r.off||!r.r)return null;const v=r.pr>1&&r.r<r.pr?Math.round(r.pr):r.r;/* ниже закупки никогда */return x.pr!=null&&v<x.pr?x.pr:v};
const rcnt=x=>{const r=R[x.id];return r&&r.r?r.n||0:0};
function pmPr(x,cls,big){
  const p=price(x),r=retail(x);
  if(PM==='site'){return r==null?'<p class="'+cls+' none">Цена по запросу</p>':'<p class="'+cls+'">'+rub(Math.round(r))+'</p>'}
  if(p==null)return '<p class="'+cls+' none">Цена по запросу</p>';
  const n=rcnt(x),few=r!=null&&n<3&&!(R[x.id]&&R[x.id].m)?' <i class="few">'+n+' из 3 сайтов</i>':'';
  const rows=[['Розница',r!=null?'<s>'+rub(r)+'</s>'+few:'<i>не назначена</i>'],['Закупка',rub(p)],['Скидка',r!=null&&r>p?Math.round((1-p/r)*100)+'%':'не назначена'],['Прибыль',r!=null&&r>p?'<b class="earn">'+rub(Math.round(r)-p)+'</b>':'—']];
  return '<div class="pmp'+(big?' big':'')+'">'+rows.map(([k,v])=>'<div><span>'+k+'</span><span>'+v+'</span></div>').join('')+'</div>';
}
function pmMode(m){PM=m;if(m==='site')st.flags.clear();try{sessionStorage.setItem(PMK,m)}catch(e){}pmCls();if($('dlg').open)$('dlg').close();shown=PAGE;render();window.scrollTo(0,0)}
function pmOrdersList(){try{return JSON.parse(localStorage.getItem(OK2)||'[]')||[]}catch(e){return[]}}
function pmSaveOrders(L){try{localStorage.setItem(OK2,JSON.stringify(L))}catch(e){}pmBadge()}
function pmBadge(){const n=pmOrdersList().length;$('pmon').textContent=n?' ('+n+')':''}
let pmDel=null,FOC=null;
let REM=null;
function pmOrders(){pmGo('ord')}
function pmRemote(){if(!GAS||!PU||!PU.s||!PU.c)return;const fb=()=>{if(!REM){REM={list:[],fail:1};if(PV==='ord')pmDraw()}};setTimeout(fb,12000);fetch(GAS+'?p=cab&a=orders&k='+encodeURIComponent(PU.c)).then(r=>r.json()).then(j=>{if(j&&j.ok){REM=j;if(PV==='ord')pmDraw()}else fb()}).catch(fb)}
function oCardR(r){const o=Object.assign({},r.order||{items:[]}),k='r'+r.u;return '<div class="oc'+(OOP.has(k)||FOC===r.u?' open':'')+'">'+oHead(k,o.no||'?',o.cl,r.t,o.d,r.sent,(o.items||[]).some(i=>i.r!=null)?oTot({items:o.items||[]}).f:(o.items||[]).reduce((a,i)=>a+(i.p||0)*i.q,0),o.items)+'<div class="odt"><div class="oh"><b>Заказ №'+esc(o.no||'?')+'</b><span>'+esc(o.d||'')+'</span></div><p>Монтажник: <b>'+esc(r.who)+'</b></p><p>Клиент: <b>'+esc(o.cl)+'</b></p>'+(o.sp?'<p>Спецификация в 1С: <b>№'+esc(o.sp)+'</b></p>':'')+'<div class="otw">'+oTable({items:(o.items||[]).map(i=>Object.assign({},i,{img:i.img&&!/^https?:/.test(i.img)?BASE+i.img:i.img}))},1)+'</div><p class="ost'+(r.sent?' ok':'')+'">'+(r.sent?'Отправлен '+esc(r.sent)+(r.no?' · №'+esc(r.no):''):'Ещё не отправлен')+'</p>'+(r.mine||PU&&PU.r==='o'?'<div class="oact"><button data-delr="'+esc(r.u)+'">'+(pmDel==='r'+r.u?'Точно удалить?':'Удалить')+'</button></div>':'')+'</div></div>'}
function oSum(o){return o.items.reduce((a,i)=>a+(i.p||0)*i.q,0)}
const oNew=o=>o.items.some(i=>i.r!=null);
function oTot(o){let g=0,d=0,f=0;o.items.forEach(i=>{if(i.r!=null){g+=i.r*i.q;d+=i.dr||0;f+=i.f!=null?i.f:i.r*i.q}});return{g,d,f}}
function oTable(o,m){const t=oTot(o),ED=o&&typeof o.no==='number'&&!o.sent&&pmOrdersList().some(v=>v.no===o.no);return '<table class="oinv'+(m?' omob':'')+'"><thead><tr><th>№</th><th>Артикул</th><th>Наименование</th><th>Цена</th><th>Кол-во</th><th>Скидка, %</th><th>Скидка, ₽</th><th>Сумма</th></tr></thead><tbody>'+
  o.items.map((i,k)=>'<tr><td class="on">'+(k+1)+'</td><td data-l="Артикул">'+esc(i.a||'—')+'</td><td class="l onm">'+(m&&i.img?'<img class="oimg" src="'+esc(i.img)+'" alt="">':'')+'<span>'+(m?(k+1)+'. ':'')+(i.id&&/^[0-9a-f]{6,20}$/.test(i.id)?'<a class="onl" href="https://franmer-shop.ru/#t='+i.id+'" target="_blank" rel="noopener">'+esc(i.n)+'</a>':'<b class="onl">'+esc(i.n)+'</b>')+'</span></td><td data-l="Цена">'+(i.r!=null?rubk(i.r):'по запросу')+'</td><td data-l="Кол-во">'+i.q+' шт</td><td data-l="Скидка, %"'+(i.r!=null?'>'+(ED?'<input class="odpe" data-odp="'+o.no+'|'+k+'" inputmode="decimal" maxlength="5" value="'+(i.dp?String(i.dp).replace('.',','):'')+'" placeholder="0" aria-label="Скидка, %"><i class="odpc">%</i>':pct(i.dp||0)):' class="oe">—')+'</td><td data-l="Скидка, ₽"'+(i.r!=null?'>'+rubk(i.dr||0):' class="oe">—')+'</td><td data-l="Сумма" class="osum'+(i.r!=null?'">'+rubk(i.f!=null?i.f:i.r*i.q):' oe">—')+'</td></tr>').join('')+
  '</tbody>'+(o.items.some(i=>i.r!=null)?'<tfoot><tr><td colspan="7">Сумма по рознице</td><td>'+rubk(t.g)+'</td></tr><tr><td colspan="7">Скидка</td><td>'+rubk(t.d)+'</td></tr><tr class="ofin"><td colspan="7">Итого к оплате</td><td>'+rubk(t.f)+'</td></tr></tfoot>':'')+'</table>'}
function ctotHtml(){const k=ctot();return '<div class="ctot ctotc" id="octc"><span>Итого'+(k.d?' (скидка '+rubk(k.d)+')':'')+'</span><span>'+rubk(k.f)+'</span></div>'}
function pmDpInput(i){const id=i.dataset.dp,v=i.value.replace(/[^\d.,]/g,'');if(v!==i.value)i.value=v;if(v==='')delete DS[id];else DS[id]=v;dsSave();
  const li=i.closest('li'),x=byId[id];if(!li||!x)return;const c=lcalc(x,C[id]||0),dr=li.querySelector('.odr'),f=li.querySelector('.odf');if(dr)dr.textContent=c.dr?'−'+rubk(c.dr):'';if(f)f.textContent='Клиенту '+rubk(c.f);
  const t=$('octc');if(t)t.outerHTML=ctotHtml()}
const OOP=new Set();
const oShort=n=>{const w=String(n||'').trim().split(/\s+/);return w.length>=2&&/^[А-ЯЁ]/.test(w[1])?w[0]+' '+w[1][0]+'.'+(w[2]&&/^[А-ЯЁ]/.test(w[2])?' '+w[2][0]+'.':''):String(n||'')};
const oWhen=(t,d)=>{const x=t?new Date(t):null;return x&&!isNaN(x)?String(x.getDate()).padStart(2,'0')+'.'+String(x.getMonth()+1).padStart(2,'0')+', '+String(x.getHours()).padStart(2,'0')+':'+String(x.getMinutes()).padStart(2,'0'):d||''};
function oHead(k,no,cl,t,d,sent,sum,items){return '<button class="ohd" type="button" data-oo="'+esc(k)+'"><span class="oh1"><b class="ocn">'+esc(oShort(cl)||'Без клиента')+'</b>'+(sent?'<span class="opl ok">Отправлен</span>':'')/* v2176: «Новый» не пишем — Артём 09.12 «Очевидно» */+'</span><span class="oh2"><span class="omt">№ '+esc(no)+' · '+esc(oWhen(t,d))+'</span></span><ul class="oli">'+oLines(items)+'</ul><span class="oit"><span>Итого</span><b class="opr">'+rubk(sum).replace(/\s?₽/,'')+'<i class="orb"> ₽</i></b></span></button>'}
/* v197: в списке «Мои заказы» у позиции — количество × цена за штуку и сумма строки, итог внизу (просьба Артёма 08.12) */
function oLines(items){const L=items||[],rm=L.some(i=>i.r!=null);return L.map(i=>{const pu=rm?i.r:i.p,ls=rm?(i.r!=null?(i.f!=null?i.f:i.r*i.q):null):(i.p!=null?i.p*i.q:null);return '<li><span class="oln">'+esc(i.n)+'</span><span class="olq"><span>'+i.q+' шт × '+rubk(pu)+(rm&&i.dp>0?' <i class="old">−'+String(i.dp).replace('.',',')+'%</i>':'')+'</span><b>'+rubk(ls)+'</b></span></li>'}).join('')}
function oCard(o){
  const k='l'+o.no,op=OOP.has(k)||FOC===o.u;
  let h='<div class="oc'+(op?' open':'')+'" data-no="'+o.no+'">'+oHead(k,o.no,o.cl,o.t,o.d,o.sent,oNew(o)?oTot(o).f:oSum(o),o.items)+'<div class="odt"><div class="oh"><b>Заказ №'+o.no+'</b><span>'+esc(o.d)+'</span></div><p>Клиент: <b>'+esc(o.cl)+'</b></p>'+(o.sp?'<p>Спецификация в 1С: <b>№'+esc(o.sp)+'</b></p>':'')+'<div class="otw">'+oTable(o,1)+'</div>'+'<p class="ost'+(o.sent?' ok':'')+'" id="ost'+o.no+'">'+(o.sent?'Отправлен '+esc(o.sent):'Ещё не отправлен')+'</p>';
  return h+'<div class="oact"><button class="go" data-send="'+o.no+'">'+(o.sent?'Отправить ещё раз':'Отправить')+'</button><button data-del="'+o.no+'">'+(pmDel===o.no?'Точно удалить?':'Удалить')+'</button></div></div></div>';
}
let OALL=0,OCH=0;
function pmChips(nAll,nNew){const w=document.querySelector('#pv-ord .pvchips');if(!w)return;const N=['Все','Новые','Счёт выставлен','Оплачен','Отгружен','Не продан','Долго ждать','Архив'],K=[nAll,nNew];
  w.innerHTML=N.map((c,i)=>{const n=K[i]||0;return '<button type="button" data-och="'+i+'"'+(i===OCH?' class="on"':'')+(i>1&&!n?' disabled':'')+'>'+c+(n?'<span class="cn">'+n+'</span>':'')+'</button>'}).join('');
  if(!w.dataset.b){w.dataset.b=1;w.addEventListener('click',e=>{const b=e.target.closest('[data-och]');if(!b||b.disabled)return;OCH=+b.dataset.och;OALL=1;FOC=null;pmDraw()})}}
function pmDraw(){
  queueMicrotask(vFill);document.body.classList.toggle('pm-om',PV==='ord'&&!FOC);
  const L=lines(),t=totals(),O=pmOrdersList();let no=1;try{no=+(localStorage.getItem(ONK)||0)+1}catch(e){}
  let h=L.length?'<section class="onew"><h3>Новый заказ №'+no+'</h3>':'<section>';
  if(L.length)h+='<ul class="cl">'+L.map(({x,n})=>{const p=price(x),c=lcalc(x,n),id=esc(x.id);return '<li data-li="'+id+'"><div class="cim">'+(x.img?'<img src="'+esc(x.img)+'" alt="">':'')+'</div><div class="cn">'+esc(x.n)+(ART[x.id]?'<span class="oart">Арт. '+esc(ART[x.id])+'</span>':'')+'</div><div class="cr"><div class="qty'+(n>=(x.q||99)?' mx':'')+'"><button data-dec="'+id+'" aria-label="Меньше">−</button><span>'+n+' шт</span><button data-inc="'+id+'" aria-label="'+(n>=(x.q||99)?'Больше нет в наличии':'Больше')+'">+</button></div>'+(c.r==null?'<span class="sum">по запросу</span>':'')+'<button class="rm" data-rm="'+id+'">Убрать</button></div>'+
    (c.r==null?'<div class="odl"><span>Розница не назначена, скидку не поставить</span></div>':oTab(x)+oCalc(x))+'</li>'}).join('')+'</ul>'+ctotHtml()+'<label class="ocl">Клиент (поиск по 1С)<input id="ocl" autocomplete="off" placeholder="фамилия, телефон или № спецификации"></label><div id="oclsug" class="csug"></div><label class="ocl">№ спецификации в 1С<input id="ospec" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="если знаете"></label><p class="err" id="oclerr" hidden></p><button class="go" id="omake">Сформировать заказ</button>';
  const OL=O.filter(o=>o.by?o.by===PU.h:PU.r==='o'),U=new Set(OL.map(o=>o.u).filter(Boolean)),RL=REM?REM.list.filter(r=>!U.has(r.u)):[];
  const A0=OL.map(o=>({t:o.t||'',u:o.u,s:!!o.sent,c:oCard(o)})).concat(RL.map(r=>({t:r.t||'',u:r.u,s:!!r.sent,c:oCardR(r)})));A0.sort((a,b)=>a.t<b.t?1:a.t>b.t?-1:0);
  const A=OCH===1?A0.filter(a=>!a.s):A0;pmChips(A0.length,A0.filter(a=>!a.s).length);pmNavBadge();
  if(FOC){const F=A.filter(a=>a.u===FOC);if(F.length||!REM){$('obody').innerHTML=h+'</section><section class="olist ofoc">'+(F.length?F.map(a=>a.c).join(''):'<p class="cempty">Загружаю заказ…</p>')+'<button class="b2 wide" id="ofall" type="button">Все заказы</button></section>';return}FOC=null}
  /* v149: черновик «Новый заказ №…» в «Заказах» не показываем (Фигма 9): корзина живёт в витрине, «Оформить» в тёмной плашке */
  h+='</section><section class="olist">';
  if(GAS&&PU&&PU.s&&PU.c&&!REM){$('obody').innerHTML=h+'<p class="cempty">Загружаю заказы…</p></section>';return} /* все заказы появляются разом, когда пришли с сервера */
  if(!A.length)h+='<p class="cempty">'+(REM?'Пока нет заказов.':'Загружаю заказы…')+'</p>';
  h+=A.map(a=>a.c).join('')+(GAS?pmMailBox():''); /* v149: блок почты скрыт стилем (Фигма 9) */
  $('obody').innerHTML=h+'</section>';
}
function pmMake(){
  const cl=$('ocl').value.trim();if(!cl){$('oclerr').hidden=false;$('oclerr').textContent='Впишите фамилию клиента.';return}
  const L=lines();if(!L.length)return;let no=1;try{no=+(localStorage.getItem(ONK)||0)+1;localStorage.setItem(ONK,no)}catch(e){}
  const sp=(($('ospec')||{}).value||'').replace(/\D/g,'').replace(/^0+/,'').slice(0,12);const O=pmOrdersList(),nw={no,u:pmUid(),by:PU.h,t:new Date().toISOString(),d:new Date().toLocaleDateString('ru-RU'),cl,sp,items:L.map(({x,n})=>{const c=lcalc(x,n),o={id:x.id,n:x.n,q:n,p:price(x),img:x.img||''};if(ART[x.id])o.a=ART[x.id];if(c.r!=null)Object.assign(o,{r:c.r,dp:c.dp,dr:c.dr,f:c.f});return o}),sent:null};O.push(nw);pmSaveOrders(O);pmEv('make',nw);
  C={};save();DS={};dsSave();Q={a:{},b:{},o:{}};qSave();vSetOC(null);document.body.classList.remove('pm-vit');syncCart();pmDel=null;OALL=0;FOC=nw.u;pmDraw();window.scrollTo(0,0);
}
function pmText(o){if(!oNew(o))return 'Заявка монтажника '+PU.n+'\nЗаказ №'+o.no+' от '+o.d+'\nКлиент: '+o.cl+'\n\n'+o.items.map((i,k)=>(k+1)+'. '+i.n+' — '+i.q+' шт'+(i.p!=null?' × '+rub(i.p)+' = '+rub(i.p*i.q):' (цена по запросу)')).join('\n')+'\n\nИтого: '+rub(o.items.reduce((a,i)=>a+(i.p||0)*i.q,0));
  const t=oTot(o);return 'Заявка монтажника '+PU.n+'\nЗаказ №'+o.no+' от '+o.d+'\nКлиент: '+o.cl+(o.sp?'\nСпецификация в 1С: №'+o.sp:'')+'\n\n'+o.items.map((i,k)=>(k+1)+'. Арт. '+(i.a||'—')+' | '+i.n+' | цена '+(i.r!=null?rubk(i.r):'по запросу')+' | '+i.q+' шт | скидка '+(i.r!=null?pct(i.dp||0)+' = '+rubk(i.dr||0):'—')+' | сумма '+(i.r!=null?rubk(i.f!=null?i.f:i.r*i.q):'—')).join('\n')+'\n\nСумма по рознице: '+rubk(t.g)+'\nСкидка: '+rubk(t.d)+'\nИтого к оплате: '+rubk(t.f)}
function pmDoc(o){return '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Заявка №'+o.no+'</title><style>body{font:16px/1.45 Arial,Helvetica,sans-serif;color:#000;margin:24px}h1{font-size:22px;margin:0 0 12px}p{margin:4px 0}table{border-collapse:collapse;width:100%;margin-top:16px}th,td{border:1px solid #000;padding:6px 8px;text-align:right;vertical-align:top}th{font-weight:700;text-align:center}td.l{text-align:left}tfoot td{font-weight:700}</style></head><body><h1>Заявка №'+o.no+' от '+esc(o.d)+'</h1><p>Монтажник: <b>'+esc(PU.n)+'</b></p><p>Клиент: <b>'+esc(o.cl)+'</b></p>'+(o.sp?'<p>Спецификация в 1С: <b>№'+esc(o.sp)+'</b></p>':'')+oTable(o)+'</body></html>'}
function pmMail(o){return 'mailto:'+OPS.join(',')+'?subject='+encodeURIComponent('Заявка монтажника '+PU.n+': заказ №'+o.no+', клиент '+o.cl)+'&body='+encodeURIComponent(pmText(o))}
function pmSend(no){
  const O=pmOrdersList(),o=O.find(v=>v.no===no);if(!o)return;if(!o.u){o.u=pmUid();o.t=o.t||new Date().toISOString();o.by=o.by||PU.h;pmSaveOrders(O)}const st0=$('ost'+no),btn=$('obody').querySelector('[data-send="'+no+'"]');
  btn.disabled=true;btn.innerHTML='<span class="spin"></span>Отправляю…';st0.className='ost';st0.textContent='Отправляю…';const om=$('obody').querySelector('#pmm'+no);if(om)om.remove();
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),25000),txt=pmText(o);
  const F={_subject:'Заявка монтажника '+PU.n+': заказ №'+o.no+', клиент '+o.cl,_cc:MAILS.slice(1).join(','),_template:'table','Монтажник':PU.n,'Заказ':'№'+o.no+' от '+o.d,'Клиент':o.cl,'Состав':txt},U='https://formsubmit.co/ajax/'+MAILS[0],ok=j=>j&&(j.success===true||j.success==='true');
  const plain=()=>fetch(U,{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(F)}).then(r=>r.json().catch(()=>({})));
  let req;try{if(GAS)req=pmEv('send',o,ctl.signal).then(j=>{if(!j)throw new Error('нет связи с сервисом отправки.');return j});else if(oNew(o)){const fd=new FormData();Object.keys(F).forEach(k=>fd.append(k,F[k]));fd.append('attachment',new Blob([pmDoc(o)],{type:'text/html'}),'Заявка-'+o.no+'.html');
      req=fetch(U,{method:'POST',signal:ctl.signal,headers:{Accept:'application/json'},body:fd}).then(r=>r.json().catch(()=>({}))).catch(e=>{if(e&&e.name==='AbortError')throw e;return {}}).then(j=>ok(j)?j:plain())}
    else req=plain()}catch(e){req=Promise.reject(e)}
  req.then(j=>{if(j&&(j.success===true||j.success==='true')){const L=pmOrdersList(),v=L.find(z=>z.no===no);if(v){v.sent=new Date().toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});pmSaveOrders(L)}pmDraw();const s=$('ost'+no);if(s)s.textContent='✓ Отправлен '+(v?v.sent:'')}else throw new Error(j&&j.message?'сервис ответил: '+j.message:'сервис отправки ответил ошибкой.')})
  .catch(e=>{const s=$('ost'+no);if(s){s.className='ost no';s.textContent='Не отправлен: '+(e&&e.name==='AbortError'?'сервис отправки не ответил.':e&&e.message||'нет связи с сервисом отправки.')+' Отправьте письмом с телефона или позвоните +7 (495) 545-49-60.';const a=document.createElement('a');a.id='pmm'+no;a.href=pmMail(o);a.textContent='Отправить письмом';a.style.cssText='display:inline-block;margin:6px 0 4px;padding:12px 16px;background:var(--or);color:#fff;font-weight:700;font-size:17px;text-decoration:none';s.after(a)}const b=$('obody').querySelector('[data-send="'+no+'"]');if(b){b.disabled=false;b.textContent='Отправить'}})
  .finally(()=>clearTimeout(tm));
}
function pmInit(){
  $('pf').addEventListener('submit',async e=>{e.preventDefault();const c=$('pcode').value.replace(/\D/g,'');let h='';try{h=await sha(SALT+c)}catch(err){$('perr').hidden=false;$('perr').textContent='Браузер не может проверить код. Откройте страницу в Chrome или Safari.';return}
    let W=null;const btn=$('pf').querySelector('button');if(btn&&btn.classList.contains('wait'))return;const bw=on=>{if(!btn)return;btn.disabled=on;btn.classList.toggle('wait',on);btn.innerHTML=on?'<svg class="hg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/><path class="hs" d="M9.5 18.5h5l-2.5-2.5z" fill="currentColor" stroke="none"/></svg><span>Проверяю код…</span>':'Войти'};$('perr').hidden=true;bw(true);/* v2292: песочные часы на «Войти» (Артём 10.12 «нажатие кнопки было глазами видно»); при успехе так и остаются до перезагрузки */if(GAS)W=await fetch(GAS+'?p=cab&a=who&k='+encodeURIComponent(c)).then(r=>r.json()).catch(()=>null)
    if(W&&W.ok)PU={h,n:W.who||'',c,e:W.e,s:1,o:W.o?1:0,r:W.r||'u',g:W.g||'',b:W.b?1:0,cl:W.cl?1:0};
    else if(CODES[h])PU={h,n:CODES[h],c};
    else{bw(false);$('perr').hidden=false;$('perr').textContent=W?(W.r==='m'&&W.message?W.message:'Код не подошёл. Проверьте цифры.'):'Нет связи. Проверьте интернет и попробуйте ещё раз.';return}
try{localStorage.setItem(PK,JSON.stringify(PU))}catch(err){}if(PU.r==='m'){location.href='mgr.html';return}/* v2174: свой набор у профиля — перезагрузка подхватывает его корзину */location.reload();return;$('pmname').textContent=PU.n;if(window.__PMroles)window.__PMroles();pmMode('cab')});
  if(PU)$('pmname').textContent=PU.n;
  $('pmsite').onclick=()=>pmMode('site');$('pmback').onclick=()=>pmMode('cab');
  $('pmout').onclick=()=>{try{localStorage.removeItem(PK);sessionStorage.removeItem(PMK)}catch(e){}location.reload()};
  $('pmord').onclick=pmOrders;$('oclose').onclick=()=>$('odlg').close();$('odlg').onclick=e=>{if(e.target===$('odlg'))$('odlg').close()};
  $('obody').addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('[data-dp]');if(i)pmDpInput(i)});
  $('obody').onclick=e=>{const oo=e.target.closest('[data-oo]');if(oo){const k=oo.dataset.oo,c=oo.parentNode,w=c.classList.contains('open');if(w)OOP.delete(k);else OOP.add(k);c.classList.toggle('open',!w);return}if(cartClick(e)){pmDraw();return}
    if(e.target.closest('#omake')){pmMake();return}
    if(e.target.closest('#ofall')){FOC=null;pmDraw();return}
    if(e.target.closest('#ofall2')){OALL=1;pmDraw();return}
    const s=e.target.closest('[data-send]');if(s){pmSend(+s.dataset.send);return}
    if(e.target.closest('#pmmsave')){pmMailSave();return}if(e.target.closest('#pmmedit')){e.preventDefault();pmMailEd=true;$('omailw').outerHTML=pmMailBox();const i=$('pmmail');if(i)i.focus();return}
    const dr=e.target.closest('[data-delr]');if(dr){const u=dr.dataset.delr,k='r'+u;if(pmDel===k){const r=REM&&REM.list.find(x=>x.u===u);if(REM)REM.list=REM.list.filter(x=>x.u!==u);pmSaveOrders(pmOrdersList().filter(o=>o.u!==u));pmDel=null;if(r)pmEv('del',Object.assign({},r.order||{},{u}))}else pmDel=k;pmDraw();return}
    const d=e.target.closest('[data-del]');if(d){const no=+d.dataset.del;if(pmDel===no){const L0=pmOrdersList(),gone=L0.find(o=>o.no===no);pmSaveOrders(L0.filter(o=>o.no!==no));pmDel=null;if(gone){/* v195: убрать и серверную копию, иначе карточка остаётся до перезагрузки */if(REM&&gone.u)REM.list=REM.list.filter(x=>x.u!==gone.u);pmEv('del',gone)}}else pmDel=no;pmDraw()}};
  $('tiles').addEventListener('click',e=>{const a=e.target.closest('a.tile');if(!a||a.dataset.t)return;e.preventDefault();const h=a.getAttribute('href');st.flags.clear();st.g='all';
    if(h===SL.p)st.flags.add('p');else if(h===SL.u)st.flags.add('u');else if(h===SL.s)st.flags.add('s');else{const k=Object.keys(SL).find(k=>SL[k]===h);if(k)st.g=k}
    shown=PAGE;render();$('catalog').scrollIntoView({block:'start'})});
  pmBadge();pmNav();
}
/* ---- Экран по макету: домик в шапке, нижняя панель «Заказы» / «Задачи» ---- */
let PV=null;const PVK='franmer-pview';
const NI={ord:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
  task:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="m7 9 1.5 1.5L11 8M7 15l1.5 1.5L11 14M13.5 9.5H17M13.5 15.5H17"/></svg>',
  adm:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  pr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H6.5A1.5 1.5 0 0 0 5 5.5v14A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-14A1.5 1.5 0 0 0 17.5 4H15"/><rect x="9" y="2.8" width="6" height="2.8" rx="1"/><path d="m9 13 2 2 4-4"/></svg>'};
function pmNavBadge(){const b=$('pvn-ord');if(!b||!PU)return;const OL=pmOrdersList().filter(o=>o.by?o.by===PU.h:PU.r==='o'),U=new Set(OL.map(o=>o.u).filter(Boolean)),n=OL.filter(o=>!o.sent).length+(REM?REM.list.filter(r=>!U.has(r.u)&&!r.sent).length:0);b.textContent=n||''} /* v163: цифра на «Заказах» = «Новые», а не позиции корзины */
function pmGo(v){PV=v||null;if(PV!=='ord')document.body.classList.remove('pm-odr');try{if(PV)sessionStorage.setItem(PVK,PV);else sessionStorage.removeItem(PVK)}catch(e){}
  document.body.classList.toggle('pm-v',!!PV);document.body.classList.toggle('pm-om',PV==='ord'&&!FOC);
  document.querySelectorAll('#pmnav [data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===(PV==='new'?'ord':PV)));
  document.querySelectorAll('#pmview>section').forEach(x=>x.classList.toggle('on',x.id==='pv-'+PV));
  window.scrollTo(0,0);
  if(PV==='ord'){if(GAS&&PU&&PU.s&&PU.c)REM=null;pmDraw();pmRemote()} /* каждый раз заново с сервера, всё разом */
  if(PV==='task'&&window.__PMtasks)window.__PMtasks();
  if(PV==='pr'&&window.__PMpr)window.__PMpr();
  if(PV==='new'&&window.__PMnew)window.__PMnew();
  if(PV==='adm'&&window.__PMadm)window.__PMadm();
  pmNavBadge()}
function pmNav(){
  document.querySelector('.mast .wrap').insertAdjacentHTML('afterbegin','<a class="pmhome" href="https://franmer-shop.ru/" aria-label="Сайт FRANMER"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3z"/></svg></a>');
  const ch=['Все','Новые','Счёт выставлен','Оплачен','Отгружен','Не продан','Долго ждать','Архив'];
  $('pmbar').insertAdjacentHTML('afterend','<div id="pmview">'+
    '<section id="pv-ord" class="wrap"><div class="pvtop"><h2>Заказы</h2><button class="go" id="pvnew">+ Новый заказ</button></div><div class="pvchips">'+ch.map((c,i)=>'<button'+(i?' disabled':' class="on"')+'>'+c+'</button>').join('')+'</div></section>'+
    '<section id="pv-task" class="wrap"><div class="pvtop"><h2>Выезды</h2></div><div id="tbody"></div></section>'+
    '<section id="pv-pr" class="wrap"><div id="prbody"></div></section>'+
    '<section id="pv-new" class="wrap"><div id="nbody"></div></section>'+
    /* v2188: раздел «Админ» — только у владельца (Артём 09.12; Figma 51) */(PU&&PU.o&&!PU.vw?'<section id="pv-adm" class="wrap"><div id="pmadmai"></div><div id="admbody"></div></section>':'')+
    '</div>');
  $('pv-ord').appendChild($('obody'));
  document.body.insertAdjacentHTML('beforeend','<nav id="pmnav"'+(PU&&PU.o&&!PU.vw?' class="n4"':'')+' aria-label="Кабинет">'+[['ord','Заказы'],['task','Выезды'],['pr','Задания']].concat(PU&&PU.o&&!PU.vw?[['adm','Админ']]:[]).map(([v,t])=>'<button data-v="'+v+'"><span class="nic">'+NI[v]+'<b class="pvn" id="pvn-'+v+'"></b></span><span>'+t+'</span></button>').join('')+'</nav>');
  $('pmnav').onclick=e=>{const b=e.target.closest('[data-v]');if(b){FOC=null;pmGo(b.dataset.v)}};
  $('pvnew').onclick=()=>{OALL=0;pmGo('new')};
  window.__PMgo=pmGo;window.__PMpv=()=>PV;window.__PMordFoc=()=>{if(!FOC)return false;FOC=null;OALL=1;pmDraw();return true}; /* v158: для кнопки «Назад» (PV/FOC видны только здесь) */
  let v=null;try{v=sessionStorage.getItem(PVK)}catch(e){}{const hv=location.hash.match(/^#v=(task|pr)$/);if(hv){v=hv[1];history.replaceState(null,'',location.pathname+location.search)}}if(/^#ord(=|$)/.test(location.hash)){v='ord';const m=location.hash.match(/^#ord=([0-9a-zA-Z]{1,32})$/);if(m)FOC=m[1];history.replaceState(null,'',location.pathname+location.search)}
  if(PU&&v&&$('pv-'+v))pmGo(v);else pmNavBadge();
}
function pmLoaded(){const n=D.items.filter(x=>price(x)!=null&&retail(x)!=null).length;$('pmnote').textContent='Розница = средняя цена по 3 первым сайтам в интернете. Найдена для '+n+' из '+D.items.length+' позиций, остальные ищу.'}

const SL={"pump": "nasosy-dlya-basseyna.html", "filter": "filtry-dlya-basseyna.html", "treat": "dezinfekciya-vody-basseyna.html", "chem": "himiya-dlya-basseyna.html", "water": "skimmery-forsunki-dlya-basseyna.html", "light": "prozhektory-dlya-basseyna.html", "electrical": "avtomatika-dlya-basseyna.html", "heat": "teploobmenniki-i-nagrevateli-dlya-basseyna.html", "jets": "protivotoki-i-gidromassazh-dlya-basseyna.html", "cover": "pokryvala-dlya-basseyna.html", "access": "lestnicy-dlya-basseyna.html", "plumbing": "armatura-dlya-basseyna.html", "p": "zapchasti-dlya-basseyna.html", "u": "bu-oborudovanie-dlya-basseyna.html", "s": "rasprodazha-oborudovaniya-dlya-basseyna.html", "spare": "zapchasti-dlya-basseyna.html"},B=document.body.dataset;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rub=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
const ICON='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="10" width="36" height="28"/><path d="M6 30c5-4 9-4 12 0s8 4 12 0 8-4 12 0"/><circle cx="17" cy="20" r="3"/></svg>';
const PAGE=24;
let D,G={},list=[],shown=PAGE,cur=-1;
/* v2176: поиск и русскими буквами по латинским названиям («Тайфу» → Taifun) */const TLM={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'c',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'},TL=x=>String(x).toLowerCase().replace(/[а-яё]/g,c=>TLM[c]!=null?TLM[c]:c).replace(/kh/g,'h').replace(/x/g,'ks').replace(/w/g,'v');
const st={q:'',flags:new Set(B.f?[B.f]:[]),g:B.g||'all',sort:'ph'};window.__PMsf={st,get D(){return D},show:()=>{shown=PAGE;render()}};/* v2196: для возврата после обновления страницы (раньше st здесь не было видно) */
const FL=[['u','Б/у −50%','sale'],['s','Спец цена','sale'],['p','Запчасти','']];
const spec=x=>!!x.sa&&x.rp!=null;
const hasPh=x=>!!x.img;
const FT={u:x=>!!x.u&&!spec(x),s:x=>spec(x),pr:x=>price(x)!=null,p:x=>!!x.p};
const old=x=>!spec(x)&&x.pr==null&&x.np!=null?x.np:null;
const price=x=>spec(x)?Math.round(x.rp*0.7):x.pr!=null?x.pr:old(x)!=null?Math.round(old(x)/2):null;
function pic(x,big){
  if(!hasPh(x))return '<div class="nop">'+ICON+'<span>Фото скоро будет</span></div>';
  return '<img '+(big?'':'loading="lazy" ')+'src="'+esc(x.img)+'" alt="'+esc(x.n)+'" onerror="this.outerHTML=\'<div class=nop><span>Фото скоро будет</span></div>\'">';
}
function prHtml(x,cls,big){return pmPr(x,cls,big);
  if(spec(x))return '<p class="'+cls+' sale"><span class="now">'+rub(price(x))+'</span><s>'+rub(x.rp)+'</s>'+(big?'<span class="off">−30%</span><span class="note">Спец цена: на 30% ниже средней розничной</span>':'')+'</p>';
  const o=old(x);
  if(o!=null)return '<p class="'+cls+' sale"><span class="now">'+rub(o/2)+'</span><s>'+rub(o)+'</s>'+(big?'<span class="off">−50%</span><span class="note">'+(x.u?'Б/у, цена в два раза ниже нового':'Цена в два раза ниже средней по магазинам')+'</span>':'')+'</p>';
  if(x.pr!=null)return '<p class="'+cls+'">'+rub(x.pr)+'</p>';
  return '<p class="'+cls+' none">Цена по запросу</p>';
}
function match(x){
  if(st.g!=='all'&&x.g!==st.g)return false;
  for(const f of st.flags){if(f==='s'&&!spec(x))return false;if(f==='pr'&&price(x)==null)return false;if(f==='u'&&(!x.u||spec(x)))return false;if(f==='p'&&!x.p)return false}
  if(st.q){const w=st.q.toLowerCase().split(/\s+/).filter(Boolean),h=(x.n+' '+(x.c||'')+' '+(x.u&&!spec(x)?'б/у бу скидка':'')+' '+(spec(x)?'спец цена спецакция акция скидка':'')+' '+G[x.g]).toLowerCase();if(!w.every(t=>h.includes(t))){const ht=TL(h);if(!w.every(t=>h.includes(t)||ht.includes(TL(t))))return false}if(typeof x.q==='number'&&x.q<=0)return false/* v2180: поиск только по наличию; «на заказ» потом из накладных */}
  return true;
}
function card(x,i){if(VIT())return vCard(x,i);
  return '<div class="card"><button class="open" data-i="'+i+'"><div class="ph">'+pic(x)+(old(x)!=null?'<span class="badge">−50%</span>':spec(x)?'<span class="badge">−30%</span>':'')+(spec(x)?'<span class="used spa">Спец цена</span>':x.u?'<span class="used">Б/у</span>':'')+'</div><div class="body"><div class="meta"><span>'+esc(G[x.g])+'</span>'+(x.c?'<span>· '+esc(x.c)+'</span>':'')+'</div><div class="nm">'+esc(x.n)+'</div>'+(VIT()?vPr(x):prHtml(x,'pr')+stk(x,'stk'))+'</div></button><div class="buy" data-id="'+esc(x.id)+'">'+buyHtml(x)+'</div></div>';
}
function render(){
  list=D.items.filter(match);
  const s=st.sort,by=(a,b)=>a.n.localeCompare(b.n,'ru');
  list.sort(s==='ph'?(a,b)=>(!!b.u&&!spec(b))-(!!a.u&&!spec(a))||spec(b)-spec(a)||hasPh(b)-hasPh(a)||(price(b)!=null)-(price(a)!=null)||by(a,b):s==='az'?by:(a,b)=>{const pa=price(a),pb=price(b);if(pa==null)return pb==null?by(a,b):1;if(pb==null)return -1;return s==='lo'?pa-pb:pb-pa});
  if(VIT()){const cin=D.items.filter(x=>C[x.id]);list=cin.concat(list.filter(x=>!C[x.id]))}
  const v=list.slice(0,shown);
  $('grid').innerHTML=v.length?v.map(card).join(''):'<div class="empty">Ничего не нашлось. Попробуйте другое слово или снимите фильтры.</div>';
  $('ttl').textContent=st.flags.has('s')&&st.g==='all'&&!st.flags.has('u')?'Спец цена: −30% от розницы':st.flags.has('u')&&st.g==='all'?'Б/у со скидкой 50%':st.flags.has('p')&&st.g==='all'?'Запчасти для бассейна':st.g==='all'?'Весь каталог':G[st.g];
  const left=list.length-v.length;$('more').hidden=left<=0;$('more').textContent='Показать ещё';
  ctrls();
}
function ctrls(){
  const allOn=st.g==='all'&&!['u','s','p'].some(k=>st.flags.has(k));/* v2155: нажатый «Весь каталог» — тег с крестиком (слово Артёма 08.12) */
  $('flags').innerHTML='<button class="pill all" data-all="1" aria-pressed="'+allOn+'">Весь каталог'+(allOn?'<b aria-label="Вернуться к группам" style="margin-left:8px">×</b>':'')+'</button>'+(st.g!=='all'?'<button class="pill grp" data-g="all" aria-pressed="true">'+esc(G[st.g])+'<b aria-label="Снять раздел">×</b></button>':'')+FL.filter(([k])=>k!=='s'||D.items.some(spec)).map(([k,t,c])=>'<button class="pill '+c+'" data-f="'+k+'" aria-pressed="'+st.flags.has(k)+'">'+t+'<span class="cnt">('+D.items.filter(x=>(st.g==='all'||x.g===st.g)&&FT[k](x)).length+')</span>'+(st.flags.has(k)?'<b aria-label="Снять фильтр">×</b>':'')+'</button>').join('');
}
let SRT={};
function tiles(){
  /* картинки разделов — те же, что на витрине franmer-shop.ru */
  const rep={},sf=x=>{const r=SRT[x.id];return r&&!r.off&&r.r&&!(typeof x.q==='number'&&x.q<=0)};D.items.forEach(x=>{if(x.img&&sf(x)&&(!rep[x.g]||(x.pr!=null&&rep[x.g].pr==null)))rep[x.g]=x});D.items.forEach(x=>{if(x.img&&!rep[x.g])rep[x.g]=x});Object.entries({"pump":"2244ff4c63a1b2","filter":"146b5d5a841186","treat":"0dab6e92712bd1","chem":"29641a57604c09","water":"2dfdf8f6f89485","light":"40c142fe34f46f","electrical":"ca79fdadf9c0ba","heat":"a1027399e87862","jets":"c36e90ab0bb912","cover":"ae759468d50b1f","access":"67ea0369024c27","plumbing":"0aa3484898b065","spare":"1ae3bc67dff89d"}).forEach(([g,i])=>{const y=D.items.find(z=>z.id===i&&z.img);if(y)rep[g]=y});
  const has={};D.items.forEach(x=>has[x.g]=(has[x.g]||0)+1);const cn=n=>'<span class="cnt">('+n+')</span>',here=location.pathname.split('/').pop()||'./',cur=h=>h===here||(h==='./'&&here==='index.html')?' aria-current="page"':'';
  /* букет из трёх фото на плитках скидок (макет katalog-buket-2, «Выкладывай» 08.12) */
  const bq=(f,t)=>'<i class="bqb">'+t+'</i><span class="ti bq"><img data-tr="1" src="'+f+'.png?v=2173" alt=""></span>';
  $('tiles').innerHTML='<a class="tile all" href="#catalog" data-t="all"><span class="ti" style="color:#e77c3a;font-size:30px">'+D.items.length+'</span>Весь каталог'+cn(D.items.length)+'</a>'
   +'<a class="tile sale" href="#catalog" data-t="u">'+bq('bq50','−50%')+'Б/у со скидкой'+cn(D.items.filter(FT.u).length)+'</a>'
   +(D.items.some(spec)?'<a class="tile spa" href="#catalog" data-t="s">'+bq('bq30','−30%')+'Спец цена'+cn(D.items.filter(spec).length)+'</a>':'')
   +D.groups.filter(g=>has[g.id]).map(g=>'<a class="tile" href="#catalog" data-t="g:'+g.id+'"><span class="ti">'+(rep[g.id]?'<img loading="lazy" src="'+esc(rep[g.id].img)+'" alt="">':'')+'</span>'+(g.id==='spare'?'Запчасти'+cn(D.items.filter(FT.p).length):esc(g.name)+cn(has[g.id]))+'</a>').join('');
}
function open(i){
  cur=i;const x=list[i];
  $('dpos').textContent=(i+1)+' из '+list.length;
  const ph=$('dph');ph.classList.remove('z');ph.innerHTML=pic(x,1);
  let cap=x.cap||'';if(x.u&&hasPh(x))cap+=(cap?'. ':'')+'На фото модель, а не сам б/у товар';
  $('dbody').innerHTML='<h2>'+esc(x.n)+'</h2><div class="chips"><span>'+esc(G[x.g])+'</span>'+(x.c?'<span>'+esc(x.c)+'</span>':'')+(spec(x)?'<span class="u spa">Спец цена</span>':x.u?'<span class="u">Б/у</span>':'')+(x.p?'<span>Запчасть</span>':'')+'</div>'+prHtml(x,'dpr',1)+stk(x,'stk dstk')+(cap&&hasPh(x)?'<p class="cap">'+esc(cap)+'</p>':'')+'<div class="buy" data-id="'+esc(x.id)+'" style="padding:12px 0 0">'+buyHtml(x)+'</div><p class="call">Вопросы по товару: <span >+7 (495) 545-49-60</span></p>';
  $('prev').disabled=i<=0;$('next').disabled=i>=list.length-1;
  const d=$('dlg');if(!d.open)d.showModal();
}
$('grid').onclick=e=>{if(cartClick(e))return;const c=e.target.closest('.open')||e.target.closest('.vc .nm[data-i]')/* v2177: нажатие на название открывает карточку */;if(c)open(+c.dataset.i)};
/* название товара в заказе: карточка товара открывается сразу здесь, без перехода на сайт */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.onl');if(!a)return;const id=(a.getAttribute('href')||'').split('#t=')[1],x=id&&byId[id];if(!x)return;e.preventDefault();const L0=list,d=$('dlg');list=[x];open(0);d.addEventListener('close',()=>{list=L0},{once:true})},true);
$('tiles').onclick=e=>{const a=e.target.closest('[data-t]');if(!a)return;const t=a.dataset.t;st.flags.delete('u');st.flags.delete('s');st.flags.delete('p');st.g='all';if(t==='u'||t==='s')st.flags.add(t);else if(t==='g:spare')st.flags.add('p');else if(t.startsWith('g:'))st.g=t.slice(2);shown=PAGE;render()};
$('flags').onclick=e=>{const toT=()=>{if(VIT()&&st.g==='all'&&!['u','s','p'].some(k=>st.flags.has(k))&&!st.q){document.body.classList.add('pm-vc');window.__PMsync&&window.__PMsync()/* v2178: без прокрутки — Артём 09.12 «они сами разберутся, куда им надо прокрутить» */}};if(e.target.closest('[data-all]')){const wasAll=st.g==='all'&&!['u','s','p'].some(k=>st.flags.has(k));st.g='all';['u','s','p'].forEach(k=>st.flags.delete(k));st.q='';const qi=$('q');if(qi)qi.value='';const qx=$('qx');if(qx)qx.hidden=true;shown=PAGE;render();toT();if(wasAll&&!VIT()){document.body.classList.remove('pm-cat');window.__PMsync&&window.__PMsync();window.scrollTo(0,0)}return}const g=e.target.closest('[data-g]');if(g){st.g='all';shown=PAGE;render();toT();return}const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;if(st.flags.has(f))st.flags.delete(f);else{['u','s','p'].forEach(k=>st.flags.delete(k));st.flags.add(f)}shown=PAGE;render();toT()};
let t;$('q').oninput=e=>{clearTimeout(t);$('qx').hidden=!e.target.value;t=setTimeout(()=>{st.q=e.target.value.trim();shown=PAGE;render()},150)};
$('qx').onclick=e=>{e.preventDefault();$('q').value='';$('qx').hidden=true;st.q='';render();$('q').focus()};
$('sort').onchange=e=>{st.sort=e.target.value;shown=PAGE;render()};
$('more').onclick=()=>{shown+=PAGE;render()};
$('close').onclick=()=>$('dlg').close();
$('dbody').onclick=e=>{cartClick(e)};
$('prev').onclick=()=>cur>0&&open(cur-1);
$('next').onclick=()=>{if(cur<list.length-1){if(cur+1>=shown){shown+=PAGE;render()}open(cur+1)}};
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('dph').onclick=()=>{if($('dph').querySelector('img'))$('dph').classList.toggle('z')};
document.addEventListener('keydown',e=>{if(!$('dlg').open)return;if(e.key==='ArrowLeft')$('prev').click();if(e.key==='ArrowRight')$('next').click()});
new IntersectionObserver(([e])=>$('bar').classList.toggle('on',!e.isIntersecting),{rootMargin:'-1px 0px 0px 0px'}).observe($('cats'));
// ---- cart
const MAILS=['artem010@yandex.ru','Kozhevnikova.kseniya@franmerpools.ru'],MAIL=MAILS.join(' и '),KEY='franmer-pcart'+NS;
// Почта через скрипт Google на Gmail Артёма. Пока адрес пустой, заказы идут как раньше, а поля «Своя почта» нет.
const GAS='https://script.google.com/macros/s/AKfycbwkwFJGMzx2fakoDG8mlBKtMT6h0z2dU0w5IsoudFFoMh-F-V0a2IB55ne48pYEebbtZQ/exec',OPS=GAS?['service@franmerpools.ru','Kozhevnikova.kseniya@franmerpools.ru']:MAILS,PMM='franmer-pmail';
function pmMailGet(){try{return localStorage.getItem(PMM)||''}catch(e){return ''}}
window.__PM={get PU(){return PU},GAS,PK,SALT,CODES,sha};
function pmUid(){const a=new Uint8Array(12);crypto.getRandomValues(a);return [...a].map(v=>v.toString(16).padStart(2,'0')).join('')}
function pmEv(act,o,signal){if(!GAS||!PU)return Promise.resolve(null);const m=pmMailGet();if(act==='mail'&&!m)return Promise.resolve(null);
  const opt={method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({kind:'inst',act,h:PU.h,u:o&&o.u||'',mail:m,order:o})};if(signal)opt.signal=signal;else opt.keepalive=true;
  return fetch(GAS,opt).then(r=>r.json()).catch(e=>{if(e&&e.name==='AbortError')throw e;return null})}
let pmMailEd=false;
function pmMailBox(){const m=pmMailGet();if(m&&!pmMailEd)return '<div class="omail" id="omailw"><p class="ohint">Копии заказов приходят на <b>'+esc(m)+'</b> · <a href="#" id="pmmedit">Изменить</a></p><p class="ost" id="pmmst" hidden></p></div>';
  return '<div class="omail" id="omailw"><label class="ocl">Своя почта, если нужны копии<input id="pmmail" type="email" inputmode="email" autocomplete="email" placeholder="необязательно" value="'+esc(m)+'"></label><button id="pmmsave">Сохранить</button><p class="ost" id="pmmst" hidden></p></div>'}
function pmMailSave(){const i=$('pmmail');let st0=$('pmmst');if(!i)return;const v=i.value.trim(),old=pmMailGet();st0.hidden=false;
  if(v&&!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(v)){st0.className='ost no';st0.textContent='Проверьте адрес почты.';return}
  try{if(v)localStorage.setItem(PMM,v);else localStorage.removeItem(PMM)}catch(e){}
  if(!v){st0.className='ost';st0.textContent='Копии выключены.';return}
  pmMailEd=false;$('omailw').outerHTML=pmMailBox();st0=$('pmmst');st0.hidden=false;
  if(v===old){st0.className='ost ok';st0.textContent='Сохранено.';return}
  st0.className='ost';st0.textContent='Сохраняю…';pmEv('mail',null).then(j=>{st0.className='ost'+(j&&j.success?' ok':' no');st0.textContent=j&&j.success?(j.copy?'Сохранено. На '+v+' ушло письмо-проверка.':'Сохранено. Письмо-проверку не отправили: дневной лимит писем, копии пойдут завтра.'):'Сохранено, но сервис отправки не ответил. Копии пойдут, когда появится связь.'})}
/* v2259 (Артём 09.12, звонок): незаконченный заказ НЕ хранится между заходами — при каждом заходе/обновлении корзина, клиент, скидки и доход пустые; заодно стираются старые сохранённые */let C={};try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);/* v2268: клиент «Заказ на …» хранится, корзина/скидки/доход — нет */if(/^franmer-p(cart|disc|calc)/.test(k||''))localStorage.removeItem(k)}}catch(e){}
const byId={};
function save(){try{localStorage.setItem(KEY,JSON.stringify(C))}catch(e){}}
/* v2223: один шаблон остатка на весь кабинет — «В наличии: N шт», зелёный, если хватает на нужное количество, красный, если меньше или 0 (Артём 09.12: «во все назначить шаблон») */
const stkT=(q,need)=>{q=+q||0;need=Math.max(1,+need||1);return '<span class="pmstk '+(q>0&&q>=need?'ok':'lo')+'">В наличии: <b>'+q+'</b> шт</span>'};
document.head.insertAdjacentHTML('beforeend','<style id="pm2223r">html body.pm-cab #fkc .shw .vorig>.vat{cursor:default;background:#fff!important}html body.pm-cab #fkc .shw .vorig .vatg{color:#5b6b7c!important}html body.pm-cab #fkc .shw .vorig .vai b{color:#0f1e2e!important}/* v2223: все суммы с ₽ на плашке аналога и в калькуляторе под ней кончаются на одной правой линии (Артём 09.12: «не по одной линии правой… цифры с рублями») */html body.pm-cab.pm-shp #fkc .shw .vap>.vac.vac{padding-right:32px!important}html body.pm-cab.pm-shp #fkc .shw .vac .vcv .vrb.vrb{text-align:right!important}</style>');
/* v2238: Артём 09.12 03:39Z — оригинал «грязно-белый», не жёлтый (жёлтый только у калькулятора); у оригинала поле скидки в строке, как Фигма 8д/8е (0/5/10/20/30, не выше лимита); «%» не уходит под цифру */
/* v2246: в поиске каталога один крестик — свой серый, браузерный скрыт */document.head.insertAdjacentHTML('beforeend','<style id="pm2246">html body.pm-cab #q::-webkit-search-cancel-button,html body.pm-cab #q::-webkit-search-decoration{-webkit-appearance:none!important;appearance:none!important;display:none!important}</style>');/* v2244: стрелка на карточке заказа в «Заказах» — правило Артёма 09.12 «всё, что нажимается… маленькие стрелочки»; открыта — смотрит вниз */document.head.insertAdjacentHTML('beforeend','<style id="pm2244">html body.pm-cab #obody .oc>button.ohd{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 10 12%27 width=%2710%27 height=%2712%27%3E%3Cpath d=%27M3 1.5 7.5 6 3 10.5%27 fill=%27none%27 stroke=%27%23a9b3be%27 stroke-width=%271.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:right 14px center!important;background-size:10px 12px!important;padding-right:34px!important}html body.pm-cab #obody .oc.open>button.ohd{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 12 10%27 width=%2712%27 height=%2710%27%3E%3Cpath d=%27M1.5 3 6 7.5 10.5 3%27 fill=%27none%27 stroke=%27%23a9b3be%27 stroke-width=%271.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E")!important;background-size:12px 10px!important;background-position:right 14px top 22px!important}</style>');/* v2242: стрелка на плашках найденных клиентов — правило Артёма 09.12 «всё, что нажимается… маленькие стрелочки»; белый фон поиска её перекрывал */document.head.insertAdjacentHTML('beforeend','<style id="pm2242">html body.pm-cab #pvnl button.fkcl,html body.pm-cab #fk button.fkcl,html body.pm-cab #vfl button.fkcl{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 10 12%27 width=%2710%27 height=%2712%27%3E%3Cpath d=%27M3 1.5 7.5 6 3 10.5%27 fill=%27none%27 stroke=%27%23a9b3be%27 stroke-width=%271.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:right 14px center!important;background-size:10px 12px!important;padding-right:34px!important}</style>');
/* v2241: «Найти клиента» как в Фигме 4/4а — без кнопки «+ Новый заказ» и без заголовка над поиском (шапка «Клиенты | Найти клиента» уже есть) */document.head.insertAdjacentHTML('beforeend','<style id="pm2241">html body.pm-cab.pm-srch #pvnew,html body.pm-cab.pm-srch #pvns .fkh{display:none!important}</style>');
/* v2240: черновик заказа виден, когда пришёл по «Оформить» или «Сделать заказ» (с v2176 он был скрыт стилем v149 — заказ нельзя было сформировать) */document.head.insertAdjacentHTML('beforeend','<style id="pm2240">html body.pm-cab.pm-odr #obody .onew{display:block!important}</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm2239">html body.pm-cab #fkc .shw .vtko{display:block;width:100%;min-height:48px;margin:10px 0 4px;border:0;border-radius:14px;background:#e79c6a;color:#fff;font:600 16px "Exo 2",Arial,sans-serif;box-shadow:0 4px 14px rgba(231,156,106,.38);cursor:pointer}html body.pm-cab #fkc .shw .vtkn{margin:6px 2px 2px;color:#5b6b7c;font:400 13px/1.3 "Exo 2",Arial,sans-serif}</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm2238">html body.pm-cab #fkc .shw .vap.vorig.vorig,html body.pm-cab.pm-shp #fkc .shw .vap.vorig.vorig>.vat{background:#ededed!important}html body.pm-cab #fkc .shw .var>span{white-space:nowrap!important;flex:none}html body.pm-cab #fkc .shw .vod{display:inline-flex;align-items:center;gap:4px;color:#8a96a3}html body.pm-cab #fkc .shw .voi{width:34px;height:26px;padding:0 4px;border:0;border-radius:8px;background:#fff;box-shadow:0 0 4px rgba(0,0,0,.08);font:600 15px/26px "Exo 2",Arial,sans-serif;color:#0f1e2e;text-align:right;outline:0}</style>');
window.__PMod=window.__PMod||{};
document.addEventListener('input',e=>{const t=e.target;if(!t.classList||!t.classList.contains('voi'))return;const v=t.value.replace(/\D/g,'').slice(0,2);if(v!==t.value)t.value=v});
document.addEventListener('change',e=>{const t=e.target;if(!t.classList||!t.classList.contains('voi'))return;const m=+t.dataset.om||0,v=+t.value||0,ok=[0,5,10,20,30].filter(z=>z<=Math.min(v,m)).pop()||0;t.value=ok;window.__PMod[t.dataset.oa]=ok;const b=t.closest('.var')&&t.closest('.var').querySelector('.vapp');if(b&&window.__PMan)b.innerHTML=window.__PMan.P(Math.round((+t.dataset.op||0)*(1-ok/100)))});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t.classList&&t.classList.contains('voi'))t.blur()});
document.head.insertAdjacentHTML('beforeend','<style id="pm2230q">/* v2230: количество в строке накладной — один шаблон «В накладной: N шт», читаемым размером (Артём 09.12: «малюсенькой циферкой… по-дурацки») */html body.pm-cab #fkc .shr .shq.shq:not(#_a){white-space:nowrap;color:#5b6b7c!important;font:400 14px/1.2 "Exo 2",Arial,sans-serif!important}html body.pm-cab #fkc .shr .shq b:not(#_a):not(#_b){color:#0f1e2e!important;font:600 15px/1.2 "Exo 2",Arial,sans-serif!important}</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm2223s">html body.pm-cab .pmstk:not(#_a):not(#_b){white-space:nowrap!important;font:400 14px/1.2 "Exo 2",Arial,sans-serif!important}html body.pm-cab .pmstk b:not(#_a):not(#_b){font:700 16.5px/1.2 "Exo 2",Arial,sans-serif!important;border:0!important}html body.pm-cab .pmstk:not(#_a):not(#_b){color:#5b6b7c!important}html body.pm-cab .pmstk.ok b:not(#_a):not(#_b){color:#16a34a!important}html body.pm-cab .pmstk.lo b:not(#_a):not(#_b){color:#e0474c!important}</style>');
const stk=(x,cls)=>x.q?'<p class="'+cls+'">'+stkT(x.q,C[x.id]||1)+'</p>':'';
function buyHtml(x){if(VIT())return vBuy(x);const n=C[x.id]||0;const mx=n>=(x.q||99);return n?'<div class="qty'+(mx?' mx':'')+'"><button data-dec="'+esc(x.id)+'" aria-label="Меньше">−</button><span><em>В заказе: </em>'+n+(mx&&x.q?'<i> из '+x.q+'</i>':'')+'</span><button data-inc="'+esc(x.id)+'" aria-label="'+(mx?'Больше нет в наличии':'Больше')+'">+</button></div>':'<button class="add" data-add="'+esc(x.id)+'">В заказ</button>'}
/* v2222: «Сделать заказ» из аналога в накладной — тот же заказ, что в каталоге: аналог в корзину со скидкой из калькулятора (Артём 09.12: «нет дальше кнопки "Сделать заказ"… шаблон возьми готовый») */
/* v2239: «Взять оригинал в заказ» под позицией накладной (Фигма 8а): оригинал из наличия в черновик заказа клиента со скидкой из поля оригинала */
window.__PMtakeO=art=>{try{art=String(art||'').trim();const k=art&&Object.keys(R).find(z=>byId[z]&&(R[z].art||[]).some(v=>String(v).trim()===art));if(!k||!(byId[k].q>0))return false;if(!(C[k]>0))setQ(k,1);const od=(window.__PMod&&window.__PMod[art])||0;if(od>0){DS[k]=String(od);dsSave()}return true}catch(e){return false}};
window.__PMtakeN=art=>{try{art=String(art||'').trim();const o=window.__PMsvI&&window.__PMsvI[art];if(!o||!(o.p>0))return false;const id='n1c:'+art;R[id]={name:o.n,art:[],r:o.p,r1c:o.p,pr:o.zp>1?o.zp:0,q:0};if(!byId[id])byId[id]={id,n:o.n,q:o.f>0?o.f:0,pr:o.p,img:''};ART[id]=art;if(!(C[id]>0))setQ(id,1);const od=(window.__PMod&&window.__PMod[art])||0;if(od>0){DS[id]=String(od);dsSave()}return true}catch(e){return false}};
/* v2283: нажатие на плашку оригинала — калькулятор под ней открывается/закрывается мгновенно, список не перерисовывается */
window.__PMoc=window.__PMoc||new Set();
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#fkc [data-ocl]');if(!t||!window.__PMan||e.target.closest('.vod'))return;const a=t.dataset.ocl,el=t.closest('.vap');if(!el)return;if(window.__PMoc.has(a)){window.__PMoc.delete(a);el.classList.remove('op');const c=el.querySelector(':scope>.vac');if(c)c.remove()}else{window.__PMoc.add(a);el.classList.add('op');if(!el.querySelector(':scope>.vac'))el.insertAdjacentHTML('beforeend',window.__PMan.oc(a,+t.dataset.ocp||0,t.dataset.ock))}});
document.head.insertAdjacentHTML('beforeend','<style id="pm2283">html body.pm-cab #fkc .shw .vorig>.vat[data-ocl]{cursor:pointer}</style>');
window.__PMtake=key=>{const q=key.indexOf('|'),x=byId[key.slice(0,q)],a=x&&anOf(x).find(z=>z.k===key.slice(q+1));if(!a||!byId[a.k])return false;const s=aS(x,a);if(!(C[a.k]>0))setQ(a.k,1);if(s&&s.Dp>0){DS[a.k]=String(Math.round(s.Dp*1000)/1000).replace('.',',');dsSave()}return true};
function setQ(id,n){if(!byId[id])return;if(n>0)C[id]=Math.min(n,byId[id].q||99);else delete C[id];save();syncCart()}
function cartClick(e){const b=e.target.closest('[data-add],[data-inc],[data-dec],[data-rm]');if(!b)return false;
  const id=b.dataset.add||b.dataset.inc||b.dataset.dec||b.dataset.rm,sy0=window.scrollY,sk=()=>{if(Math.abs(window.scrollY-sy0)>1)window.scrollTo({top:sy0,behavior:'instant'})};
  if(b.dataset.add||b.dataset.inc)setQ(id,(C[id]||0)+1);else if(b.dataset.dec)setQ(id,(C[id]||0)-1);else setQ(id,0);sk();requestAnimationFrame(()=>{sk();requestAnimationFrame(sk)});return true}
const DK='franmer-pdisc'+NS;let DS={},ART={};try{DS=JSON.parse(localStorage.getItem(DK)||'{}')||{}}catch(e){DS={}}
function dsSave(){try{localStorage.setItem(DK,JSON.stringify(DS))}catch(e){}}
/* v205: подбор без клиента не висит — «Домой» его сбрасывает (Артём 08.12) */function pmDropLoose(){/* v207: пустой заказ на клиента тоже не держим — иначе новый подбор молча уходит старому клиенту */if(vOC()){if(!Object.keys(C).length){vSetOC(null);document.body.classList.remove('pm-vit');syncCart()}return}if(!Object.keys(C).length)return;C={};save();DS={};dsSave();syncCart()}
fetch('art.json',{cache:'no-store'}).then(r=>r.json()).then(j=>{ART=j||{}}).catch(()=>{});
const r2=v=>Math.round(v*100)/100;
function dpOf(id){const v=parseFloat(String(DS[id]??'').replace(',','.'));return isFinite(v)?Math.min(100,Math.max(0,v)):0}
function lcalc(x,n){const rv=retail(x),r=rv==null?null:Math.round(rv),dp=dpOf(x.id);if(r==null)return{r:null,dp,dr:null,f:null};const g=r*n,dr=r2(g*dp/100);return{r,dp,dr,f:r2(g-dr)}}
/* витрина по макету Figma 41-2: розница, количество, скидка на позицию, тёмная корзина */
const VIT=()=>document.body.classList.contains('pm-vit'),vrub=v=>Math.round(v).toLocaleString('ru-RU').replace(/\s/g,' ')+' руб.',OCK='franmer-pocl'+NS;
function vOC(){try{return JSON.parse(localStorage.getItem(OCK)||'null')}catch(e){return null}}
function vSetOC(o){try{if(o)localStorage.setItem(OCK,JSON.stringify(o));else localStorage.removeItem(OCK)}catch(e){}}
const vR=v=>Math.round(v).toLocaleString('ru-RU').replace(/\s/g,' '),vP=v=>vR(v)+'<i class="vrb">₽</i>',vPc=v=>String(Math.round((v||0)*10)/10).replace('.',',');
function vPr(x){const r=retail(x);return '<p class="vpr">'+(r==null?'Цена по запросу':vP(r))+'</p>'}
/* v2177: заработок монтажника в новом виде — как «Ваш доход до» во Figma 10 «Витрина». Не в корзине: розница − закупка («до»); в корзине: цена со скидкой − закупка × кол-во. Артём 09.12: «ничего про заработок нету» */
function vInc(x){const id=esc(x.id),z='<p class="vinc" data-vi="'+id+'"></p>';if(PM==='site')return z;/* v2261: доход = цена для клиента − минимальная цена компании, тот же шаблон, что в заказе и аналогах (Свод, 08.12) */const r=retail(x);if(r==null)return z;const p=anM(x.id,Math.round(r));if(p==null)return z;const n=C[x.id]||0;let e;if(n){const c=lcalc(x,n);e=c.f==null?null:c.f-p*n}else e=Math.round(r)-p;if(e==null||e<=0)return z;if(n)return '<p class="vcr vinc" data-vi="'+id+'"><span>Ваш доход</span><span class="vcv"><b data-f="b1">'+vR(e)+'</b><i class="vrb">₽</i></span></p>';return '<p class="vinc" data-vi="'+id+'"><span>'+(n?'Ваш доход':'Ваш доход до')+'</span><b>'+vP(e)+'</b></p>'}
function vBuy(x){const n=C[x.id]||0,id=esc(x.id);if(!n)return vPr(x)+vInc(x)+'<button class="add vadd" data-add="'+id+'">В корзину</button>';const c=lcalc(x,n);
  const mx=n>=(x.q||99);return '<div class="vqr"><div class="qty vq'+(mx?' mx':'')+'"><button data-dec="'+id+'" aria-label="Меньше">−</button><span>'+n+(mx&&x.q?'<i> из '+x.q+'</i>':'')+'</span><button data-inc="'+id+'" aria-label="'+(mx?'Больше нет в наличии':'Больше')+'">+</button></div>'+(c.r==null?'':'<b class="vqp" data-vqp="'+id+'">'+vP(c.f)+'</b>')+'</div>'+(c.r==null?'<p class="vrw"><span>Цена по запросу</span></p>'+vInc(x):/* v2212: калькулятор под плашкой — тот же шаблон, что в подборе из накладных (Артём 09.12) */vLt(x,n,c)+(!VLO.has(x.id)?'':'<div class="vac vlc"><p class="vcr"><span>Цена со скидкой</span><span class="vcv"><input class="vci vlp" data-vdp="'+id+'" inputmode="decimal" maxlength="2" value="'+esc(DS[x.id]??'')+'" placeholder="0" aria-label="Скидка, %"><i class="vrb">%</i><b class="vdf">'+vR(c.f)+'</b><i class="vrb">₽</i></span></p>'+vInc(x)+'</div>'))}
var VLO=new Set();function vLe(x,n,c){const r=retail(x);if(r==null||c.f==null)return null;const p=anM(x.id,Math.round(r));if(p==null)return null;const e=c.f-p*n;return e>0?e:null}
function vLt(x,n,c){const e=vLe(x,n,c),o=VLO.has(x.id);return '<button type="button" class="vlt" data-vlt="'+esc(x.id)+'" aria-expanded="'+o+'"><span>Ваш доход</span>'+(e!=null?'<b data-vle="'+esc(x.id)+'">'+vP(e)+'</b>':'')+'<svg viewBox="0 0 10 12" width="10" height="12" aria-hidden="true"><path d="M3 1.5 7.5 6 3 10.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-vlt]');if(!b)return;e.preventDefault();e.stopPropagation();const id=b.dataset.vlt;if(VLO.has(id))VLO.delete(id);else VLO.add(id);document.querySelectorAll('.buy[data-id]').forEach(w=>{if(w.dataset.id===id&&byId[id])w.innerHTML=vBuy(byId[id])})},true);
function vCard(x,i){const id=esc(x.id),bg=/* в заказе цена — розница без −30/−50 %, поэтому только метка, без процента */(spec(x)?'<span class="used spa">Спец цена</span>':x.u?'<span class="used">Б/у</span>':'');/* v205: аналогов в подборе нового заказа нет — они только в отгрузках (Артём 08.12); в ячейке снова раздел, наличие и метки */return '<div class="card vc"><div class="vmain"><div class="vtop"><button class="open vph" data-i="'+i+'" aria-label="Подробнее">'+pic(x)+bg+'</button><div class="vbd"><div class="vmeta">'+esc(G[x.g]||'')+(x.c?' · '+esc(x.c):'')+'</div><div class="nm" data-i="'+i+'">'+esc(x.n)+'</div>'+(x.q?'<p class="vstk">'+stkT(x.q,C[x.id]||1)+'</p>':'')+'<div class="buy" data-id="'+id+'">'+vBuy(x)+'</div></div></div></div></div>'}
/* аналоги со склада под товаром заказа (макет 7Г, 7Г-1, 7Г-2): тот же тип и соседний номинал, как в виджете 1С */
const AC=(function(){
// Тип и номинал по названию из 1С. Только точные аналоги: тип + атрибуты совпадают, номинал — соседний шаг.
function num(s){return parseFloat(String(s).replace(',', '.'));}
function phaseOf(n){
  const a=/(220|230)\s*\/\s*(380|400)/.test(n);
  if(a) return 'u'; // универсальный 220/380
  if(/(380|400)\s*(в|b|v)(?![a-zа-я])/.test(n)) return 3;
  if(/(220|230)\s*(в|b|v|vac)(?![a-zа-я])/.test(n)) return 1;
  return null;
}
function flow(n){
  let m=n.match(/(\d+(?:[,.]\d+)?)\s*(?:м3|м³|м\.?\s*куб|куб\.?\s*м|куб)/);
  return m?num(m[1]):null;
}
function kw(n){let m=n.match(/(\d+(?:[,.]\d+)?)\s*-?\s*(?:квт|kw)/);return m?num(m[1]):null;}
function classify(name){
  const n=String(name||'').toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();
  const b=n.replace(/^б\/у\s*/,'');
  // теплоизолирующее покрытие: аналог, если длина и ширина не меньше и не больше чем на 30 % (Артём 22:34), правило соседних номиналов не действует
  if(/^теплоизол[а-я]*\.? покрыти/.test(b)){
    const m=b.match(/размер:?\s*(\d+(?:[,.]\d+)?)\s*м\s*на\s*(\d+(?:[,.]\d+)?)\s*м/);
    if(!m) return null;
    const x=num(m[1]),y=num(m[2]);
    return {t:'cover',v:Math.max(x,y),w:Math.min(x,y),u:'м'};
  }
  // 6-позиционный клапан
  if(/(шестипозиц|6-ти\s*позиц|6\s*-?\s*поз)/.test(b) && /^(шестипозиц|клапан|вентиль)/.test(b) && !/(ротор|датчик|соединит|уплотн|крышк)/.test(b)){
    let s=null;
    if(/2\s*1\/2/.test(b)) s=2.5; else if(/1\s*1\/2|1[,.]5\s*"/.test(b)) s=1.5; else if(/\b2\s*"/.test(b)) s=2;
    // клапан под конкретный фильтр (Saphir, боковой к SM) — аналог только такому же
    const fit=/saphir/.test(b)?'saphir':(/(к фильтру sm|боков)/.test(b)?'sm':undefined);
    return s?{t:'valve6',v:s,u:'"',fit}:null;
  }
  if(/^кран шаровый с электроприводом/.test(b)){
    let s=null; if(/3\/4/.test(b)) s=0.75; else if(/1\s*1\/2/.test(b)) s=1.5; else if(/1\s*1\/4/.test(b)) s=1.25; else if(/\b1\s*"/.test(b)) s=1; else if(/\b2\s*"/.test(b)) s=2;
    return s?{t:'ballvalve',v:s,u:'"'}:null;
  }
  if(/^фильтр картриджн/.test(b)){const f=flow(b);return f?{t:'cartfilter',v:f,u:'м³/ч'}:null;}
  const valve = /без клапана|без бокового вентиля|без вентиля/.test(b)?'no':(/с клапаном|клапаном|6-ти поз|клапан 6|с вентилем/.test(b)?'yes':null);
  if(/^фильтровальная (емкост|установк)/.test(b)){
    let m=b.match(/диам\.?\s*(\d+)\s*мм/)||b.match(/d\s*=\s*(\d+)/)||b.match(/(\d{3})\s*мм/);
    if(!m) return null;
    const set=/^фильтровальная установк/.test(b);
    return {t:set?'filterunit':'filtertank',v:+m[1],u:'мм',valve:valve||(set?'yes':'no')};
  }
  if(/^фильтр /.test(b)){
    let m=b.match(/диам\.?\s*(\d+)\s*см/); let mm=m?(+m[1])*10:null;
    if(!mm){m=b.match(/диам\.?\s*(\d+)\s*мм/); mm=m?+m[1]:null;}
    return mm?{t:'filter',v:mm,u:'мм',valve:valve}:null;
  }
  if(/(гидро-аэро массаж|массажный душ|противоток)/.test(b)){const k=kw(b);if(!k)return null;
    const t=/противоток/.test(b)?'counter':(/массажный душ/.test(b)?'mshower':'hydroaero');
    return {t,v:k,u:'кВт',ph:phaseOf(b)};}
  if(/^насос/.test(b) && !/(подключение|для насос)/.test(b)){const f=flow(b);if(!f)return null;
    return {t:/(гидромассаж|hydromassage)/.test(b)?'pumpH':'pump',v:f,u:'м³/ч',ph:phaseOf(b)};}
  if(/теплообменник/.test(b) && !/(вставка|переходник|для подключ)/.test(b)){const k=kw(b);return k?{t:'heatex',v:k,u:'кВт'}:null;}
  if(/^(эл\.|электро)?\s*водонагреватель|^электронагреватель/.test(b)){const k=kw(b);return k?{t:'heater',v:k,u:'кВт',ph:phaseOf(b)}:null;}
  if(/^ультрафиолетовая установка/.test(b)){let m=b.match(/(?:на|до)\s*(\d+(?:[,.]\d+)?)\s*м3/);const f=m?num(m[1]):flow(b);return f?{t:'uv',v:f,u:'м³/ч'}:null;}
  if(/^трансформатор/.test(b)){let m=b.match(/(\d+)\s*(?:вт|w)(?![a-zа-я])/); return m?{t:/постоянного/.test(b)?'trdc':'tr',v:+m[1],u:'Вт'}:null;}
  if(/^пневмовыключател/.test(b)){const k=kw(b);return k?{t:'pneumo',v:k,u:'кВт'}:null;}
  return null;
}
// Строго: тип, клапан, посадка клапана и фаза совпадают (неизвестное ≠ известному).
// Универсальный 220/380 подходит к любой сети.
function compatible(a,c){
  if(!a||!c||a.t!==c.t) return false;
  if(a.t==='cover') return c.v>=a.v-1e-9&&c.v<=a.v*1.3+1e-9&&c.w>=a.w-1e-9&&c.w<=a.w*1.3+1e-9; // длина и ширина не меньше и не больше чем на 30 % (Артём 22:34): из большого вырезать можно, из маленького нельзя
  if((a.valve||null)!==(c.valve||null)) return false;
  if((a.fit||null)!==(c.fit||null)) return false;
  if(a.ph!==undefined||c.ph!==undefined){
    const p=a.ph||null,q=c.ph||null;
    if(p!=='u'&&q!=='u'&&p!==q) return false;
  }
  return true;
}

return {classify,compatible}})();
const ANC={},AOP=new Set(),ACL=new Set();
/* v2223: скидка и доход — отдельные поля, только в %, каждое держит то, что ввели; рубли считаются сами (Артём 09.12: «в рублях я не буду… тока через скидку с цены регулирую»). Сохраняются при выходе и возврате */
const QK='franmer-pcalc'+NS;let Q={a:{},b:{},o:{}};try{const o=JSON.parse(localStorage.getItem(QK)||'{}')||{};Q={a:o.a||{},b:o.b||{},o:o.o||{}}}catch(e){}
function qSave(){try{localStorage.setItem(QK,JSON.stringify(Q))}catch(e){}}
const vIn=t=>{const v=vNum(t);return v==null?0:Math.max(0,v)};
function dpCap(R,M,bp){if(M==null)return 100;const b=Math.min(.99,(bp||0)/100);return Math.max(0,(R-M-R*b)/(1-b))/R*100}
function anM(k,Rr){const o=R[k];if(!o)return null;const sh=o.shops||[],net=o.net>0?o.net:(sh.length?Math.round(sh.reduce((a,b)=>a+b.p,0)/sh.length):null),r1=o.r1c>0?o.r1c:null;
  const lo=sh.map(z=>z.p).filter(p=>p>0);/* v198: розницы 1С нет — минимум = самая дешёвая цена магазинов (решение Артёма 08.12) *//* v203: закупка в приоритете (правило Артёма 08.12): последняя ПН от поставщика → последний приход (оприходование) → только потом интернет; закупка 0/1 ₽ не считается */const pr=o.pr>1?Math.round(o.pr):null;if(pr!=null)return pr;let M=!r1&&lo.length?Math.min(...lo):r1&&net&&net>r1?r1:net||null;if(M!=null&&M>=Rr)M=null;return M==null?null:Math.round(M)}
function anOf(x){if(ANC[x.id])return ANC[x.id];let out=[];const rx=R[x.id],cl=AC.classify((rx&&rx.name)||x.n);
  if(cl){const av=Object.keys(R).filter(k=>k!==x.id&&R[k]&&!R[k].off&&R[k].r>0&&R[k].q>0).map(k=>({k,c:AC.classify(R[k].name)})).filter(o=>o.c&&AC.compatible(cl,o.c));
    const v=cl.v,lo=Math.max(-Infinity,...av.map(o=>o.c.v).filter(z=>z<v)),hi=Math.min(Infinity,...av.map(o=>o.c.v).filter(z=>z>v));
    out=av.filter(o=>cl.t==='cover'||o.c.v===v||o.c.v===lo||o.c.v===hi).map(o=>{const r=R[o.k],y=byId[o.k],Rr=Math.round((y&&retail(y))||r.r);return{k:o.k,v:o.c.v,n:r.name||(y&&y.n)||'',a:(r.art||[])[0]||'',q:r.q,R:Rr,M:anM(o.k,Rr)}}).sort((a,b)=>Math.abs(a.v-v)-Math.abs(b.v-v)||a.R-b.R||a.v-b.v)}
  return ANC[x.id]=out}
function aS(x,a){const key=x.id+'|'+a.k,dq=Math.min(100,Math.max(0,Q.a[key]||0)),P=a.R*(1-dq/100);const n=C[x.id]||1,c=lcalc(x,n),spd=c.f!=null&&n?c.f/n:null,D=a.R-P,mx=a.M==null?null:Math.max(0,a.R-a.M-D),B=mx==null?null:Q.b[key]!=null?Math.min(mx,P*Q.b[key]/100):mx;
  return{key,P,D,Dp:a.R?D/a.R*100:0,B,Bp:B==null||!P?null:B/P*100,spd,ov:spd!=null&&P>spd?P-spd:0,eco:spd!=null&&P<spd?spd-P:0}}
function vAnH(x){/* v167: «Есть аналоги» снова в каталоге заказа, Фигма 10–12 */ if(!C[x.id])return '';const L=anOf(x);if(!L.length)return '';const mx=Math.max(0,...L.map(a=>aS(x,a).B||0));
  return '<button type="button" class="vah" data-atg="'+esc(x.id)+'" aria-expanded="'+AOP.has(x.id)+'"><span>Есть аналоги <i class="vcn">'+L.length+'</i></span>'+(mx>0?'<span class="vai">Ваш доход до <b>'+vP(mx)+'</b></span>':'')+'</button>'}
function vAnW(x){if(!C[x.id]||!AOP.has(x.id))return '';return anOf(x).map(a=>vAp(x,a)).join('')}
const ecoH=s=>s.ov>0?'<b class="vred">+'+vPc(s.ov/s.spd*100)+'</b><i class="vrb">%</i><b class="vred">+'+vR(s.ov)+'</b><i class="vrb">₽</i>':'<b class="vgn">'+vPc(s.spd?s.eco/s.spd*100:0)+'</b><i class="vrb">%</i><b class="vgn">'+vR(s.eco)+'</b><i class="vrb">₽</i>';
function vAp(x,a,need){const s=aS(x,a),y=byId[a.k],op=ACL.has(s.key),ek=esc(s.key);
  return '<div class="vap'+(op?' op':'')+'" data-ak="'+ek+'"><button type="button" class="vat" data-acl="'+ek+'"><span class="vaph">'+(y&&y.img?pic(y):'')+'</span><span class="vabd"><b class="vatg">Аналог со склада</b><span class="vanm">'+esc(a.n)+'</span>'+(a.a?'<span class="vaa">арт. '+esc(a.a)+'</span>':'')+'<span class="var"><span class="vaq">'+stkT(a.q,need||C[x.id]||1)+'</span><span class="vad"><b data-f="dp">'+vPc(s.Dp)+'</b> %</span><b class="vapp" data-f="p">'+vP(s.P)+'</b></span>'+(s.B!=null?'<span class="vai">Ваш доход до <b data-f="b">'+vP(Math.max(0,s.B))+'</b></span>':'')+'</span><span class="vach" aria-hidden="true"><svg viewBox="0 0 10 12" width="10" height="12"><path d="M3 1.5 7.5 6 3 10.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>'+(op?vCalc(x,a,s):'')+'</div>'}
function vCalc(x,a,s){const ek=esc(s.key),inp=(f,v,w)=>'<input class="vci" data-ck="'+ek+'" data-cf="'+f+'" inputmode="decimal" value="'+v+'" aria-label="'+w+'">';
  /* v2293: калькулятор по ТЗ Артёма 09.12 10:23–10:51Z — цена для клиента только наверху у названия, «Ваш доход» один, минимальная цена компании чуть приглушена */return '<div class="vac">'
   +'<p class="vcr vmin"><span>Минимальная цена компании</span><span class="vcv"><b>'+(a.M==null?'—':vR(a.M))+'</b><i class="vrb">₽</i></span></p>'
   +'<p class="vcr"><span>Скидка клиенту</span><span class="vcv">'+inp('dp',vPc(s.Dp),'Скидка клиенту, %')+'<i class="vrb">%</i><b data-f="dr">'+vR(s.D)+'</b><i class="vrb">₽</i></span></p>'
   +(a.M==null?'':'<p class="vcr"><span>Ваш доход <small>(за 1 ед.)</small></span><span class="vcv">'+inp('bp',vPc(s.Bp),'Ваш доход, %')+'<i class="vrb">%</i><b data-f="br">'+vR(s.B)+'</b><i class="vrb">₽</i></span></p>')
   +(s.spd==null?'':'<p class="vcr"><span data-f="ecol">'+(s.ov>0?'Переплата клиента':'Экономия клиента')+'</span><span class="vcv" data-f="eco">'+ecoH(s)+'</span></p>')
   +'<button type="button" class="vtake" data-take="'+ek+'">Сделать заказ</button></div>'}
function vAnUpd(id){const x=byId[id];if(!x)return;document.querySelectorAll('.vanh').forEach(z=>{if(z.dataset.ah===id)z.innerHTML=vAnH(x)});document.querySelectorAll('.vanw').forEach(z=>{if(z.dataset.an===id)z.innerHTML=vAnW(x)})}
/* отгрузочные документы (экраны 6–8): аналоги к позиции накладной — те же карточки и калькулятор, что на витрине 7Г */
window.__PMan={get:(art,name)=>{art=String(art||'').trim();let k=art&&Object.keys(R).find(z=>byId[z]&&(R[z].art||[]).some(v=>String(v).trim()===art));let x=k?byId[k]:null;
  if(!x){const id='shp:'+(art||name);x=byId[id]||(byId[id]={id,n:name||'',q:0})}let L=[];try{L=anOf(x)}catch(e){L=[]}let mx=0;try{mx=Math.max(0,...L.map(a=>aS(x,a).B||0))}catch(e){}return{x,L,mx}},
  ap:(x,a,need)=>{try{return vAp(x,a,need)}catch(e){return ''}},P:v=>vP(v),
  /* v2227: первой строкой под позицией накладной — оригинал: розница 1С, макс. скидка (до минимальной цены компании), остаток по общему шаблону. Пока только для позиций из реестра цен сайта; остальным цена придёт с выгрузкой номенклатуры 1С через сервер */
  /* v2230: цена оригинала (розница 1С/каталога) для строки накладной; цены аналогов на строке не показываем (Артём 09.12: «можно перепутать… что столько он стоил раньше») */
  ok:art=>{try{art=String(art||'').trim();const k=art&&Object.keys(R).find(z=>byId[z]&&(R[z].art||[]).some(v=>String(v).trim()===art));return !!(k&&byId[k].q>0)}catch(e){return false}},
  op:art=>{try{art=String(art||'').trim();if(!art)return 0;const k=Object.keys(R).find(z=>(R[z].art||[]).some(v=>String(v).trim()===art));if(!k)return 0;const o=R[k],y=byId[k];return Math.round((y&&retail(y))||o.r1c||o.r||0)}catch(e){return 0}},
  /* v2283: оригинал — розница; поле скидки 0/5/10/20/30 без «Макс. скидки» от закупки и пока без лимита (лимиты потом из карточек Ксении, Артём 09.12 19:40); стрелка справа, нажатие открывает под плашкой только кнопку «Сделать заказ» (строка «Цена оригинала для клиента» убрана, Артём 09.12 19:40); нижняя кнопка «Взять оригинал в заказ» убрана (Артём 09.12 «Да, делай») */
  oc:(art,p,tk)=>'<div class="vac"><button type="button" class="vtake" data-'+tk+'="'+esc(art)+'">Сделать заказ</button></div>',
  ow:(art,p,tk,ph,body)=>{const op=!!(tk&&window.__PMoc&&window.__PMoc.has(art));return '<div class="vap vorig'+(op?' op':'')+'">'+(tk?'<div class="vat" role="button" tabindex="0" data-ocl="'+esc(art)+'" data-ocp="'+p+'" data-ock="'+tk+'">':'<div class="vat">')+'<span class="vaph">'+ph+'</span><span class="vabd">'+body+'</span>'+(tk?'<span class="vach" aria-hidden="true"><svg viewBox="0 0 10 12" width="10" height="12"><path d="M3 1.5 7.5 6 3 10.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>'+(op?window.__PMan.oc(art,p,tk):''):'</div>')+'</div>'},
  orig:(art,need)=>{try{art=String(art||'').trim();if(!art)return '';const k=Object.keys(R).find(z=>(R[z].art||[]).some(v=>String(v).trim()===art));if(!k)return '';const o=R[k],y=byId[k],p=Math.round((y&&retail(y))||o.r1c||o.r||0);if(!(p>0))return '';
    return window.__PMan.ow(art,p,window.__PMan.ok(art)?'tko':'',(y&&y.img?pic(y):''),'<b class="vatg">Оригинал</b><span class="vanm">'+esc(o.name||(y&&y.n)||'')+'</span><span class="vaa">арт. '+esc(art)+'</span><span class="var"><span class="vaq">'+stkT(o.q||0,need)+'</span>'+'<span class="vad vod"><input class="voi" data-oa="'+esc(art)+'" data-op="'+p+'" data-om="30" inputmode="numeric" maxlength="2" value="'+((window.__PMod&&window.__PMod[art])||0)+'" aria-label="Скидка на оригинал, %"> %</span>'+'<b class="vapp">'+vP(Math.round(p*(1-((window.__PMod&&window.__PMod[art])||0)/100)))+'</b></span>')}catch(e){return ''}},
  /* v2278: оригинал для позиции накладной не из каталога сайта — с сервера: розница 1С, свободный остаток или «Под заказ»; недействительная — действующий двойник или «Не продаётся» (Артём 09.12) */
  /* v2279: оригинал не из каталога — в заказ кнопкой и со скидкой, тот же шаблон, что у оригинала из каталога; лимит скидки до закупки 1С (zp с сервера: последняя ПН от поставщика, иначе любое поступление) (Артём 09.12 «Да, добавь») */
  sv:(i,need)=>{try{const h=(n,a,b)=>'<div class="vap vorig"><div class="vat"><span class="vaph"></span><span class="vabd"><b class="vatg">Оригинал</b><span class="vanm">'+esc(n||'')+'</span>'+(a?'<span class="vaa">арт. '+esc(a)+'</span>':'')+b+'</span></div></div>';if(i.ns)return h(i.n,i.a,'<span class="vai">Не продаётся: в 1С отмечена недействительной</span>');const w=i.tw||{},f=i.f,p=+i.p||0,zp=+i.zp||0,n=w.n||i.n,a=String(w.a||i.a||'').trim();if(p>0&&a)(window.__PMsvI=window.__PMsvI||{})[a]={n:n,a:a,p:p,zp:zp,f:f};
    return window.__PMan.ow(a,p,p>0&&a?'tkn':'','','<b class="vatg">Оригинал</b><span class="vanm">'+esc(n||'')+'</span>'+(a?'<span class="vaa">арт. '+esc(a)+'</span>':'')+'<span class="var"><span class="vaq">'+(f==null?'':f>0?stkT(f,need):'<span style="color:#16a34a;white-space:nowrap;font:500 14px/1.2 &quot;Exo 2&quot;,Arial,sans-serif">Под заказ</span>')+'</span>'+(p>0&&a?'<span class="vad vod"><input class="voi" data-oa="'+esc(a)+'" data-op="'+p+'" data-om="30" inputmode="numeric" maxlength="2" value="'+((window.__PMod&&window.__PMod[a])||0)+'" aria-label="Скидка на оригинал, %"> %</span>':'')+'<b class="vapp">'+(p>0?vP(Math.round(p*(1-((window.__PMod&&window.__PMod[a])||0)/100))):'Цена по запросу')+'</b></span>')}catch(e){return ''}},
  okn:art=>{try{const o=window.__PMsvI&&window.__PMsvI[String(art||'').trim()];return !!(o&&o.p>0)}catch(e){return false}}};
function vApUpd(x,a,act){const s=aS(x,a),el=[...document.querySelectorAll('.vap')].find(z=>z.dataset.ak===s.key);if(!el)return;
  const set=(f,h)=>el.querySelectorAll('[data-f="'+f+'"]').forEach(z=>z.innerHTML=h);set('dp',vPc(s.Dp));set('p',vP(s.P));set('b',vP(Math.max(0,s.B||0)));set('b1',vR(s.B||0));set('pc',vR(s.P));set('dr',vR(s.D));set('br',vR(s.B||0));if(s.spd!=null){set('eco',ecoH(s));set('ecol',s.ov>0?'Переплата клиента':'Экономия клиента')}
  const val={dp:vPc(s.Dp),bp:vPc(s.Bp||0)};el.querySelectorAll('[data-cf]').forEach(z=>{if(z!==act)z.value=val[z.dataset.cf]});
  document.querySelectorAll('.vanh').forEach(z=>{if(z.dataset.ah===x.id)z.innerHTML=vAnH(x)})}
const vNum=t=>{const v=parseFloat(String(t).replace(/[\s ]/g,'').replace(',','.'));return isFinite(v)?v:null};
function vCk(i){const key=i.dataset.ck,p=key.indexOf('|'),x=byId[key.slice(0,p)],a=x&&anOf(x).find(z=>z.k===key.slice(p+1));return a?{x,a,key}:null}
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('[data-ck]');if(!i)return;const o=vCk(i);if(!o)return;const{x,a,key}=o,f=i.dataset.cf;let v=vIn(i.value),cut=false;
  if(f==='dp'){/* v2257: скидка клиенту главнее дохода — доход пересчитывается из остатка, а не держит скидку на нуле */const m=dpCap(a.R,a.M,0);if(v>m){v=m;cut=true}Q.a[key]=v;delete Q.b[key]}
  else if(f==='bp'&&a.M!=null){const P=a.R*(1-(Q.a[key]||0)/100),m=P>0?Math.max(0,a.R-a.M-(a.R-P))/P*100:0;if(v>m){v=m;cut=true}Q.b[key]=v}else return;
  qSave();vApUpd(x,a,cut?null:i)});
document.addEventListener('change',e=>{const i=e.target.closest&&e.target.closest('[data-ck]');if(!i)return;const o=vCk(i);if(o)vApUpd(o.x,o.a,null)});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-atg],[data-acl]');if(!t)return;if(t.dataset.atg){const id=t.dataset.atg;if(AOP.has(id))AOP.delete(id);else{const pin=window.__PMpin(t),o=[...AOP];AOP.clear();AOP.add(id);o.forEach(vAnUpd);vAnUpd(id);if(o.length)pin(()=>[...document.querySelectorAll('[data-atg]')].find(z=>z.dataset.atg===id))}if(!AOP.has(id))vAnUpd(id);return}
  const k=t.dataset.acl,el=t.closest('.vap'),q=k.indexOf('|'),x=byId[k.slice(0,q)],a=x&&anOf(x).find(z=>z.k===k.slice(q+1));
  if(!el||!a){if(ACL.has(k))ACL.delete(k);else ACL.add(k);vAnUpd(k.slice(0,q));return}
  /* v2214: калькулятор аналога выезжает плавно под своей плашкой, список не перерисовывается (Артём 09.12: «моргание… глючит») */
  if(!ACL.has(k)){const pin=window.__PMpin(el);let cl=0;[...ACL].forEach(o=>{if(o===k)return;ACL.delete(o);const v=[...document.querySelectorAll('.vap')].find(z=>z.dataset.ak===o);if(v){v.classList.remove('op');v.querySelectorAll(':scope>.vac').forEach(c=>c.remove());cl=1}});if(cl)pin(el)}
  vKeep(!ACL.has(k));
  if(ACL.has(k)){ACL.delete(k);el.classList.remove('op');el.querySelectorAll(':scope>.vac').forEach(c=>vSlide(c,false))}
  else{ACL.add(k);el.classList.add('op');const w=document.createElement('div');w.innerHTML=vCalc(x,a,aS(x,a));const c=w.firstElementChild;if(c){el.appendChild(c);vSlide(c,true)}}});
/* v2217: экран стоит на месте, пока шторка аналога открывается и закрывается (Артём 09.12: «экран чуть дёргается. Вверх»). Держим прокрутку, пока не тронет сам; при закрытии страница не укорачивается до его следующей прокрутки */
/* v2226: гармошка — открыл следующее, предыдущее на том же уровне закрылось само; нажатое остаётся на своём месте на экране (Артём 09.12) */
window.__PMpin=el=>{const t=el&&el.getBoundingClientRect?el.getBoundingClientRect().top:null;return f=>{if(t==null)return;const n=typeof f==='function'?f():f;if(!n||!n.getBoundingClientRect)return;const d=n.getBoundingClientRect().top-t;if(Math.abs(d)>1)window.scrollTo({top:window.scrollY+d,behavior:'instant'})}};
function vKeep(op){const y=window.scrollY,de=document.documentElement,t0=performance.now();let me=false;const stop=()=>{me=true};
  ['touchstart','wheel','keydown'].forEach(v=>window.addEventListener(v,stop,{once:true,passive:true}));
  if(!op){de.style.minHeight=de.scrollHeight+'px';const rel=()=>{de.style.minHeight='';['touchstart','wheel','keydown'].forEach(v=>window.removeEventListener(v,rel))};['touchstart','wheel','keydown'].forEach(v=>window.addEventListener(v,rel,{once:true,passive:true}))}
  const f=()=>{if(me)return;if(Math.abs(window.scrollY-y)>1)window.scrollTo({top:y,behavior:'instant'});if(performance.now()-t0<450)requestAnimationFrame(f)};requestAnimationFrame(f)}
function vSlide(c,o){/* v2219: калькулятор открывается и закрывается сразу, без анимации (Артём 09.12: «если не уберешь волну, то делай обычное открытие… медленно назад») */if(c.__an){c.__an.cancel();c.__an=null}if(!o)c.remove();return;if(!c.animate||matchMedia('(prefers-reduced-motion: reduce)').matches){if(!o)c.remove();return}
  const cs=getComputedStyle(c),h=c.scrollHeight,pt=cs.paddingTop,pb=cs.paddingBottom,z={height:'0px',paddingTop:'0px',paddingBottom:'0px'},f={height:h+'px',paddingTop:pt,paddingBottom:pb}/* v2217: одно движение — растёт только высота, содержимое стоит (Артём 09.12: «какая-то волна идёт при раскрытии»)*/;
  c.style.overflow='hidden';const an=c.__an=c.animate(o?[z,f]:[f,z],{duration:300,easing:'cubic-bezier(.4,0,.2,1)'});
  an.onfinish=()=>{c.__an=null;c.style.overflow='';if(!o)c.remove()}}
/* мягкое нажатие плашки: лёгкое затемнение и проседание, без мигания */
/* v2219: тот же эффект нажатия на всех нажимаемых кнопках и плашках кабинета (Артём 09.12: «эффект нажатия везде… и на сереньких, и на желтеньких») */
(function(){let pr=null,t0=0;const off=()=>{if(!pr)return;const p=pr;pr=null;setTimeout(()=>{p.classList.remove('prs');setTimeout(()=>p.classList.remove('pr0'),300)},Math.max(0,140-(Date.now()-t0)))};
  document.addEventListener('pointerdown',e=>{if(!document.body.classList.contains('pm-cab'))return;const b=e.target.closest&&e.target.closest('.vap>.vat,button:not(:disabled),[role=button],a[href]');if(!b||b.closest('.vac,.vlc')||(b.closest('.vorig')&&!b.matches('.vorig>.vat[data-ocl]'))||e.target.closest('.vod'))return;/* v2221: внутри калькулятора аналогов без нажатия (Артём 09.12) */pr=b;t0=Date.now();b.classList.add('pr0','prs')},{passive:true});
  ['pointerup','pointercancel','pointerleave','dragstart'].forEach(n=>document.addEventListener(n,off,{passive:true}));document.addEventListener('scroll',off,{passive:true})})();
const vPl=(n,a,b,c)=>{const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c};
function vCart(){const el=$('vcart');if(!el)return;const L=lines(),on=VIT()&&L.length>0;el.hidden=!on;document.body.classList.toggle('vc-on',on);if(!on)return;const k=ctot(),q=L.reduce((a,l)=>a+l.n,0);
  el.innerHTML='<div class="vr"><span>Сумма · '+q+' '+vPl(q,'товар','товара','товаров')+'</span><b>'+vP(k.g)+'</b></div><div class="vr"><span>Скидка по позициям</span><b>− '+vP(k.d)+'</b></div>'+(k.miss?'<div class="vr"><span>Без розничной цены, в сумму не вошли: '+k.miss+' поз.</span></div>':'')+'<div class="vt"><span><small>Итого</small><b>'+vP(k.f)+'</b></span><button class="go" id="vgo" type="button">Оформить</button></div>'}
function vFill(){const oc=vOC(),i=$('ocl');if(oc&&i&&!i.value){i.value=oc.n;const s=$('ospec');if(s&&oc.s&&!s.value)s.value=oc.s}}
document.body.insertAdjacentHTML('beforeend','<div id="vcart" hidden></div>');
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('[data-vdp]');if(!i)return;const id=i.dataset.vdp,v=i.value.replace(/[^\d.,]/g,'');if(v!==i.value)i.value=v;if(v==='')delete DS[id];else DS[id]=v;dsSave();const x=byId[id];if(!x)return;const c=lcalc(x,C[id]||0);
  document.querySelectorAll('[data-vdp]').forEach(j=>{if(j.dataset.vdp!==id)return;if(j!==i)j.value=i.value;const w=j.closest('.vcr,.vrw'),f=w&&w.querySelector('.vdf');if(f)f.innerHTML=w.classList.contains('vcr')?vR(c.f):vP(c.f)});document.querySelectorAll('[data-vqp]').forEach(q=>{if(q.dataset.vqp===id)q.innerHTML=vP(c.f)});{const e2=vLe(x,C[id]||0,c);document.querySelectorAll('[data-vle]').forEach(q=>{if(q.dataset.vle===id&&e2!=null)q.innerHTML=vP(e2)})}document.querySelectorAll('.vinc').forEach(q=>{if(q.dataset.vi===id)q.outerHTML=vInc(x)});vAnUpd(id);vCart()});
document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#vgo'))return;const oc=vOC();if(!oc){if(window.__PMvfFocus&&window.__PMvfFocus())return;pmGo('new');return}document.body.classList.add('pm-odr');pmGo('ord');window.__PMfromVit=1;const i=$('ocl'),s=$('ospec');if(i)i.value=oc.n;if(s)s.value=oc.s||'';window.scrollTo(0,0)/* v2176: «Оформить» больше НЕ сохраняет заказ сам (с 06.12 нажимал «Оформить заказ» за человека: заказ уходил в «Мои заказы», клиент и корзина сбрасывались). Теперь открывается черновик «Новый заказ» с клиентом, сохраняет только кнопка «Оформить заказ». Артём 09.12: «я его не сохранял» */});
window.__PMvc={oc:vOC,set:vSetOC,render:()=>{if(D){shown=PAGE;render()}syncCart()}};
function ctot(){let g=0,d=0,f=0,miss=0;lines().forEach(({x,n})=>{const c=lcalc(x,n);if(c.r==null)miss++;else{g+=c.r*n;d+=c.dr;f+=c.f}});return{g,d,f,miss}}
const rubk=n=>n==null?'—':(Math.round(n*100)%100?(Math.round(n*100)/100).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/\s/g,'\u00a0')+'\u00a0₽':rub(n));
/* v147: «Новый заказ» — нажатие на позицию открывает под ней калькулятор «Сколько я заработаю» (как 7Г-2), без аналогов */
const OWN=new Set();
function oS(x){const c=lcalc(x,C[x.id]||1);if(c.r==null)return null;const R=c.r,M=anM(x.id,R),P=r2(R*(1-c.dp/100)),D=R-P,mx=M==null?null:Math.max(0,R-M-D),B=mx==null?null:Q.o[x.id]!=null?Math.min(mx,P*Q.o[x.id]/100):mx;return{R,M,P,D,Dp:c.dp,B,Bp:B==null||!P?null:B/P*100}}
function oTab(x){if(!C[x.id]||/^n1c:/.test(x.id))return '';/* v2294: у оригинала под заказ в корзине нет «Ваш доход» — только розница и скидка 0/5/10/20/30 (Артём 09.12 18:50/19:40) */const s=oS(x);if(!s)return '';const on=OWN.has(x.id);
  return '<button type="button" class="vah vot" data-otg="'+esc(x.id)+'" aria-expanded="'+on+'">'+(s.B!=null&&s.B>0?'<span class="vai">Ваш доход до <b>'+vP(s.B)+'</b></span>':'<span class="vai">Ваш доход</span>')+'<span class="vach" aria-hidden="true"><svg viewBox="0 0 10 12" width="10" height="12"><path d="M3 1.5 7.5 6 3 10.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>'}
function oCalc(x){if(!C[x.id]||!OWN.has(x.id)||/^n1c:/.test(x.id))return '';const s=oS(x);if(!s)return '';const id=esc(x.id),inp=(f,v,w)=>'<input class="vci" data-ok="'+id+'" data-cf="'+f+'" inputmode="decimal" value="'+v+'" aria-label="'+w+'">';
  /* v2294: тот же шаблон, что калькулятор аналога в 2293: без «Цены для клиента» (она наверху у названия), один «Ваш доход», минимальная цена приглушена (Артём 10.12) */return '<div class="vap vown"><div class="vac">'
   +'<p class="vcr vmin"><span>Минимальная цена компании</span><span class="vcv"><b>'+(s.M==null?'—':vR(s.M))+'</b><i class="vrb">₽</i></span></p>'
   +'<p class="vcr"><span>Скидка клиенту</span><span class="vcv">'+inp('dp',vPc(s.Dp),'Скидка клиенту, %')+'<i class="vrb">%</i><b data-f="dr">'+vR(s.D)+'</b><i class="vrb">₽</i></span></p>'
   +(s.M==null?'':'<p class="vcr"><span>Ваш доход <small>(за 1 ед.)</small></span><span class="vcv">'+inp('bp',vPc(s.Bp),'Ваш доход, %')+'<i class="vrb">%</i><b data-f="br">'+vR(s.B)+'</b><i class="vrb">₽</i></span></p>')
   +'</div></div>'}
function oUpd(x,act){const s=oS(x);if(!s)return;const val={dp:vPc(s.Dp),bp:vPc(s.Bp||0)};
  document.querySelectorAll('#obody li[data-li] .vown').forEach(w=>{const li=w.closest('li[data-li]');if(!li||li.dataset.li!==x.id)return;const st=(f,t)=>w.querySelectorAll('[data-f="'+f+'"]').forEach(z=>z.textContent=t);st('pc',vR(s.P));st('dr',vR(s.D));st('br',vR(s.B||0))});
  document.querySelectorAll('#obody [data-ok]').forEach(z=>{if(z.dataset.ok===x.id&&z!==act)z.value=val[z.dataset.cf]});
  document.querySelectorAll('#obody li[data-li] .vown [data-f="b1"]').forEach(z=>{const li=z.closest('li[data-li]');if(li&&li.dataset.li===x.id)z.textContent=vR(s.B||0)});
  const t=$('octc');if(t)t.outerHTML=ctotHtml();try{vCart()}catch(e){}}
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('#obody [data-ok]');if(!i)return;const x=byId[i.dataset.ok];if(!x)return;const s=oS(x);if(!s)return;
  let v=vIn(i.value),cut=false;const f=i.dataset.cf;
  if(f==='dp'){const m=dpCap(s.R,s.M,0);delete Q.o[x.id];qSave();if(v>m){v=m;cut=true}if(v<=0)delete DS[x.id];else DS[x.id]=String(Math.round(v*1000)/1000).replace('.',',');dsSave()}
  else if(f==='bp'&&s.M!=null){const m=s.P>0?Math.max(0,s.R-s.M-s.D)/s.P*100:0;if(v>m){v=m;cut=true}Q.o[x.id]=v;qSave()}else return;
  oUpd(x,cut?null:i)});
document.addEventListener('change',e=>{const i=e.target.closest&&e.target.closest('#obody [data-ok]');if(!i)return;const x=byId[i.dataset.ok];if(x)oUpd(x,null)});
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const b=t.closest('#obody [data-otg]');let id=b?b.dataset.otg:null;
  if(!id){const li=t.closest('#obody li[data-li]');if(!li||t.closest('button,input,a,label,select,textarea,.vown'))return;id=li.dataset.li}
  if(!C[id])return;const pin=window.__PMpin(t.closest('li[data-li]'));if(OWN.has(id))OWN.delete(id);else{OWN.clear();OWN.add(id)}pmDraw();pin(()=>[...document.querySelectorAll('#obody li[data-li]')].find(z=>z.dataset.li===id))});
{const O='html body.pm-cab #obody ',E='"Exo 2",Arial,sans-serif';
document.head.insertAdjacentHTML('beforeend','<style id="pm147">'+O+'li[data-li]{cursor:pointer}'
 +O+'.vah{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;margin-top:6px;padding:10px 12px;border:0;background:none;text-align:left;cursor:pointer}'
 +O+'.vah>span:first-child{display:flex;align-items:center;gap:8px;font:400 15px/1.2 '+E+';color:#6b7785}'
 +O+'.vchv{font-style:normal;font-size:12px;color:#8a96a3}'
 +O+'.vai{font:400 13px/1.2 '+E+';color:#5b6b7c;white-space:nowrap}'+O+'.vai b{font:600 15px/1.2 '+E+';color:#2e8b57}'+O+'.vai b .vrb{margin-left:4px;font:400 12px '+E+';font-style:normal;color:#8a96a3}'
 +O+'.vap{background:#fff;border:0;border-radius:14px;box-shadow:0 0 5px rgba(0,0,0,.05);overflow:hidden;cursor:default}'
 +O+'.vac{display:grid;gap:5px;padding:8px 12px;background:#fff}'
 +O+'.vcr{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:26px;margin:0}'
 +O+'.vcr>span:first-child{font:400 15px/1.2 '+E+';color:#5b6b7c}'+O+'.vcr small{font:300 15px/1.2 '+E+';color:#5b6b7c}'
 +O+'.vcv{display:flex;align-items:center;gap:0;justify-content:flex-end;white-space:nowrap}'
 +O+'.vcv .vrb{display:inline-block;width:12px;margin:0 0 0 3px;text-align:left;font:400 12px '+E+';font-style:normal;color:#8a96a3}'+O+'.vcv .vrb:not(:last-child){margin-right:8px;font-size:13px}'
 +O+'.vcv b{display:inline-block;width:90px;text-align:right;font:600 15px/1.2 '+E+';color:#0f1e2e}'+O+'.vcv b[data-f=b1]{color:#12a150}'
 +O+'.vci{box-sizing:border-box;width:90px;height:26px;padding:0 10px;border:1px solid #dbe4ee;border-radius:12px;background:#fff;text-align:right;font:600 15px '+E+';color:#0f1e2e;box-shadow:none}'
 +O+'.vci[data-cf=dp],'+O+'.vci[data-cf=bp]{width:72px}'
 /* шаг 4: проценты двузначные и «+107,7» помещаются */
 +'html body.pm-cab:not(.pm-lock).pm-vit #grid .vci[data-cf=dp],html body.pm-cab:not(.pm-lock).pm-vit #grid .vci[data-cf=bp]{width:72px!important;min-width:72px!important;padding:0 8px!important}'
 +'html body.pm-cab .vdp,html body.pm-cab:not(.pm-lock).pm-vit #grid .vdp{width:66px!important;min-width:66px!important;padding:0 7px!important}'
 +'html body.pm-cab .oinv .odpe,html body.pm-cab .odp{width:66px!important;min-width:66px!important}</style>')}
const pct=v=>String(Math.round(v*100)/100).replace('.',',')+'%';
function lines(){return Object.keys(C).filter(id=>byId[id]).map(id=>({x:byId[id],n:C[id]}))}
function totals(){let s=0,ask=0,q=0;lines().forEach(({x,n})=>{q+=n;const p=price(x);if(p==null)ask++;else s+=p*n});return{s,ask,q}}
function syncCart(){
  if(typeof pmNavBadge==='function')pmNavBadge();
  /* v188: счётчик обновляется на месте (кнопки под пальцем не пересоздаются) и прокрутка держится — на iPhone экран дёргался после «+» */
  const mf=(a,b)=>{if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName)return false;if(a.nodeType===3){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return true}if(a.nodeType!==1)return true;
    [...a.attributes].forEach(t=>{if(!b.hasAttribute(t.name))a.removeAttribute(t.name)});[...b.attributes].forEach(t=>{if(a.getAttribute(t.name)!==t.value)a.setAttribute(t.name,t.value)});
    if(a.tagName==='INPUT'){if(document.activeElement!==a&&a.value!==b.value)a.value=b.value;return true}return mk(a,b)},
    mk=(a,b)=>{const A=[...a.childNodes],Bn=[...b.childNodes];if(A.length!==Bn.length){a.innerHTML=b.innerHTML;return true}for(let i=0;i<A.length;i++)if(!mf(A[i],Bn[i]))a.replaceChild(Bn[i].cloneNode(true),A[i]);return true};
  document.querySelectorAll('.buy[data-id]').forEach(el=>{const x=byId[el.dataset.id];if(!x)return;const h=buyHtml(x);if(el.__pmh===h)return;const t=document.createElement('div');t.innerHTML=h;mk(el,t);el.__pmh=h});
  const t=totals();$('cartn').hidden=!t.q;$('cartn').textContent=t.q;
  $('cartbar').hidden=!t.q;document.body.classList.toggle('hc',!!t.q);
  /* v192: на плашке та же сумма, что «Итого» в самом заказе (раньше — другая цена, суммы не сходились) */let cs=t.s;try{const k=ctot();if(!k.miss&&k.f)cs=k.f}catch(e){}$('cartbt').textContent='Новый заказ · '+t.q+' шт'+(cs?' · '+rub(cs):'');
  if($('cdlg').open)drawCart();
  document.querySelectorAll('.vanh[data-ah]').forEach(z=>vAnUpd(z.dataset.ah));
  vCart();
}
function drawCart(){
  const L=lines(),t=totals();
  $('of').hidden=!L.length;
  if(!L.length){$('cbody').innerHTML='<p class="cempty">Корзина пуста. Добавьте товары кнопкой «В корзину».</p>';return}
  $('cbody').innerHTML='<ul class="cl">'+L.map(({x,n})=>{const p=price(x);return '<li><div class="cim">'+(x.img?'<img src="'+esc(x.img)+'" alt="">':'')+'</div><div class="cn">'+esc(x.n)+(spec(x)?' <b style="color:var(--red)">(спец цена −30%)</b>':x.u?' <b style="color:var(--red)">(б/у −50%)</b>':old(x)!=null?' <b style="color:var(--red)">(−50%)</b>':'')+'</div><div class="cr"><div class="qty'+(n>=(x.q||99)?' mx':'')+'"><button data-dec="'+esc(x.id)+'" aria-label="Меньше">−</button><span>'+n+' шт</span><button data-inc="'+esc(x.id)+'" aria-label="'+(n>=(x.q||99)?'Больше нет в наличии':'Больше')+'">+</button></div><span class="sum">'+(p==null?'Цена по запросу':rub(p*n))+'</span><button class="rm" data-rm="'+esc(x.id)+'">Убрать</button></div></li>'}).join('')+'</ul>'
   +'<div class="ctot"><span>Итого</span><span>'+rub(t.s)+'</span></div>'+(t.ask?'<p class="cask">Плюс '+t.ask+' поз. с ценой по запросу: её назовёт менеджер.</p>':'');
}
function orderText(){
  const t=totals();
  return 'Заказ с сайта FRANMER\n\n'+lines().map(({x,n},i)=>{const p=price(x);return (i+1)+'. '+x.n+(spec(x)?' (спец цена)':x.u?' (б/у)':'')+' — '+n+' шт × '+(p==null?'цена по запросу':rub(p)+' = '+rub(p*n))}).join('\n')
   +'\n\nИтого: '+rub(t.s)+(t.ask?' + '+t.ask+' поз. с ценой по запросу':'')
   +'\n\nИмя: '+$('oname').value.trim()+'\nТелефон: '+$('ophone').value.trim()+($('omail').value.trim()?'\nПочта: '+$('omail').value.trim():'')+($('ocom').value.trim()?'\nКомментарий: '+$('ocom').value.trim():'');
}
function check(){const err=!$('oname').value.trim()?'Укажите имя.':($('ophone').value.replace(/\D/g,'').length<10?'Укажите телефон, чтобы мы могли перезвонить.':'');$('oerr').hidden=!err;$('oerr').textContent=err;return !err}
function showText(head,txt){const d=$('odone');d.hidden=false;d.className='done';d.removeAttribute('role');d.innerHTML='';const p=document.createElement('div');p.textContent=head;const ta=document.createElement('textarea');ta.readOnly=true;ta.value=txt;d.append(p,ta);return ta}
let sending=false;
$('of').addEventListener('submit',e=>{e.preventDefault();if(sending||!check())return;
  const txt=orderText(),go=$('of').querySelector('.go'),t=totals();
  sending=true;go.disabled=true;go.innerHTML='<span class="spin"></span>Отправляю… до 1 минуты';$('odone').hidden=true;
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),120000);
  const fail=why=>{const d=$('odone');d.hidden=false;d.className='rbox no';d.setAttribute('role','alert');d.innerHTML='<svg class="ic" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="48" fill="#e3262f"/><path d="M33 33l30 30M63 33L33 63" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></svg><h3>Заказ не отправлен</h3><p></p><p>Позвоните нам, и мы оформим заказ по телефону:</p><span class="tel" >+7 (495) 545-49-60</span><p>Или скопируйте заказ ниже и отправьте на '+MAIL+'.</p><textarea readonly></textarea>';d.querySelector('p').textContent=why;d.querySelector('textarea').value=txt;try{d.scrollIntoView({block:'start',behavior:'smooth'})}catch(err){}};
  let req;
  try{req=fetch('https://formsubmit.co/ajax/'+MAILS[0],{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},
    body:JSON.stringify({_subject:'Заказ с сайта FRANMER: '+$('oname').value.trim(),_cc:MAILS.slice(1).join(','),_template:'table',
      'Имя':$('oname').value.trim(),'Телефон':$('ophone').value.trim(),'Почта':$('omail').value.trim()||'—','Комментарий':$('ocom').value.trim()||'—',
      'Итого':rub(t.s)+(t.ask?' + '+t.ask+' поз. с ценой по запросу':''),'Заказ':txt})})}catch(err){req=Promise.reject(err)}
  req.then(r=>r.json().catch(()=>({}))).then(j=>{
    if(j&&(j.success===true||j.success==='true')){const ph=$('ophone').value.trim();C={};save();syncCart();
      const d=document.createElement('div');d.className='rbox ok';d.setAttribute('role','status');d.innerHTML='<svg class="ic" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="48" fill="#2f8a3e"/><path d="M27 50l14 14 28-31" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><h3>Заказ отправлен</h3><p>Менеджер перезвонит по номеру <b></b> и подтвердит наличие и цену.</p><button type="button" class="rb">Готово</button>';d.querySelector('b').textContent=ph;d.querySelector('.rb').onclick=()=>$('cdlg').close();$('cbody').replaceChildren(d);$('cdlg').querySelector('.dbody').scrollTop=0;$('cdlg').scrollTop=0}
    else fail('Сервис отправки ответил ошибкой.');
  }).catch(e=>fail(e&&e.name==='AbortError'?'Сервис отправки не ответил за 2 минуты.':'Нет связи с сервисом отправки.')).finally(()=>{clearTimeout(tm);sending=false;go.disabled=false;go.textContent='Отправить заказ'});
});
$('ocopy').onclick=()=>{if(!check())return;const txt=orderText();const ta=showText('Текст заказа ниже. Отправьте его на '+MAIL+' или в мессенджер.',txt);
  try{navigator.clipboard.writeText(txt).then(()=>{$('odone').firstChild.textContent='Заказ скопирован. Отправьте его на '+MAIL+'.'}).catch(()=>{ta.select()})}catch(err){ta.select()}};
$('cbody').onclick=e=>{cartClick(e)};
const openCart=()=>{if(window.__PMopenCart){window.__PMopenCart();return}pmOrders();return;drawCart();$('odone').hidden=true;$('odone').className='done';$('oerr').hidden=true;$('cdlg').showModal()};
$('cartb').onclick=openCart;$('cartgo').onclick=openCart;
$('cclose').onclick=()=>$('cdlg').close();
$('cdlg').onclick=e=>{if(e.target===$('cdlg'))$('cdlg').close()};
pmInit();
/* новая версия кабинета: страница сама обновляется, даже если телефон держит старую в памяти */
const PM_VER=2293;/* v2271: проверка версии не только при запуске, но и при каждом возврате в приложение со значка (iOS держит его в памяти и не перезагружает) — Артём 09.12 «хочу, чтобы они видели обновления» */(function(){let busy=0;function chk(){if(busy)return;busy=1;fetch('ver.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{busy=0;const v=parseInt(t,10);if(!(v>PM_VER))return;const k='franmer-ver'+v;try{const a=+sessionStorage.getItem(k)||0;if(Date.now()-a<120000)return;sessionStorage.setItem(k,String(Date.now()))}catch(e){return}location.replace(location.pathname+'?r='+v+location.hash)}).catch(()=>{busy=0})}chk();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()});window.addEventListener('pageshow',e=>{if(e.persisted)chk()})})();
const J=(u,o)=>fetch(u,o).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
Promise.all([J(BASE+'catalog.json').catch(()=>J('catalog.json')),J(BASE+'patch.json',{cache:'no-store'}).catch(()=>J('patch.json',{cache:'no-store'})).catch(()=>null),J('retail.json',{cache:'no-store'}).catch(()=>({})),J(BASE+'montazh/retail.json',{cache:'no-store'}).catch(()=>({}))]).then(([d,pt,rt,srt])=>{SRT=srt||{};R=rt&&Object.keys(rt).length?rt:SRT;
  if(pt){const m={};d.items.forEach(x=>m[x.id]=x);Object.entries(pt.set||{}).forEach(([id,f])=>{if(m[id])Object.assign(m[id],f)});(pt.add||[]).forEach(x=>{if(!m[x.id])d.items.push(x)})}
  d.items=d.items.filter(x=>price(x)!=null&&!(R[x.id]&&R[x.id].off));d.items.forEach(x=>{if(x.img&&!/^https?:/.test(x.img))x.img=BASE+x.img});
  D=d;D.groups.forEach(g=>G[g.id]=g.name);D.items.forEach(x=>byId[x.id]=x);
  tiles();render();syncCart();pmLoaded();
}).catch(()=>{$('grid').innerHTML='<div class="empty">Каталог не загрузился. Обновите страницу.</div>'});
}

/* FRANMER: установка кабинета на телефон */
(function(){
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
  var XK='franmer-pinst-x',ua=navigator.userAgent||'',B=document.body;
  var ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  var app=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  var dp=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;draw()});
  var SH='<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>';
  var OS=ios?'ios':'and';
  var T={
    ios:'<ol class="pmist"><li>Откройте эту страницу в <b>Safari</b>.</li><li>Нажмите «Поделиться» '+SH+' внизу экрана.</li><li>Выберите «На экран „Домой“» и нажмите «Добавить».</li><li>Откройте значок <b>FRANMER</b> на экране и введите код ещё раз.</li><li>Когда кабинет спросит про уведомления, нажмите «Разрешить».</li></ol><p class="pminote">На iPhone уведомления приходят только в кабинет, открытый со значка на экране. Нужна iOS 16.4 или новее.</p>',
    and:'<ol class="pmist"><li>Откройте эту страницу в <b>Chrome</b>.</li><li>Нажмите <b>⋮</b> вверху справа.</li><li>Выберите «Добавить на главный экран» или «Установить приложение», затем «Установить».</li><li>Открывайте кабинет значком <b>FRANMER</b> на экране.</li><li>Когда кабинет спросит про уведомления, нажмите «Разрешить».</li></ol>'
  };
  document.querySelector('.mast').insertAdjacentHTML('afterend','<div class="pminst" id="pminst"><div class="wrap"><div class="pmih"><b>Установите кабинет на телефон</b><button class="pmix" id="pmix" aria-label="Закрыть">×</button></div><div class="pmios"><button data-os="ios">iPhone</button><button data-os="and">Android</button></div><div id="pmisteps"></div></div></div>');
  var box=document.getElementById('pminst');
  function draw(){
    [].forEach.call(box.querySelectorAll('[data-os]'),function(b){b.classList.toggle('on',b.dataset.os===OS)});
    document.getElementById('pmisteps').innerHTML=(OS==='and'&&dp?'<button id="pmigo">Установить</button>':'')+T[OS];
  }
  function show(){if(app)return;draw();box.classList.add('on');}
  function hide(){box.classList.remove('on');try{sessionStorage.setItem(XK,'1')}catch(e){}}
  box.addEventListener('click',function(e){
    var o=e.target.closest('[data-os]');if(o){OS=o.dataset.os;draw();return}
    if(e.target.closest('#pmix')){hide();return}
    if(e.target.closest('#pmigo')&&dp){dp.prompt();dp.userChoice.then(function(){dp=null;draw()})}
  });
  var seen=false;try{seen=sessionStorage.getItem(XK)==='1'}catch(e){}
  var locked=B.classList.contains('pm-lock');
  if(!locked&&!seen)show();
  new MutationObserver(function(){var l=B.classList.contains('pm-lock');if(locked&&!l)show();locked=l}).observe(B,{attributes:true,attributeFilter:['class']});
})();

/* ---- Связь с 1С: задачи (выезды) и поиск клиента. Данные отдаёт сервис FRANMER только по личному коду ---- */
(function(){
const M=window.__PM;if(!M)return;const $=id=>document.getElementById(id),GAS=M.GAS,PK=M.PK,SALT=M.SALT,CODES=M.CODES,sha=M.sha;
const EK='franmer-pemp',esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.head.insertAdjacentHTML('beforeend','<style>#tbody select,#tbody input{width:100%;font-size:16px;padding:8px;margin:4px 0 10px;box-sizing:border-box}.tnote{font-size:13px;color:#6b7785;margin:0 0 10px}.tgrp{font-size:13px;font-weight:700;color:#6b7785;text-transform:uppercase;margin:16px 0 6px}.tk{border:1px solid #dfe4ea;border-radius:12px;background:#fff;margin:0 0 8px;overflow:hidden}.tk .th{width:100%;display:grid;grid-template-columns:auto 1fr auto;gap:2px 12px;align-items:center;text-align:left;border:0;background:none;padding:12px 14px;font:inherit;color:inherit;cursor:pointer}.tk .tt1{font-weight:700;font-size:17px;color:#222f3c}.tk .tw{font-weight:700;color:#222f3c}.tk .tc{grid-column:2;color:#4a5562;font-size:14px}.tk .st{grid-row:1/3;grid-column:3;font-size:12px;padding:3px 9px;border-radius:10px;background:#eef6ee;color:#2a7a2a;white-space:nowrap}.tk .st.p{background:#fff1e6;color:#c25a12}.tk .tsh{display:none;border-top:1px solid #dfe4ea;padding:12px 14px;background:#f6f8fa}.tk.open .tsh{display:block}.tk.open{border-color:#f5873e}.tsh dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:0 0 12px;font-size:15px}.tsh dt{color:#6b7785}.tsh dd{margin:0;font-weight:600}.tsh dd a{color:inherit}.tsh textarea{display:block;width:100%;box-sizing:border-box;min-height:64px;font:inherit;font-size:16px;line-height:1.4;padding:8px 10px;border:1px solid #cfd6de;border-radius:8px;margin:0 0 10px;background:#fff}.tsh .tb3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 6px}.tsh .tb3 button{min-height:46px;border:0;border-radius:8px;background:#222f3c;color:#fff;font-weight:700;font-size:14px;padding:4px}.tsh .tb3 button:first-child{background:#f5873e}.tsh .tmsg{display:block;width:100%;min-height:46px;border:2px solid #222f3c;border-radius:8px;background:#fff;color:#222f3c;font-weight:700;font-size:15px}.tsh button:disabled,.tsh textarea:disabled{opacity:.5;cursor:default}.csug{margin:-4px 0 8px}.csug button{display:block;width:100%;text-align:left;padding:8px 10px;border:1px solid #ddd;border-top:0;background:#fff;font-size:14px}.csug button:first-child{border-top:1px solid #ddd}.csug small{color:#777}</style>');
const api=(q)=>fetch(GAS+'?p=cab&'+new URLSearchParams(Object.assign({k:(M.PU&&M.PU.c)||''},q))).then(r=>r.json()).catch(()=>({ok:false,message:'Нет связи с 1С. Проверьте интернет.'}));
/* сервер FRANMER (живая рабочая 1С): клиенты и выезды; если не ответил — снимок в сервисе кабинета */
const BR='https:/'+'/vm2612045462.vds.ru:8443',br=(p,q,ms)=>{const c=new AbortController();setTimeout(()=>c.abort(),ms||9000);return window.__FRF(p+'?'+new URLSearchParams(q),{headers:{'X-Code':(M.PU&&M.PU.c)||''},cache:'no-store',signal:c.signal}).then(r=>r.ok?r.json():null).catch(()=>null)};
const cnm=t=>String(t||'').toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();
M.cli=q=>Promise.all([br('/clients',{q}),api({a:'clients',q})]).then(([b,g])=>{const G=(g&&g.list)||[];if(!b||!b.ok||!Array.isArray(b.list))return{ok:!!(g&&g.ok),list:G};const sp={};G.forEach(c=>{if(c[1]&&!sp[cnm(c[0])])sp[cnm(c[0])]=c[1]});return{ok:true,list:b.list.map(c=>[c.n,c.s||sp[cnm(c.n)]||'',String((c.p||[])[0]||'').replace(/\D/g,'').slice(-10)])}});
const fmt=d=>{const m=String(d).match(/(\d{4})-(\d\d)-(\d\d)T(\d\d:\d\d)/);return m?m[3]+'.'+m[2]+'.'+m[1]+', '+m[4]:d};
function needCode(msg){$('tbody').innerHTML='<p class="tnote">'+(msg||'Для данных из 1С введите личный код ещё раз.')+'</p><input id="tcode" inputmode="numeric" maxlength="12" placeholder="Личный код"><button class="go" id="tcgo" style="width:100%">Показать задачи</button>';
  $('tcgo').onclick=async()=>{const c=$('tcode').value.replace(/\D/g,'');const W=await api({a:'who',k:c});if(!W.ok){needCode(W.message==='Неверный код.'?'Код не подошёл.':W.message);return}const h=await sha(SALT+c);Object.assign(M.PU,{h,n:W.who||'',c,e:W.e,s:1,o:W.o?1:0,r:W.r||'u',g:W.g||'',b:W.b?1:0,cl:W.cl?1:0});try{localStorage.setItem(PK,JSON.stringify(M.PU))}catch(e){}if(window.__PMroles)window.__PMroles();load()}}
let PEND=null,FROM=null;
const ld=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(x){return{}}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(x){}};
const iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
const MON=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const mfix=s=>s.replace(/\./g,'').replace('нояб','ноя').replace('сент','сен').replace('февр','фев');
const wd=k=>mfix(new Date(String(k).slice(0,10)+'T12:00').toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'short'}));
const dmo=k=>{const y=String(k).slice(0,4);return mfix(new Date(String(k).slice(0,10)+'T12:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short'}))+(/^\d{4}$/.test(y)&&+y!==new Date().getFullYear()?' '+y:'')};
const hm=d=>((String(d).match(/T(\d\d:\d\d)/)||[])[1]||'').replace(/^0/,'');
const wdt=d=>wd(d)+(hm(d)?', '+hm(d):''),dmt=d=>dmo(d)+(hm(d)?', '+hm(d):'');
const pad=x=>String(x||'').padStart(11,'0'),nsp=x=>String(x||'').replace(/\D/g,'').replace(/^0+/,'');
const sh=n=>{n=String(n||'').trim();const w=n.split(/\s+/);if(/[«"]/.test(n)||!/^[А-ЯЁ]/.test(w[1]||''))return n;return w.length>=3&&/^[А-ЯЁ]/.test(w[2])?w[0]+' '+w[1][0]+'. '+w[2][0]+'.':w[0]+' '+w[1][0]+'.'};
const ini=n=>{const w=String(n||'').replace(/[«»"()]/g,' ').trim().split(/\s+/);return(((w[0]||'')[0]||'')+((w[1]||'')[0]||'')).toUpperCase()};
const FRE=/https:\/\/vm2612045462\.vds\.ru:8443\/f\/[0-9a-f]{32}\.(jpg|png|webp|gif|heic|heif|pdf)|gf:[0-9a-f]{32}\.(jpg|png|webp|gif|heic|heif|pdf)/g;
/* фото и PDF из кабинета хранятся в сервисе FRANMER (Google): ключ gf:… открывается только с личным кодом */
const GF={};const gfLoad=k=>GF[k]||(GF[k]=api({a:'f',f:k}).then(r=>{if(!r||!r.ok||!r.b64)throw 0;const b=atob(r.b64),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:r.ct||''}))}).catch(()=>{delete GF[k];return ''}));
const gfFill=root=>{(root||document).querySelectorAll('[data-gf]:not([data-gl])').forEach(n=>{n.setAttribute('data-gl','1');gfLoad(n.dataset.gf).then(u=>{if(!u){n.classList.add('gfx');return}if(n.tagName==='IMG')n.src=u;else n.href=u})})};
new MutationObserver(()=>gfFill()).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[data-gf]');if(a&&/#$/.test(a.href))ev.preventDefault()},true);
document.head.insertAdjacentHTML('beforeend','<style>img[data-gf]:not([src]){min-width:72px;min-height:72px;background:#eef1f4}a.gfx{opacity:.5}</style>');
/* v2204 (Артём 09.12: фото открылось в отдельной вкладке Safari): фото во всём кабинете открывается поверх страницы, закрывается крестиком или свайпом вниз; новых вкладок нет */
(function(){const IMR=/\.(jpe?g|png|webp|gif|heic|heif)$/i;let LB=null,BO='';
  const cls=()=>{if(!LB)return;const x=LB;LB=null;document.documentElement.style.overflow=BO;x.style.opacity='0';setTimeout(()=>x.remove(),180)};
  const opn=src=>{cls();BO=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
    const o=document.createElement('div');o.id='pmlb';o.setAttribute('role','dialog');o.setAttribute('aria-label','Фото');
    o.innerHTML='<img alt="Фото"><button type="button" aria-label="Закрыть"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><i></i>';
    const im=o.querySelector('img'),sp=o.querySelector('i');
    Promise.resolve(src).then(u=>{if(!u){sp.textContent='Фото не открылось';return}im.onload=()=>{sp.remove()};im.onerror=()=>{sp.textContent='Фото не открылось'};im.src=u});
    o.querySelector('button').onclick=e=>{e.stopPropagation();cls()};
    let y0=null,dy=0;
    o.addEventListener('touchstart',e=>{if(e.touches.length!==1){y0=null;return}y0=e.touches[0].clientY;dy=0;im.style.transition='none'},{passive:true});
    o.addEventListener('touchmove',e=>{if(y0==null||e.touches.length!==1){y0=null;im.style.transform='';o.style.background='';return}dy=Math.max(0,e.touches[0].clientY-y0);im.style.transform='translateY('+dy+'px)';o.style.background='rgba(10,14,20,'+Math.max(.35,.94-dy/500)+')'},{passive:true});
    o.addEventListener('touchend',()=>{if(y0==null)return;y0=null;im.style.transition='';if(dy>90){cls();return}im.style.transform='';o.style.background=''});
    document.body.appendChild(o);LB=o};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')cls()});
  document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a.fimg,a.fpdf');if(!a)return;
    const g=a.dataset.gf||'',h=a.getAttribute('href')||'';if(!IMR.test(g||h))return;
    ev.preventDefault();ev.stopImmediatePropagation();opn(g?gfLoad(g):h)},true);
  /* v2204 (Артём 09.12: «Надо крестики добавить… Маленькие такие. Верхний правый угол.»): маленький бледный крестик на своём фото — удалить, с подтверждением */
  const ask=()=>new Promise(res=>{const o=document.createElement('div');o.id='pmdq';o.innerHTML='<div><p>Удалить фото?</p><button type="button" data-q="1">Удалить</button><button type="button" data-q="0">Отмена</button></div>';
    const end=v=>{o.remove();res(v)};o.onclick=e=>{const b=e.target.closest('button');if(b)end(b.dataset.q==='1');else if(e.target===o)end(false)};document.body.appendChild(o)});
  document.addEventListener('click',async ev=>{const b=ev.target.closest&&ev.target.closest('.fdel');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();
    if(b.dataset.busy)return;if(!(await ask()))return;b.dataset.busy='1';const w=b.closest('.fw');if(w)w.style.opacity='.4';
    const r=await api({a:'gfdel',sp:b.dataset.sp,f:b.dataset.fdel}).catch(()=>null);
    if(!r||!r.ok){delete b.dataset.busy;if(w)w.style.opacity='';alert((r&&r.message)||'Фото не удалилось: нет связи.');return}
    if(r.n&&window.__PMchSet)window.__PMchSet(b.dataset.sp,r.n);
    const bb=w&&w.closest('.cbb,.ccm'),cm=bb&&(bb.closest('.cm')||bb);if(w)w.remove();
    if(bb&&!bb.querySelector('.fw,.fimg,.fpdf,.mtxt')&&cm)cm.remove()},true);
  document.head.insertAdjacentHTML('beforeend','<style>#pmlb{position:fixed;inset:0;z-index:2147483000;background:rgba(10,14,20,.94);display:flex;align-items:center;justify-content:center;transition:opacity .18s;touch-action:pan-x pinch-zoom}#pmlb img{max-width:100vw;max-height:100vh;max-height:100dvh;object-fit:contain;transition:transform .2s;-webkit-user-select:none;user-select:none}#pmlb button{position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);right:10px;width:46px;height:46px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}#pmlb i{position:absolute;color:#fff;font-style:normal;font:500 15px/1.3 inherit;opacity:.8}#pmlb i:empty::after{content:"Открываю фото…"}.fw{position:relative;display:inline-block}.fdel{position:absolute;top:3px;right:3px;width:22px;height:22px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.78);box-shadow:0 1px 2px rgba(0,0,0,.12);cursor:pointer}.fdel::before,.fdel::after{content:"";position:absolute;left:6px;top:10px;width:10px;height:1.6px;border-radius:1px;background:#7b8794;transform:rotate(45deg)}.fdel::after{transform:rotate(-45deg)}#pmdq{position:fixed;inset:0;z-index:2147483001;background:rgba(10,14,20,.35);display:flex;align-items:center;justify-content:center;padding:24px}#pmdq>div{width:min(320px,100%);background:#fff;border-radius:16px;box-shadow:0 2px 12px rgba(0,0,0,.12);padding:18px 16px 12px;text-align:center}#pmdq p{margin:0 0 14px;font-size:17px;font-weight:600;color:#222f3c}#pmdq button{display:block;width:100%;height:46px;margin-top:6px;border:0;border-radius:12px;background:#f2f4f6;color:#222f3c;font-family:inherit;font-size:16px;font-weight:500;cursor:pointer}#pmdq button[data-q="1"]{background:#fdecec;color:#c0392b}</style>')})();
document.head.insertAdjacentHTML('beforeend','<style id="pm2207">#pmmv{position:fixed;inset:0;z-index:9990;background:rgba(15,30,46,0);transition:background .2s}#pmmv.on{background:rgba(15,30,46,.28)}#pmmv .mvsh{position:absolute;left:0;right:0;bottom:0;max-width:560px;margin:0 auto;padding:8px 14px calc(14px + env(safe-area-inset-bottom,0px));background:#fff;border-radius:20px 20px 0 0;box-shadow:0 -2px 12px rgba(15,30,46,.08);transform:translateY(100%);transition:transform .22s ease;font-family:"Exo 2",Arial,sans-serif;color:#222f3c;box-sizing:border-box}#pmmv.on .mvsh{transform:none}#pmmv .mvgr{display:block;width:40px;height:4px;margin:0 auto 10px;border-radius:2px;background:#d7dee6}#pmmv .mvt{font:400 14px "Exo 2",Arial,sans-serif;color:#5b6b7c;margin:0 2px 10px}#pmmv .mvds,#pmmv .mvhs{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:none;-webkit-overflow-scrolling:touch}#pmmv .mvds::-webkit-scrollbar,#pmmv .mvhs::-webkit-scrollbar{display:none}#pmmv .mvds button{position:relative;flex:0 0 52px;height:58px;border:0;border-radius:12px;background:#eef3f8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding:0;color:#222f3c}#pmmv .mvds small{font:400 12px "Exo 2",Arial,sans-serif;color:#5b6b7c}#pmmv .mvds b{font:600 17px "Exo 2",Arial,sans-serif}#pmmv .mvds button.old::after{content:"";position:absolute;bottom:5px;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:#99a6b2}#pmmv .mvds button.sel{background:#e79c6a;color:#fff}#pmmv .mvds button.sel small{color:#fff}#pmmv .mvds button.sel::after{background:#fff}#pmmv .mvhs{margin-top:2px}#pmmv .mvhs button{flex:0 0 66px;height:42px;border:0;border-radius:12px;background:#eef3f8;font:600 15px "Exo 2",Arial,sans-serif;color:#222f3c;cursor:pointer}#pmmv .mvhs button.on{background:#e79c6a;color:#fff}#pmmv .mverr{margin:6px 2px 0;font:400 14px "Exo 2",Arial,sans-serif;color:#c0392b}#pmmv .mvgo{display:block;width:100%;min-height:50px;margin-top:8px;border:0;border-radius:12px;background:#e79c6a;color:#fff;font:600 16px "Exo 2",Arial,sans-serif;cursor:pointer}#pmmv .mvgo:disabled{background:#eef3f8;color:#99a6b2;cursor:default}#pmmv .mvok{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0 14px;text-align:center}#pmmv .mvok span{display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;background:#e7f6ed;color:#23804a}#pmmv .mvok b{font:600 17px "Exo 2",Arial,sans-serif}#pmmv .mvok small{font:400 14px "Exo 2",Arial,sans-serif;color:#5b6b7c}</style>');document.head.insertAdjacentHTML('beforeend','<style id="pm2212">/* v2212: калькулятор под плашкой каталога = шаблон калькулятора из подбора по накладным */html body.pm-cab #grid .vlc{display:grid;gap:5px;margin:6px 0 0 -98px;padding:0;border:0;background:#fff}html body.pm-cab #grid .vlc .vcr{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:26px!important;margin:0!important}html body.pm-cab #grid .vlc .vcr>span:first-child{font:400 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}html body.pm-cab #grid .vlc .vcv{display:flex;align-items:center;gap:0!important;justify-content:flex-end;white-space:nowrap}html body.pm-cab:not(.pm-lock).pm-vit #grid .vlc .vci.vlp,html body.pm-cab #grid .vlc .vci{box-sizing:border-box;width:50px!important;min-width:0!important;height:26px!important;padding:0 10px!important;border:1px solid #dbe4ee!important;border-radius:12px!important;background:#fff!important;text-align:right!important;font:600 15px "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important;box-shadow:none!important}html body.pm-cab #grid .vlc .vcv b{display:inline-block;width:90px;text-align:right;font:600 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important;border:0!important}html body.pm-cab #grid .vlc .vcv b[data-f=b1]{color:#12a150!important}html body.pm-cab #grid .vlc .vcv .vrb{display:inline-block;width:12px;margin:0 0 0 3px!important;text-align:left;font:400 12px "Exo 2",Arial,sans-serif!important;font-style:normal;color:#8a96a3!important}html body.pm-cab #grid .vlc .vcv .vrb:not(:last-child){margin-right:8px!important;font-size:13px!important}</style>');document.head.insertAdjacentHTML('beforeend','<style id="pm2214">/* v2214: плашка аналога — вариант А (Figma 8з 478-599): тонкая серая стрелка справа, мягкое нажатие */html body.pm-cab:not(.pm-lock) #grid .vap>button.vat.vat.vat,html body.pm-cab #fkc .vap>button.vat.vat.vat,html body.pm-cab #fkc .vap>.vat[data-ocl].vat.vat{grid-template-columns:88px minmax(0,1fr) 10px!important}html body.pm-cab .vap>.vat *{pointer-events:none}html body.pm-cab #grid .vtake{display:none}html body.pm-cab .vac .vtake{display:block;width:100%;min-height:46px;margin:8px 0 2px;border:0;border-radius:12px;background:#e79c6a;color:#fff;font:600 16px "Exo 2",Arial,sans-serif;cursor:pointer}html body.pm-cab .pr0{transition:filter .28s ease,transform .28s ease!important}html body.pm-cab .prs{filter:brightness(.95)!important;transform:scale(.985)!important}html body.pm-cab button,html body.pm-cab [role=button]{touch-action:manipulation}html body.pm-cab .vap>.vat{touch-action:manipulation;-webkit-tap-highlight-color:transparent;outline:0;transition:filter .28s ease,transform .28s ease;transform-origin:50% 50%}html body.pm-cab .vap>.vat.prs{filter:brightness(.95);transform:scale(.985)}html body.pm-cab .vap .vach{display:flex;align-items:center;justify-content:center;align-self:stretch;width:10px;color:#a9b3be;transition:transform .3s cubic-bezier(.4,0,.2,1)}html body.pm-cab #fkc,html body.pm-cab #grid,html body.pm-cab .vap,html body.pm-cab .vac{overflow-anchor:none}/* v2217: шаблон стрелки на всех нажимаемых плашках — тонкая бледно-серая справа, как у плашки аналога (Артём 09.12: «стрелочки тогда везде в шаблон добавляй»). Раскрывающиеся смотрят вниз, когда открыты */html body.pm-cab button.fkcl,html body.pm-cab button.tkc,html body.pm-cab button.sht,html body.pm-cab .shi.sho,html body.pm-cab .vc>button.vch,html body.pm-cab button.vah,html body.pm-cab .spc{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 10 12%27 width=%2710%27 height=%2712%27%3E%3Cpath d=%27M3 1.5 7.5 6 3 10.5%27 fill=%27none%27 stroke=%27%23a9b3be%27 stroke-width=%271.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:right 14px center!important;background-size:10px 12px!important;padding-right:34px!important}html body.pm-cab .shd.open>button.sht,html body.pm-cab .shi.sho[aria-expanded=true],html body.pm-cab .vc.open>button.vch,html body.pm-cab button.vah[aria-expanded=true],html body.pm-cab .spc:has(.vcon){background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 12 10%27 width=%2712%27 height=%2710%27%3E%3Cpath d=%27M1.5 3 6 7.5 10.5 3%27 fill=%27none%27 stroke=%27%23a9b3be%27 stroke-width=%271.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E")!important;background-size:12px 10px!important}html body.pm-cab .spc{background-position:right 14px top 22px!important}html body.pm-cab .vc .vch .chev,html body.pm-cab button.vah .vchv{display:none!important}html body.pm-cab:not(.pm-lock) #grid .vap.vap.vap,html body.pm-cab #fkc .vap.vap.vap{border:0!important;outline:0!important;box-shadow:0 0 0 .5px rgba(0,0,0,.04),0 1px 3px rgba(0,0,0,.06),0 2px 8px rgba(0,0,0,.04)!important}html body.pm-cab .vap .vach svg{display:block;width:10px;height:12px}html body.pm-cab .vap.op .vach{transform:rotate(90deg)}</style>');const PM_FDEL=1; /* v2204: крестики удаления фото включатся, когда сервис кабинета получит удаление (gfdel) */
const rt=(s,dsp)=>{s=String(s||'');const F=s.match(FRE)||[],tx=s.replace(FRE,' ').replace(/\s+/g,' ').replace(/^(Фото|Файлы?):?\s*$/,'').trim();
  const lnk=(u,c,inner)=>/^gf:/.test(u)?'<a class="'+c+'" href="#" data-gf="'+u+'" target="_blank" rel="noopener">'+inner+'</a>':'<a class="'+c+'" href="'+u+'" target="_blank" rel="noopener">'+inner+'</a>';
  return (tx?'<span class="mtxt">'+esc(tx)+'</span>':'')+(F.length?'<span class="fls">'+F.map(u=>/\.pdf$/.test(u)?lnk(u,'fpdf','PDF'):/\.hei[cf]$/.test(u)?lnk(u,'fpdf','Фото'):lnk(u,'fimg',/^gf:/.test(u)?'<img data-gf="'+u+'" alt="Фото">':'<img src="'+u+'" alt="Фото" loading="lazy">')).map((h,i)=>dsp&&PM_FDEL&&/^gf:/.test(F[i])?'<span class="fw">'+h+'<button type="button" class="fdel" data-fdel="'+F[i]+'" data-sp="'+esc(dsp)+'" aria-label="Удалить фото"></button></span>':h).join('')+'</span>':'')};
const ICC='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>';
const ICV='<svg class="chev" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const ICL='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"/></svg>';
const ISN='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg>';
const ICK='<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
const ICP='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
/* фото: сжать на телефоне и загрузить на сервер FRANMER (не в 1С); ссылку отправить в чат */
const shrink=f=>new Promise((res,rej)=>{setTimeout(rej,12000);const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,2000/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(),'image/jpeg',.85)};im.onerror=()=>{URL.revokeObjectURL(u);rej()};im.src=u});
async function up1(f){let b=f,ct=String(f.type||'').toLowerCase();if(!ct&&/\.(heic|heif)$/i.test(f.name||''))ct='image/heic';
  if(/^image\/(jpeg|png|webp|heic|heif)$/.test(ct)){try{b=await shrink(f);ct='image/jpeg'}catch(x){b=f}}
  if(!/^(image\/(jpeg|png|webp|gif|heic|heif)|application\/pdf)$/.test(ct))throw 'Можно фото или PDF.';
  if(b.size>15*1048576)throw 'Файл больше 15 МБ.';
  const b64=await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]||'');fr.onerror=rej;fr.readAsDataURL(b)}).catch(()=>'');if(!b64)throw 'Не удалось прочитать файл.';
  const r=await fetch(GAS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({kind:'up',k:(M.PU&&M.PU.c)||'',ct,b64})}).then(r=>r.json().catch(()=>({ok:false}))).catch(()=>null);
  if(!r)throw 'Фото не загрузилось: нет связи с сервером FRANMER.';if(!r.ok||!r.u)throw r.message||'Фото не загрузилось.';return r.u}
async function upAll(files,note){const U=[],A=[...files].slice(0,8);for(let i=0;i<A.length;i++){note&&note('Загружаю '+(A.length>1?(i+1)+' из '+A.length:'фото')+'…');U.push(await up1(A[i]))}return U}
const chunks=(tx,U)=>{const out=[];let cur=tx||'';U.forEach(u=>{if((cur+' '+u).length>590){out.push(cur);cur='Фото:'}cur=(cur?cur+' ':'')+u});if(cur)out.push(cur);return out};
async function load(){
  if(!M.PU)return;if(!M.PU.c){needCode();return}
  if(PEND){const p=PEND;PEND=null;FROM='card';$('tbody').innerHTML='<div id="tlist"></div>';tasks(-1,p);return}
  FROM=null;$('tbody').innerHTML='<p class="tnote">Загружаю из 1С…</p>';
  const E=await api({a:'emps'});if(!E.ok){if(/код/i.test(E.message||''))needCode('Для задач из 1С нужен личный код, который выдал FRANMER.');else $('tbody').innerHTML='<p class="tnote">'+esc(E.message)+'</p>';return}
  if(E.me===-2){$('tbody').innerHTML='<p class="tnote">Вас нет в списке специалистов 1С, поэтому выездов здесь нет.</p>';return}
  M.EM=E.emps||[];if(Array.isArray(E.staff))M.STAFF=E.staff;if(E.me>=0){$('tbody').innerHTML='<div id="tlist"></div>';tasks(E.me);return}
  let e=-1;try{e=+(localStorage.getItem(EK)??-1)}catch(x){}
  const sel='<label class="tnote tsel">Чьи выезды показать<select id="temp"><option value="-1">— выберите сотрудника —</option>'+E.emps.map((n,i)=>'<option value="'+i+'"'+(i===e?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>';
  $('tbody').innerHTML=sel+'<div id="tlist"></div>';
  $('temp').onchange=()=>{try{localStorage.setItem(EK,$('temp').value)}catch(x){}tasks(+$('temp').value)};
  if(e>=0)tasks(e)}
window.__PMspec=(sp,cl)=>{if(!nsp(sp))return;PEND={sp:nsp(sp),cl:cl||''};window.__PMgo&&window.__PMgo('task')};
async function tasks(e,spq){
  const L=$('tlist');if(!L)return;if(e<0&&!spq){L.innerHTML='';return}
  L.innerHTML='<p class="tnote">'+(spq?'Загружаю выезды по спецификации № '+esc(pad(spq.sp))+'…':'Загружаю задачи…')+'</p>';
  const VQ=spq?{s:spq.sp}:{e:(M.EM&&M.EM[e])||''};let GV=null;const gv=()=>GV||(GV=api(Object.assign({a:'visits'},VQ)).catch(()=>null)),LV=br('/visits',VQ,25000)/* v2288 10.12: вся история выездов — сервер может отвечать дольше */.then(r=>r&&r.ok!==undefined?r:gv()).then(r=>r&&r.ok!==undefined?r:null);
  const [T0,V]=await Promise.all([spq?null:api({a:'tasks',e}),LV]);if(!document.contains(L))return;
  let T;
  if(V&&V.ok&&Array.isArray(V.tasks))T={ok:true,tasks:V.tasks,message:V.message};
  else if(spq){const own=(window.__PMtl||[]).filter(t=>nsp(t.sp)===spq.sp);T={ok:true,tasks:own,message:own.length?'':'Сервер FRANMER не ответил, а в ваших выездах этой спецификации нет.'}}
  else if(V&&V.nologin)T={ok:false,message:''}; /* «Рабочая 1С не подключена…» не показываем (Артём 18:46) */
  else T=V&&V.message?{ok:false,message:V.message}:{ok:false,message:'Нет связи с 1С. Обновите страницу.'}; /* только рабочая 1С: тестовый снимок не показываем */
  if(!T.ok){L.innerHTML=T.message?'<p class="tnote">'+esc(T.message)+'</p>':'';return}
  T.tasks.forEach(t=>{t.sp=nsp(t.sp);t.with=t.with||[]});
  /* v158: сервер пока не отдаёт контакты карточки клиента — берём их, как до 21:00, из прежнего источника (Google), только телефоны/адреса/почту */
  if(T.tasks.some(t=>!t.ci&&!(t.tels&&t.tels.length)))gv().then(g=>{if(!g||!g.ok||!Array.isArray(g.tasks)||!document.contains(L))return;const m={};g.tasks.forEach(t=>{const k=nsp(t.sp);if(k&&!m[k]&&((t.tels&&t.tels.length)||(t.adrs&&t.adrs.length)||(t.mails&&t.mails.length)))m[k]=t});
    let ch=0;T.tasks.forEach(t=>{const c=m[t.sp];if(c&&!t.ci&&!(t.tels&&t.tels.length)){t.tels=c.tels||[];t.adrs=c.adrs||[];t.mails=c.mails||[];ch=1}});if(ch)try{draw()}catch(x){}});
  if(!spq){window.__PMtl=T.tasks;document.dispatchEvent(new Event('pmtasks'))}
  const CH={};((T0&&T0.tasks)||[]).forEach(t=>{if(t.n&&t.n.length)CH[nsp(t.sp)]=t.n});T.tasks.forEach(t=>{if(t.n&&t.n.length&&!CH[t.sp])CH[t.sp]=t.n});
  const td=iso(new Date()),MAXD=iso(new Date(Date.now()+14*864e5));
  let MV=ld('franmer-mv'),DN=ld('franmer-done');
  const isDone=t=>t.st!=='Запланировано'||!!DN[t.no];
  Object.keys(MV).forEach(k=>{const t=T.tasks.find(x=>x.no===k);if(t&&(isDone(t)||String(MV[k].d).slice(0,10)<td))delete MV[k]});sv('franmer-mv',MV);
  const eff=t=>MV[t.no]?MV[t.no].d:String(t.d).slice(0,16),byE=(a,b)=>eff(a)<eff(b)?-1:eff(a)>eff(b)?1:0;
  const ddm=d=>{const m=String(d).match(/^\d{4}-(\d\d)-(\d\d)/);return m?m[2]+'.'+m[1]:''},lab=t=>t.t+', '+ddm(t.d);
  const meN=(e>=0&&M.EM&&M.EM[e])||(M.PU&&M.PU.n)||'',boss=M.PU&&/^[oa]$/.test(M.PU.r||'');
  const names=t=>(spq&&boss)||t.with.indexOf(meN)>=0||!meN?t.with.slice():t.with.concat([meN]);
  const pnm=P=>P.length===1?sh(P[0]):P.map(n=>{const w=String(n).trim().split(/\s+/);return w[0]+(w[1]?' '+w[1][0]+'.':'')}).join(', ');
  const SP={};T.tasks.forEach(t=>{(SP[t.sp]=SP[t.sp]||{sp:t.sp,cl:t.cl,tel:t.tel,L:[]}).L.push(t)});
  if(spq&&!SP[spq.sp])SP[spq.sp]={sp:spq.sp,cl:spq.cl,tel:'',L:[],none:T.message||(boss?'По этой спецификации в 1С нет выездов.':'Ваших выездов по этой спецификации нет.')};
  const prep=()=>Object.values(SP).map(x=>{x.L.sort(byE);x.pl=x.L.filter(t=>!isDone(t));x.dn=x.L.length-x.pl.length;x.k=x.pl.length?eff(x.pl[0]).slice(0,10):'9'+(x.L.length?eff(x.L[x.L.length-1]).slice(0,10):'');x.up=(x.pl.find(t=>eff(t).slice(0,10)>=td)||null);x.lt=x.L.length?eff(x.L[x.L.length-1]):'';return x})/* v2288 10.12 (Артём: «Где последние??»): сверху ближайший предстоящий выезд, дальше по дате; спецификации только с прошедшими выездами — ниже, свежие первыми. Раньше ключом был самый ранний незакрытый выезд, и спецификации с незакрытыми выездами 2024 года вставали наверх. */.sort((a,b)=>a.up&&b.up?(eff(a.up)<eff(b.up)?-1:eff(a.up)>eff(b.up)?1:0):a.up?-1:b.up?1:(a.lt>b.lt?-1:a.lt<b.lt?1:0));
  let SL=prep();
  let OS=spq?spq.sp:null,TAB='v',OPN=null,SCR=null,LSP=null,LOP=null,LCH=false,LCO=null;const DR={},TK={};let CDR='';
  const spLab=x=>{const A=x.pl.length?x.pl:x.L;if(!A.length)return '';const u=[...new Set(A.map(t=>eff(t).slice(0,10)))];if(u.length===1){const t=x.pl.length?x.pl[0]:x.L[x.L.length-1];return dmt(eff(t))}const a=u[0],b=u[u.length-1];/* v2288 10.12: у второй даты год, если он не как у первой (Артём: «19 ноя» — непонятно какой) */const yb=a.slice(0,4)!==b.slice(0,4)&&!/\d{4}$/.test(dmo(b))?' '+b.slice(0,4):'';return a.slice(0,7)===b.slice(0,7)?(+a.slice(8))+'–'+dmo(b):dmo(a)+' – '+dmo(b)+yb};
  const cbarH=x=>'<div class="cbar" data-sp="'+esc(x.sp)+'"><p class="terr" hidden></p><div class="cbr"><label class="cib" aria-label="Прикрепить фото">'+ICL+'<input type="file" data-f="c" accept="image/*,application/pdf" multiple hidden></label><textarea class="ctx" rows="1" maxlength="500" placeholder="Сообщение по задаче">'+esc(CDR)+'</textarea><button class="csn" type="button" aria-label="Отправить">'+ISN+'</button></div></div>';
  /* v156: контакты из 1С приходят с сервера в t.ci: oa — адрес объекта, ca — адреса клиента, tc — [кто, телефон], mc — [кто, почта].
     Артём 07.12: «указывать все номера телефонов с контактными лицами, к которым привязаны»; одинаковый номер один раз (сервер). */
  const cpan=x=>{if(LCO!==x.sp)return '';const ci=(x.L.find(t=>t.ci&&['tc','oa','ca','mc','ot'].some(k=>(t.ci[k]||[]).length))||{}).ci||null,
      f=ci?{}:x.L.find(t=>(t.adrs&&t.adrs.length)||(t.tels&&t.tels.length)||(t.mails&&t.mails.length))||{}, /* v158: как до v156 — контакты из прежнего источника (adrs/tels/mails), если сервер их не дал */
      uq=a=>a.filter((v,i)=>v&&a.indexOf(v)===i),
      OA=ci?ci.oa||[]:uq((f.adrs&&f.adrs.length)?f.adrs:[(x.L.find(t=>t.adr)||{}).adr]),CA=(ci?ci.ca||[]:[]).map(c=>Array.isArray(c)?c:['',c]),
      TC=ci?ci.tc||[]:uq((f.tels&&f.tels.length)?f.tels:[x.tel||(x.L.find(t=>t.tel)||{}).tel]).map(tl=>['',tl]),
      MC=(ci?ci.mc||[]:uq(f.mails||[]).map(m=>['',m])).filter(m=>/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(m[1]||'')),
      OT=ci?ci.ot||[]:[],
      fph=v=>{const d=String(v||'').replace(/\D/g,'');return d.length===11&&/^[78]/.test(d)?'+7 '+d.slice(1,4)+' '+d.slice(4,7)+'-'+d.slice(7,9)+'-'+d.slice(9):String(v||'')}, /* v2248: вид номера как в Фигме 13е */
      who=n=>n?'<i class="vcw">'+esc(n)+'</i>':'',
      blk=(L,a,b)=>L.length?'<p><small>'+(L.length>1?b:a)+'</small>'+L.map(esc).join('<br>')+'</p>':'';
    return '<div class="vcon"><b>Контакты клиента</b>'+blk(OA,'Адрес объекта','Адреса объектов')
      +(CA.length?'<p><small>'+(CA.length>1?'Адреса клиента':'Адрес клиента')+'</small>'+CA.map(c=>'<span class="vct">'+esc(c[1])+who(c[0])+'</span>').join('')+'</p>':'')
      +(TC.length?'<p><small>'+(TC.length>1?'Телефоны':'Телефон')+'</small>'+TC.map(c=>'<span class="vct"><a href="tel:'+esc(String(c[1]).replace(/[^\d+]/g,''))+'">'+esc(fph(c[1]))+'</a>'+who(c[0])+'</span>').join('')+'</p>':'')
      +(MC.length?'<p><small>Почта</small>'+MC.map(c=>'<span class="vct"><a href="mailto:'+esc(c[1])+'">'+esc(c[1])+'</a>'+who(c[0])+'</span>').join('')+'</p>':'')
      +(OT.length?'<p><small>Другие контакты</small>'+OT.map(c=>'<span class="vct">'+esc(c[1])+': '+esc(c[2])+who(c[0])+'</span>').join('')+'</p>':'')
      +(OA.length||CA.length||TC.length||MC.length||OT.length?'':'<p>В 1С контакты не указаны.</p>')+'</div>'};
  const lop=(x,t)=>LSP===x.sp&&String(t.no)===String(LOP);
  const lpan=x=>{const t=LSP===x.sp&&x.L.find(v=>String(v.no)===String(LOP));return t?popH(t).replace(/<\/div>$/,pbody(x,t)+'</div>'):''};
  const acts=t=>{const dn=isDone(t);return '<div class="vpl">'+/* v172: «Перенести» и у выполненного, Фигма 13г */'<button type="button" class="pill" data-mv="'+esc(t.no)+'">Перенести</button>'+'<label class="pill">'+ICL+'Фото<input type="file" data-f="v" data-no="'+esc(t.no)+'" accept="image/*,application/pdf" multiple hidden></label></div>'+
      '<button type="button" class="vtk" data-tk="'+esc(t.no)+'">'+ISN+'Задание</button>'+
      '<div class="vatt">'+vatt(t)+'</div><p class="terr" hidden></p><button type="button" class="vdo" data-dn="'+esc(t.no)+'"'+(dn?' disabled':'')+'>Выполнено</button>'};
  const pbody=(x,t)=>'<div class="vsh">'+acts(t)+'</div>';
  const spCard=x=>'<div class="spc" role="button" tabindex="0" data-spo="'+esc(x.sp)+'"><b class="spn">'+esc(x.cl||'Клиент не указан')+'</b><span class="spno">Спецификация № '+esc(pad(x.sp))+'</span>'+(x.L.length?'<span class="mk">'+ICC+esc(spLab(x))+'</span><span class="pg'+(x.L.length>3?' many':'')+'">'+x.L.map((t,i)=>'<i role="button" tabindex="0" aria-label="Выезд '+(i+1)+'" data-seg="'+esc(t.no)+'"'+((isDone(t)||lop(x,t))?' class="'+[isDone(t)?'ok':'',lop(x,t)?'on':''].join(' ').trim()+'"':'')+'></i>').join('')+'</span>'+lpan(x)+cpan(x)+'<span class="spf">Выезды: отмечено '+x.dn+' из '+x.L.length+'</span>':cpan(x))+'</div>';
  const popH=t=>{const done=isDone(t),P=(t.ppl&&t.ppl.length)?t.ppl:names(t).map(n=>[n,'']);
    return '<div class="vpop'+(done?' ok':'')+'"><span class="vtail"></span><div class="vph"><b>'+esc(t.t)+'</b><span class="vbd">'+(done?'Выполнен':'Запланирован')+'</span></div><div class="vpd">'+ICC+esc(dmt(eff(t))+(t.e&&t.e!==hm(t.d)&&!MV[t.no]?'–'+t.e:''))+'</div>'+
      P.map(p=>'<div class="vpp">'+ICP+'<span><b>'+esc(String(p[0]||'').trim().split(/\s+/).slice(0,2).join(' '))+'</b>'+(p[1]?'<small>'+esc(p[1])+'</small>':'')+'</span></div>').join('')+'</div>'};
  const tail=()=>{const sg=L.querySelector('.spc .pg i.on'),pp=sg&&sg.closest('.spc').querySelector('.vpop');if(!pp)return;const r=sg.getBoundingClientRect(),q=pp.getBoundingClientRect();pp.querySelector('.vtail').style.left=Math.max(14,Math.min(q.width-30,r.left+r.width/2-q.left-8))+'px'};
  const lset=(sp,no)=>{LCH=false;LCO=null;if(LSP===sp&&String(LOP)===String(no)){LSP=null;LOP=null}else{LSP=sp;LOP=no}const y=window.scrollY;draw();window.scrollTo(0,y)/* v2202: полоска выездов стоит на месте при нажатии — draw() сам возвращает её прокрутку, без подкрутки к выбранному. Артём 09.12: «нажимаю на серую, она неожиданно сдвигается вправо» */};
  const segTap=sg=>lset(sg.closest('.spc').dataset.spo,sg.dataset.seg);
  const ofT=(t,m)=>{const l=String(m[3]||'');return l===lab(t)};
  const vatt=t=>{const F=[];(CH[t.sp]||[]).filter(m=>ofT(t,m)).forEach(m=>{(String(m[2]).match(FRE)||[]).forEach(u=>F.push(u))});return F.length?rt(F.join(' ')):''};
  const tel=t=>t.tel?'<p>Телефон: <a href="tel:'+esc(String(t.tel).replace(/[^\d+]/g,''))+'">'+esc(t.tel)+'</a></p>':'';
  const sheet=(t,mode)=>'<div class="vsh">'+(mode==='l'?'<p>Клиент: '+esc(t.cl||'—')+'</p><p>Спецификация № '+esc(pad(t.sp))+'</p>':'')+/* v173: адрес и телефон из карточки клиента, если у выезда их нет (Фигма 21) */(()=>{const x=SP[t.sp],ci=x&&(x.L.find(v=>v.ci)||{}).ci,a=t.adr||(ci&&ci.oa&&ci.oa[0])||(x&&(x.L.find(v=>v.adr)||{}).adr)||'',tp=t.tel||(ci&&ci.tc&&ci.tc[0]&&ci.tc[0][1])||(x&&x.tel)||'';return (a?'<p>Адрес: '+esc(a)+'</p>':'')+tel({tel:tp})})()+(mode==='l'&&!isDone(t)?'<label class="vcl">Комментарий<textarea class="vcm" rows="2" maxlength="300" data-dr="'+esc(t.no)+'" placeholder="Напиши комментарий…">'+esc(DR[t.no]||'')+'</textarea></label>':'')+acts(t)+'</div>';
  const vcard=(t,mode)=>{const op=OPN===t.no,dn=isDone(t),k=eff(t),mv=!!MV[t.no]&&!dn;
    const head=mode==='l'?(mv?'<span class="bdg r">Перенесено</span><span class="whn r">на '+esc(wdt(k))+'</span>':'<span class="bdg t">Сегодня</span><span class="whn">'+esc(wdt(k))+'</span>'):
      '<span class="dpl'+(dn?' ok':mv?' r':'')+'">'+ICC+esc((dn?'Выполнен, ':mv?'Перенесено на ':'')+dmt(k))+'</span>';
    return '<div class="vc'+(op?' open':'')+(dn?' dn':'')+'" data-no="'+esc(t.no)+'"><button class="vch" type="button" data-vo="'+esc(t.no)+'"><span class="vhr">'+head+'</span><b class="vtl">'+esc(mode==='l'?sh(t.cl)||'Клиент не указан':t.t)+'</b><span class="vsb">'+esc(mode==='l'?[t.t,pnm(names(t))].filter(Boolean).join(' · '):pnm(names(t)))+'</span>'+ICV+'</button>'+(op?sheet(t,mode):'')+'</div>'};
  const dayL=d=>{const m=String(d).match(/^(\d\d)\.(\d\d)/);if(!m)return '';const y=new Date().getFullYear(),k=(+m[2]>new Date().getMonth()+2?y-1:y)+'-'+m[2]+'-'+m[1];return k===td?'Сегодня':k===iso(new Date(Date.now()-864e5))?'Вчера':dmo(k)};
  const who=n=>/владел/i.test(n)?'Артём, руководитель':String(n||'').trim().split(/\s+/).slice(0,2).join(' ');
  window.__PMchSet=(sp,n)=>{CH[sp]=n};const mine=n=>{n=String(n||'');const a=(M.PU&&M.PU.n)||'';return !!n&&(n===a||n===meN||(!boss&&!!meN&&n.split(/\s+/)[0]===meN.split(/\s+/)[0]))};
  const chatV=sp=>{const A=CH[sp]||[];if(!A.length)return '<p class="tche">Пока нет сообщений</p>';let h='',d0=null;A.forEach(m=>{const d=dayL(m[0]),tm=(String(m[0]).match(/\d\d:\d\d/)||[''])[0];if(d!==d0){d0=d;h+='<div class="cday"><span>'+esc(d)+'</span></div>'}
    h+=mine(m[1])?'<div class="cm me"><div class="cbb">'+rt(m[2],sp)+'<small>'+tm+'</small></div></div>':'<div class="cm"><span class="av'+(/владел/i.test(m[1])?' o':'')+'">'+esc(/владел/i.test(m[1])?'АР':ini(m[1]))+'</span><div class="cbb"><small class="cw">'+esc(who(m[1]))+'</small>'+rt(m[2],M.PU&&M.PU.r==='o'?sp:0)+'<small>'+tm+'</small></div></div>'});return h};
  const ccMsgs=sp=>{const A=(CH[sp]||[]).slice(-30);if(!A.length)return '<p class="tche">Пока нет сообщений</p>';return A.map(m=>{const l=String(m[3]||'').replace(/, (\d\d)\.(\d\d)$/,(z,d,mo)=>', '+dmo(new Date().getFullYear()+'-'+mo+'-'+d));return '<div class="ccm"><small>'+esc([l,sh(m[1])].filter(Boolean).join(' · '))+'</small>'+rt(m[2],mine(m[1])||(M.PU&&M.PU.r==='o')?sp:0)+'</div>'}).join('')};
  const nearest=x=>x.pl[0]||x.L[x.L.length-1];
  /* задания с выезда (13ж, 13з): кому (оператор, инженер, менеджер), что случилось, фото, срок; внутри — чат */
  const TKN={o:'Оператор',i:'Инженер',m:'Менеджер'},yd=iso(new Date(Date.now()-864e5));
  const CHK='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const tabsH=a=>'<div class="vtabs"><button type="button" data-tab="v"'+(a==='v'?' class="on"':'')+'>'+ICC+'Выезды</button><button type="button" class="chat'+(a==='c'?' on':'')+'" data-tab="c">'+ISN+'Чат</button></div>';
  const tkDay=a=>{const d=String(a).slice(0,10);return d===td?'Сегодня':d===yd?'Вчера':dmo(d)},tkTime=a=>tkDay(a).toLowerCase()+', '+String(a).slice(11,16);
  const tkFind=id=>{for(const k in TK){const y=TK[k].find(z=>z.id===id);if(y)return y}return null};
  const tkPut=y=>{const A=TK[y.sp]=TK[y.sp]||[],i=A.findIndex(z=>z.id===y.id);if(i>=0)A[i]=y;else A.unshift(y)};
  const tkSet=(sps,list)=>{let ch=0;const N={};sps.forEach(k=>N[k]=[]);list.forEach(y=>{(N[y.sp]=N[y.sp]||[]).push(y)});Object.keys(N).forEach(k=>{if(JSON.stringify(TK[k]||[])!==JSON.stringify(N[k])){TK[k]=N[k];ch=1}});return ch};
  const TKR={o:'оператор',i:'инженер',m:'менеджер'},tkNm=k=>{const m=String(k).match(/^[oim]:(.+)$/);return m?m[1]:(TKN[k]||String(k))},tkWho=k=>{const m=String(k).match(/^([oim]):(.+)$/);return m?m[2]+', '+TKR[m[1]]:(TKN[k]||String(k))};
  const chips=y=>y.to.map(k=>'<i>'+esc(tkNm(k))+'</i>').join('');
  const tkCard=y=>'<button type="button" class="tkc" data-tkid="'+esc(y.id)+'"><span class="tkh"><b>Задание</b><small>'+esc(tkTime(y.at))+'</small></span><span class="tkcs">'+chips(y)+'</span><span class="tkx">'+esc(y.tx)+'</span>'+(y.ch.length?'<small class="tkn">Сообщений: '+y.ch.length+'</small>':'')+'</button>';
  const tkHead=x=>'<div class="cpl cpx"><b>'+esc(x.cl||'Клиент не указан')+'</b><span>Спецификация № '+esc(pad(x.sp))+'</span></div>'+tabsH('c');
  /* 13и «Новое задание», 13к «Кому», 13л «Срок» (Фигма 426:2, 426:153, 426:327) */
  const tkDa=n=>{const z=new Date();return iso(new Date(z.getFullYear(),z.getMonth(),z.getDate()+n))},tkD1=tkDa(1),tkD2=tkDa(2),wd2=k=>wd(k).replace(', ',' ');
  const TMS={'12':'до 12:00','18':'до 18:00',e:'до конца дня'},TMV={'12':'12:00','18':'18:00',e:''};
  const dDay=k=>k===td?'Сегодня, '+wd2(k):k===tkD1?'Завтра, '+wd2(k):k===tkD2?'Послезавтра, '+wd2(k):wd(k);
  const dTxt=(k,t)=>k?dDay(k)+(TMS[t]?', '+TMS[t]:''):'';
  const ICR='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>';
  const tkRow=(txt,op,ph)=>'<button type="button" class="tkrw'+(ph?' ph':'')+'" data-tkop="'+op+'"><span>'+esc(txt)+'</span>'+ICR+'</button>';
  const TKNOTE='<p class="tknt">Не сделают к сроку — придёт уведомление руководителю</p>';
  const tkSel=()=>Object.keys(SCR.to).filter(k=>SCR.to[k]);
  const tkpV=x=>{const S=Array.isArray(M.STAFF)&&M.STAFF.length?M.STAFF:null,P=SCR.pk;
    const row=(k,n)=>'<button type="button" data-tkp="'+esc(k)+'"'+(P[k]?' class="on"':'')+'><i>'+CHK+'</i>'+esc(n)+'</button>';
    let h='';if(M.STAFF===undefined)h='<p class="tknt">Загружаю…</p>';
    else if(S)['o','i','m'].forEach(r=>{const A=S.filter(z=>z&&z[1]===r&&z[0]);if(A.length)h+='<b class="fh">'+TKN[r]+'</b><div class="tkto">'+A.map(z=>row(r+':'+z[0],z[0])).join('')+'</div>'});
    else h='<div class="tkto">'+['o','i','m'].map(r=>row(r,TKN[r])).join('')+'</div>';
    return '<div class="scr tks tkpk" data-ht="Выезды" data-hs="Кому">'+tkHead(x)+'<div class="tkf">'+h+'</div><button type="button" class="bgo" data-tkok="to">Выбрать</button></div>'};
  const tkdV=x=>{const d=SCR.pd,t=SCR.pt,oth=!!d&&d!==td&&d!==tkD1&&d!==tkD2;
    const row=(on,a,txt)=>'<button type="button" '+a+(on?' class="on"':'')+'><i>'+CHK+'</i>'+esc(txt)+'</button>';
    return '<div class="scr tks tkdd" data-ht="Выезды" data-hs="Срок">'+tkHead(x)+'<div class="tkf"><b class="fh">День</b><div class="tkto">'+
      [td,tkD1,tkD2].map(k=>row(d===k,'data-tkdd="'+k+'"',dDay(k))).join('')+
      '<label class="tkoth'+(oth?' on':'')+'"><i>'+CHK+'</i><span>'+esc(oth?wd(d):'Другая дата…')+'</span><input type="date" id="tkdo" min="'+td+'" value="'+esc(oth?d:'')+'"></label></div>'+
      '<b class="fh">До скольки</b><div class="tkto">'+['12','18','e'].map(k=>row(t===k,'data-tktm="'+k+'"',TMS[k])).join('')+'</div>'+TKNOTE+'</div>'+
      '<button type="button" class="bgo" data-tkok="due">Выбрать</button></div>'};
  const tkV=()=>{const x=SP[SCR.sp];if(SCR.sub==='to')return tkpV(x);if(SCR.sub==='due')return tkdV(x);const to=tkSel();
    return '<div class="scr tks" data-ht="Выезды" data-hs="Новое задание">'+tkHead(x)+
    '<div class="tkf"><b class="fh">Кому</b>'+tkRow(to.length?to.map(tkWho).join('; '):'Выбрать','to',!to.length)+
    '<b class="fh">Что случилось</b><textarea id="tktx" maxlength="600" placeholder="Например: приехал, а техпомещение не готово">'+esc(SCR.tx)+'</textarea>'+
    '<b class="fh">Фото</b><div class="tkph">'+(SCR.files.length?rt(SCR.files.join(' ')):'')+'<label class="tkad" aria-label="Прикрепить фото">'+ICL+'<input type="file" data-f="tk" accept="image/*,application/pdf" multiple hidden></label></div>'+
    '<b class="fh">Срок</b>'+tkRow(dTxt(SCR.due,SCR.tm)||'Выбрать','due',!SCR.due)+TKNOTE+'</div>'+
    '<p class="terr" hidden></p><button type="button" class="bgo" data-tkgo="1">Отправить</button></div>'};
  const tkoV=()=>{const y=tkFind(SCR.id),x=SP[y.sp]||{sp:y.sp,cl:y.cl};let h='',d0=null;
    y.ch.forEach(m=>{const d=tkDay(m[0]),tm=String(m[0]).slice(11,16);if(d!==d0){d0=d;h+='<div class="cday"><span>'+esc(d)+'</span></div>'}
      h+=mine(m[1])?'<div class="cm me"><div class="cbb">'+rt(m[2])+'<small>'+tm+'</small></div></div>':'<div class="cm"><span class="av'+(/владел/i.test(m[1])?' o':'')+'">'+esc(/владел/i.test(m[1])?'АР':ini(m[1]))+'</span><div class="cbb"><small class="cw">'+esc(who(m[1]))+'</small>'+rt(m[2])+'<small>'+tm+'</small></div></div>'});
    return '<div class="scr tko" data-ht="Выезды" data-hs="Переписка">'+tkHead(x)+
      '<div class="tkb"><div class="tkcs"><small>Кому:</small>'+chips(y)+'</div><b class="tkbt">'+esc(y.tx)+'</b>'+(y.f&&y.f.length?rt(y.f.join(' ')):'')+
      '<small class="tkm">'+esc((mine(y.by)?'Отправлено ':'Отправил '+who(y.by)+', ')+tkTime(y.at)+(y.vl?' · '+y.vl:'')+(y.due?' · срок '+wd(y.due):''))+'</small></div>'+
      '<div class="chv">'+h+'</div><div class="cbar" data-tkid="'+esc(y.id)+'"><p class="terr" hidden></p><div class="cbr"><label class="cib" aria-label="Прикрепить фото">'+ICL+'<input type="file" data-f="tkc" accept="image/*,application/pdf" multiple hidden></label><textarea class="ctx" rows="1" maxlength="500" placeholder="Сообщение по заданию">'+esc(SCR.dr||'')+'</textarea><button class="csn" type="button" aria-label="Отправить">'+ISN+'</button></div></div></div>'};
  const tkOpen=id=>{const y=tkFind(id);if(!y)return;SCR={k:'tko',id,sp:y.sp,dr:''};draw();window.scrollTo(0,0);
    api({a:'tklist',sp:y.sp}).then(r=>{if(!r||!r.ok||!r.list||!document.contains(L))return;const a=document.activeElement;if(tkSet([y.sp],r.list)&&!(a&&L.contains(a)&&/TEXTAREA|INPUT/.test(a.tagName)))draw()})};
  const specV=x=>'<div class="sps" '+(TAB==='v'?'data-ht="Выезды" data-hs="Спецификация"':'data-ht="Выезды" data-hs="Переписка"')+'>'/* v196: экран внутри вкладки «Выезды» — крошка «Выезды | …», чтобы совпадала с подсвеченной вкладкой */+'<button class="cpl" type="button" data-cc="1"><b>'+esc(x.cl||'Клиент не указан')+'</b><span>Спецификация № '+esc(pad(x.sp))+'</span></button>'+
    tabsH(TAB)+
    (TAB==='v'?(x.L.length?x.L.map(t=>vcard(t,'s')).join(''):'<p class="tnote">'+esc(x.none||'Выездов нет.')+'</p>'):
     '<div class="tkl">'+(TK[x.sp]||[]).map(tkCard).join('')+'</div><div class="chv">'+chatV(x.sp)+'</div>'+(x.L.length?cbarH(x):''))+'</div>';
  const listV=()=>{const A=T.tasks.filter(t=>!isDone(t)),MVL=A.filter(t=>MV[t.no]).sort(byE),TDL=A.filter(t=>!MV[t.no]&&eff(t).slice(0,10)===td).sort(byE);
    {const b=document.getElementById('pvn-task');if(b)b.textContent=(MVL.length+TDL.length)||''}
    return '<div class="lst" data-ht="Выезды" data-hs="Мои выезды">'+(MVL.length?'<div class="tg r">Перенесено: '+MVL.length+'</div>'+MVL.map(t=>vcard(t,'l')).join(''):'')+(TDL.length?'<div class="tg">Сегодня, '+esc(wd(td))+'</div>'+TDL.map(t=>vcard(t,'l')).join(''):'')+
      (SL.length?SL.map(spCard).join(''):'<p class="tnote">'+esc(T.message||'В 1С нет выездов на вас.')+'</p>')+'</div>'};
  const findT=no=>T.tasks.find(t=>t.no===no);
  /* v2207 (Артём 09.12: «перенести… экранчик… поменьше бы его сделать»): вместо отдельного экрана — компактная шторка снизу поверх списка: дни строкой, часы строкой, одна кнопка. Закрывается свайпом вниз или тапом мимо. Список под ней не перерисовывается и не прокручивается. */
  const mvOpen=no=>{const t=findT(no);if(!t)return;const old=eff(t),od=old.slice(0,10),oh=+((hm(old).split(':')[0])||10);let d=null,h=Math.min(20,Math.max(8,oh));
    const DS=[];for(let i=0;i<=14;i++){const x=new Date();x.setHours(12,0,0,0);x.setDate(x.getDate()+i);DS.push(x)}
    const WD=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
    const o=document.createElement('div');o.id='pmmv';
    o.innerHTML='<div class="mvsh" role="dialog" aria-label="Перенос выезда"><i class="mvgr"></i><div class="mvt">Сейчас: '+esc(wdt(old))+'</div>'+
      '<div class="mvds">'+DS.map(x=>{const k=iso(x);return '<button type="button" data-d="'+k+'" class="'+(k===od?'old':'')+'"><small>'+(k===td?'Сег':WD[x.getDay()])+'</small><b>'+x.getDate()+'</b></button>'}).join('')+'</div>'+
      '<div class="mvhs">'+[8,9,10,11,12,13,14,15,16,17,18,19,20].map(x=>'<button type="button" data-h="'+x+'"'+(x===h?' class="on"':'')+'>'+x+':00</button>').join('')+'</div>'+
      '<p class="mverr" hidden></p><button type="button" class="mvgo" disabled>Выбери день</button></div>';
    document.body.appendChild(o);const sh=o.querySelector('.mvsh'),go=o.querySelector('.mvgo'),er=o.querySelector('.mverr'),hs=o.querySelector('.mvhs'),ds=o.querySelector('.mvds');
    const he=document.documentElement,po=he.style.overflow;he.style.overflow='hidden';
    const hon=hs.querySelector('.on');if(hon)hs.scrollLeft=Math.max(0,hon.offsetLeft-2*(hon.offsetWidth+8));const don=ds.querySelector('.old');if(don)ds.scrollLeft=Math.max(0,don.offsetLeft-(don.offsetWidth+8));
    const upd=()=>{ds.querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.d===d));hs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.h===h));const same=d===od&&h===oh;go.disabled=!d||same;go.textContent=!d?'Выбери день':same?'Это старое время':'Перенести на '+wd(d)+', '+h+':00'};
    let shut=false;const close=()=>{if(shut)return;shut=true;o.classList.remove('on');he.style.overflow=po;document.removeEventListener('keydown',kd);setTimeout(()=>o.remove(),220)};
    const kd=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',kd);
    requestAnimationFrame(()=>o.classList.add('on'));
    o.addEventListener('click',async e=>{if(e.target===o){close();return}let b;
      if(b=e.target.closest('[data-d]')){d=b.dataset.d;upd();return}
      if(b=e.target.closest('[data-h]')){h=+b.dataset.h;upd();return}
      if(e.target.closest('.mvgo')&&d&&!go.disabled){const nd=d+'T'+String(h).padStart(2,'0')+':00';go.disabled=true;go.textContent='Отправляю…';er.hidden=true;
        const r=await note(t,'Перенос: '+lab(t)+' — с '+wdt(old)+' на '+wdt(nd)+'.');
        if(!r.ok){er.textContent=r.message||'Не отправилось.';er.hidden=false;upd();return}
        MV[t.no]={d:nd,was:old};sv('franmer-mv',MV);const sy=window.scrollY;draw();window.scrollTo(0,sy);
        sh.innerHTML='<i class="mvgr"></i><div class="mvok"><span>'+ICK+'</span><b>Перенесено на '+esc(wdt(nd))+'</b><small>Офис видит перенос.</small></div>';setTimeout(close,1800)}});
    let y0=null,dy=0;sh.addEventListener('touchstart',e=>{if(e.target.closest('.mvds,.mvhs'))return;y0=e.touches[0].clientY;dy=0;sh.style.transition='none'},{passive:true});
    sh.addEventListener('touchmove',e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transform='translateY('+dy+'px)'},{passive:true});
    sh.addEventListener('touchend',()=>{if(y0==null)return;y0=null;sh.style.transition='';sh.style.transform='';if(dy>80)close()})};

  const mvV=()=>{const t=findT(SCR.no),old=eff(t),od=old.slice(0,10),oh=+((hm(old).split(':')[0])||10);if(SCR.h==null)SCR.h=Math.min(20,Math.max(8,oh));
    const n0=new Date(),f1=new Date(n0.getFullYear(),n0.getMonth(),1),mx=new Date(MAXD+'T12:00:00'),lE=new Date(mx.getFullYear(),mx.getMonth()+1,0),D=[];for(let x=new Date(f1);x<=lE;x=new Date(x.getFullYear(),x.getMonth(),x.getDate()+1))D.push(x);const PADN=(f1.getDay()+6)%7;
    const m1=D[0],m2=D[D.length-1],ttl=m1.getMonth()===m2.getMonth()?MON[m1.getMonth()]+' '+m1.getFullYear():MON[m1.getMonth()]+(m1.getFullYear()!==m2.getFullYear()?' '+m1.getFullYear():'')+' – '+MON[m2.getMonth()]+' '+m2.getFullYear();
    const same=SCR.d===od&&SCR.h===oh,go=SCR.d&&!same;
    return '<div class="scr" data-ht="Выезды" data-hs="Перенос выезда"><div class="mvp"><b>'+esc(t.t)+'</b><span>Сейчас: '+esc(wdt(old))+'</span></div><p class="mvn">Договорись с клиентом и выбери новый день.</p>'+
      '<div class="cal"><b class="calh">'+esc(ttl.charAt(0).toUpperCase()+ttl.slice(1))+'</b><div class="calg">'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>'<span class="cw">'+d+'</span>').join('')+'<span class="cd cpad"></span>'.repeat(PADN)+
      D.map(x=>{const k=iso(x),ok=k>=td&&k<=MAXD,c=(k===od?' old':'')+(k===SCR.d?' sel':'')+(k===td?' tdy':'');return ok?'<button type="button" class="cd'+c+'" data-day="'+k+'">'+x.getDate()+'</button>':'<span class="cd off'+c+'">'+x.getDate()+'</span>'}).join('')+'</div><p class="caln">Кружок: старая дата. Серые дни: только через офис.</p></div>'+
      '<b class="mvh">Время</b><div class="hrs">'+[8,9,10,11,12,13,14,15,16,17,18,19,20].map(h=>'<button type="button" data-hr="'+h+'"'+(h===SCR.h?' class="on"':'')+'>'+h+':00</button>').join('')+'</div>'+
      '<div class="mvbox">Сам переносишь не дальше чем на 2 недели. Дальше только через офис.</div><p class="terr" hidden></p><button type="button" class="bgo" data-mvgo="1"'+(go?'':' disabled')+'>'+(go?'Перенести на '+esc(wd(SCR.d))+', '+SCR.h+':00':'Перенести')+'</button><button type="button" class="bno" data-back="1">Отмена</button></div>'};
  const okV=(ht,hs,h3,p,box)=>'<div class="scr okv" data-ht="'+esc(ht)+'" data-hs="'+esc(hs)+'"><span class="okc">'+ICK+'</span><h3>'+esc(h3)+'</h3>'+(p?'<p class="okw">'+esc(p)+'</p>':'')+'<div class="okb">'+esc(box)+'</div><button type="button" class="bgo" data-tolist="1">К выездам</button></div>';
  const TOW={s:'в сервисную службу',i:'инженеру',o:'в офис'},TON={s:'Сервисная служба',i:'Инженер',o:'Офис'};
  const ccV=()=>{const x=SP[SCR.sp];
    return '<div class="scr" data-ht="Чат клиента" data-hs="'+esc(sh(x.cl))+'"><b class="cch">Переписка по клиенту</b><div class="ccl">'+ccMsgs(x.sp)+'</div><b class="fh">Кому</b><div class="rad">'+['s','i','o'].map(k=>'<button type="button" data-to="'+k+'"'+(SCR.to===k?' class="on"':'')+'><i></i>'+TON[k]+'</button>').join('')+'</div>'+
      '<b class="fh">Сообщение</b><textarea id="cctx" maxlength="400" placeholder="Вопрос или что оставить после себя…">'+esc(SCR.tx||'')+'</textarea><div class="ccth">'+(SCR.files.length?rt(SCR.files.join(' ')):'')+'</div><label class="bno ccph">Прикрепить фото<input type="file" data-f="cc" accept="image/*,application/pdf" multiple hidden></label>'+
      '<b class="fh">Срок</b><label class="ccdue"><span>'+(SCR.due?esc(wd(SCR.due)):'Выбрать дату')+'</span><input type="date" id="ccdue" min="'+td+'" value="'+esc(SCR.due||'')+'"></label><p class="terr" hidden></p><button type="button" class="bgo" data-ccgo="1">Отправить '+TOW[SCR.to]+'</button><button type="button" class="bno" data-back="1">Отмена</button></div>'};
  const draw=()=>{SL=prep();let h;
    if(SCR&&SCR.k==='mv'&&findT(SCR.no))h=mvV();else if(SCR&&SCR.k==='ok')h=okV(SCR.ht,SCR.hs,SCR.h3,SCR.p,SCR.box);else if(SCR&&SCR.k==='cc'&&SP[SCR.sp])h=ccV();else if(SCR&&SCR.k==='tk'&&SP[SCR.sp])h=tkV();else if(SCR&&SCR.k==='tko'&&tkFind(SCR.id))h=tkoV();
    else{SCR=null;h=OS&&SP[OS]?specV(SP[OS]):(OS=null,listV())}
    const PGX={};L.querySelectorAll('.spc[data-spo] .pg').forEach(g=>{PGX[g.closest('.spc').dataset.spo]=g.scrollLeft});
    L.innerHTML=h;L.querySelectorAll('.spc[data-spo] .pg').forEach(g=>{const v=PGX[g.closest('.spc').dataset.spo];if(v)g.scrollLeft=v});const hr=L.querySelector('.hrs .on');if(hr)L.querySelector('.hrs').scrollLeft=Math.max(0,hr.offsetLeft-L.querySelector('.hrs').offsetLeft-2*(hr.offsetWidth+8)-2);
    const tx=L.querySelector('.ctx');if(tx)grow(tx);if(TAB==='c'&&OS&&!SCR){const cv=L.querySelector('.chv');if(cv)requestAnimationFrame(()=>window.scrollTo(0,document.body.scrollHeight))}
    tail();window.__PMsync&&window.__PMsync()};
  const grow=a=>{a.style.height='auto';const lh=parseFloat(getComputedStyle(a).lineHeight)||22;a.style.height=Math.min(a.scrollHeight,lh*5+24)+'px';a.style.overflowY=a.scrollHeight>lh*5+24?'auto':'hidden'};
  const err=(el,m)=>{const e=el&&el.querySelector('.terr');if(e){e.hidden=!m;e.textContent=m||''}};
  const note=async(t,text)=>{const r=await api({a:'vnote',no:t.no,t:text,sp:t.sp,l:lab(t)});if(r&&r.ok&&r.n)CH[t.sp]=r.n;return r||{ok:false,message:'Нет связи.'}};
  window.__PMspBack=()=>{if(!document.contains(L))return false;if(SCR&&SCR.k==='tk'&&SCR.sub){SCR.sub=null;draw();window.scrollTo(0,0);return true}if(SCR){const back=SCR.back;SCR=null;if(back==='list')OS=null;draw();window.scrollTo(0,0);return true}
    if(OS){if(FROM==='card'){FROM=null;OS=null;window.__PMcardBack&&window.__PMcardBack();return true}OS=null;OPN=null;TAB='v';draw();window.scrollTo(0,0);return true}return false};
  draw();
  {const S=Object.keys(SP).slice(0,60);if(S.length){const t0=Date.now();api({a:'chat',sp:S.join(',')}).then(r=>{if(!r||!r.ok||!r.n||!document.contains(L))return;let ch=0;Object.keys(r.n).forEach(k=>{if(JSON.stringify(CH[k]||[])!==JSON.stringify(r.n[k]||[])){CH[k]=r.n[k];ch=1}});
    const a=document.activeElement;if(ch&&!(a&&L.contains(a)&&/TEXTAREA|INPUT/.test(a.tagName)))draw()});
    api({a:'tklist',sp:S.join(',')}).then(r=>{if(!r||!r.ok||!r.list||!document.contains(L))return;const a=document.activeElement;if(tkSet(S,r.list)&&!(a&&L.contains(a)&&/TEXTAREA|INPUT/.test(a.tagName)))draw()})}}
  const sendChat=async bar=>{const a=bar.querySelector('.ctx'),v=a.value.trim();if(!v)return;
    if(bar.dataset.tkid){const b=bar.querySelector('.csn');b.disabled=true;const r=await api({a:'tkmsg',id:bar.dataset.tkid,t:v});b.disabled=false;if(!r||!r.ok){err(bar,(r&&r.message)||'Не отправилось.');return}tkPut(r.item);SCR.dr='';draw();requestAnimationFrame(()=>window.scrollTo(0,document.body.scrollHeight));return}const x=SP[bar.dataset.sp],t=nearest(x),b=bar.querySelector('.csn');b.disabled=true;
    const r=await note(t,v);b.disabled=false;if(!r.ok){err(bar,r.message||'Не отправилось.');return}CDR='';draw()};
  const done=async(no,btn)=>{const t=findT(no),c=(DR[no]||'').trim();btn.disabled=true;const r=await note(t,'Выполнено: '+lab(t)+(c?'. '+c:''));btn.disabled=false;
    if(!r.ok){err(btn.closest('.vsh'),r.message||'Не отправилось.');return}DN[no]=1;sv('franmer-done',DN);delete DR[no];if(MV[no]){delete MV[no];sv('franmer-mv',MV)}OPN=null;draw()};
  L.onkeydown=ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target.matches&&ev.target.matches('.spc [data-seg]')){ev.preventDefault();segTap(ev.target)}};/* v172: отрезки полоски — кнопки, Enter/пробел */L.onclick=async ev=>{const g=s=>ev.target.closest(s);let b;
    if(b=g('.spc [data-seg]')){segTap(b);return}
    if(g('[data-lch]')){LCH=!LCH;const y=window.scrollY;draw();window.scrollTo(0,y);return}
    if(b=g('[data-tk]')){const t=findT(b.dataset.tk);if(!t)return;SCR={k:'tk',sp:t.sp,no:t.no,to:{},tx:'',files:[],due:tkD1,tm:'18',sub:null};draw();window.scrollTo(0,0);return}
    if(b=g('[data-tkop]')){SCR.tx=($('tktx')||{}).value||SCR.tx;if(b.dataset.tkop==='to'){SCR.sub='to';SCR.pk=Object.assign({},SCR.to);
        if(M.STAFF===undefined)api({a:'emps'}).then(r=>{M.STAFF=(r&&r.ok&&Array.isArray(r.staff))?r.staff:null;if(SCR&&SCR.sub==='to'&&document.contains(L)){const y=window.scrollY;draw();window.scrollTo(0,y)}})}
      else{SCR.sub='due';SCR.pd=SCR.due;SCR.pt=SCR.tm}draw();window.scrollTo(0,0);return}
    if(b=g('[data-tkp]')){const k=b.dataset.tkp;SCR.pk[k]=!SCR.pk[k];const y=window.scrollY;draw();window.scrollTo(0,y);return}
    if(b=g('[data-tkdd]')){SCR.pd=b.dataset.tkdd;const y=window.scrollY;draw();window.scrollTo(0,y);return}
    if(b=g('[data-tktm]')){SCR.pt=b.dataset.tktm;const y=window.scrollY;draw();window.scrollTo(0,y);return}
    if(b=g('[data-tkok]')){if(b.dataset.tkok==='to')SCR.to=SCR.pk||SCR.to;else{SCR.due=SCR.pd;SCR.tm=SCR.pt}SCR.sub=null;draw();window.scrollTo(0,0);return}
    if((b=g('[data-tkid]'))&&!g('.cbar')){tkOpen(b.dataset.tkid);return}
    if(b=g('[data-tkgo]')){const sc=L.querySelector('.scr'),tx=(($('tktx')||{}).value||'').trim(),to=tkSel();SCR.tx=tx;
      if(!to.length){err(sc,'Выбери, кому задание.');return}if(!tx){err(sc,'Напиши, что случилось.');return}if(!SCR.due){err(sc,'Выбери срок.');return}
      const x=SP[SCR.sp],t=findT(SCR.no);b.disabled=true;const r=await api({a:'tkadd',sp:x.sp,no:SCR.no,cl:x.cl||'',vl:t?lab(t):'',to:to.join(','),t:tx,f:SCR.files.join(' '),due:SCR.due||'',dt:TMV[SCR.tm]||''});b.disabled=false;
      if(!r||!r.ok||!r.item){err(sc,(r&&r.message)||'Не отправилось.');return}tkPut(r.item);
      const nm=to.map(tkNm),one=nm.length===1,sr=wd(SCR.due)+(TMS[SCR.tm]?', '+TMS[SCR.tm]:'');
      SCR={k:'ok',stay:1,ht:'Выезды',hs:'Отправлено',h3:'Задание отправлено',p:to.map(tkWho).join('; ')+' · срок: '+sr,box:nm.join(', ')+(one?' получил':' получили')+' уведомление. Не сдела'+(one?'ет':'ют')+' к сроку — придёт уведомление руководителю.'};draw();window.scrollTo(0,0);return}
    if(!g('.spc .vpop')&&!g('.spc .vcon')&&(b=g('[data-spo]'))){const sp=b.dataset.spo;LCO=LCO===sp?null:sp;LSP=null;LOP=null;LCH=false;const y=window.scrollY;draw();window.scrollTo(0,y);return}
    if(b=g('[data-tab]')){if(SCR&&/^tk/.test(SCR.k)){OS=SCR.sp;SCR=null;window.scrollTo(0,0)}TAB=b.dataset.tab;draw();return}
    if(b=g('[data-vo]')){OPN=OPN===b.dataset.vo?null:b.dataset.vo;draw();return}
    if(b=g('[data-mv]')){mvOpen(b.dataset.mv);return}
    if(b=g('[data-dn]')){done(b.dataset.dn,b);return}
    if(b=g('[data-cc]')){SCR={k:'cc',sp:OS,to:'s',files:[],tx:'',due:''};draw();window.scrollTo(0,0);return}
    if(b=g('[data-day]')){SCR.d=b.dataset.day;const sx=L.querySelector('.hrs').scrollLeft;draw();L.querySelector('.hrs').scrollLeft=sx;return}
    if(b=g('[data-hr]')){SCR.h=+b.dataset.hr;const sx=L.querySelector('.hrs').scrollLeft,sy=window.scrollY;draw();L.querySelector('.hrs').scrollLeft=sx;window.scrollTo(0,sy);return}
    if(b=g('[data-mvgo]')){const t=findT(SCR.no),old=eff(t),nd=SCR.d+'T'+String(SCR.h).padStart(2,'0')+':00';b.disabled=true;
      const r=await note(t,'Перенос: '+lab(t)+' — с '+wdt(old)+' на '+wdt(nd)+'.');b.disabled=false;if(!r.ok){err(L,r.message||'Не отправилось.');return}
      MV[t.no]={d:nd,was:old};sv('franmer-mv',MV);SCR={k:'ok',ht:'Выезды',hs:'Выезд перенесён',h3:'Перенесено на '+wdt(nd),p:'Было: '+wdt(old),box:'Новая дата ушла в офис. Офис видит перенос.'};OPN=null;draw();window.scrollTo(0,0);return}
    if(g('[data-back]')){SCR=null;draw();window.scrollTo(0,0);return}
    if(g('[data-tolist]')){const st=SCR&&SCR.stay;SCR=null;if(!FROM&&!st)OS=null;TAB='v';draw();window.scrollTo(0,0);return}
    if(b=g('[data-to]')){SCR.to=b.dataset.to;SCR.tx=($('cctx')||{}).value||'';draw();return}
    if(b=g('[data-ccgo]')){const tx=(($('cctx')||{}).value||'').trim();SCR.tx=tx;const sc=L.querySelector('.scr');
      if(!tx&&!SCR.files.length){err(sc,'Напиши сообщение.');return}if(!SCR.due){err(sc,'Выбери срок.');return}
      const full=(tx||'Фото')+(SCR.files.length?' '+SCR.files.join(' '):'');if(full.length>600){err(sc,'Слишком длинно: убери часть текста или фото.');return}
      const x=SP[SCR.sp];b.disabled=true;const r=await api({a:'pradd',to:SCR.to,cl:x.cl||'',sp:x.sp,t:full,due:SCR.due});b.disabled=false;if(!r||!r.ok){err(sc,(r&&r.message)||'Не отправилось.');return}
      const c=await api({a:'chat',sp:x.sp});if(c&&c.ok&&c.n&&c.n[x.sp])CH[x.sp]=c.n[x.sp];
      SCR={k:'ok',stay:1,ht:'Чат клиента',hs:'Отправлено',h3:'Отправлено',p:'Ушло в чат клиента '+sh(x.cl),box:'Офис видит его в разделе «Задания». У тебя оно тоже там.'};draw();window.scrollTo(0,0);return}
    if(b=g('.cbar .csn')){sendChat(b.closest('.cbar'));return}};
  L.oninput=ev=>{const a=ev.target;if(a.classList.contains('ctx')){if(SCR&&SCR.k==='tko')SCR.dr=a.value;else CDR=a.value;grow(a)}else if(a.id==='tktx'&&SCR)SCR.tx=a.value;else if(a.dataset.dr)DR[a.dataset.dr]=a.value;else if(a.id==='cctx'&&SCR)SCR.tx=a.value};
  L.onkeydown=ev=>{if(ev.key==='Enter'&&ev.target.classList.contains('spc')){ev.target.click();return}if(ev.key==='Enter'&&!ev.shiftKey&&ev.target.classList.contains('ctx')&&!('ontouchstart' in window)){ev.preventDefault();sendChat(ev.target.closest('.cbar'))}};
  L.onchange=async ev=>{const f=ev.target;
    if(f.id==='ccdue'){SCR.due=f.value;SCR.tx=($('cctx')||{}).value||SCR.tx;draw();return}
    if(f.id==='tkdo'){if(f.value&&f.value>=td)SCR.pd=f.value;const y=window.scrollY;draw();window.scrollTo(0,y);return}
    if(f.type!=='file'||!f.files||!f.files.length)return;const files=[...f.files],box=/^(c|tkc)$/.test(f.dataset.f)?f.closest('.cbar'):f.closest('.vsh,.scr');f.value='';
    const nt=m=>{const e=box&&box.querySelector('.terr');if(e){e.hidden=false;e.classList.add('tinfo');e.textContent=m}};
    let U;try{U=await upAll(files,nt)}catch(m){if(box&&document.contains(box)){const e=box.querySelector('.terr');if(e)e.classList.remove('tinfo')}err(box,String(m));return}
    if(f.dataset.f==='cc'){SCR.files=SCR.files.concat(U).slice(0,6);draw();return}
    if(f.dataset.f==='tk'){SCR.tx=($('tktx')||{}).value||SCR.tx;SCR.files=SCR.files.concat(U).slice(0,8);const y=window.scrollY;draw();window.scrollTo(0,y);return}
    if(f.dataset.f==='tkc'){for(const m of chunks('Фото:',U)){const r=await api({a:'tkmsg',id:SCR.id,t:m});if(!r||!r.ok){draw();err(L.querySelector('.cbar'),(r&&r.message)||'Фото загрузилось, но не отправилось.');return}tkPut(r.item)}draw();return}
    if(f.dataset.f==='c'){const bar=box,x=SP[bar.dataset.sp],t=nearest(x);for(const m of chunks(CDR.trim(),U)){const r=await note(t,m);if(!r.ok){draw();err(L.querySelector('.cbar'),r.message||'Фото загрузилось, но сообщение не отправилось.');return}}CDR='';draw();return}
    const t=findT(f.dataset.no);for(const m of chunks('Фото:',U)){const r=await note(t,m);if(!r.ok){draw();err(L.querySelector('.vc.open .vsh'),r.message||'Фото загрузилось, но не отправилось.');return}}OPN=t.no;draw()}}
/* Задания 27–30 (Фигма 426:565, 426:743, 426:847, 426:964; раньше «Поручения» 25–26): просроченные, активные, выполненные; «Все» — полный список группы.
   Источники: поручения (prlist) и задания с выездов (tklist). Отметить «Выполнено» с комментарием может только офис */
let PRL=null,TKL=null,PRO=null,PRG=null,PRE=null,PRD=null,PREd=null;const PRC={};
const ZPK={'Сервисная служба':'s','Инженер':'i','Офис':'o'},ZPN={s:'Сервисная служба',i:'Инженер',o:'Офис'};
const dd=x=>{const m=String(x||'').match(/(\d{4})-(\d\d)-(\d\d)/);return m?dmo(m[0]):''};
const ZR={o:'оператор',i:'инженер',m:'менеджер'},ZN={o:'Оператор',i:'Инженер',m:'Менеджер'},ZG={late:'Просроченные',act:'Активные',done:'Выполненные'};
const zWho=k=>{const m=String(k).match(/^([oim]):(.+)$/);return m?m[2]+', '+ZR[m[1]]:(ZN[k]||String(k))};
const zTx=t=>String(t||'').replace(FRE,' ').replace(/\s+/g,' ').replace(/^(Фото|Файлы?):?\s*$/,'').trim();
const zSps=()=>[...new Set((window.__PMtl||[]).map(t=>nsp(t.sp)).filter(Boolean))].slice(0,60);
const zTk=()=>{const S=zSps();return S.length?api({a:'tklist',sp:S.join(',')}):Promise.resolve(null)};
function zItems(){const Z=[],now=new Date(),td0=iso(now),hm0=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  const grp=(dn,due,tm)=>dn?'done':due&&(due<td0||(due===td0&&tm&&tm<=hm0))?'late':'act';
  if(PRL&&PRL.ok&&Array.isArray(PRL.list)){const my=x=>x.byk?x.byk===PRL.me:x.bye===PRL.meE;
    PRL.list.filter(x=>my(x)||PRL.all).forEach(x=>{const dn=x.st==='Выполнено',due=String(x.due||'').slice(0,10);Z.push({k:'p',id:x.id,cl:x.cl,to:x.to,tx:zTx(x.tx),raw:x.tx||'',tk:[ZPK[x.to]||'o'],due,tm:'',at:x.t,dn:dn?(x.dn||''):'',cm:dn?zTx(x.cm):'',g:grp(dn,due,''),ed:x.ed===1,can:!dn&&(!!PRL.all&&!my(x)||x.ed===1)})})}
  if(TKL&&TKL.ok&&Array.isArray(TKL.list)){const me=(M.PU&&M.PU.n)||'',boss=M.PU&&/^[oa]$/.test(M.PU.r||'');
    TKL.list.filter(y=>boss||(me&&y.by===me)).forEach(y=>{const due=String(y.due||'').slice(0,10),tm=/^\d\d:\d\d$/.test(y.dt||'')?y.dt:'';const dn=y.st==='Выполнено';/* v192: «Выполнено» и у заданий с выезда — создатель и владелец */Z.push({k:'t',id:y.id,cl:y.cl,to:(y.to||[]).map(zWho).join('; '),tx:zTx(y.tx),raw:y.tx||'',tk:[...new Set((y.to||[]).map(k=>String(k).charAt(0)).filter(k=>ZN[k]))],dt:y.dt||'',due,tm,at:y.at,dn:dn?(y.dn||''):'',cm:dn?zTx(y.cm):'',g:grp(dn,due,tm),ed:y.ed===1,can:!dn&&y.ed===1})})}
  return Z}
/* v189: «Изменить» и «Удалить» у создателя и владельца (слово Артёма 07.12 «Да, добавь»); флаг ed даёт сервер */
function zEdit(z){const d=PREd||{},multi=z.k==='t',K=multi?ZN:ZPN;
  return '<div class="vsh zef"><label class="vcl">Текст<textarea class="vcm" rows="3" maxlength="'+(multi?1000:600)+'" data-ze="t">'+esc(d.t||'')+'</textarea></label>'+
    '<div class="vcl">Кому<div class="zto">'+Object.keys(K).map(k=>'<button type="button" class="'+(d.to&&d.to.includes(k)?'on':'')+'" data-zto="'+k+'">'+esc(K[k])+'</button>').join('')+'</div></div>'+
    '<label class="vcl">Срок<input class="zin" type="date" data-ze="due" value="'+esc(d.due||'')+'"></label>'+
    '<div class="zed"><button type="button" class="zsv" data-zsave="'+esc(z.id)+'">Сохранить</button><button type="button" data-zcancel="1">Отмена</button></div><p class="terr" hidden></p></div>'}
function zCard(z){const op=(z.can||z.ed)&&PRO===z.id,g=z.g;
  const bd={late:'<span class="zb r">Просрочено</span>',act:'<span class="zb a">Активно</span>',done:'<span class="zb g">Выполнено</span>'}[g];
  return '<div class="zc '+g+(op?' open':'')+'"><div class="zi"'+(z.can||z.ed?' role="button" tabindex="0" data-pro="'+esc(z.id)+'"':'')+'><span class="zh">'+bd+(z.due?'<span class="zd">Срок: '+esc(wd(z.due)+(z.tm?', до '+z.tm:''))+'</span>':'')+'</span>'+
    '<b class="zn">'+esc(sh(z.cl)||'Без клиента')+'</b><span class="zs">Кому: '+esc(z.to||'—')+'</span>'+(z.tx?'<span class="zt">'+esc(z.tx)+'</span>':'')+(z.g==='done'&&z.dn?'<span class="zs">Выполнено: '+esc(dd(z.dn))+'</span>':'<span class="zs">Создано: '+esc(dd(z.at))+'</span>')+(z.cm?'<span class="zcm"><small>Комментарий</small>'+esc(z.cm)+'</span>':'')+'</div>'+
    (op&&PRE===z.id?zEdit(z):op?'<div class="vsh">'+(z.can?'<label class="vcl">Комментарий (обязательно)<textarea class="vcm" rows="2" maxlength="300" data-prcm="'+esc(z.id)+'" placeholder="Что сделал…">'+esc(PRC[z.id]||'')+'</textarea></label><button class="vdo" type="button" data-prdone="'+esc(z.id)+'">Выполнено</button><p class="prn">Без комментария не отметится.</p>':'')+'<p class="terr" hidden></p>'/* v192: ошибка сразу под «Выполнено», а не под «Изменить/Удалить» за нижним меню */+
      (z.ed?'<div class="zed"><button type="button" data-zedit="'+esc(z.id)+'">Изменить</button><button type="button" class="zdl" data-zdel="'+esc(z.id)+'">'+(PRD===z.id?'Точно удалить?':'Удалить')+'</button></div>':'')+'</div>':'')+'</div>'}
function prDraw(){const B=$('prbody');if(!B)return;const fin=()=>{window.__PMsync&&window.__PMsync()};
  if(!PRL){B.innerHTML='<p class="tnote">Загружаю…</p>';fin();return}
  const Z=zItems();if(!Z.length&&!PRL.ok){B.innerHTML='<p class="tnote">'+esc(PRL.message||'Нет связи.')+'</p>';fin();return}
  const G={late:[],act:[],done:[]};Z.forEach(z=>G[z.g].push(z));
  const k=z=>(z.due||'9999')+(z.tm||'99');G.late.sort((a,b)=>k(a)<k(b)?-1:1);G.act.sort((a,b)=>k(a)<k(b)?-1:1);G.done.sort((a,b)=>String(a.at)<String(b.at)?1:-1);
  if(PRG&&G[PRG]){B.innerHTML='<div class="zl">'+(G[PRG].length?G[PRG].map(zCard).join(''):'<p class="tnote">Здесь пусто.</p>')+'</div>';fin();return}
  PRG=null;B.innerHTML=Z.length?'<div class="zl">'+['late','act','done'].filter(g=>G[g].length).map(g=>'<div class="zg '+g+'"><b>'+ZG[g]+' · '+G[g].length+'</b><button type="button" data-zg="'+g+'">Все ›</button></div>'+G[g].slice(0,3).map(zCard).join('')).join('')+'</div>':'<p class="tnote">Пока нет заданий.</p>';fin()}
async function prLoad(){PRL=null;TKL=null;PRO=null;PRG=null;PRE=null;PRD=null;prDraw();if(!M.PU||!M.PU.c){PRL={ok:false,message:'Для заданий нужен личный код.'};prDraw();return}
  if(!window.__PMtl&&window.__PMtasks)window.__PMtasks();
  const [a,b]=await Promise.all([api({a:'prlist'}),zTk()]);PRL=a||{ok:false,message:'Нет связи.'};TKL=b;prDraw()}
window.__PMpr=prLoad;window.__PMprG=()=>PRG?ZG[PRG]:'';
window.__PMprBack=()=>{const P=$('pv-pr');if(PRG&&P&&P.classList.contains('on')){PRG=null;PRO=null;prDraw();window.scrollTo(0,0);return true}return false};
document.addEventListener('pmtasks',()=>{const P=$('pv-pr');if(!P||!P.classList.contains('on')||!PRL)return;zTk().then(r=>{if(r){TKL=r;prDraw()}})});
document.addEventListener('click',async ev=>{const P=$('pv-pr');if(!P||!P.contains(ev.target))return;const g=ev.target.closest('[data-zg]');
  if(g){PRG=g.dataset.zg;PRO=null;prDraw();window.scrollTo(0,0);return}
  const dn=ev.target.closest('[data-prdone]');if(dn){const id=dn.dataset.prdone,cm=(PRC[id]||'').trim(),sh2=dn.closest('.vsh');if(!cm){const e=sh2.querySelector('.terr');e.hidden=false;e.textContent='Напиши, что сделал.';sh2.querySelector('textarea').focus();return}
    const zk=(zItems().find(z=>z.id===id)||{}).k;dn.disabled=true;const r=await api({a:zk==='t'?'tkdone':'prdone',id,cm});dn.disabled=false;if(!r.ok){const e=sh2.querySelector('.terr');e.hidden=false;e.textContent=r.message||'Не отметилось.';return}
    const LL=zk==='t'?TKL.list:PRL.list,i=LL.findIndex(x=>x.id===r.item.id);if(i>=0){if(r.item.ed==null)r.item.ed=LL[i].ed;/* v192: после «Выполнено» «Изменить/Удалить» не пропадают */LL[i]=r.item}delete PRC[id];PRO=null;prDraw();return}
  const zf=id=>zItems().find(z=>z.id===id),zer=(b,m)=>{const e=b.closest('.vsh').querySelector('.terr');e.hidden=false;e.textContent=m};
  const ze=ev.target.closest('[data-zedit]');if(ze){const z=zf(ze.dataset.zedit);if(!z)return;PRE=z.id;PRD=null;PREd={t:z.raw,due:z.due,to:z.tk.slice()};prDraw();return}
  if(ev.target.closest('[data-zcancel]')){PRE=null;PREd=null;prDraw();return}
  const zt=ev.target.closest('[data-zto]');if(zt&&PREd){const k=zt.dataset.zto,z=zf(PRE);if(z&&z.k==='t'){const i=PREd.to.indexOf(k);if(i>=0)PREd.to.splice(i,1);else PREd.to.push(k)}else PREd.to=[k];prDraw();return}
  const zs=ev.target.closest('[data-zsave]');if(zs&&PREd){const z=zf(zs.dataset.zsave);if(!z)return;const t=String(PREd.t||'').trim();
    if(!t){zer(zs,'Напиши текст.');return}if(!PREd.to.length){zer(zs,'Отметь, кому.');return}if(z.k==='p'&&!PREd.due){zer(zs,'Поставь срок.');return}
    zs.disabled=true;const r=await api(z.k==='p'?{a:'predit',id:z.id,t,due:PREd.due,to:PREd.to[0]}:{a:'tkedit',id:z.id,t,due:PREd.due||'',dt:z.dt||'',to:PREd.to.join(',')});zs.disabled=false;
    if(!r||!r.ok){zer(zs,(r&&r.message)||'Не сохранилось.');return}
    const L=z.k==='p'?PRL.list:TKL.list,i=L.findIndex(x=>x.id===r.item.id);if(i>=0)L[i]=r.item;PRE=null;PREd=null;prDraw();return}
  const zd=ev.target.closest('[data-zdel]');if(zd){const z=zf(zd.dataset.zdel);if(!z)return;if(PRD!==z.id){PRD=z.id;prDraw();return}
    zd.disabled=true;const r=await api({a:z.k==='p'?'prdel':'tkdel',id:z.id});zd.disabled=false;if(!r||!r.ok){zer(zd,(r&&r.message)||'Не удалилось.');return}
    const L=z.k==='p'?PRL.list:TKL.list,i=L.findIndex(x=>x.id===z.id);if(i>=0)L.splice(i,1);PRD=null;PRO=null;prDraw();return}
  if(ev.target.closest('.vsh'))return;const o=ev.target.closest('[data-pro]');if(o){if(ev.target.closest('a'))return;PRO=PRO===o.dataset.pro?null:o.dataset.pro;PRE=null;PREd=null;PRD=null;prDraw()}});
document.addEventListener('input',ev=>{const a=ev.target;if(a.dataset&&a.dataset.prcm)PRC[a.dataset.prcm]=a.value;if(a.dataset&&a.dataset.ze&&PREd)PREd[a.dataset.ze]=a.value});
document.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.dataset&&ev.target.dataset.pro){ev.preventDefault();ev.target.click()}});
$('pmtask').onclick=()=>window.__PMgo&&window.__PMgo('task');window.__PMtasks=load;{const v=$('pv-task');if(v&&v.classList.contains('on'))load()}{const v=$('pv-pr');if(v&&v.classList.contains('on'))prLoad()}
let tm=0;document.addEventListener('input',ev=>{if(ev.target.id!=='ocl')return;clearTimeout(tm);const q=ev.target.value.trim(),S=$('oclsug');if(!S)return;if(q.length<2||!M.PU||!M.PU.c){S.innerHTML='';return}
  tm=setTimeout(async()=>{const r=await M.cli(q);const S2=$('oclsug');if(!S2||$('ocl').value.trim()!==q)return;const ph=p=>{p=String(p||'');return p.length===10?'+7 '+p.slice(0,3)+' '+p.slice(3,6)+'-'+p.slice(6,8)+'-'+p.slice(8):p};
    S2.innerHTML=(r.list||[]).length?(r.list||[]).map(c=>'<button type="button" data-n="'+esc(c[0])+'" data-s="'+esc(c[1]||'')+'">'+esc(c[0])+' <small>'+(c[1]?'спец. №'+esc(c[1]):'')+(c[1]&&c[2]?' · ':'')+(c[2]?esc(ph(c[2])):'')+'</small></button>').join(''):'<p class="tnote">Не нашёл в 1С.</p>'},350)});
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('#oclsug button');if(!b)return;$('ocl').value=b.dataset.n;const s=$('ospec');if(s&&b.dataset.s)s.value=b.dataset.s;$('oclsug').innerHTML=''});
})();

/* ---- Роли: владелец (Артём) создаёт коды; администратор или пользователь (монтажник, сервисник) входит кодом и один раз выбирает себя из списка 1С.
   Сменить выбор может только владелец (сброс). Коды не пересылаются: владелец говорит их лично ---- */
(function(){
const M=window.__PM;if(!M)return;const $=id=>document.getElementById(id),GAS=M.GAS,PK=M.PK,SALT=M.SALT,sha=M.sha;if(!GAS)return;
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const post=b=>fetch(GAS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({kind:'adm'},b))}).then(r=>r.json()).catch(()=>({ok:false,message:'Нет связи. Проверьте интернет.'}));
const RN={o:'владелец',a:'оператор',u:'выездной сотрудник',m:'менеджер',c:'для Клода'};
document.head.insertAdjacentHTML('beforeend','<style>#kdlg{border:0;padding:0;width:min(560px,100vw);max-height:92vh;border-radius:12px}#kdlg::backdrop{background:rgba(0,0,0,.45)}#kdlg .tt{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:#fff4ea;border-bottom:2px solid #e8772e;font-weight:700;position:sticky;top:0;z-index:1}#kdlg .tb{padding:12px 14px}#kdlg h3{font-size:15px;margin:14px 0 8px}.kr{border:1px solid #ddd;border-radius:10px;padding:10px 12px;margin:0 0 8px}.kr b{font-size:15px}.kr .ks{font-size:12px;color:#999}.kr .ks.y{color:#2a7a2a}.kf{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}.kf input,.kf select{flex:1;min-width:0;font-size:16px;padding:7px 8px;border:1px solid #ccc;border-radius:8px}.kf button,.kbig{padding:9px 12px;border:0;border-radius:8px;background:#e8772e;color:#fff;font-weight:700;font-size:15px}.kf button.g{background:#eee;color:#555;font-weight:400}.kbig{width:100%;margin-top:8px}.kbig:disabled,.kf button:disabled{opacity:.5}.kcode{margin:6px 0 0;padding:8px 10px;background:#fff4ea;border-radius:8px;font-size:14px}.kcode b{font-size:22px;color:#c25a12}.kmsg{font-size:13px;margin:6px 0 0;color:#c0392b}.kmsg.ok{color:#2a7a2a}.knote{font-size:12px;color:#777;margin:0 0 8px}#pown{display:block;margin:12px auto 0;background:none;border:0;color:#777;font-size:14px;text-decoration:underline}#pownm{font-size:14px;text-align:center;margin:6px 0 0}#kemps label{display:block;padding:8px 6px;border-bottom:1px solid #eee;font-size:15px}body.pm-lock>dialog#kdlg[open]{display:block!important}#kemps input{margin-right:8px}.kreg{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.kreg .kl{flex:1;min-width:160px}.kreg .kc{font-size:20px;font-weight:700;color:#c25a12}.kreg .kbtn{display:flex;gap:6px}.kreg .kbtn button{padding:8px 10px;border:0;border-radius:8px;background:#e8772e;color:#fff;font-weight:700;font-size:14px}.kreg .kbtn button.g{background:#eee;color:#555;font-weight:400}.kreg .kmsg{flex-basis:100%;margin:0}</style>');
document.body.insertAdjacentHTML('beforeend','<dialog id="kdlg"><div class="tt"><span id="kh">Коды для входа</span><button class="ib" id="kclose" aria-label="Назад"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button></div><div class="tb" id="kbody"></div></dialog>');
const bt=$('pmtask');if(bt)bt.insertAdjacentHTML('beforebegin','<button id="pmcodes" hidden>Коды</button><button id="pmmgr" hidden>Коды для менеджеров</button><button id="pmpush" hidden>Уведомления</button><button id="pmonec" hidden>Логин 1С</button><button id="pmclm" hidden>Экран менеджера</button>');
const save=()=>{try{localStorage.setItem(PK,JSON.stringify(M.PU))}catch(e){}};
function roles(){const P=M.PU,own=!!(P&&P.o&&!P.cl);document.body.classList.toggle('pm-own',!!(P&&P.o))/* v2292: у владельца (и «Для Клода») нижних кнопок на «Оборудование в наличии» нет: «Выйти» наверху, «Коды» в «Админ» (Артём 10.12 «убирай всё») */;const b=$('pmcodes');if(b)b.hidden=!(own||(P&&P.cl));const b1=$('pmonec');if(b1)b1.hidden=!own;const bm=$('pmmgr');if(bm)bm.hidden=true;const bc=$('pmclm');if(bc){bc.hidden=!(P&&(P.cl||(P.s&&P.b&&P.r==='a')))/* v2188: у владельца «Экрана менеджера» нет — менеджеры в «Экранах сотрудников» (Артём 09.12) */;bc.onclick=()=>{location.href='mgr.html'}}const bp=$('pmpush');if(bp){bp.hidden=true;pushLbl()} /* v2186: кнопки «Уведомления» в меню нет (Артём 09.12 «убирай… всегда будет включено»); плашка разрешения на главной остаётся */if(window.__PMncard)window.__PMncard();const nm=$('pmname');if(nm&&P&&P.s)nm.textContent=(P.n||'выберите себя')+' · '+window.__PMpos(P).toLowerCase();if(P&&P.s&&!P.b&&!P.vw)bind()}
window.__PMroles=roles;
/* Первый вход сотрудника: выбрать себя и сохранить. Потом кнопка неактивна, сменить может только владелец */
async function bind(){const P=M.PU;$('kh').textContent='Кто ты?';$('kbody').innerHTML='<p class="knote">Загружаю список сотрудников…</p>';if(!$('kdlg').open)$('kdlg').showModal();
  const W=await fetch(GAS+'?p=cab&a=who&k='+encodeURIComponent(P.c)).then(r=>r.json()).catch(()=>({ok:false,message:'Нет связи. Проверьте интернет.'}));
  if(!W.ok){$('kbody').innerHTML='<p class="kmsg">'+esc(W.message)+'</p>';return}
  if(W.b){Object.assign(P,{n:W.who,e:W.e,b:1,r:W.r,g:W.g||''});save();roles();$('kdlg').close();return}
  $('kdlg').classList.add('kwho');$('kbody').innerHTML='<div class="kwhd"><a href="/" class="kwhome" aria-label="На сайт"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg></a><span><b>FRANMER</b><small>'+esc(window.__PMpos(Object.assign({},P,{r:W.r,g:W.g||''})))+'</small></span></div><h2 class="kwt">Кто ты?</h2><p class="knote">Выбери себя из списка.</p><div id="kemps">'+W.emps.map((n,i)=>'<label><input type="radio" name="kme" value="'+i+'"><span class="kwn">'+esc(n)+((W.roles&&W.roles[i])?'<small class="kwr">'+esc(W.roles[i])+'</small>':'')+'</span></label>').join('')+'<label><input type="radio" name="kme" value="-1">Меня нет в списке</label></div><div class="kf" id="knmw" hidden><input id="knm" maxlength="60" placeholder="Фамилия и имя"></div><button class="kbig" id="kbsave" hidden disabled>Сохранить</button><p class="kmsg" id="kbm"></p>';
  $('kemps').onchange=()=>{const v=$('kemps').querySelector('input:checked');const o=!!(v&&v.value==='-1');$('knmw').hidden=!o;$('kbsave').hidden=!o;$('kbsave').disabled=!v;$('kemps').querySelectorAll('label').forEach(l=>l.classList.toggle('on',!!l.querySelector('input:checked')));if(v&&!o)$('kbsave').click()};
  $('kbsave').onclick=async function(){const v=$('kemps').querySelector('input:checked');if(!v)return;const e=+v.value,nm=e<0?$('knm').value.trim():'';if(e<0&&nm.length<2){$('kbm').textContent='Впишите фамилию и имя.';return}
    this.disabled=true;const r=await post({a:'bind',k:P.c,e,nm});
    if(!r.ok){$('kbm').textContent=r.message||'Не получилось.';if(!/уже выбрали/.test(r.message||''))this.disabled=false;return}
    Object.assign(P,{n:r.who,e:r.e,b:1,r:r.r});save();roles();$('kemps').querySelectorAll('input').forEach(x=>x.disabled=true);$('knm').disabled=true;
    $('kbm').className='kmsg ok';$('kbm').textContent='Сохранено: '+r.who+'.';setTimeout(()=>{$('kdlg').close();location.reload()},800)}}
/* Первый вход владельца: разовая ссылка во «Входящие» Артёма */
const pb=document.querySelector('#plog .pbox');if(pb){(pb.querySelector('.pfoot')||pb.lastChild).insertAdjacentHTML(pb.querySelector('.pfoot')?'beforebegin':'afterend','<button type="button" id="pown">Я владелец, войти первый раз</button><p id="pownm"></p>');
  $('pown').onclick=async function(){this.disabled=true;const r=await fetch(GAS+'?p=adm&a=link').then(x=>x.json()).catch(()=>({ok:false,message:'Нет связи. Проверьте интернет.'}));const m=$('pownm');
    m.textContent=r.ok?'Ссылка ушла владельцу во «Входящие» Gmail. Откройте письмо «Вход владельца в кабинет монтажника».':(r.message||'Не получилось.');if(!r.ok)this.disabled=false}}
let om=location.hash.match(/own=([0-9a-f]{32,})/);if(om){try{sessionStorage.setItem('pmown',om[1])}catch(e){}history.replaceState(null,'',location.pathname+location.search)}else{try{const st=sessionStorage.getItem('pmown');if(st&&/^[0-9a-f]{32,}$/.test(st))om=[0,st]}catch(e){}}
if(om){const t=om[1];
  $('kdlg').classList.remove('kwho');$('kh').textContent='Код владельца';
  $('kbody').innerHTML='<p class="knote">Придумайте свой код владельца из 4 цифр. Им вы входите в кабинет и выдаёте коды сотрудникам. Никому его не говорите.</p><div class="kf"><input id="okc" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="4 цифры"><button id="okgo">Сохранить</button></div><p class="kmsg" id="okm"></p>';
  $('kdlg').showModal();
  $('okgo').onclick=async function(){const c=$('okc').value.replace(/\D/g,'');if(!/^\d{4}$/.test(c)){$('okm').textContent='Код — ровно 4 цифры.';return}this.disabled=true;
    const r=await post({a:'own',t,nk:c});if(!r.ok){$('okm').textContent=r.message||'Не получилось.';this.disabled=!!r.expired;if(r.expired)try{sessionStorage.removeItem('pmown')}catch(e){}return}
    try{sessionStorage.removeItem('pmown')}catch(e){}const h=await sha(SALT+c);try{localStorage.setItem(PK,JSON.stringify({h,n:r.who,c,e:-1,s:1,o:1,r:'o',b:1}))}catch(e){}location.reload()}}
else roles();
/* Владелец: создать код, сбросить выбор, отключить */
let L=null,fresh=null,KM='',ST=null;const SO=new Set();
/* v209 (08.12, Артём): папки сотрудников из рабочей 1С. Каждому сотруднику код выдаётся сам; «Обновить код» — новый, старый сразу не работает; «Перенести» — в другую папку */
function stHtml(){if(!ST)return'<p class="knote">Загружаю сотрудников из 1С…</p>';if(!ST.ok)return'<p class="kmsg">'+esc(ST.message||'Не получилось.')+'</p>';
  const cl=!!ST.mask,row=u=>'<div class="str"><div class="strn"><b>'+esc(u.n)+'</b>'+(u.of?'<small>'+esc(u.of)+'</small>':'')+'</div>'+(cl?'':'<div class="strk">'+(u.k?esc(u.k):'твой код владельца')+'</div>')
    +(cl?'':'<div class="strb"><button data-sk="srenew" data-p="'+esc(u.p)+'">Обновить код</button>'+(u.own?'':'<button data-sk="mv" data-p="'+esc(u.p)+'">Перенести</button>')+'</div>'+(u.own?'':'<div class="strmv" hidden>'+ST.folders.filter(f=>f.g!=='o').map(f=>'<button data-sk="smove" data-p="'+esc(u.p)+'" data-g="'+f.g+'">'+esc(f.t)+'</button>').join('')+'</div>'))+'<p class="kmsg"></p></div>';
  return(ST.message?'<p class="kmsg">'+esc(ST.message)+'</p>':'')+'<div class="stf">'+ST.folders.map(f=>'<div class="stg'+(SO.has(f.g)?' on':'')+'"><button class="stgh" data-sg="'+f.g+'"><span>'+esc(f.t)+'</span><i>'+f.list.length+'</i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button><div class="stgl">'+(f.list.length?f.list.map(row).join(''):'<p class="knote">Пока никого.</p>')+'</div></div>').join('')+'</div>'
    +(ST.hid&&ST.hid.length?'<p class="knote stn">Не показаны '+ST.hid.length+' служебных входов и тестов из 1С (не фамилия и имя).</p>':'')+(cl?'<p class="knote stn">Коды видит только владелец.</p>':'')}
function draw(){if(!L&&!(M.PU&&M.PU.cl))return;if(M.PU&&M.PU.cl){$('kbody').innerHTML='<h3>Сотрудники</h3>'+stHtml();return}const row=u=>'<div class="kr kreg"><div class="kl"><b>'+(u.b?esc(u.n):u.r==='m'?'Код выдан':'ещё не выбрал себя')+'</b> — <span class="kc">'+esc(u.k)+'</span><div class="ks'+(u.b?' y':'')+'">'+RN[u.r]+'</div></div>'
    +'<div class="kbtn"><button data-k="reset" data-id="'+esc(u.id)+'">Сбросить</button><button class="g" data-k="del" data-id="'+esc(u.id)+'">Отключить</button></div><p class="kmsg"></p></div>';
  if(KM==='m'){const G=L.codes.filter(u=>u.r==='m');$('kbody').innerHTML='<div class="kf"><button data-k="gen" data-r="m">+ Код менеджеру</button></div><p class="kmsg" id="kgm"></p><h3>Менеджеры</h3>'+(G.length?G.map(row).join(''):'<p class="knote">Пока нет.</p>');return}
  const A=L.codes.filter(u=>u.r==='a'),U=L.codes.filter(u=>u.r==='u'),G=L.codes.filter(u=>u.r==='m'),CL=L.codes.filter(u=>u.r==='c');
  $('kbody').innerHTML='<h3>Сотрудники</h3>'+stHtml()+'<h3 class="sth2">Общие коды</h3><div class="kf"><button data-k="gen" data-r="a">+ Код оператору</button><button data-k="gen" data-r="u">+ Код выездному сотруднику</button><button data-k="gen" data-r="m">+ Код менеджерам</button><button data-k="gen" data-r="c">+ Код для Клода</button></div><p class="kmsg" id="kgm"></p>'
    +'<h3>Операторы</h3>'+(A.length?A.map(row).join(''):'<p class="knote">Пока нет.</p>')+'<h3>Выездные сотрудники</h3>'+(U.length?U.map(row).join(''):'<p class="knote">Пока нет.</p>')+'<h3>Менеджеры</h3>'+(G.length?G.map(row).join(''):'<p class="knote">Пока нет.</p>')+'<h3>Для Клода</h3><p class="knote">Видит все экраны: монтажника, администратора, владельца и менеджера. Коды, логин 1С и уведомления не меняет. Его заказы приходят только тебе.</p>'+(CL.length?CL.map(row).join(''):'<p class="knote">Пока нет.</p>')}
async function open(md){KM=md==='m'?'m':'';$('kdlg').classList.remove('kwho');$('kh').textContent=KM?'Коды для менеджеров':'Коды для входа';$('kbody').innerHTML='<p class="knote">Загружаю…</p>';$('kdlg').showModal();fresh=null;
  ST=null;const sp=KM?null:post({a:'staff',k:M.PU.c}).then(x=>{ST=x;draw()}).catch(()=>{ST={ok:false,message:'Нет связи. Проверьте интернет.'};draw()});
  if(M.PU.cl){draw();return}
  const r=await post({a:'list',k:M.PU.c});if(!r.ok){$('kbody').innerHTML='<p class="kmsg">'+esc(r.message)+'</p>';return}L=r;draw()}

/* пуши в кабинет (v208, 08.12, Артём: «Пуш-уведомления сделай всем пользователям»): владелец, администраторы, выездные.
   О чём: новое задание и сообщение в нём, новое поручение, сообщение в чате клиента; владельцу ещё новый заказ. «Для Клода» — только себе, для проверки.
   Включается кнопкой «Уведомления» или плашкой на главной (на iPhone — только в кабинете, открытом со значка на экране «Домой») */
function pushRole(){const P=M.PU;return !!(P&&P.s&&(P.cl||((P.r==='o'||P.r==='a'||P.r==='u')&&P.b)))}
const VAPID='BLf3uIQFs7Y3bLX8CEMoFGpKvu7XdVob79o1WzJP1k9u6y8dBEfn8dQZZ4HhxmACLB6vPnBMm1v3ncjspNGCvGA';
function pushOn(){try{return localStorage.getItem('franmer-push')==='1'&&window.Notification&&Notification.permission==='granted'}catch(e){return false}}
function pushLbl(){const b=$('pmpush');if(b)b.textContent=pushOn()?'Уведомления включены':'Уведомления'}
function pushMsg(t){const n=$('pmnm');if(n)n.textContent=t;const b=$('pmpush');if(!b)return;let m=$('pmpushm');if(!m){b.insertAdjacentHTML('afterend','<span id="pmpushm" class="pmpm"></span>');m=$('pmpushm')}m.textContent=t;clearTimeout(pushMsg.t);pushMsg.t=setTimeout(()=>{m.textContent='';if(n)n.textContent=''},9000)}
function k8(b64){const s=atob(b64.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-b64.length%4)%4));return Uint8Array.from(s,c=>c.charCodeAt(0))}
async function pushEnable(){
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  const app=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  if(!('serviceWorker' in navigator)||!window.PushManager||!window.Notification){pushMsg(ios&&!app?'Открой кабинет значком FRANMER на экране «Домой» и нажми ещё раз.':'Этот браузер не умеет уведомления.');return}
  let perm;try{perm=await Notification.requestPermission()}catch(e){perm='default'}
  if(perm!=='granted'){pushMsg('Уведомления запрещены. Разреши их в настройках телефона для FRANMER.');return}
  try{
    const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k8(VAPID)});
    const sec=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
    const c=await caches.open('franmer-push');await c.put('ps',new Response(sec));
    const r=await post({a:'push',k:M.PU.c,sub:sub.toJSON(),sec});
    if(!r.ok){pushMsg(r.message||'Не получилось.');return}
    try{localStorage.setItem('franmer-push','1')}catch(e){}pushLbl();ncard();pushMsg(M.PU.cl?'Готово: проверочные уведомления придут только на этот телефон.':'Готово: телефон сообщит о новых заданиях и сообщениях'+(M.PU.o?' и о каждом новом заказе':'')+'.');
  }catch(e){pushMsg('Не получилось включить уведомления.')}
}
if($('pmpush'))$('pmpush').onclick=pushEnable;
/* плашка «Включите уведомления» на главной: только если телефон умеет и уведомления ещё не включены */
function ncard(){
  const ua=navigator.userAgent||'',ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  const app=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  const can='serviceWorker' in navigator&&!!window.PushManager&&!!window.Notification&&!(ios&&!app);
  let x=false;try{x=sessionStorage.getItem('franmer-pnot-x')==='1'}catch(e){}
  let c=$('pmnot');const want=pushRole()&&can&&!pushOn()&&!x;
  if(!want){if(c)c.classList.remove('on');return}
  if(!c){const ins=$('pminst')||document.querySelector('.mast');ins.insertAdjacentHTML('afterend','<div class="pminst" id="pmnot"><div class="wrap"><div class="pmicard"><div class="pmih"><b>Включите уведомления</b><button class="pmix" id="pmnx" aria-label="Закрыть">×</button></div><p class="pminote">Телефон сообщит о новых заданиях и сообщениях, даже когда кабинет закрыт.</p><button id="pmngo" type="button">Включить уведомления</button><p class="pmpm" id="pmnm"></p></div></div></div>');
    c=$('pmnot');$('pmngo').onclick=pushEnable;$('pmnx').onclick=()=>{c.classList.remove('on');try{sessionStorage.setItem('franmer-pnot-x','1')}catch(e){}};
    document.head.insertAdjacentHTML('beforeend','<style>html body.pm-cab:not(.pm-lock) #pmngo{width:100%;height:48px;margin:0;border:0;border-radius:12px;background:#f5873e;color:#fff;font:600 16px/1 "Exo 2",Arial,sans-serif;cursor:pointer}html body.pm-cab:not(.pm-lock) #pmnot .pmicard{gap:12px}html body.pm-cab.pm-lock #pmnot{display:none!important}</style>')}
  c.classList.add('on');
}
window.__PMncard=ncard;ncard();
/* Логин рабочей 1С: вводит только владелец, хранится на сервере Apps Script, обратно не показывается */
if($('pmonec'))$('pmonec').onclick=async()=>{const P=M.PU;if(!P||!P.o)return;$('kh').textContent='Логин 1С';$('kbody').innerHTML='<p class="knote">Проверяю связь с рабочей 1С…</p>';$('kdlg').classList.remove('kwho');if(!$('kdlg').open)$('kdlg').showModal();
  const st=await fetch(GAS+'?p=cab&a=onec&k='+encodeURIComponent(P.c)).then(r=>r.json()).catch(()=>({ok:false,message:'Нет связи. Проверьте интернет.'}));
  const line=!st.ok?'<p class="kmsg">'+esc(st.message||'Не получилось.')+'</p>':st.set?(st.live?'<p class="kmsg ok">Рабочая 1С подключена'+(st.at?' ('+esc(st.at)+')':'')+'. Виджет менеджеров и отгрузочные документы берут данные из неё.</p>':'<p class="kmsg">Логин сохранён, но 1С сейчас не отвечает: '+esc(st.message||'')+'</p>'):'<p class="knote">Рабочая 1С ещё не подключена. Впиши логин и пароль рабочей 1С. Я их не вижу: они хранятся только на сервере и обратно не показываются.</p>';
  $('kbody').innerHTML=line+'<div class="kf"><input id="k1l" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Логин 1С"></div><div class="kf"><input id="k1p" type="password" autocomplete="current-password" placeholder="Пароль 1С"></div><button class="kbig" id="k1s">'+(st.set?'Заменить логин':'Сохранить')+'</button><p class="kmsg" id="k1m"></p>';
  $('k1s').onclick=async function(){const l=$('k1l').value.trim(),pw=$('k1p').value;if(!l||!pw){$('k1m').textContent='Впиши логин и пароль.';return}
    this.disabled=true;$('k1m').className='kmsg';$('k1m').textContent='Проверяю в 1С…';const r=await post({a:'onec',k:P.c,l,pw});$('k1p').value='';
    if(!r.ok){$('k1m').textContent=r.message||'Не получилось.';this.disabled=false;return}
    $('k1l').value='';$('k1m').className='kmsg ok';$('k1m').textContent='Готово: 1С приняла логин'+(r.last?', последняя спецификация № '+(+r.last):'')+'. Данные теперь идут из рабочей 1С.'}};
/* v2188: раздел «Админ» (Артём 09.12, Figma 51–53): «Спросить 1С» сложенной плашкой сверху, «Войти в 1С», «Экраны сотрудников», «Коды».
   Экран сотрудника — только просмотр: его профиль живёт в этой вкладке (view.js), профиль владельца, сессия и коды сотрудника не меняются */
(function(){const P0=M.PU;if(!P0||!P0.o||P0.vw||!$('admbody'))return;
const ONEC='https://frnmr.1c.mws.ru/frnmr_unf/',CH='<svg class="adch" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m1.5 1.5 6 6-6 6"/></svg>';
document.head.insertAdjacentHTML('beforeend','<style id="pm2188">'+
 'html body #pmnav.n4{grid-template-columns:repeat(4,1fr)!important}'+
 '#pmadmai #pmaiw.ok{display:block}#pmadmai #pmaiw .wrap{max-width:none;padding:0 0 12px!important}'+
 'html body #pmhead.pm-ow .phh{flex:0 0 44px!important;width:44px!important;height:44px!important;margin-left:-8px;border-radius:50%!important;background:none!important;box-shadow:none!important;color:#5b6b7c!important}html body #pmhead.pm-ow .phh svg{display:block!important;width:26px!important;height:26px!important;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'+ /* v2194: Артём 09.12 «не рисуй никакой логотип, нарисуй домик… аккуратненький… не яркий… лёгкий» — тонкий серый домик как иконки нижней панели, заголовок как был */
 '#admbody{display:flex;flex-direction:column;gap:10px;padding-bottom:12px}'+
 '#admbody .adr{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;margin:0;padding:12px 16px;border:0;border-radius:16px;background:#fff;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06);color:#0f1e2e;font:600 17px/1.25 "Exo 2",Arial,sans-serif;text-align:left;cursor:pointer}'+
 '#admbody .adr span{flex:1;min-width:0}#admbody .adr small{display:block;margin-top:2px;font:400 12px/1.3 "Exo 2",Arial,sans-serif;color:#5b6b7c}#admbody .adch{flex:none;color:#b3bcc6}'+
 '#admbody .adt{margin:6px 2px 0;font:400 13px/1.3 "Exo 2",Arial,sans-serif;color:#5b6b7c}#admbody .adg{margin:10px 2px 2px;font:600 13px/1.3 "Exo 2",Arial,sans-serif;color:#5b6b7c}'+
 '#admbody .adp{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;margin:0;padding:10px 16px;border:0;border-radius:14px;background:#fff;box-shadow:0 0 3px rgba(0,0,0,.03),0 2px 10px rgba(15,31,46,.06);color:#0f1e2e;font:400 16px/1.25 "Exo 2",Arial,sans-serif;text-align:left;cursor:pointer}'+
 '#admbody .adp span{flex:1;min-width:0}#admbody .adp small{display:block;font-size:12px;color:#5b6b7c}#admbody .adp:disabled{opacity:.6;cursor:default}#admbody .adm{margin:0 2px;font:400 13px/1.3 "Exo 2",Arial,sans-serif;color:#b42318}#admbody .adm:empty{display:none}'+
 '</style>');
let MD='',SL=null;
window.__PMadmSub=()=>MD==='st'?'Экраны сотрудников':'Раздел владельца';
function home(){MD='';$('admbody').innerHTML='<button class="adr" id="adonec" type="button"><span>Войти в 1С<small>Рабочая 1С в новой вкладке</small></span>'+CH+'</button>'
  +'<button class="adr" id="adst" type="button"><span>Экраны сотрудников<small>Посмотреть экран любого сотрудника</small></span>'+CH+'</button>'
  +'<button class="adr" id="adcd" type="button"><span>Коды<small>Коды для входа сотрудников</small></span>'+CH+'</button>';
  $('adonec').onclick=()=>{const a=document.createElement('a');a.href=ONEC;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}; /* пароль сайт не хранит */
  $('adst').onclick=()=>{MD='st';staff();if(window.__PMsync)window.__PMsync()};
  $('adcd').onclick=()=>open();if(window.__PMsync)window.__PMsync()}
function staff(){const b=$('admbody');
  const draw=()=>{if(MD!=='st')return;if(!SL){b.innerHTML='<p class="adt">Загружаю сотрудников из 1С…</p>';return}
    if(!SL.ok){b.innerHTML='<p class="adm">'+esc(SL.message||'Не получилось.')+'</p>';return}
    const F=(SL.folders||[]).filter(f=>f.g!=='o'&&f.list&&f.list.length);
    b.innerHTML=(SL.mask?'<p class="adt">Коды видит только владелец, поэтому под этим входом экран сотрудника не открывается.</p>':'')
      +F.map(f=>'<p class="adg">'+esc(f.t)+'</p>'+f.list.map(u=>'<button class="adp" type="button" data-k="'+esc(u.k||'')+'"'+(u.k?'':' disabled')+'><span>'+esc(u.n)+(u.of?'<small>'+esc(u.of)+'</small>':'')+(!u.k&&!SL.mask?'<small>Кода для входа нет</small>':'')+'</span>'+CH+'</button>').join('')).join('')
      +'<p class="adm" id="adsm"></p>'};
  draw();if(!SL)post({a:'staff',k:M.PU.c}).then(x=>{SL=x;draw()}).catch(()=>{SL={ok:false,message:'Нет связи. Проверьте интернет.'};draw()})}
$('admbody').addEventListener('click',async ev=>{const t=ev.target.closest('.adp[data-k]');if(!t||t.disabled)return;const k=t.dataset.k,m=$('adsm');if(!k)return;
  t.disabled=true;if(m)m.textContent='';
  const W=await fetch(GAS+'?p=cab&a=who&k='+encodeURIComponent(k)).then(r=>r.json()).catch(()=>null);
  if(!W||!W.ok){t.disabled=false;if(m)m.textContent=(W&&W.message)||'Нет связи. Проверьте интернет.';return}
  let h='';try{h=await sha(SALT+k)}catch(e){}
  const V={h,n:W.who||'',c:k,e:W.e,s:1,o:W.o?1:0,r:W.r||'u',g:W.g||'',b:W.b?1:0,cl:0};
  try{sessionStorage.setItem('franmer-pseen',JSON.stringify(V));['franmer-pview','franmer-pscr','franmer-padm'].forEach(x=>sessionStorage.removeItem(x))}catch(e){}
  location.replace((V.r==='m'?'mgr.html':'./')+'?r='+Date.now())});
window.__PMadm=()=>{if(MD==='st')staff();else home()};
document.addEventListener('click',e=>{if(MD==='st'&&e.target.closest&&e.target.closest('#pmhb')&&document.querySelector('#pv-adm.on')){e.preventDefault();e.stopImmediatePropagation();home()}},true);
let back=null;try{back=sessionStorage.getItem('franmer-padm');sessionStorage.removeItem('franmer-padm')}catch(e){}if(back)MD='st';
if(document.querySelector('#pv-adm.on'))window.__PMadm();
})();
if($('pmcodes'))$('pmcodes').onclick=()=>open();if($('pmmgr'))$('pmmgr').onclick=()=>open('m');$('kclose').onclick=()=>{$('kdlg').close();fresh=null};
$('kbody').addEventListener('click',async ev=>{const g=ev.target.closest('button[data-sg]');if(g){const x=g.dataset.sg;SO.has(x)?SO.delete(x):SO.add(x);g.parentNode.classList.toggle('on',SO.has(x));return}
  const sb=ev.target.closest('button[data-sk]');if(!sb)return;const sk=sb.dataset.sk,row=sb.closest('.str'),msg=row&&row.querySelector('.kmsg');
  if(sk==='mv'){const w=row.querySelector('.strmv');w.hidden=!w.hidden;return}
  if(sk==='srenew'&&!sb.dataset.sure){sb.dataset.sure='1';sb.textContent='Точно обновить? Старый перестанет работать';return}
  sb.disabled=true;const r=await post({a:sk,k:M.PU.c,p:sb.dataset.p,g:sb.dataset.g});
  if(!r.ok){if(msg)msg.textContent=r.message||'Не получилось.';sb.disabled=false;return}
  if(r.own){M.PU.c=r.own;M.PU.h=await sha(SALT+r.own);save();SO.add('o');post({a:'list',k:r.own}).then(x=>{if(x&&x.ok){L=x;draw()}}).catch(()=>{})}   // владелец остаётся в кабинете с новым кодом, код виден в строке
  if(sk==='smove')SO.add(sb.dataset.g);ST=Object.assign(r,{hid:ST&&ST.hid});draw()});
$('kbody').addEventListener('click',async ev=>{const b=ev.target.closest('button[data-k]');if(!b)return;const k=b.dataset.k;
  if((k==='del'||k==='reset')&&!b.dataset.sure){b.dataset.sure='1';b.textContent=k==='del'?'Точно отключить?':'Точно сбросить?';return}
  b.disabled=true;const r=await post({a:k,k:M.PU.c,r:b.dataset.r,id:b.dataset.id});
  if(!r.ok){const m=(b.closest('.kr')||$('kbody')).querySelector('.kmsg');if(m)m.textContent=r.message||'Не получилось.';b.disabled=false;return}
  L=r;draw()});
})();

document.head.insertAdjacentHTML('beforeend','<style id="pmstf">'+[
'#kdlg .stf{display:flex;flex-direction:column;gap:10px;margin:0 0 6px}',
'#kdlg .stg{background:#fff;border-radius:14px;box-shadow:0 0 5px rgba(0,0,0,.05);overflow:hidden}',
'#kdlg .stgh{display:flex!important;align-items:center;gap:10px;width:100%;min-height:52px!important;padding:0 16px!important;margin:0!important;border:0!important;border-radius:0!important;background:#fff!important;color:#222f3c!important;font:600 17px "Exo 2",Arial,sans-serif!important;box-shadow:none!important;cursor:pointer;text-align:left}',
'#kdlg .stgh span{flex:1}#kdlg .stgh i{font-style:normal;font-weight:400;color:#5b6b7c}#kdlg .stgh svg{transition:transform .2s;color:#5b6b7c}#kdlg .stg.on .stgh svg{transform:rotate(180deg)}',
'#kdlg .stgl{display:block;max-height:0;overflow:hidden;transition:max-height .3s ease;padding:0 10px}#kdlg .stg.on .stgl{max-height:9000px;padding:0 10px 10px}',
'#kdlg .str{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center;padding:12px;border-radius:12px;background:#f7f9fb;margin:0 0 8px}',
'#kdlg .strn{min-width:0}#kdlg .strn b{display:block;font:400 16px "Exo 2",Arial,sans-serif;color:#222f3c}#kdlg .strn small{display:block;font:400 13px "Exo 2",Arial,sans-serif;color:#5b6b7c;margin-top:2px}',
'#kdlg .strk{font:700 20px "Exo 2",Arial,sans-serif;color:#222f3c;letter-spacing:2px}',
'#kdlg .strb,#kdlg .strmv{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}',
'#kdlg .strb button,#kdlg .strmv button{flex:1 1 auto;min-height:40px!important;height:auto!important;padding:8px 12px!important;margin:0!important;border:0!important;border-radius:12px!important;background:#eef1f4!important;color:#222f3c!important;font:400 15px "Exo 2",Arial,sans-serif!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;white-space:normal!important}',
'#kdlg .strb button[data-sk=srenew]{background:#f5873e!important;color:#fff!important}',
'#kdlg .strmv[hidden]{display:none}#kdlg .str .kmsg{grid-column:1/-1;margin:0}#kdlg .str .kmsg:empty{display:none}#kdlg .stn{margin:8px 2px!important}#kdlg h3.sth2{margin-top:22px!important}'
].join('')+'</style>');

/* ---- Единый вид кабинета по макету: карточки 16 px, кнопки без обводок одной высоты (основная оранжевая, второстепенная светло-серая, тёмная «Перенести») ---- */
document.head.insertAdjacentHTML('beforeend','<style id="pmui">'+[
':root{--bh:48px;--br:12px;--b2:#e4e9f0;--bg2:#eef2f6;--sh:0 2px 10px rgba(12,33,57,.07)}',
'body.pm-cab.pm-v:not(.pm-lock){background:var(--bg2)}',
'.pm-cab #pmview button,.pm-cab #obody button,.pm-cab .pmbar button,#kdlg button,.pbox button{font-family:"Exo 2",Arial,sans-serif}',
/* основная */
'.pm-cab .pvtop .go,.pm-cab #omake,.pm-cab .oact .go,.pm-cab #pmigo,.pbox .go,.pm-cab #tcgo,.pm-cab .bpw,.pm-cab .r2 .bp,#kdlg .kbig,#kdlg .kf button:not(.g),#kdlg .kreg .kbtn button:not(.g){display:flex;align-items:center;justify-content:center;min-height:var(--bh);margin:0;padding:0 16px;border:0!important;border-radius:var(--br);background:var(--or,#f5873e);color:#fff;font-weight:700;font-size:16px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;box-shadow:none}',
/* второстепенная */
'.pm-cab .oact button:not(.go),.pm-cab .omail button,.pm-cab .pmbtns button:not(.go),.pm-cab .b2,#kdlg .kf button.g,#kdlg .kreg .kbtn button.g{display:flex;align-items:center;justify-content:center;min-height:var(--bh);margin:0;padding:0 16px;border:0!important;border-radius:var(--br);background:var(--b2);color:var(--navy,#222f3c);font-weight:700;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}',
'.pm-cab .r2 .bd{display:flex;align-items:center;justify-content:center;min-height:var(--bh);border:0;border-radius:var(--br);background:var(--navy,#222f3c);color:#fff;font-weight:700;font-size:16px}',
'.pm-cab .pmbtns .go{min-height:40px;border:0;border-radius:10px;font-size:15px}.pm-cab .pmbtns button{min-height:40px!important;border-radius:10px!important;font-size:15px!important;padding:0 12px!important}',
'.pm-cab .wide,.pm-cab .bpw{width:100%}.pm-cab .bpw{margin:0 0 12px}.pm-cab .b2.wide{margin-top:10px}',
'.pm-cab #pmview button:disabled,.pm-cab #obody button:disabled{opacity:.45;cursor:default}',
/* ряды: одинаковая ширина */
'.pm-cab .oact,.pm-cab .r2{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:10px;margin:12px 0 0}',
'.pm-cab .pmbtns{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}',
/* шапка раздела */
'.pm-cab .pvtop{flex-wrap:wrap;gap:12px;margin:0 0 12px}.pm-cab .pvtop h2{font-size:22px;font-weight:800}.pm-cab #pvnew{flex:1 0 100%}',
/* фильтры и сегменты */
'.pm-cab .pvchips{flex-wrap:wrap;overflow:visible;gap:8px}.pm-cab .pvchips button{min-height:36px;padding:0 14px;border:0;border-radius:18px;background:var(--b2);font-weight:700}.pm-cab .pvchips button.on{background:var(--navy,#222f3c);color:#fff}',
'.pm-cab .seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;background:var(--b2);border-radius:14px;margin:0 0 12px}.pm-cab .seg button{min-height:42px;border:0;border-radius:10px;background:none;color:#6b7785;font-weight:700;font-size:15px}.pm-cab .seg button.on{background:#fff;color:var(--navy,#222f3c);box-shadow:var(--sh)}',
/* карточки */
'.pm-cab .tk,.pm-cab .oc,.pm-cab .prc,.pm-cab .prf,.pm-cab .onew{background:#fff;border:0;border-radius:16px;box-shadow:var(--sh);margin:0 0 12px;padding:0;overflow:hidden}',
'.pm-cab .oc,.pm-cab .prc,.pm-cab .prf,.pm-cab .onew{padding:16px}.pm-cab .onew h3{margin-top:0}',
'.pm-cab .tk{border:2px solid transparent}.pm-cab .tk.open{border-color:var(--or,#f5873e)}.pm-cab .prc.late{box-shadow:0 0 0 2px #d93a3a inset,var(--sh)}',
'.pm-cab .tk .th{display:grid;grid-template-columns:1fr;gap:4px;padding:14px 16px;text-align:left;width:100%;border:0;background:none;font:inherit;color:inherit;cursor:pointer}',
'.pm-cab .thr{display:flex;align-items:center;gap:8px;min-width:0}.pm-cab .thr .chev{margin-left:auto;flex:0 0 auto;color:#6b7785;transition:transform .2s}.pm-cab .tk.open .chev{transform:rotate(180deg)}',
'.pm-cab .tdt{font-weight:700;font-size:14px;color:var(--navy,#222f3c);white-space:nowrap}.pm-cab .tdt.red{color:#d93a3a}',
'.pm-cab .tcl{display:block;font-size:20px;font-weight:800;color:var(--navy,#222f3c);line-height:1.2}.pm-cab .tmeta{display:block;font-size:14px;color:#6b7785}',
'.pm-cab .pl{display:inline-block;flex:0 0 auto;padding:3px 10px;border-radius:8px;font-size:12px;font-weight:700;background:#fff1e6;color:#c25a12;white-space:nowrap}.pm-cab .pl.now{background:#fff1e6;color:#c25a12}.pm-cab .pl.ok{background:#e4f4e8;color:#2a7a3e}.pm-cab .pl.late,.pm-cab .pl.bad{background:#d93a3a;color:#fff}',
'.pm-cab .tgrp{margin:18px 2px 8px;font-size:15px;font-weight:800;color:var(--navy,#222f3c);text-transform:none;}',
'.pm-cab .tk .tsh{display:none;padding:4px 16px 16px;background:none;border:0}.pm-cab .tk.open .tsh{display:block}',
'.pm-cab .tsh dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:0 0 4px;font-size:15px}.pm-cab .tsh dt{color:#6b7785}.pm-cab .tsh dd{margin:0;font-weight:600;text-align:right}',
'.pm-cab .tchat{display:grid;gap:8px;margin:12px 0 0}.pm-cab .tchat:empty{display:none}.pm-cab .msg{background:var(--bg2);border-radius:12px;padding:8px 12px;font-size:15px;color:var(--navy,#222f3c)}.pm-cab .msg small{display:block;font-size:12px;color:#6b7785;font-weight:600;margin-bottom:2px}',
'.pm-cab .thumbs{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}.pm-cab .thumbs:empty{display:none}.pm-cab .thumbs img{width:56px;height:56px;object-fit:cover;border-radius:10px}',
'.pm-cab .mbar{display:flex;align-items:center;gap:8px;margin:12px 0 0;padding:5px;background:var(--bg2);border-radius:26px}.pm-cab .mbar .mtx{flex:1;min-width:0;border:0;background:none;font:600 16px "Exo 2",Arial,sans-serif;color:var(--navy,#222f3c);padding:8px 4px;outline:none}',
'.pm-cab .ib{flex:0 0 42px;width:42px;height:42px;border:0;border-radius:50%;background:#fff;color:var(--navy,#222f3c);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.pm-cab .ib.go{background:var(--or,#f5873e);color:#fff}',
'.pm-cab .terr{color:#d93a3a;font-weight:600;font-size:14px;margin:8px 0 0}',
/* поручения */
'.pm-cab .prc .thr{margin:0 0 6px}.pm-cab .prt{margin:6px 0;font-size:16px;color:var(--navy,#222f3c);font-weight:600}.pm-cab .prcm{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:#e4f4e8;font-size:15px}.pm-cab .prcm small{display:block;color:#2a7a3e;font-weight:700;font-size:12px}',
'.pm-cab .fl{display:block;margin:0 0 6px;font-weight:700;font-size:15px;color:var(--navy,#222f3c)}.pm-cab .fl input,.pm-cab .fl textarea{display:block;width:100%;box-sizing:border-box;margin:6px 0 12px;min-height:var(--bh);padding:10px 12px;border:0;border-radius:var(--br);background:var(--bg2);font:600 16px "Exo 2",Arial,sans-serif;color:var(--navy,#222f3c)}.pm-cab .fl textarea{min-height:96px;resize:vertical}',
'.pm-cab .rad{display:grid;gap:8px;margin:0 0 12px}.pm-cab .rad button{min-height:var(--bh);border:0;border-radius:var(--br);background:var(--b2);color:var(--navy,#222f3c);font-weight:700;font-size:16px;text-align:left;padding:0 16px}.pm-cab .rad button.on{background:var(--or,#f5873e);color:#fff}',
'.pm-cab .prf .bpw{margin:4px 0 0}',
/* заказы */
'.pm-cab .ocl input,.pm-cab #ospec{border:0!important;border-radius:var(--br);background:var(--bg2);min-height:var(--bh)}.pm-cab .oc .oh{align-items:baseline}.pm-cab .csug button{border:0!important;border-radius:10px;margin:0 0 4px;background:var(--bg2);min-height:44px}',
'.pm-cab .ofoc .b2.wide{margin-top:0}',
/* нижняя панель: плавающая, активная оранжевая */
'.pm-cab #pmnav{left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));padding:6px;border:0;border-radius:20px;box-shadow:0 6px 24px rgba(12,33,57,.16)}',
'.pm-cab #pmnav button{min-height:54px;border-radius:14px;font-weight:700}',
'.pm-cab.pm-v .cartbar,.pm-cab.pm-v #bar{display:none!important}.pm-cab input:focus,.pm-cab textarea:focus,.pm-cab [contenteditable]:focus{outline:0!important;border-color:transparent!important;box-shadow:0 0 0 2px var(--or,#f5873e)!important}.pm-cab .odp{border:0!important;border-radius:10px;background:var(--bg2);color:var(--navy,#222f3c)}.pm-cab .odp:focus{outline:2px solid var(--or,#f5873e);outline-offset:0}.pm-cab #ofall2{width:100%;margin-top:4px}','.pm-cab [hidden]{display:none!important}.pm-cab .pmnote{display:none}.pm-cab .pmbtns{width:100%}','.pm-cab .omail{background:#fff;border:0;border-radius:16px;box-shadow:var(--sh);padding:16px;margin:0 0 12px}.pm-cab .omail .ocl{display:block;font-weight:700}.pm-cab .omail button{width:100%;margin-top:4px}.pm-cab .omail .ohint{margin:0}','.pm-cab .olist{border:0;padding-top:0}','.pm-cab .oinv.omob{border:0;background:none;font-family:"Exo 2",Arial,sans-serif;color:var(--navy,#222f3c)}.pm-cab .oinv.omob tbody tr{border:0;border-radius:12px;background:var(--bg2);padding:10px 12px;margin:0 0 8px}.pm-cab .oinv.omob td,.pm-cab .oinv.omob th{border:0}.pm-cab .oinv.omob td.onm{border-bottom:1px solid #dbe2ea}.pm-cab .oinv.omob td[data-l]::before{color:#6b7785}','.pm-cab .oinv.omob tfoot tr{border:0;display:flex;justify-content:space-between;padding:4px 2px}.pm-cab .oinv.omob tfoot td{border:0;padding:0;display:block}.pm-cab .oinv.omob tfoot tr.ofin{font-size:17px;padding-top:8px;border-top:1px solid #dbe2ea}','.pm-cab .oc .ost{margin:10px 0 0}','.pm-cab .cartbar{left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));padding:0;background:none;box-shadow:none}.pm-cab .cartbar button{border-radius:14px;color:#fff;max-width:none;box-shadow:0 6px 18px rgba(12,33,57,.18)}','.pm-cab #flags .pill{border:0;border-radius:18px;background:var(--b2);min-height:36px;padding:0 14px;font-weight:700}.pm-cab #flags .pill[aria-pressed=true]{background:var(--navy,#222f3c);color:#fff}.pm-cab .search{border:0;border-radius:var(--br);background:#fff;box-shadow:var(--sh)}.pm-cab #sort{border:0;border-radius:10px;background:var(--b2);font-weight:700}','.pm-cab .card{border:0;border-radius:16px;box-shadow:var(--sh);overflow:hidden}.pm-cab .card .add{min-height:var(--bh);border-radius:var(--br);margin:0;color:#fff;font-size:16px}.pm-cab .qty{border:0;border-radius:var(--br);overflow:hidden;min-height:var(--bh)}','body.pm-cab:not(.pm-lock){padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))}'
].join('')+'</style>');

/* ---- Оболочка по макету Figma: тёмная шапка (домик или «назад» + заголовок), главная «Здравствуй» + «Заказы» + «Каталог» плитками ---- */
(function(){
const M=window.__PM;if(!M)return;const $=id=>document.getElementById(id),B=document.body;
const CHV='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>';
const HSE='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg>';
B.insertAdjacentHTML('afterbegin','<header id="pmhead"><div class="wrap"><button id="pmhb" class="phb" type="button" aria-label="Назад">'+CHV+'</button><a id="pmhh" class="phh" aria-label="Каталог">'+HSE+'</a><div class="pht"><b id="pmht">FRANMER</b><small id="pmhs"></small></div></div></header>');
document.querySelector('.mast').insertAdjacentHTML('afterend','<div id="pmhi"><div class="wrap"><p>Здравствуй, <span id="pmhin"></span></p><button class="b2 wide" id="pmhio" type="button">Заказы</button></div></div>');
const cats=$('cats');if(cats){cats.insertAdjacentHTML('afterbegin','<h2 class="pmcath">Оборудование в наличии</h2>')/* v2180: Артём 09.12 «напишем… оборудование в наличии» */;if($('pmbar'))cats.after($('pmbar'))}
function sync(){
  const v=B.classList.contains('pm-v'),cat=B.classList.contains('pm-cat')&&!v,home=!v&&!cat;
  if(B.classList.contains('pm-home')!==home)B.classList.toggle('pm-home',home);
  const s=v?document.querySelector('#pmview>section.on'):null,id=s?s.id:'';
  let t='FRANMER',u=window.__PMpos(M.PU);
  if(id==='pv-ord'){t='Заказы';u='Мои заказы';/* v175: поиск клиента по Фигме 4/4а */if(B.classList.contains('pm-srch')){t='Клиенты';u=/^\+7 \(\d/.test((($('pvnq')||{}).value||''))?'Найти по телефону':'Найти клиента'}}else if(id==='pv-task'){t='Выезды';u='Мои выезды'}else if(id==='pv-pr'){t='Задания';u=(window.__PMprG&&window.__PMprG())||'Все'}else if(id==='pv-new'){t='Новый заказ';u='Шаг 1 из 2: выбери клиента'}else if(id==='pv-adm'){t='Админ';u=window.__PMadmSub?window.__PMadmSub():''}else if(cat&&B.classList.contains('pm-vit')){t='Каталог';u=B.classList.contains('pm-vc')?'Выбери раздел':(($('ttl')||{}).textContent||'').trim()}else if(cat){t='Каталог';u=(($('ttl')||{}).textContent||'').trim()}
  const sq=id==='pv-task'?document.querySelector('#tlist [data-ht]'):null;if(sq){t=sq.dataset.ht;u=sq.dataset.hs||''}
  /* v168: крошки каталога заказа по Фигме 10–12 */if(cat&&B.classList.contains('pm-vit')&&!B.classList.contains('pm-vc')){const vis=q=>[...document.querySelectorAll(q)].some(e=>e.offsetParent!==null);if(vis('.vap .vci'))u='Калькулятор аналога';else if(vis('.vap'))u='Аналоги открыты';/* v194: строка «Есть аналоги» под товаром в списке — не повод менять крошку: остаётся раздел */}
  /* v2194: шапка владельца — лёгкий серый домик, заголовок FRANMER тонким шрифтом, как было до v2191 (Артём 09.12 «нарисуй домик», «верни назад шрифт… тонкий, высокий») */const OW=t==='FRANMER'&&!!(M.PU&&M.PU.o&&!M.PU.vw);$('pmhead').classList.toggle('pm-ow',OW);if($('pmht').textContent!==t)$('pmht').textContent=t;if($('pmhs').textContent!==u)$('pmhs').textContent=u;
  const n=(M.PU&&M.PU.n)||'';if($('pmhin').textContent!==n)$('pmhin').textContent=n}
window.__PMsync=()=>sync();if(M.PU&&M.PU.c&&M.PU.s&&M.PU.g===undefined&&M.GAS)fetch(M.GAS+'?p=cab&a=who&k='+encodeURIComponent(M.PU.c)).then(r=>r.json()).then(W=>{if(W&&W.ok){M.PU.g=W.g||'';try{localStorage.setItem(M.PK,JSON.stringify(M.PU))}catch(e){}sync();if(window.__PMroles)window.__PMroles()}}).catch(()=>{});$('pmhb').onclick=()=>{if(window.__PMprBack&&window.__PMprBack())return;if(window.__PMspBack&&window.__PMspBack())return;if(window.__PMordBack&&window.__PMordBack())return;if(B.classList.contains('pm-vit')&&!B.classList.contains('pm-vc')){B.classList.add('pm-vc');sync();window.scrollTo(0,0);return}if(B.classList.contains('pm-vit')&&window.__PMgo){window.__PMgo('new');return}if(document.querySelector('#pv-new.on')&&window.__PMgo){window.__PMgo('ord');return}if(B.classList.contains('pm-v')&&window.__PMgo)window.__PMgo(null);B.classList.remove('pm-cat');sync();window.scrollTo(0,0)};
$('pmhio').onclick=()=>{B.classList.remove('pm-cat');window.__PMgo&&window.__PMgo('ord')};
if($('tiles'))$('tiles').addEventListener('click',e=>{if(!e.target.closest('a.tile'))return;e.preventDefault()/* v2201: без прыжка по #catalog — раздел открывается сверху, с шапкой */;setTimeout(()=>{B.classList.add('pm-cat');sync();window.scrollTo(0,0)},0)});
if($('q'))$('q').addEventListener('input',()=>{if(!B.classList.contains('pm-v')&&!B.classList.contains('pm-cat')){B.classList.add('pm-cat');sync()}});
new MutationObserver(sync).observe(B,{attributes:true,attributeFilter:['class']});
document.addEventListener('click',()=>{if(B.classList.contains('pm-vit'))setTimeout(sync,0)});document.addEventListener('input',()=>{if(B.classList.contains('pm-vit'))setTimeout(sync,0)});
if($('pmview'))new MutationObserver(sync).observe($('pmview'),{attributes:true,subtree:true,attributeFilter:['class']});
if($('ttl'))new MutationObserver(sync).observe($('ttl'),{childList:true,characterData:true,subtree:true});
sync();
setTimeout(()=>{if(M.PU&&M.PU.c&&$('tbody')&&!$('tlist')&&window.__PMtasks)window.__PMtasks()},1500);
/* v154: место на сервере для фото. Всем, кто вошёл по коду (Артём 07.12: «на сайте всем»): при меньше 6 ГБ свободно красная плашка на главной (при 5 ГБ сервер перестаёт принимать фото). Без Google: число из /health сервера. */
if(M.PU&&M.PU.c){const ac=new AbortController();setTimeout(()=>ac.abort(),9000);window.__FRF('/health',{cache:'no-store',signal:ac.signal}).then(r=>r.json()).then(h=>{const g=h&&typeof h.free_gb==='number'?h.free_gb:null;if(g===null||g>=6||$('pmdisk'))return;
  $('pmhio').insertAdjacentHTML('beforebegin','<div id="pmdisk" role="alert">На сервере осталось '+String(g).replace('.',',')+' ГБ. При 5 ГБ фото из кабинета перестанут приниматься. Нужно докупить место на nic.ru или удалить старые фото.</div>');
  document.head.insertAdjacentHTML('beforeend','<style>#pmdisk{margin:0 0 12px;padding:12px 16px;border:0;border-radius:14px;background:#d63b3b;box-shadow:0 0 5px rgba(0,0,0,.05);font:600 15px/1.35 "Exo 2",Arial,sans-serif;color:#fff}</style>')}).catch(()=>{})}
const A='.pm-cab:not(.pm-lock)';
document.head.insertAdjacentHTML('beforeend','<style id="pmshell">'+[
'#pmhead,#pmhi{display:none}',
A+' #pmhead{display:block;background:#222f3c;color:#fff}',A+' .mast{display:none!important}',
'#pmhead .wrap{display:flex;align-items:center;gap:14px;min-height:76px;padding-block:12px}',
'#pmhead .phb{flex:0 0 44px;width:44px;height:44px;border:0;border-radius:10px;background:#3a4755;color:#fff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}',
'#pmhead .phh{flex:0 0 52px;width:52px;height:52px;border-radius:50%;background:var(--or,#f5873e);color:#fff;display:none;align-items:center;justify-content:center;text-decoration:none}',
'.pm-home #pmhead .phb{display:none}.pm-home #pmhead .phh{display:flex}',
'#pmhead .pht{min-width:0}#pmhead .pht b{display:block;font:800 22px/1.15 "Exo 2",Arial,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pmhead .pht small{display:block;margin-top:2px;font:600 13px/1.2 "Exo 2",Arial,sans-serif;color:#c9d0d8}#pmhead .pht small:empty{display:none}',
'.pm-home #pmhead .pht b{font-size:22px}',
A+'.pm-home #pmhi{display:block;background:#fff4ea;border-bottom:2px solid var(--or,#f5873e)}#pmhi .wrap{padding-block:12px 14px}#pmhio{display:none!important}#pmhi p{margin:0;font:600 16px/1.3 "Exo 2",Arial,sans-serif;color:#222f3c}',
A+' .hero,'+A+' .info,'+A+' .foot,'+A+' .pmwho,'+A+' #cath{display:none!important}',
A+':not(.pm-home) #pmbar{display:none!important}',A+' #pmbar{background:none;border:0;margin:6px 0 24px}',
A+'.pm-home #catalog,'+A+'.pm-home #bar,'+A+'.pm-home.pm-cc .cartbar{display:none!important}' /* v190: на главной плашка набранного заказа видна (раньше пряталась, и казалось, что набор пропал) */,A+'.pm-cat #cats{display:none!important}',
'.pmcath{display:none}'+A+' .pmcath{display:block;margin:0 0 12px;font:800 22px/1.2 "Exo 2",Arial,sans-serif;color:#222f3c}',
A+' #cats{padding-block:18px 6px}',
A+' #tiles{display:grid!important;grid-template-columns:1fr 1fr;gap:10px}',
A+' #tiles .tile{display:flex!important;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:8px;min-height:110px;margin:0;padding:12px;background:#fff;border:1px solid #e3e8ee;border-radius:14px;box-shadow:none;color:#5d6b7a;font:700 14px/1.25 "Exo 2",Arial,sans-serif;text-align:left;text-decoration:none}',
A+' #tiles .tile .cnt{display:none}',
A+' #tiles .ti{display:flex;align-items:center;justify-content:center;width:100%;height:58px;margin:0;background:none;color:#222f3c;font:800 20px "Exo 2",Arial,sans-serif}'+A+' #tiles .ti img{max-width:100%;max-height:58px;object-fit:contain}'+A+' #tiles .tile{position:relative}'+A+' #tiles .bqb{position:absolute;left:8px;top:8px;padding:2px 6px;border-radius:5px;background:#d93a3a;color:#fff;font:800 13px/16px "Exo 2",Arial,sans-serif;font-style:normal}'+A+' #tiles .tile.sale .ti,'+A+' #tiles .tile.spa .ti{color:#d93a3a}',
A+' .pvtop h2{display:none}'+A+' .pvtop{margin:0 0 12px}',
/* нижняя панель: значки как в макете, красные кружки с числом */
'.pm-cab #pmnav button{gap:3px}.pm-cab #pmnav .nic{position:relative;display:inline-flex}.pm-cab #pmnav .nic svg{width:24px;height:24px}',
'.pm-cab #pmnav .pvn{position:absolute;top:-8px;right:-14px;min-width:20px;height:20px;margin:0;padding:0 5px;border-radius:10px;background:#e5322d;color:#fff;font:800 12px/20px "Exo 2",Arial,sans-serif;text-align:center}.pm-cab #pmnav .pvn:empty{display:none}.pm-cab #pmnav button.on .pvn{background:#fff;color:#e5322d}',
'.pm-cab #pmnav button>span:last-child{font-size:14px}',
/* задачи */
A+' .tgrp{margin:18px 2px 8px;font-size:16px}',
A+' .tinf{margin:0 0 4px;padding:10px 12px;border-radius:12px;background:#f3f5f8}'+A+' .tinf p{margin:3px 0;font-size:13px;font-weight:600;color:#222f3c}'+A+' .tinf a{color:inherit}',
A+' .r2{grid-auto-flow:row!important}'+A+' #pmview .r2 button:disabled{opacity:.6}',
/* заказы: короткая карточка, по нажатию подробности */
A+' #obody .oc{padding:0}'+A+' #obody .oc.open{box-shadow:0 0 0 2px var(--or,#f5873e) inset,var(--sh)}',
A+' .ohd{display:block;width:100%;margin:0;padding:14px 16px;border:0;background:none;text-align:left;font:600 14px/1.3 "Exo 2",Arial,sans-serif;color:#222f3c;cursor:pointer}',
A+' .oh1,'+A+' .oh2{display:flex;justify-content:space-between;align-items:center;gap:10px}'+A+' .oh2{margin-top:4px}',
A+' .ocn{font-size:16px;font-weight:700}'+A+' .opl{flex:0 0 auto;padding:3px 10px;border-radius:8px;background:var(--or,#f5873e);color:#fff;font-size:12px;font-weight:700}'+A+' .opl.ok{background:#e4f4e8;color:#2a7a3e}',
A+' .omt{font-size:13px;color:#6b7785}'+A+' .opr{font-size:17px;font-weight:800;white-space:nowrap}',
A+' .oli{margin:10px 0 0;padding:8px 0 0 16px;border-top:1px solid #edf0f4;font-size:13px;color:#4a5562}'+A+' .oli li{margin:2px 0}'+A+' #pmhead.rev .pht{display:flex;flex-direction:column-reverse}'+A+' #pmhead.rev #pmhs{margin:0 0 2px}'+A+' .spc{display:grid;gap:8px;width:100%;text-align:left;background:#fff;border:0;border-radius:16px;padding:19px;margin:0 0 12px;box-shadow:0 2px 10px rgba(34,47,60,.08);font:inherit;color:inherit;cursor:pointer}'+A+' .spn{font-size:20px;font-weight:800;line-height:25px;color:#222f3c}'+A+' .spno{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700;color:#222f3c}'+A+' .mk{display:inline-flex;align-items:center;gap:6px;justify-self:start;background:#fdeee2;color:#e0701f;border-radius:8px;padding:4px 10px;font-size:13px;font-weight:700;white-space:nowrap}'+A+' .pg{display:flex;gap:0;height:64px;margin:-26px 0;align-items:center;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}'+A+' .pg::-webkit-scrollbar{display:none}'+A+' .pg i{flex:1 0 0;min-width:0;height:64px;position:relative;cursor:pointer;-webkit-tap-highlight-color:transparent}'+A+' .pg i::after{content:"";position:absolute;left:3px;right:3px;top:28px;height:8px;border-radius:4px;background:#dbe4ee;transition:top .15s,height .15s}'+A+' .pg.many i{flex:0 0 calc(100% / 3)}'+A+' .pg i:first-child::after{left:0}'+A+' .pg i:last-child::after{right:0}'+A+' .pg i.ok::after{background:#3dab6b}'+A+' .pg i.on::after{top:26px;height:12px;border-radius:6px;background:#faccd9}'+A+' .pg i.ok.on::after{background:#3dab6b}'+A+' .vpop{position:relative;margin:4px 0 0;padding:14px 16px;border-radius:14px;background:#fff1f4;box-shadow:0 1px 6px rgba(34,47,60,.08);cursor:default;display:grid;gap:10px}'+A+' .vpop.ok{background:#ecf9f1}'+A+' .vpop .vsh{padding:0}'+A+' .vpop .vpl .pch{color:#3dab6b;background:#e6f6ec}'+A+' .vpop .vpl .pch svg{width:16px;height:16px}'+A+' .vpop .vpl>:nth-child(3){grid-column:1/-1}'+A+' .vpop .lchat{display:grid;gap:10px;padding-top:4px}'+A+' .vpop .lchat .cbar{position:static;margin:0;padding:0;background:none;box-shadow:none}'+A+' .spc{cursor:default}'+A+' .spc .vpop{gap:12px}'+A+' .spc{cursor:pointer}'+A+' .vcon{display:grid;gap:10px;margin:4px 0 0;padding:14px 16px;border-radius:14px;background:#fff;box-shadow:0 1px 8px rgba(34,47,60,.12);cursor:default}'+A+' .vcon b{font:600 15px "Exo 2",Arial,sans-serif;color:#222f3c}'+A+' .vcon p{margin:0;display:grid;gap:2px;font:400 15px "Exo 2",Arial,sans-serif;color:#222f3c}'+A+' .vcon small{font:400 12px "Exo 2",Arial,sans-serif;color:#5b6b7c}'+A+' .vcon a{color:#222f3c}'+A+' .vtail{position:absolute;top:-8px;left:20px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:8px solid #fff1f4}'+A+' .vpop.ok .vtail{border-bottom-color:#ecf9f1}'+A+' .vpop .vph{display:flex;align-items:center;justify-content:space-between;gap:10px}'+A+' .vpop .vph b{font-size:16px;color:#222f3c}'+A+' .vpop .vbd{flex:none;font-size:13px;font-weight:700;padding:3px 10px;border-radius:10px;background:#faccd9;color:#b0365a}'+A+' .vpop.ok .vbd{background:#ccedd9;color:#2e8b57}'+A+' .vpd{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#222f3c}'+A+' .vpd svg{width:18px;height:18px;color:#6b7785}'+A+' .vpp{display:flex;align-items:flex-start;gap:8px;color:#6b7785}'+A+' .vpp span{display:grid;gap:1px}'+A+' .vpp b{font-size:15px;color:#222f3c}'+A+' .vpp small{font-size:13px;color:#6b7785}'+A+' .spf{display:flex;justify-content:space-between;gap:8px;font-size:13px;color:#6b7785}'+A+' .spt{font-size:22px;font-weight:800;line-height:28px;margin:4px 0 8px;color:#222f3c}'+A+' .sps2{margin:0 0 10px;color:#6b7785;font-size:15px}'+A+' .spcl{display:flex;align-items:center;gap:12px;background:#f3f5f8;border:1px solid #e3e8ee;border-radius:14px;padding:11px 13px;margin:0 0 14px;color:#6b7785}'+A+' .spcl .ico{width:36px;height:36px;border-radius:50%;background:#e3f2ee;color:#1f8a6b;display:grid;place-items:center;flex:none}'+A+' .spcl>span:not(.ico){display:grid;flex:1;min-width:0}'+A+' .spcl small{font-size:12px;color:#6b7785}'+A+' .spcl b{font-size:15px;color:#222f3c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+A+' .spseg{margin:0 0 12px}'+A+' .spv{background:#fff;border-radius:16px;margin:0 0 10px;padding:13px;box-shadow:0 2px 10px rgba(34,47,60,.08)}'+A+' .spvr{display:grid;grid-template-columns:44px 1fr;gap:12px}'+A+' .cb{width:44px;height:44px;border-radius:12px;background:#eef1f5;border:1.5px solid #dfe4ea;box-sizing:border-box;display:grid;place-items:center;color:#fff}'+A+' .cb.on{background:#f58a3c;border-color:#f58a3c}'+A+' .spvh{all:unset;display:block;cursor:pointer;font-size:17px;font-weight:800;line-height:22px;color:#222f3c}'+A+' .spvp{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:6px 0 8px;font-size:14px;color:#4a5562}'+A+' .av{width:26px;height:26px;border-radius:50%;background:#222f3c;color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center;flex:none}'+A+' .spmv{width:100%;min-height:41px;border:0;border-radius:10px;background:#222f3c;color:#fff;font:inherit;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px}'+A+' .spmv:disabled{background:#222f3c;color:#fff;opacity:1!important}'+A+' .spv .tinf{margin:12px 0 0}'+A+' .cday{text-align:center;margin:10px 0}'+A+' .cday span{display:inline-block;background:#e3e8ee;border-radius:10px;padding:3px 10px;font-size:12px;color:#4a5562}'+A+' .cm{display:flex;align-items:flex-end;gap:8px;margin:0 0 10px}'+A+' .cm.me{justify-content:flex-end}'+A+' .cbb{background:#fff;border-radius:14px;padding:8px 12px;max-width:266px;box-shadow:0 1px 4px rgba(34,47,60,.06)}'+A+' .cm.me .cbb{background:#fdeee2}'+A+' .cbb p{margin:2px 0;font-size:15px;line-height:19px;color:#222f3c}'+A+' .cbb small{display:block;font-size:12px;color:#7a8592}'+A+' .cbb .cw{font-weight:700;color:#4a5562}'+A+' .spbar{border:0;background:none;margin:12px 0 0}'+A+' .tchh{font-size:15px;font-weight:700;color:#222f3c;margin:4px 0 0}'+A+' .tche{margin:0;font-size:13px;color:#7a8592}'+A+' .prc .pl.ok{background:#2a8a4a;color:#fff}'+A+' .oli:empty,'+A+' .oc:not(.open) .oli{display:none}',
A+' .oc .odt{display:none;padding:0 16px 16px}'+A+' .oc.open .odt{display:block}'+A+' .oc.open .oli{display:none}',
A+' .pvchips .cn{margin-left:6px;opacity:.75}'
].join('')+'</style>');
})();
/* ---- Новый заказ по макету Figma 33-5: шаг 1 — выбор клиента (1С и задания); 41-2 — витрина с блоком «Заказ на» ---- */
(function(){
const M=window.__PM;if(!M)return;const $=id=>document.getElementById(id),B=document.body,V=()=>window.__PMvc;
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ini=n=>{const w=String(n||'').replace(/[«»"'.,()]/g,' ').split(/\s+/).filter(s=>s&&!/^(ООО|ИП|АО|ЗАО|ПАО|ОАО)$/i.test(s));return(((w[0]||'')[0]||'')+((w[1]||'')[0]||'')).toUpperCase()};
const short=n=>{const w=String(n||'').trim().split(/\s+/);return w.length>=3&&/^[А-ЯЁ]/.test(w[1])&&/^[А-ЯЁ]/.test(w[2])&&!/[«"]/.test(n)?w[0]+' '+w[1][0]+'. '+w[2][0]+'.':String(n||'')};
const iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
const when=d=>{const k=String(d).slice(0,10),m=String(d).match(/T(\d\d):(\d\d)/),tm=m?(+m[1])+':'+m[2]:'',now=new Date(),td=iso(now),t1=iso(new Date(now.getTime()+864e5));
  const day=k===td?'Сегодня':k===t1?'Завтра':new Date(k+'T12:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short'}).replace(/\./g,'');return day+(tm?', '+tm:'')};
let SEL=null,Q='',RES=null,tmr=0,late=false;
const SRCH='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
function up(){const tl=window.__PMtl;if(!tl)return null;const td=iso(new Date()),seen=new Set();
  return tl.filter(t=>t.st==='Запланировано'&&String(t.d).slice(0,10)>=td&&t.cl).sort((a,b)=>a.d<b.d?-1:1).filter(t=>{if(seen.has(t.cl))return false;seen.add(t.cl);return true}).slice(0,8)}
const row=(n,s,sub)=>{const on=SEL&&SEL.n===n;return '<button type="button" class="ncl'+(on?' on':'')+'" data-nn="'+esc(n)+'" data-ns="'+esc(s||'')+'"><span class="nav">'+esc(ini(n))+'</span><span class="ntx"><b>'+esc(short(n))+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>'+(on?'<span class="nbd">Выбран</span>':'')+'</button>'};
function list(){const L=$('nlist');if(!L)return;let h='';
  if(Q.length>=2){const q=Q.toLowerCase(),U=up()||[],T=U.filter(t=>String(t.cl).toLowerCase().indexOf(q)>=0),names=new Set(T.map(t=>t.cl));
    h+=T.map(t=>row(t.cl,t.sp,when(t.d))).join('');
    if(RES==null)h+='<p class="tnote">Ищу в 1С…</p>';else{const R=RES.filter(c=>!names.has(c[0]));h+=R.map(c=>row(c[0],c[1],c[1]?'Спецификация № '+c[1]:'')).join('');if(!T.length&&!R.length)h+='<p class="tnote">Не нашёл в 1С.</p>'}}
  else{const U=up();if(U==null&&!late)h+='<p class="nh">По заданию на ближайшие дни</p><p class="tnote">Загружаю задания…</p>';else if(U&&U.length)h+='<p class="nh">По заданию на ближайшие дни</p>'+U.map(t=>row(t.cl,t.sp,when(t.d))).join('')}
  L.innerHTML=h;const g=$('ngo');if(g)g.disabled=!SEL}
function open(){const N=$('nbody');if(!N)return;SEL=(V()&&V().oc())||null;Q='';RES=null;
  N.innerHTML='<label class="nsr">'+SRCH+'<input id="nq" type="search" placeholder="Поиск по всем клиентам" autocomplete="off" aria-label="Поиск по всем клиентам"></label><div id="nlist"></div><button class="go" id="ngo" type="button">Перейти в витрину</button>';
  list();if(!window.__PMtl&&M.PU&&M.PU.c&&window.__PMtasks)window.__PMtasks();setTimeout(()=>{late=true;list()},15000)}
window.__PMnew=open;
document.addEventListener('pmtasks',()=>{if($('pv-new')&&$('pv-new').classList.contains('on'))list()});
document.addEventListener('input',e=>{if(e.target.id!=='nq')return;Q=e.target.value.trim();RES=null;clearTimeout(tmr);list();if(Q.length<2)return;const q=Q;
  tmr=setTimeout(()=>{if(!M.GAS||!M.PU||!M.PU.c){RES=[];list();return}(M.cli?M.cli(q):fetch(M.GAS+'?p=cab&'+new URLSearchParams({k:M.PU.c,a:'clients',q})).then(r=>r.json()).catch(()=>({}))).then(r=>{if(q!==Q)return;RES=(r&&r.list)||[];list()})},350)});
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('#nlist .ncl');if(c){SEL={n:c.dataset.nn,s:c.dataset.ns||''};list();return}
  if(e.target.closest&&e.target.closest('#ngo')){if(!SEL)return;V()&&V().set(SEL);window.__PMgo&&window.__PMgo(null);B.classList.add('pm-cat','pm-vit','pm-vc');window.scrollTo(0,0);return}
  if(e.target.closest&&e.target.closest('#vfch')){if(window.__PMvfFocus&&window.__PMvfFocus())return;window.__PMgo&&window.__PMgo('new')}});
const bar=$('cats')||$('bar');if(bar)bar.insertAdjacentHTML('beforebegin','<div id="vfor"><div class="wrap"><div class="vfb"><span><small>Заказ на</small><b id="vforn"></b></span><button type="button" id="vfch">Сменить</button><button type="button" id="vfcl" aria-label="Закрыть, без клиента">×</button></div></div></div>');
if($('tiles'))$('tiles').addEventListener('click',e=>{if(e.target.closest('[data-t]')&&B.classList.contains('pm-vc')){B.classList.remove('pm-vc');window.scrollTo(0,0)}});
let was=B.classList.contains('pm-vit');
new MutationObserver(()=>{if(B.classList.contains('pm-vit')&&B.classList.contains('pm-v'))B.classList.remove('pm-vit');if(!B.classList.contains('pm-vit')&&B.classList.contains('pm-vc'))B.classList.remove('pm-vc');const now=B.classList.contains('pm-vit');if(now===was)return;was=now;const oc=V()&&V().oc();if($('vforn'))$('vforn').textContent=oc?oc.n:'';V()&&V().render()}).observe(B,{attributes:true,attributeFilter:['class']});
if($('pv-new')&&$('pv-new').classList.contains('on'))open();
const A='.pm-cab:not(.pm-lock)',OR='#f5873e',NV='#222f3c';
document.head.insertAdjacentHTML('beforeend','<style id="pmnew">'+[
A+' #pv-new{padding-top:14px}',
A+' .nsr{display:flex;align-items:center;gap:10px;min-height:50px;padding:0 14px;margin:0 0 16px;background:#fff;border:1px solid #e3e8ee;border-radius:12px;color:#4a5562}',
A+' .nsr input{flex:1;min-width:0;border:0!important;background:none;font:600 16px "Exo 2",Arial,sans-serif;color:'+NV+';padding:12px 0;box-shadow:none!important}',
A+' .nh{margin:0 2px 14px;font:700 14px/1.3 "Exo 2",Arial,sans-serif;color:#4a5562}',
A+' .ncl{display:grid;grid-template-columns:48px minmax(0,1fr) auto;align-items:center;gap:14px;width:100%;margin:0 0 12px;padding:16px;background:#fff;border:2px solid transparent;border-radius:16px;box-shadow:0 2px 10px rgba(34,47,60,.08);text-align:left;font:inherit;color:'+NV+';cursor:pointer}',
A+' .ncl.on{border-color:'+OR+';background:#fff4ea}',
A+' .ncl .nav{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#fdeee2;color:'+OR+';font:800 15px "Exo 2",Arial,sans-serif}',A+' .ncl.on .nav{background:'+OR+';color:#fff}',
A+' .ncl .ntx{min-width:0}'+A+' .ncl .ntx b{display:block;font:700 16px/1.25 "Exo 2",Arial,sans-serif}'+A+' .ncl .ntx small{display:block;margin-top:3px;font:600 13px/1.25 "Exo 2",Arial,sans-serif;color:#6b7785}',
A+' .ncl .nbd{padding:4px 10px;border-radius:8px;background:'+OR+';color:#fff;font:700 12px "Exo 2",Arial,sans-serif;white-space:nowrap}',
A+' #ngo{display:block;width:100%;min-height:56px;margin:8px 0 0;border:0;border-radius:14px;background:'+OR+';color:#fff;font:800 18px "Exo 2",Arial,sans-serif;cursor:pointer}'+A+' #ngo:disabled{opacity:.45;cursor:default}',
A+'.pm-vit.pm-vc #cats{display:block!important}'+A+'.pm-vit.pm-vc #catalog,'+A+'.pm-vit.pm-vc #bar{display:none!important}'+A+'.pm-vit #cats .pmcath{margin-top:4px}',
'#vfor{display:none}'+A+'.pm-vit #vfor{display:block}'+A+' #vfor .wrap{padding-top:14px}',
A+' .vfb{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;background:#fff4ea;border:2px solid '+OR+';border-radius:14px}',
A+' .vfb small{display:block;font:600 13px "Exo 2",Arial,sans-serif;color:#6b7785}'+A+' .vfb b{display:block;font:700 17px/1.3 "Exo 2",Arial,sans-serif;color:'+NV+'}',
A+' #vfch{flex:0 0 auto;border:0;background:none;padding:8px 0;color:'+OR+';font:800 15px "Exo 2",Arial,sans-serif;cursor:pointer}',
A+'.pm-vit .cartbar{display:none!important}',
A+'.pm-vit #grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))!important;gap:12px!important}',
A+'.pm-vit #grid .card{display:block;padding:12px;background:#fff;border:2px solid '+OR+';border-radius:16px;box-shadow:none}',
A+'.pm-vit #grid .card .open{display:grid;grid-template-columns:96px minmax(0,1fr);gap:14px;align-items:start;width:100%;padding:0;text-align:left}',
A+'.pm-vit #grid .card .ph{width:96px;height:96px;aspect-ratio:auto;padding:4px;border:1px solid #e3e8ee;border-radius:10px;overflow:hidden;background:#fff}'+A+'.pm-vit #grid .card .ph img{width:100%;height:100%;object-fit:contain}',
A+'.pm-vit #grid .card .body{padding:0}'+A+'.pm-vit #grid .card .meta{display:none}'+A+'.pm-vit #grid .card .nm{font:700 15px/1.3 "Exo 2",Arial,sans-serif;color:'+NV+'}',
A+' .vpr{margin:6px 0 0;font:800 20px/1.2 "Exo 2",Arial,sans-serif;color:'+NV+'}',
A+'.pm-vit #grid .card .buy{margin:10px 0 0 110px;padding:0}',
A+' .vq{display:inline-flex!important;align-items:center;justify-content:space-between;width:132px;min-height:40px!important;padding:0 4px;background:#e9edf2!important;border-radius:10px!important}',
A+' .vq button{width:36px;height:36px;border:0;background:none;color:'+OR+';font:800 20px "Exo 2",Arial,sans-serif;cursor:pointer}'+A+' .vq span{font:700 17px "Exo 2",Arial,sans-serif;color:'+NV+'}',
A+' .vds{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px}',
A+' .vds label{display:flex;align-items:center;gap:8px;font:600 13px "Exo 2",Arial,sans-serif;color:#6b7785}',
A+' .vdw{display:inline-flex;align-items:center;gap:2px;padding:2px 8px;border:2px solid '+OR+';border-radius:8px;background:#fff;font:700 15px "Exo 2",Arial,sans-serif;color:'+NV+'}',
A+' .vdp{width:2.4em;border:0!important;padding:4px 0;background:none;text-align:right;font:700 16px "Exo 2",Arial,sans-serif;color:'+NV+';box-shadow:none!important}',
A+' .vdf{font:800 16px "Exo 2",Arial,sans-serif;color:#2a8a4a;white-space:nowrap}',
A+' .vadd{width:100%;min-height:44px;border:0;border-radius:10px!important;background:'+OR+';color:#fff;font:800 16px "Exo 2",Arial,sans-serif}',
'#vcart{display:none}'+A+'.pm-vit #vcart:not([hidden]){display:block;position:fixed;z-index:30;left:max(12px,calc(50% - 320px));right:max(12px,calc(50% - 320px));bottom:calc(84px + env(safe-area-inset-bottom,0px));padding:14px 16px;border-radius:16px;background:'+NV+';color:#fff;box-shadow:0 8px 24px rgba(12,33,57,.25);font-family:"Exo 2",Arial,sans-serif}',
'#vcart .vr{display:flex;justify-content:space-between;gap:12px;margin:0 0 6px;font-size:14px;color:#c9d0d8}#vcart .vr b{color:#fff;font-size:16px;white-space:nowrap}#vcart .vgr{color:#5fd38a!important}#vcart .vms span{font-size:12px}',
'#vcart .vt{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,.12)}#vcart .vt small{display:block;font-size:13px;color:#c9d0d8}#vcart .vt b{display:block;font-size:22px;font-weight:800;white-space:nowrap}',
'#vcart #vgo{min-height:50px;padding:0 24px;border:0;border-radius:12px;background:'+OR+';color:#fff;font:800 18px "Exo 2",Arial,sans-serif;cursor:pointer}',
'body'+A+'.pm-vit.vc-on{padding-bottom:calc(270px + env(safe-area-inset-bottom,0px))!important}'
].join('')+'</style>');
})();
/* ---- Главная по макету Figma 251:2 «Найди клиента» (клиент ищется один раз) и 251:52 «Карточка клиента»; витрина по 7Г ---- */
(function(){
const M=window.__PM;if(!M)return;const $=id=>document.getElementById(id),B=document.body,V=()=>window.__PMvc,G=v=>window.__PMgo&&window.__PMgo(v);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SR='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
const US='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
const hi=$('pmhi');if(!hi)return;
hi.insertAdjacentHTML('afterend','<section id="fk"><div class="wrap"><div id="fks"><h2 class="fkh">Найди клиента</h2><p class="fkp">Фамилия и имя или телефон (10 цифр)</p><label class="fksr">'+SR+'<input id="fkq" type="search" autocomplete="off" aria-label="Найди клиента"></label><div id="fkl"></div></div><div id="fkc"></div></div></section>');
let Q='',RES=null,tmr=0,CL=null,NEW=false,CART=false;
const plate=(n,s,btn)=>(btn?'<button type="button" class="fkcl" data-n="'+esc(n)+'" data-s="'+esc(s)+'">':'<div class="fkcl">')+'<b>'+esc(n)+'</b>'+(s?'<span>Спецификация № '+esc(String(s).padStart(11,'0'))+'</span>':'')+(btn?'</button>':'</div>');
function list(){const L=$('fkl');if(!L)return;if(Q.length<2){L.innerHTML='';return}if(RES==null){L.innerHTML='<p class="fkn">Ищу…</p>';return}
  L.innerHTML='<p class="fkn">Найдено: '+RES.length+'</p>'+RES.map(c=>plate(c[0],c[1]||'',1)).join('')}
function title(){if(!B.classList.contains('pm-cc')||!B.classList.contains('pm-home'))return;const t=$('pmht'),u=$('pmhs');if(B.classList.contains('pm-shp')){/* v159: хлебные крошки по Фигме 353:37/353:43/353:49 — по тому, что открыто на экране */const so=typeof SHO!=='undefined'?SHO:new Set(),sa=typeof SHA!=='undefined'?[...SHA].some(k=>so.has(+String(k).split('|')[0])):false,sub=sa?(document.querySelector('#fkc .shi[aria-expanded="true"] .vcn')?'Аналоги позиции':'Позиция накладной'):so.size?'Позиции накладной':'Накладные';if(t&&t.textContent!=='Отгрузки')t.textContent='Отгрузки';if(u&&u.textContent!==sub)u.textContent=sub;return}if(t&&t.textContent!=='Клиенты')t.textContent='Клиенты';if(u&&u.textContent!=='Карточка клиента')u.textContent='Карточка клиента'}
function card(c){CL=c;/* v200: плашка клиента не нажимается, как в Фигме 5 — экран «Выезды | Спецификация» упразднён (Артём 07.12 «Да, убери», кадры 14–18 в Архиве) */$('fkc').innerHTML=plate(c.n,c.s,0)+'<button type="button" class="fkgo" id="fkord">Новый заказ</button><button type="button" class="fkgo" id="fkshp">Отгрузочные документы</button>';B.classList.remove('pm-shp');B.classList.add('pm-cc');title();window.scrollTo(0,0)}
function home(){G(null);B.classList.remove('pm-cat','pm-vit','pm-vc')}
function vit(c){V()&&V().set(c);B.classList.remove('pm-cc');G(null);B.classList.add('pm-cat','pm-vit','pm-vc');window.scrollTo(0,0)}
/* v190: «Открыть» на плашке «Новый заказ · N шт» — сам набранный заказ с позициями (раньше вёл в пустой список «Мои заказы»).
   Клиент уже выбран → сразу витрина заказа, набранное сверху; не выбран → «Найди клиента», после выбора сразу в заказ */
const vitCart=c=>{CL=c;vit(c);B.classList.remove('pm-vc');window.scrollTo(0,0)};
window.__PMopenCart=()=>{const oc=V()&&V().oc();if(oc){vitCart(oc);return}if(window.__PMvfLoose){fkReset();window.__PMvfLoose();return}CART=true;fkReset();home();G('ord');setTimeout(()=>{const b=$('pvns'),n=$('pvnew');if(b&&b.hidden&&n)n.click();/* v205: в поиске клиента видно, что подбор не пропал */const q=totals().q,h=$('pvnh');if(h)h.remove();if(b&&q)b.insertAdjacentHTML('afterbegin','<p class="fkp" id="pvnh">В подборе '+q+' шт. Выбери клиента — товары перейдут в его заказ.</p>')},0)};
function vfor(){const f=$('vforn');if(!f||!B.classList.contains('pm-vit'))return;const oc=V()&&V().oc(),n=oc?(oc.n||'Клиента нет в 1С'):'',sp=oc&&oc.n&&oc.s?'Спецификация № '+(/^\d+$/.test(oc.s)?String(oc.s).padStart(11,'0'):oc.s):'';if(f.dataset.k===n+'|'+sp)return;f.dataset.k=n+'|'+sp;f.textContent=n;let e=$('vfors');if(!e){e=document.createElement('i');e.id='vfors';f.after(e)}e.textContent=sp;e.hidden=!sp}
document.addEventListener('input',e=>{if(e.target.id!=='fkq')return;let v=e.target.value.trim();if(/^[\d\s()+-]+$/.test(v)&&/\d/.test(v)){let d=v.replace(/\D/g,'');if(/^\+7/.test(v)||/^[78]/.test(d))d=d.slice(1);d=d.slice(0,10);if(!/^delete/.test(e.inputType||'')){const f='+7 ('+d.slice(0,3)+(d.length>3?') '+d.slice(3,6):'')+(d.length>6?'-'+d.slice(6,8):'')+(d.length>8?'-'+d.slice(8,10):'');if(f!==e.target.value)e.target.value=f}v=d}Q=v;RES=null;clearTimeout(tmr);list();if(Q.length<2)return;const q=Q;
  tmr=setTimeout(()=>{if(!M.GAS||!M.PU||!M.PU.c){RES=[];list();return}(M.cli?M.cli(q):fetch(M.GAS+'?p=cab&'+new URLSearchParams({k:M.PU.c,a:'clients',q})).then(r=>r.json()).catch(()=>({}))).then(r=>{if(q!==Q)return;RES=(r&&r.list)||[];list()})},350)});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#fkl .fkcl,#fkord,#fkc .fksp');if(!t)return;
  if(t.classList.contains('fksp')){window.__PMspec&&window.__PMspec(t.dataset.s,t.dataset.n);return}
  if(t.id==='fkord'){if(CL)vit(CL);return}const c={n:t.dataset.n,s:t.dataset.s||''};const hq=(($('fkq')||{}).value||'').trim();NEW=true;Q='';RES=null;const i=$('fkq');if(i)i.value='';list();card(c);window.__PMcardFrom={k:'home',q:hq}/* v2196: «Назад» из карточки — к тому же поиску */}); /* Фигма 4→5: и с главной найденный клиент → карточка клиента */
/* «Новый заказ» в «Заказах»: окошко поиска клиента прямо под кнопкой; подсказки ложатся поверх списка заказов */
(function(){const btn=$('pvnew'),top=btn&&btn.closest('.pvtop');if(!top)return;
top.insertAdjacentHTML('afterend','<div id="pvns" hidden><h2 class="fkh">Найди клиента</h2><p class="fkp">Фамилия и имя или телефон (10 цифр)</p><label class="pvnsr">'+SR+'<input id="pvnq" type="search" autocomplete="off" placeholder="Фамилия и имя или телефон" aria-label="Найди клиента"></label><div id="pvnl"></div></div>');
let q2='',r2=null,t2=0;const L2=()=>{const l=$('pvnl');if(!l)return;if(q2.length<2){l.innerHTML='';l.hidden=true;return}l.hidden=false;l.innerHTML=r2==null?'<p class="fkn">Ищу…</p>':'<p class="fkn">Найдено: '+r2.length+'</p>'+r2.map(c=>plate(c[0],c[1]||'',1)).join('')};
const shut=()=>{const b=$('pvns'),h=$('pvnh');if(h)h.remove();if(b)b.hidden=true;B.classList.remove('pm-srch');q2='';r2=null;clearTimeout(t2);const i=$('pvnq');if(i)i.value='';L2();window.__PMsync&&window.__PMsync()};
window.__PMsrchShut=()=>{if(!B.classList.contains('pm-srch'))return false;shut();return true};window.__PMsrchOpen=q=>{window.__PMgo&&window.__PMgo('ord');const b=$('pvns');b.hidden=false;B.classList.add('pm-srch');const i=$('pvnq');i.value=q||'';if(q)i.dispatchEvent(new Event('input',{bubbles:true}));else{q2='';r2=null;L2()}window.__PMsync&&window.__PMsync()};/* v2196 */
btn.onclick=()=>{const b=$('pvns');if(!b.hidden){shut();return}b.hidden=false;B.classList.add('pm-srch');window.__PMsync&&window.__PMsync();window.scrollTo(0,0);q2='';r2=null;L2();const i=$('pvnq');i.value='';i.focus()};
document.addEventListener('input',e=>{if(e.target.id!=='pvnq')return;let v=e.target.value.trim();if(/^[\d\s()+-]+$/.test(v)&&/\d/.test(v)){let d=v.replace(/\D/g,'');if(/^\+7/.test(v)||/^[78]/.test(d))d=d.slice(1);v=d.slice(0,10)}
  if(/^\d{10}$/.test(v)){e.target.value='+7 ('+v.slice(0,3)+') '+v.slice(3,6)+'-'+v.slice(6,8)+'-'+v.slice(8)}/* v175: телефон как в Фигме 4а */window.__PMsync&&window.__PMsync();q2=v;r2=null;clearTimeout(t2);L2();if(q2.length<2)return;const q=q2;
  t2=setTimeout(()=>{if(!M.GAS||!M.PU||!M.PU.c){r2=[];L2();return}(M.cli?M.cli(q):fetch(M.GAS+'?p=cab&'+new URLSearchParams({k:M.PU.c,a:'clients',q})).then(r=>r.json()).catch(()=>({}))).then(r=>{if(q!==q2)return;r2=(r&&r.list)||[];L2()})},350)});
document.addEventListener('click',e=>{if(!e.target.closest)return;if(e.target.closest('#pmnav button')){CART=false;shut();window.__PMcardFrom=null;return}const t=e.target.closest('#pvnl .fkcl');if(!t)return;
  const c={n:t.dataset.n,s:t.dataset.s||''},pq=(($('pvnq')||{}).value||'').trim();shut();fkReset();OALL=0;NEW=true;if(CART){CART=false;vitCart(c);return}home();card(c);window.__PMcardFrom={k:'ord',q:pq}/* v2196: «Назад» из карточки — в «Найти клиента» с тем же запросом, оттуда в «Заказы» */}); /* Фигма 4→5: найденный клиент → карточка клиента: «Новый заказ» и «Отгрузочные документы» */
document.head.insertAdjacentHTML('beforeend','<style id="pvns-st">#pvns{position:relative;margin:12px 0 4px}#pvns[hidden],#pvnl[hidden]{display:none}'+
 '.pvnsr{display:flex;align-items:center;gap:10px;height:56px;padding:0 14px;border:0;border-radius:12px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05);color:#5b6b7c}.pvnsr svg{flex:none;width:20px;height:20px}'+
 '#pvnq{flex:1;min-width:0;border:0;outline:0;background:none;padding:0;font:400 19px "Exo 2",Arial,sans-serif;color:#0f1e2e;-webkit-appearance:none;appearance:none}#pvnq::placeholder{color:#99a6b2}html body #pvnq,html body #pvnq:focus,html body #pvnq:focus-visible{outline:0!important;border:0!important;box-shadow:none!important;background:none!important}'+
 '#pvnl{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:40;max-height:62vh;overflow:auto;padding:8px;border-radius:14px;background:#eef2f6;box-shadow:0 0 5px rgba(0,0,0,.05)}'+
 '#pvnl .fkn{margin:6px 8px 10px;font:400 15px "Exo 2",Arial,sans-serif;color:#5b6b7c}#pvnl .fkcl{gap:6px;padding:14px 16px;margin:0 0 8px;border:0;border-radius:12px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05)}#pvnl .fkcl:last-child{margin:0}'+
 '#pvnl .fkcl b{font:600 18px/1.2 "Exo 2",Arial,sans-serif;color:#0f1e2e}#pvnl .fkcl span{font:300 13px/1.2 "Exo 2",Arial,sans-serif;color:#0f1e2e}</style>');
})();
/* v2157: заказ без клиента — поле «Выбери клиента» прямо в плашке «Заказ на», без перехода на другой экран (Артём 08.12) */
(function(){const fw=$('vfor'),w=fw&&fw.querySelector('.wrap');if(!w)return;
w.insertAdjacentHTML('beforeend','<div class="vfs" id="vfs" hidden><div class="vfsh"><small>Заказ на</small><button type="button" id="vfx" hidden>Отмена</button></div><label class="vfsr">'+SR+'<input id="vfq" type="search" autocomplete="off" placeholder="Выбери клиента: фамилия или телефон" aria-label="Выбери клиента"><button type="button" id="vfqx" hidden aria-label="Очистить">×</button></label><div id="vfl" hidden></div></div>');
let q3='',r3=null,t3=0,ed=false;
const L3=()=>{const l=$('vfl'),x=$('vfqx');if(x)x.hidden=!q3;if(!l)return;if(q3.length<2){l.innerHTML='';l.hidden=true;return}l.hidden=false;l.innerHTML=r3==null?'<p class="fkn">Ищу…</p>':'<p class="fkn">Найдено: '+r3.length+'</p>'+r3.map(c=>plate(c[0],c[1]||'',1)).join('')};
const clr=()=>{q3='';r3=null;clearTimeout(t3);const i=$('vfq');if(i)i.value='';L3()};
const mode=()=>{const s=$('vfs'),b=w.querySelector('.vfb');if(!s||!b)return;const oc=V()&&V().oc(),on=B.classList.contains('pm-vit')&&ed;/* v2174: поле «Выбери клиента» — только после «Оформить» или «Сменить» (Артём 09.12: сначала оборудование) */if(!B.classList.contains('pm-vit'))ed=false;s.hidden=!on;b.hidden=on||!oc;fw.classList.toggle('vf0',!on&&!oc);const x=$('vfx');if(x)x.hidden=!(on&&oc);if(!on&&q3)clr()};
window.__PMvfMode=mode;
window.__PMvfLoose=()=>{CL=null;ed=false;clr();B.classList.remove('pm-cc','pm-vc');G(null);B.classList.add('pm-cat','pm-vit');mode();window.scrollTo(0,0)};
/* v2253: «×» на плашке «Заказ на» — снять клиента, на её месте поле поиска клиента; каталог и корзина остаются (Артём 09.12) */window.__PMvfClose=()=>{V()&&V().set(null);CL=null;ed=true;clr();if($('vforn'))$('vforn').textContent='';mode();window.__PMvc&&window.__PMvc.render();window.__PMsync&&window.__PMsync()};window.__PMvfFocus=()=>{if(!B.classList.contains('pm-vit'))return false;ed=true;mode();window.scrollTo(0,0);const i=$('vfq');if(i)i.focus();return true};
document.addEventListener('input',e=>{if(e.target.id!=='vfq')return;let v=e.target.value.trim();if(/^[\d\s()+-]+$/.test(v)&&/\d/.test(v)){let d=v.replace(/\D/g,'');if(/^\+7/.test(v)||/^[78]/.test(d))d=d.slice(1);v=d.slice(0,10)}
  if(/^\d{10}$/.test(v))e.target.value='+7 ('+v.slice(0,3)+') '+v.slice(3,6)+'-'+v.slice(6,8)+'-'+v.slice(8);q3=v;r3=null;clearTimeout(t3);L3();if(q3.length<2)return;const q=q3;
  t3=setTimeout(()=>{if(!M.GAS||!M.PU||!M.PU.c){r3=[];L3();return}(M.cli?M.cli(q):fetch(M.GAS+'?p=cab&'+new URLSearchParams({k:M.PU.c,a:'clients',q})).then(r=>r.json()).catch(()=>({}))).then(r=>{if(q!==q3)return;r3=(r&&r.list)||[];L3()})},350)});
document.addEventListener('focusin',e=>{if(e.target.id==='vfq'&&q3.length>=2)L3()});
document.addEventListener('click',e=>{if(!e.target.closest)return;
  if(e.target.closest('#vfqx')){e.preventDefault();clr();const i=$('vfq');if(i)i.focus();return}
  if(e.target.closest('#vfx')){ed=false;mode();return}
  if(e.target.closest('#vfcl')){e.preventDefault();window.__PMvfClose();return}
  const t=e.target.closest('#vfl .fkcl');if(t){const c={n:t.dataset.n,s:t.dataset.s||''};V()&&V().set(c);CL=c;NEW=true;ed=false;clr();mode();vfor();window.__PMvc&&window.__PMvc.render();window.__PMsync&&window.__PMsync();return}
  if(!e.target.closest('#vfs')){const l=$('vfl');if(l&&!l.hidden)l.hidden=true}});
new MutationObserver(mode).observe(B,{attributes:true,attributeFilter:['class']});mode();
document.head.insertAdjacentHTML('beforeend','<style id="vfs-st">html body.pm-cab #vfor .vfb[hidden],#vfs[hidden],#vfl[hidden],#vfx[hidden],#vfqx[hidden]{display:none!important}'+
 '#vfs{position:relative;padding:12px 16px 14px;border-radius:14px;background:#fff;box-shadow:0 0 8px rgba(15,30,46,.07)}'+
 '.vfsh{display:flex;align-items:center;justify-content:space-between;min-height:22px;margin:0 0 8px}.vfsh small{font:400 13px "Exo 2",Arial,sans-serif;color:#5b6b7c}'+
 '#vfx{border:0;background:none;padding:0;color:#e79c6a;font:600 15px "Exo 2",Arial,sans-serif;cursor:pointer}'+
 '.vfsr{display:flex;align-items:center;gap:10px;height:48px;padding:0 12px;border:0;border-radius:10px;background:#eef2f6;color:#5b6b7c}.vfsr svg{flex:none;width:20px;height:20px}'+
 '#vfq{flex:1;min-width:0;border:0;outline:0;background:none;padding:0;font:400 17px "Exo 2",Arial,sans-serif;color:#0f1e2e;-webkit-appearance:none;appearance:none}#vfq::placeholder{color:#99a6b2}#vfq::-webkit-search-cancel-button{display:none}html body #vfq,html body #vfq:focus,html body #vfq:focus-visible{outline:0!important;border:0!important;box-shadow:none!important;background:none!important}'+
 '#vfqx{flex:none;border:0;background:none;padding:4px;color:#0f1e2e;font:700 20px/1 Arial,sans-serif;cursor:pointer}'+
 '#vfl{position:absolute;left:0;right:0;top:calc(100% - 6px);z-index:40;max-height:62vh;overflow:auto;padding:8px;border-radius:0 0 14px 14px;background:#eef2f6;box-shadow:0 6px 10px rgba(15,30,46,.07)}'+
 '#vfl .fkn{margin:6px 8px 10px;font:400 15px "Exo 2",Arial,sans-serif;color:#5b6b7c}#vfl .fkcl{display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:100%;text-align:left;padding:14px 16px;margin:0 0 8px;border:0;border-radius:12px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05);cursor:pointer}#vfl .fkcl:last-child{margin:0}'+
 '#vfl .fkcl b{font:600 18px/1.2 "Exo 2",Arial,sans-serif;color:#0f1e2e}#vfl .fkcl span{font:300 13px/1.2 "Exo 2",Arial,sans-serif;color:#0f1e2e}</style>');
})();
window.__PMcardBack=()=>{home();if(CL)card(CL)};
function fkReset(){const i=$('fkq');if(i)i.value='';Q='';RES=null;clearTimeout(tmr);list();CL=null;const c=$('fkc');if(c)c.innerHTML='';B.classList.remove('pm-cc')}
window.__PMfkReset=fkReset;
document.addEventListener('search',e=>{const t=e.target;if(t&&(t.id==='fkq'||t.id==='nq'))t.dispatchEvent(new Event('input',{bubbles:true}))},true);
window.addEventListener('pageshow',e=>{if(e.persisted)fkReset()});
window.__PMnew=()=>setTimeout(()=>{home();fkReset();NEW=true;V()&&V().set(null);const i=$('fkq');if(i)i.focus()},0);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pmnav button'))NEW=false},true);
if($('pv-new')&&$('pv-new').classList.contains('on'))window.__PMnew();
else if($('pv-ord')&&$('pv-ord').classList.contains('on')&&!document.querySelector('#pv-ord .ofoc')){OALL=1;FOC=null;window.__PMgo&&window.__PMgo('ord')} /* обновление в «Заказах» — остаёмся в списке заказов */
else if(B.classList.contains('pm-v')&&!/^#ord/.test(location.hash)&&!document.querySelector('#pv-ord .ofoc'))home();
/* обновление страницы: возвращаем туда, где был — витрина выбранного клиента или карточка клиента, без нового «Найди клиента» */
(function(){const SK='franmer-pscr';let rs=null;try{rs=JSON.parse(sessionStorage.getItem(SK)||'null')}catch(e){}
const back=rs=>{try{const SF=window.__PMsf,st=SF.st;
  if(rs.s==='vit'){const c=V()&&V().oc();if(c){CL=c;NEW=!!rs.nw;vit(c);st.g=rs.g||'all';st.flags.clear();(rs.f||[]).forEach(f=>st.flags.add(f));st.q=rs.q||'';const qi=$('q');if(qi&&st.q){qi.value=st.q;const x=$('qx');if(x)x.hidden=false}if(!rs.vc)B.classList.remove('pm-vc');if(SF.D)SF.show()}}
  else if(rs.s==='card'&&rs.c&&rs.c.n){NEW=!!rs.nw;card(rs.c)}
}catch(e){}};let last=rs;if(rs&&!B.classList.contains('pm-v'))back(rs);
/* «‹ Заказы» вверху: на шаг назад — из открытого заказа в список, из списка туда, откуда пришёл (витрина или карточка клиента) */
window.__PMordBack=()=>{if(!window.__PMpv||window.__PMpv()!=='ord')return false;if(window.__PMordFoc&&window.__PMordFoc()){window.scrollTo(0,0);return true}/* v2176: «Назад» из «Заказов» — тем же путём, каким пришёл (Артём 09.12 «застрял в заказах»): после «Оформить» — в подбор к тому же клиенту, иначе — в каталог */if(window.__PMfromVit&&window.__PMvc&&window.__PMvc.oc()){window.__PMfromVit=0;window.__PMgo&&window.__PMgo(null);document.body.classList.remove('pm-vc');document.body.classList.add('pm-cat','pm-vit');window.__PMsync&&window.__PMsync();window.scrollTo(0,0);return true}window.__PMfromVit=0;return false}; /* v158: раньше здесь была ошибка (PV не видна) — «Назад» не выходил из «Выездов» и «Заданий» */
const save=()=>{let v=null;const st=(window.__PMsf||{}).st||{flags:[]};if(B.classList.contains('pm-vit')&&V()&&V().oc())v={s:'vit',vc:B.classList.contains('pm-vc'),g:st.g,f:[...st.flags],q:st.q,nw:NEW};else if(B.classList.contains('pm-cc')&&!B.classList.contains('pm-v')&&CL)v={s:'card',c:CL,nw:NEW};if(v)last=v;else if(!B.classList.contains('pm-v'))last=null;try{if(v)sessionStorage.setItem(SK,JSON.stringify(v));else if(!B.classList.contains('pm-v'))sessionStorage.removeItem(SK)}catch(e){}};
new MutationObserver(save).observe(B,{attributes:true,attributeFilter:['class']});document.addEventListener('click',()=>setTimeout(save,0));document.addEventListener('input',()=>setTimeout(save,300));})();
/* экраны 6–8 «Отгрузочные документы»: накладные клиента из рабочей 1С (маршрут /shipments на сервере), позиции, аналоги под позицией */
let SHD=null,SHO=new Set(),SHA=new Set();
const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const dTxt=d=>{d=String(d||'');let m=/^(\d{4})-(\d{2})-(\d{2})/.exec(d),y,mo,dd;if(m){y=m[1];mo=m[2];dd=m[3]}else if(m=/^(\d{2})\.(\d{2})\.(\d{4})/.exec(d)){dd=m[1];mo=m[2];y=m[3]}else return d;return +dd+' '+MON[+mo-1]+' '+y+' года'};
const pl=(n,a,b,c)=>{const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c};
const CAL='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
function shItem(i,ni,k){const key=k+'|'+ni,A=i.a||i.n?window.__PMan&&window.__PMan.get(i.a,i.n):null,L=A?A.L:[],op=SHA.has(key),need=parseFloat(String(i.q==null?'':i.q).replace(',','.'))||1,ta=String((i.tw&&i.tw.a)||i.a||'').trim(),OG0=i.ns?'':window.__PMan&&window.__PMan.orig?window.__PMan.orig(ta,need):'',OG=OG0||(window.__PMan&&window.__PMan.sv?window.__PMan.sv(i,need):''),OP=(i.ns?0:window.__PMan&&window.__PMan.op?window.__PMan.op(ta):0)||(!i.ns&&+i.p>0?+i.p:0),has=1;/* v2278: каждая позиция накладной нажимается (Артём 09.12) */
  /* v155: аналоги открывает нажатие на всю плашку позиции, повторное закрывает (Артём 07.12: «нажимать нужно на плашку») */
  return '<div class="shi'+(has?' sho':'')+'"'+(has?' role="button" tabindex="0" aria-expanded="'+(op?'true':'false')+'" data-sha="'+esc(key)+'"':'')+'><p class="shn">'+esc(i.n)+'</p><p class="shr"><span>'+(i.a?'Арт. <i class="shl3">'+esc(i.a)+'</i>':'')+'</span><span class="shq">В накладной: <b>'+esc(i.q==null?'':i.q)+'</b> шт</span></p>'
   +(L.length?'<span class="sha"><span class="shah">Есть аналоги <i class="vcn">'+L.length+'</i></span></span>':'')+'</div>'/* v2281: в строке позиции только «Есть аналоги (N)», цена оригинала — только внутри (Артём 09.12) */
   +(op&&has?'<div class="shw">'+OG+L.map(a=>window.__PMan.ap(A.x,a,need)).join('')+'</div>':'')}
function shDraw(){const c=$('fkc');if(!c||!B.classList.contains('pm-shp')||!CL)return;
  let h=plate(CL.n,CL.s,0);
  if(SHD==null)h+='<p class="shno">Загружаю накладные из 1С…</p>';
  else if(!SHD.ok)h+='<p class="shno">'+esc(SHD.m||'Нет связи с 1С. Обновите страницу.')+'</p>';
  else if(!SHD.list.length)h+='<p class="shno">По этой спецификации отгрузок нет.</p>';
  else h+='<p class="shc">Накладные: '+SHD.list.length+'</p>'+SHD.list.map((d,k)=>{const n=(d.items||[]).length,o=SHO.has(k);return '<div class="shd'+(o?' open':'')+'"><button type="button" class="sht" data-shd="'+k+'"><b>Накладная № <span class="shl3">'+esc(String(d.no||'').replace(/^(\D+)(\d{1,7})$/,(m,p,x)=>p+x.padStart(8,'0')))/* v177: полный номер, как в 1С и Фигме 6–8 */+'</span></b><span class="shp">'+CAL+'Отгружено '+esc(dTxt(d.d))+'</span><span class="shq"><i class="shl3">'+n+'</i> '+pl(n,'позиция','позиции','позиций')+'</span></button>'+(o?'<div class="shl">'+(d.items||[]).map((i,ni)=>shItem(i,ni,k)).join('')+'</div>':'')+'</div>'}).join('');
  c.innerHTML=h;try{title()}catch(e){}}
function shOpen(){if(!CL)return;SHD=null;SHO=new Set();SHA=new Set();B.classList.add('pm-shp');title();shDraw();window.scrollTo(0,0);const s=String(CL.s||'').replace(/^0+/,''),cl=CL.n;
  if(!s){SHD={ok:true,list:[]};shDraw();return}
  const ac=new AbortController();setTimeout(()=>ac.abort(),30000);
  /* v148: только сервер (маршрут /shipments, код монтажника в X-Code); путь через Google для отгрузочных отключён */
  window.__FRF('/shipments?'+new URLSearchParams({s}),{headers:{'X-Code':(M.PU&&M.PU.c)||''},cache:'no-store',signal:ac.signal}).then(r=>r.json().catch(()=>null)).catch(()=>null)
   .then(j=>{if(!CL||CL.n!==cl||!B.classList.contains('pm-shp'))return;SHD=j&&j.ok&&Array.isArray(j.list)?{ok:true,list:j.list.slice().sort((a,b)=>String(b.d).localeCompare(String(a.d)))}:{ok:false,m:j&&j.message};shDraw()})}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#fkshp,[data-shd],[data-sha]');if(t){if(t.id==='fkshp')shOpen();else if(t.dataset.shd!=null){const k=+t.dataset.shd,pin=window.__PMpin(t);if(SHO.has(k))SHO.delete(k);else{SHO=new Set([k]);SHA=new Set([...SHA].filter(z=>+String(z).split('|')[0]===k))}shDraw();pin(()=>[...document.querySelectorAll('#fkc [data-shd]')].find(z=>+z.dataset.shd===k))}else{const k=t.dataset.sha,pin=window.__PMpin(t);if(SHA.has(k))SHA.delete(k);else SHA=new Set([k]);shDraw();pin(()=>[...document.querySelectorAll('#fkc [data-sha]')].find(z=>z.dataset.sha===k))}return}
});
/* v2223: «Сделать заказ» из накладной — сразу черновик заказа этого клиента, без прыжка в каталог; «Назад» оттуда — обратно в ту же накладную, с открытым аналогом и на том же месте (Артём 09.12: «резко попал в каталог… где мои документы») */
let SHY=0;document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#fkc [data-take],#fkc [data-tko],#fkc [data-tkn]');if(!t||!CL)return;if(!(t.dataset.tkn!=null?window.__PMtakeN&&window.__PMtakeN(t.dataset.tkn):t.dataset.tko!=null?window.__PMtakeO&&window.__PMtakeO(t.dataset.tko):window.__PMtake&&window.__PMtake(t.dataset.take)))return;SHY=window.scrollY;vitCart(CL);
  setTimeout(()=>{try{window.__PMvc&&window.__PMvc.render()}catch(x){}const g=$('vgo');if(g){g.click();window.__PMfromVit=0;window.__PMfromShp=1}},0)});
window.__PMshpBack=()=>{if(!window.__PMfromShp||!CL||!window.__PMpv||window.__PMpv()!=='ord')return false;if(window.__PMordFoc&&window.__PMordFoc()){window.scrollTo(0,0);return true}window.__PMfromShp=0;home();card(CL);B.classList.add('pm-shp');title();shDraw();const y=SHY;requestAnimationFrame(()=>window.scrollTo({top:y,behavior:'instant'}));return true};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pmnav button'))window.__PMfromShp=0},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('#fkc .shi[data-sha]')){e.preventDefault();e.target.click()}});
const hb=$('pmhb'),ob=hb&&hb.onclick;/* v2195: ob вернула — в v2188 строка потерялась, и «Назад» молчал в каталоге, «Заказах», «Выездах», «Заданиях» */if(hb)hb.onclick=function(e){
  if(window.__PMshpBack&&window.__PMshpBack())return;
  if(B.classList.contains('pm-shp')){B.classList.remove('pm-shp');if(CL)card(CL);window.scrollTo(0,0);return}
  if(window.__PMsrchShut&&window.__PMsrchShut()){window.scrollTo(0,0);return}/* v2196: «Найти клиента» → «Заказы» */
  if(B.classList.contains('pm-cc')&&B.classList.contains('pm-home')){const f=window.__PMcardFrom;window.__PMcardFrom=null;fkReset();if(f&&f.k==='ord'&&window.__PMsrchOpen)window.__PMsrchOpen(f.q);else if(f&&f.q){const i=$('fkq');if(i){i.value=f.q;i.dispatchEvent(new Event('input',{bubbles:true}))}}window.scrollTo(0,0);return}
  if(B.classList.contains('pm-vit')&&B.classList.contains('pm-vc')){const SF=window.__PMsf;if(SF){SF.st.flags.clear();SF.st.g='all';SF.st.q='';const qi=$('q');if(qi)qi.value='';if(SF.D)SF.show()}/* v2198: выход из подбора — каталог на главной снова «Весь каталог», как было до входа */home();NEW=false;if(CL)card(CL);else{V()&&V().set(null);list();window.scrollTo(0,0)}return}
  NEW=false;return ob&&ob.call(this,e)};
window.__PMhomeAll=()=>{window.__PMfromVit=0;window.__PMcardFrom=null;pmDropLoose();const pb=$('pvns');if(pb)pb.hidden=true;B.classList.remove('pm-shp','pm-srch');fkReset();NEW=false;home();window.__PMgo&&window.__PMgo(null);window.scrollTo(0,0)}; /* v162: «Домой» (Фигма 13н) — на главную, в каталог */
new MutationObserver(()=>{if(B.classList.contains('pm-cc')&&(B.classList.contains('pm-v')||B.classList.contains('pm-cat')))B.classList.remove('pm-cc');title();vfor()}).observe(B,{attributes:true,attributeFilter:['class']});
if($('pmht'))new MutationObserver(title).observe($('pmht'),{childList:true,characterData:true,subtree:true});
const A='.pm-cab:not(.pm-lock)',W=A+'.pm-vit',NV='#0f1e2e',GR='#5b6b7c',OR='#e79c6a',GN='#2e8b57',SH='0 0 8px rgba(15,30,46,.07)',F='"Exo 2",Arial,sans-serif';
document.head.insertAdjacentHTML('beforeend','<style id="pm7g">'+[
'#fk{display:none}',A+'.pm-home #fk{display:block}',A+'.pm-home #cats,'+A+'.pm-cc #pmbar{display:none!important}',
A+'.pm-home #pmhi{background:#fdf1e4;border-bottom:0}'+A+' #pmhi p{font:400 16px/1.3 '+F+';color:'+NV+'}',
A+'.pm-cc #pmhi,'+A+' #fkc,'+A+'.pm-cc #fks{display:none}'+A+'.pm-cc #fkc{display:block}',
A+'.pm-home.pm-cc #pmhead .phb{display:flex}'+A+'.pm-home.pm-cc #pmhead .phh{display:none}',
'#fk .wrap{padding-block:18px 24px}',
'.fkh{margin:0 0 6px;font:800 22px/1.2 '+F+';color:'+NV+'}.fkp{margin:0 0 14px;font:400 13px/1.3 '+F+';color:'+GR+'}',
'.fksr{display:flex;align-items:center;gap:10px;min-height:52px;padding:0 16px;margin:0 0 16px;background:#fff;border:1px solid #d9dee5;border-radius:14px;color:'+GR+'}',
'.fksr input{flex:1;min-width:0;border:0!important;background:none;padding:12px 0;font:600 18px '+F+';color:'+NV+';box-shadow:none!important;outline:0}',
'.fkn{margin:0 2px 10px;font:700 13px '+F+';color:'+NV+'}',
'.fkcl{display:grid;gap:6px;width:100%;margin:0 0 12px;padding:16px 18px;background:#fff;border:0;border-radius:16px;box-shadow:'+SH+';text-align:left;font:inherit;color:'+NV+';cursor:pointer}',
'.fkcl b{font:700 18px/1.25 '+F+'}.fkcl span{display:flex;align-items:center;gap:8px;font:600 15px/1.25 '+F+';color:'+NV+'}',
'div.fkcl{cursor:default}',
'.fkno,.fkgo{display:block;width:100%;min-height:60px;margin:24px 0 0;border:0;border-radius:14px;background:#e3e8ee;color:'+NV+';font:600 17px '+F+';cursor:pointer}',
'.fkgo{margin:0 0 12px;background:'+OR+';color:#fff}',
/* витрина 7Г: плашки без обводок с микротенью */
W+' .vfb{background:#fdf1e4;border:0;box-shadow:'+SH+'}'+W+' .vfb small{font:400 13px '+F+';color:'+GR+'}'+W+' .vfb b{font:400 16px/1.3 '+F+';color:'+NV+'}'+W+' #vfch{font:600 15px '+F+';color:'+OR+'}',
W+' #grid .card.vc{display:block;padding:0;background:none;border:0;box-shadow:none;border-radius:0}',
'.vmain{background:#fff;border-radius:16px;box-shadow:'+SH+';padding:14px}',
'.vtop{display:grid;grid-template-columns:96px minmax(0,1fr);gap:14px;align-items:start}',
W+' #grid .card .vph{display:block;width:96px;height:96px;padding:0;border:0;background:none;cursor:pointer}'+W+' .vph img{width:96px;height:96px;object-fit:contain}'+W+' .vph .nop{width:96px;height:96px;font-size:13px}'+W+' .vph .nop svg{width:36px;height:36px}',
W+' #grid .card .vbd .nm{font:400 15px/1.3 '+F+';color:'+NV+'}',W+' #grid .card .buy{margin:8px 0 0;padding:0}',
W+' .vrb{font:400 13px '+F+';font-style:normal;color:#8a96a3;margin-left:3px}',
W+' .vpr{margin:6px 0 8px;font:600 20px/1.2 '+F+';color:'+NV+'}',
W+' .vadd{width:100%;min-height:40px;border:0;border-radius:10px!important;background:'+OR+'!important;color:#fff;font:600 15px '+F+'}',
W+' .vq{display:inline-flex!important;align-items:center;justify-content:space-between;width:132px;min-height:36px!important;padding:3px;background:#fff!important;border:1px solid #d9dee5;border-radius:10px!important;box-shadow:none}',
W+' .vq button{width:28px;height:28px;border:0;border-radius:7px;background:'+OR+';color:#fff;font:700 18px/1 '+F+';cursor:pointer}'+W+' .vq span{font:600 18px '+F+';color:'+NV+'}',
W+' .vrw{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0 0}'+W+' .vrw>span{display:flex;align-items:center;gap:6px;font:400 13px '+F+';color:'+GR+'}',
W+' .vrw .vg{font:600 17px '+F+';color:'+NV+';white-space:nowrap}'+W+' .vrw .vdf{font:600 20px '+F+';color:'+NV+';white-space:nowrap}',
W+' .vdp{width:34px;height:30px;padding:0;border:1px solid #d9dee5!important;border-radius:8px;background:#fff;text-align:center;font:400 15px '+F+';color:'+NV+';box-shadow:none!important}'+W+' .vpc{font:400 13px '+F+';font-style:normal;color:#8a96a3}',
'.vanh:empty{display:none}.vanh{margin:12px -14px -14px;border-top:1px solid #edf0f4}',
'.vah{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:12px 14px;border:0;background:none;text-align:left;cursor:pointer}',
'.vah>span:first-child{display:flex;align-items:center;gap:8px;font:400 15px '+F+';color:'+GR+'}',
'.vcn{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border:1.5px solid '+GN+';border-radius:50%;font:700 13px '+F+';font-style:normal;color:'+GN+'}',
'.vai{font:400 13px '+F+';color:'+GR+';white-space:nowrap}.vai b{font:600 17px '+F+';color:'+GN+'}',
'.vanw:empty{display:none}.vanw{display:grid;gap:12px;margin-top:12px}',
'.vap{background:#fdf1e4;border-radius:16px;box-shadow:'+SH+';overflow:hidden}',
'.vat{display:grid;grid-template-columns:96px minmax(0,1fr);gap:14px;width:100%;padding:14px;border:0;background:none;text-align:left;cursor:pointer;color:'+NV+'}',
'.vaph img{width:96px;height:96px;object-fit:contain;border-radius:10px}',
'.vabd{display:grid;gap:3px;min-width:0}.vatg{font:700 13px '+F+';text-transform:uppercase;color:#b45309}.vanm{font:400 15px/1.3 '+F+';color:'+NV+'}.vaa{font:400 13px '+F+';color:'+GR+'}',
'.var{display:flex;align-items:baseline;gap:14px;margin-top:6px}.var>span{font:400 13px '+F+';color:'+GR+'}.var>span b{font:600 18px '+F+';color:'+NV+'}',
'.vapp{margin-left:auto;font:600 20px '+F+';color:'+NV+';border-bottom:1.5px dotted #8a96a3;white-space:nowrap}',
'.vat .vai{text-align:right}',
'.vac{background:#fff;padding:6px 14px 12px}',
'.vcr{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:31px;margin:0}.vcr>span:first-child{font:400 15px '+F+';color:'+NV+'}.vcr small{font:300 15px '+F+'}',
'.vcv{display:flex;align-items:center;gap:2px;white-space:nowrap}.vcv b{font:600 17px '+F+';color:'+NV+'}.vcv .vrb{margin:0 6px 0 3px}.vcv .vrb:last-child{margin-right:0}',
'.vci{width:92px;height:28px;padding:0 8px;border:1px solid #d9dee5!important;border-radius:8px;background:#fff;text-align:right;font:600 17px '+F+';color:'+NV+';box-shadow:none!important}.vci[data-cf=dp],.vci[data-cf=bp]{width:52px}',
'.vcv b.vred{color:#c0606a}.vcv b.vgn{color:'+GN+'}',
/* тёмный итог */
W+' #vcart .vr{font-size:14px}'+W+' #vcart .vr b{font-size:14px;font-weight:600;color:#fff}'+W+' #vcart .vt small{font-size:13px}'+W+' #vcart .vt b{font-size:20px;font-weight:700}'+W+' #vcart .vrb{color:inherit;font-size:inherit;font-weight:inherit}',
W+' #vcart #vgo{background:'+OR+';font:600 17px '+F+'}'
].join('')+'</style>');
})();
/* ---- v42: весь макет Figma 318:2 (экраны 1–17, 19–26): светлая шапка с хлебными крошками, 3 кнопки внизу, выезды, чат, перенос, поручения ---- */
(function(){
const A='.pm-cab:not(.pm-lock)',NV='#222f3c',GR='#5b6b7c',LG='#99a6b2',OR='#e79c6a',PO='#fff0e2',PT='#b45309',GN='#3dab6b',BG='#eef3f8',SH='0 0 8px rgba(15,30,46,.07)',F='"Exo 2",Arial,sans-serif';
document.head.insertAdjacentHTML('beforeend','<style id="pm42">'+[
/* фон и шапка */
'body'+A+'{background:'+BG+'}'+A+' #pmhead{background:'+BG+';color:'+NV+'}'+A+' #pmhead .wrap{min-height:64px;padding-block:10px;gap:12px}',
A+' #pmhead .phb{flex:0 0 40px;width:40px;height:40px;border-radius:12px;background:#fff;color:'+NV+';box-shadow:'+SH+'}',
A+' #pmhead .pht{display:flex;align-items:baseline;gap:0;min-width:0;white-space:nowrap;overflow:hidden}',
A+' #pmhead .pht b{display:inline;font:600 20px/1.2 '+F+';color:'+NV+';overflow:visible}',
A+' #pmhead .pht small{display:inline;margin:0;font:300 20px/1.2 '+F+';color:'+NV+';overflow:hidden;text-overflow:ellipsis}',
A+' #pmhead .pht small::before{content:"|";margin:0 6px;font-weight:200;color:'+LG+'}',
A+' #pmhead .pht small:empty{display:none}',
A+'.pm-home:not(.pm-cc) #pmhead{background:#fff;box-shadow:'+SH+'}',
A+'.pm-home:not(.pm-cc) #pmhead .phh{flex:0 0 40px;width:40px;height:40px;background:'+OR+'}'+A+'.pm-home:not(.pm-cc) #pmhead .phh svg{width:22px;height:22px}',
A+'.pm-home:not(.pm-cc) #pmhead .pht{display:block}'+A+'.pm-home:not(.pm-cc) #pmhead .pht b{display:block;font:400 18px/1.2 '+F+'}'+A+'.pm-home:not(.pm-cc) #pmhead .pht small{display:block;font:400 13px/1.2 '+F+';color:'+GR+'}'+A+'.pm-home:not(.pm-cc) #pmhead .pht small::before{content:none}',
A+' #pmhead.rev .pht{flex-direction:row}',
/* нижняя панель: 3 кнопки */
A+' #pmnav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#fff;border-radius:22px;box-shadow:0 0 12px rgba(15,30,46,.1)}',
A+' #pmnav button{min-height:58px;border-radius:16px;background:none;color:'+NV+';font:600 15px '+F+'}'+A+' #pmnav button.on{background:'+OR+';color:#fff;box-shadow:0 2px 8px rgba(231,156,106,.4)}'+A+' #pmnav button.on .pvn{background:#e5322d;color:#fff}',
/* общие карточки */
A+' #pmview .tnote{font:400 14px/1.4 '+F+';color:'+GR+'}',
A+' .spc{gap:8px;padding:16px 18px;border-radius:16px;box-shadow:'+SH+'}'+A+' .spc .spn{font:700 19px/1.25 '+F+';color:'+NV+'}'+A+' .spc .spno{font:400 13px '+F+';color:'+GR+'}',
A+' .spc .mk,'+A+' .dpl{display:inline-flex;align-items:center;gap:6px;justify-self:start;padding:4px 10px;border-radius:10px;background:'+PO+';color:'+PT+';font:600 14px '+F+';white-space:nowrap}',
A+' .dpl.ok{background:#e7f6ed;color:#23804a}'+A+' .dpl.r{background:#fde8e8;color:#c0392b}',
A+' .spc .spf{font:400 13px '+F+';color:'+GR+'}',
A+' .tg{margin:6px 2px 10px;font:600 17px '+F+';color:'+NV+'}'+A+' .tg.r{color:#c0392b}',
/* выезд: карточка и раскрытие */
A+' .vc{background:#fff;border-radius:16px;box-shadow:'+SH+';margin:0 0 12px;overflow:hidden}',
A+' .vch{position:relative;display:grid;gap:6px;width:100%;padding:14px 46px 14px 16px;border:0;background:none;text-align:left;font:inherit;color:'+NV+';cursor:pointer}',
A+' .vch .chev{position:absolute;right:14px;top:50%;margin-top:-11px;color:'+GR+';transition:transform .2s}'+A+' .vc.open .vch .chev{transform:rotate(180deg)}',
A+' .vhr{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
A+' .bdg{display:inline-flex;padding:3px 10px;border-radius:10px;font:600 13px '+F+'}'+A+' .bdg.t{background:'+PO+';color:'+PT+'}'+A+' .bdg.r{background:#fde8e8;color:#c0392b}'+A+' .bdg.g{background:#e7f6ed;color:#23804a}',
A+' .whn{font:600 14px '+F+';color:'+NV+'}'+A+' .whn.r{color:#c0392b}'+A+' .whn.n{font-weight:400;color:'+GR+'}',
A+' .vtl{font:600 18px/1.25 '+F+';color:'+NV+'}'+A+' .vsb{font:400 13px/1.3 '+F+';color:'+GR+'}',
A+' .vc.dn .vtl{color:'+GR+'}',
A+' .vsh{display:grid;gap:8px;padding:0 16px 16px}'+A+' .vsh p{margin:0;font:400 14px/1.35 '+F+';color:'+NV+'}'+A+' .vsh a{color:'+NV+'}',
A+' .vcl{display:grid;gap:6px;font:400 14px '+F+';color:'+NV+'}',
A+' .vcm{width:100%;min-height:58px;padding:10px 12px;border:1px solid #dfe5ec!important;border-radius:12px;background:#fff;font:400 15px/1.35 '+F+';color:'+NV+';resize:vertical;box-sizing:border-box}',
A+' .vpl{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+A+' .vpl.one{grid-template-columns:1fr}'+A+' .vsh .pill{background:'+BG+';color:'+NV+'}'+A+' .vpop .pill{background:rgba(255,255,255,.85)}',
A+' .vtk{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border:0;border-radius:12px;background:'+GN+';color:#fff;font:600 17px '+F+';cursor:pointer}',
A+' .pill{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 10px;border:0;border-radius:12px;background:'+PO+';color:'+PT+';font:600 15px '+F+';cursor:pointer}',
A+' .vdo{min-height:50px;border:0;border-radius:12px;background:'+OR+';color:#fff;font:600 17px '+F+';cursor:pointer}'+A+' .vdo:disabled,'+A+' .bgo:disabled,'+A+' .csn:disabled{opacity:.55}',
A+' .terr{margin:0;font:600 14px '+F+';color:#c0392b}'+A+' .terr.tinfo{color:'+GR+';font-weight:400}',
/* фото и файлы */
A+' .fls{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}'+A+' .fimg img{display:block;width:84px;height:84px;object-fit:cover;border-radius:10px;background:'+BG+'}',
A+' .fpdf{display:inline-flex;align-items:center;justify-content:center;min-width:56px;height:40px;padding:0 10px;border-radius:10px;background:'+BG+';color:'+NV+';font:600 13px '+F+';text-decoration:none}',
A+' .vatt:empty{display:none}',
/* окошко сегмента (13а/13б) */
A+' .vpop{position:relative;display:grid;gap:6px;margin-top:4px;padding:12px 14px;border-radius:14px;background:#fdeef0}'+A+' .vpop.ok{background:#e7f6ed}',
A+' .vtail{position:absolute;top:-7px;width:14px;height:14px;background:inherit;transform:rotate(45deg)}',
A+' .vpop .vph{display:flex;justify-content:space-between;gap:8px;align-items:center}'+A+' .vpop .vph b{font:600 15px '+F+';color:'+NV+'}'+A+' .vpop .vbd{font:600 12px '+F+';color:'+GR+'}',
A+' .vpd,'+A+' .vpp{display:flex;align-items:center;gap:8px;font:400 14px '+F+';color:'+NV+'}'+A+' .vpp small{display:block;font:400 12px '+F+';color:'+GR+'}'+A+' .vpp b{font-weight:600}',
/* экран спецификации */
A+' .cpl{display:grid;gap:4px;width:100%;margin:0 0 12px;padding:14px 16px;border:0;border-radius:16px;background:'+BG+';box-shadow:'+SH+';text-align:left;font:inherit;cursor:pointer}',
A+' .cpl b{font:700 19px/1.25 '+F+';color:'+NV+'}'+A+' .cpl span{font:400 13px '+F+';color:'+GR+'}',
A+' .sps .cpl{background:#f6f8fb}',
A+' .vtabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:0 0 14px;padding:4px;border-radius:16px;background:#fff;box-shadow:'+SH+'}',
A+' .vtabs button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border:0;border-radius:12px;background:none;color:'+NV+';box-shadow:none;font:600 17px '+F+';cursor:pointer}'+A+' .vtabs button svg{width:18px;height:18px}',
A+' .vtabs button.on{background:'+OR+';color:#fff;font-weight:700;box-shadow:0 2px 6px rgba(231,156,106,.35)}',
A+' .prtabs button.on{background:'+OR+'}',
/* чат */
A+' .chv{display:grid;gap:10px;padding-bottom:84px}',
A+' .cday{text-align:center}'+A+' .cday span{display:inline-block;padding:3px 12px;border-radius:10px;background:#dfe6ee;font:400 13px '+F+';color:'+GR+'}',
A+' .cm{display:flex;align-items:flex-end;gap:8px;max-width:86%}'+A+' .cm.me{margin-left:auto;justify-content:flex-end}',
A+' .cbb{display:grid;gap:4px;padding:10px 12px;border-radius:16px;background:#fff;box-shadow:'+SH+';font:400 16px/1.35 '+F+';color:'+NV+';word-break:break-word}'+A+' .cm.me .cbb{background:#cfd8e2;box-shadow:none}',
A+' .cbb small{justify-self:end;font:400 12px '+F+';color:'+GR+'}'+A+' .cbb small.cw{justify-self:start;font-size:13px;color:'+NV+'}',
A+' .av{flex:0 0 28px;width:28px;height:28px;border-radius:50%;background:#7c4dff;color:#fff;display:flex;align-items:center;justify-content:center;font:600 11px '+F+'}'+A+' .av.o{background:'+OR+'}',
A+' .tche{text-align:center;font:400 14px '+F+';color:'+GR+'}',
A+' .cbar{position:fixed;left:0;right:0;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:30;padding:8px 12px;background:#fff;box-shadow:0 -2px 10px rgba(15,30,46,.06)}',
A+' .cbr{display:flex;align-items:flex-end;gap:8px;max-width:760px;margin:0 auto}'+A+' .cbar .terr{max-width:760px;margin:0 auto 6px}',
A+' .cib{flex:0 0 44px;width:44px;height:44px;border-radius:50%;background:'+BG+';color:'+GR+';display:flex;align-items:center;justify-content:center;cursor:pointer}',
A+' .ctx{flex:1;min-width:0;min-height:44px;max-height:126px;padding:11px 16px;border:0!important;border-radius:22px;background:'+BG+';font:400 16px/22px '+F+';color:'+NV+';resize:none;box-sizing:border-box;overflow:hidden}',
A+' .csn{flex:0 0 44px;width:44px;height:44px;border:0;border-radius:50%;background:'+NV+';color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}',
/* перенос 19, готово 20/24, чат клиента 23 */
A+' .scr{display:grid;gap:12px}',
A+' .mvp{display:grid;gap:4px;padding:14px 16px;border-radius:16px;background:#fff;box-shadow:'+SH+'}'+A+' .mvp b{font:600 18px '+F+';color:'+NV+'}'+A+' .mvp span{font:400 14px '+F+';color:'+GR+'}',
A+' .mvn,'+A+' .caln{margin:0;font:400 14px/1.35 '+F+';color:'+GR+'}',
A+' .cal{padding:14px;border-radius:16px;background:#fff;box-shadow:'+SH+'}'+A+' .calh{display:block;margin:0 0 10px;font:600 16px '+F+';color:'+NV+'}',
A+' .calg{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}'+A+' .calg .cw{text-align:center;font:400 12px '+F+';color:'+GR+'}',
A+' .cd{display:flex;align-items:center;justify-content:center;height:40px;border:0;border-radius:10px;background:'+BG+';font:600 15px '+F+';color:'+NV+';cursor:pointer;padding:0}',
A+' .cd.off{background:none;color:#c3ccd6;cursor:default;font-weight:400}'+A+' .cd.old{outline:1.5px dashed '+GR+';outline-offset:-3px}'+A+' .cd.tdy{color:'+PT+'}'+A+' .cd.sel{background:'+OR+';color:#fff;outline:0}',
A+' .mvh{font:600 16px '+F+';color:'+NV+'}',
A+' .hrs{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch}'+A+' .hrs::-webkit-scrollbar{display:none}',
A+' .hrs button{flex:0 0 72px;height:44px;border:0;border-radius:12px;background:#fff;box-shadow:'+SH+';font:600 16px '+F+';color:'+NV+';cursor:pointer}'+A+' .hrs button.on{background:'+OR+';color:#fff}',
A+' .mvbox,'+A+' .okb{padding:12px 14px;border-radius:14px;background:'+PO+';font:400 14px/1.35 '+F+';color:'+PT+'}',
A+' .bgo{min-height:52px;border:0;border-radius:12px;background:'+OR+';color:#fff;font:600 17px '+F+';cursor:pointer}'+A+' .bno{display:flex;align-items:center;justify-content:center;min-height:48px;border:0;border-radius:12px;background:#e3e8ee;color:'+NV+';font:600 16px '+F+';cursor:pointer}',
A+' .okv{justify-items:center;text-align:center;padding-top:24px}'+A+' .okv .bgo{width:100%}'+A+' .okc{display:flex;align-items:center;justify-content:center;width:76px;height:76px;border-radius:50%;background:#e7f6ed;color:#23804a}',
A+' .okv h3{margin:4px 0 0;font:700 21px/1.25 '+F+';color:'+NV+'}'+A+' .okw{margin:0;font:400 15px '+F+';color:'+GR+'}'+A+' .okb{width:100%;box-sizing:border-box}',
A+' .cch,'+A+' .fh{font:600 16px '+F+';color:'+NV+'}',
A+' .ccl{display:grid;gap:8px;max-height:260px;overflow-y:auto;padding:12px;border-radius:16px;background:#fff;box-shadow:'+SH+'}'+A+' .ccm{display:grid;gap:3px;font:400 15px/1.35 '+F+';color:'+NV+'}'+A+' .ccm small{font:400 12px '+F+';color:'+GR+'}',
A+' .rad{display:grid;gap:8px}'+A+' .rad button{display:flex;align-items:center;gap:10px;min-height:46px;padding:0 14px;border:0;border-radius:12px;background:#fff;box-shadow:'+SH+';font:400 16px '+F+';color:'+NV+';text-align:left;cursor:pointer}',
A+' .rad i{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 2px '+LG+'}'+A+' .rad .on i{box-shadow:inset 0 0 0 5px '+OR+'}',
A+' #cctx{width:100%;min-height:96px;padding:12px;border:0!important;border-radius:12px;background:#fff;box-shadow:'+SH+';font:400 16px/1.35 '+F+';color:'+NV+';resize:vertical;box-sizing:border-box}',
A+' .ccth:empty{display:none}',
/* задание 13ж, 13з */
A+' .cpx{cursor:default}',
A+' .tkf{display:grid;gap:10px;padding:16px;border-radius:16px;background:#fff;box-shadow:'+SH+'}'+A+' .tkf .fh small{margin-left:8px;font:400 13px '+F+';color:'+GR+'}',
A+' .tkto{display:grid;gap:8px}'+A+' .tkto button{display:flex;align-items:center;gap:12px;min-height:50px;padding:0 14px;border:0;border-radius:12px;background:'+BG+';font:400 17px '+F+';color:'+GR+';text-align:left;cursor:pointer}',
A+' .tkto i{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:6px;background:#dfe6ee;color:transparent}'+A+' .tkto .on{color:'+NV+';font-weight:600}'+A+' .tkto .on i{background:'+OR+';color:#fff}',
A+' #tktx{width:100%;min-height:96px;padding:12px;border:0!important;border-radius:12px;background:'+BG+';font:400 16px/1.35 '+F+';color:'+NV+';resize:none;box-sizing:border-box}',
A+' .tkph{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}'+A+' .tkph .fls{margin:0;gap:8px}',
A+' .tkad{display:flex;align-items:center;justify-content:center;width:84px;height:84px;border-radius:10px;background:'+BG+';color:'+GR+';cursor:pointer}',
A+' .tkdu{background:'+BG+';box-shadow:none}'+A+' .tkdu span{color:'+GR+'}',
A+' .tkl{display:grid;gap:10px;margin:0 0 12px}'+A+' .tkl:empty{display:none}',
A+' .tkc,'+A+' .tkb{display:grid;gap:8px;width:100%;padding:14px 16px;border:0;border-radius:16px;background:#fff;box-shadow:'+SH+';text-align:left;font:inherit;color:'+NV+';box-sizing:border-box}'+A+' .tkc{cursor:pointer}'+A+' .tkb{margin:0 0 4px}',
A+' .tkh{display:flex;justify-content:space-between;align-items:center;gap:8px}'+A+' .tkh b{font:700 16px '+F+'}'+A+' .tkh small,'+A+' .tkn,'+A+' .tkm{font:400 13px '+F+';color:'+GR+'}',
A+' .tkcs{display:flex;flex-wrap:wrap;align-items:center;gap:6px}'+A+' .tkcs small{font:400 14px '+F+';color:'+GR+'}'+A+' .tkcs i{font-style:normal;padding:3px 10px;border-radius:10px;background:'+PO+';color:'+PT+';font:600 14px '+F+'}',
A+' .tkx{font:400 15px/1.35 '+F+';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+A+' .tkbt{font:700 18px/1.3 '+F+'}',
A+' .ccdue{position:relative;display:flex;align-items:center;min-height:48px;padding:0 14px;border-radius:12px;background:#fff;box-shadow:'+SH+';font:400 16px '+F+';color:'+NV+'}'+A+' .ccdue input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}',
/* поручения 25–26 */
A+' .prh{cursor:default}'+A+' .prh[role=button]{cursor:pointer}'+A+' .prt{font:400 15px/1.35 '+F+';color:'+NV+'}'+A+' .prcm{padding:8px 10px;border-radius:10px;background:'+BG+';font:400 14px '+F+';color:'+NV+'}'+A+' .prcm small{display:block;color:'+GR+'}',
A+' .prn{margin:0;font:400 13px '+F+';color:'+GR+'}',
A+' #pv-pr .prc{box-shadow:'+SH+'}',
/* заказы 9 */
A+' .opl{background:'+OR+';border-radius:10px}'+A+' .opl.ok{background:#e3e8ee;color:'+GR+'}'+A+' .orb{font-style:normal;font-size:13px;font-weight:400;color:'+LG+'}',
A+' .pvchips button{border:0!important;border-radius:12px;background:#fff;box-shadow:'+SH+';color:'+NV+'}'+A+' .pvchips button.on{background:'+NV+';color:#fff}',
A+' #obody .oc{box-shadow:'+SH+'}'+A+' #obody .oc.open{box-shadow:0 0 0 2px '+OR+' inset,'+SH+'}',
/* карточка клиента: плашка ведёт в спецификацию */
A+' #fkc .fkcl{background:'+BG+'}'+A+' #fkc .fksp{cursor:pointer}',
/* 1–3: вход, «Кто ты?», коды */
'.pbox{border-radius:20px;box-shadow:0 0 12px rgba(15,30,46,.12)}.pbox .plg{display:flex;align-items:center;justify-content:center;width:52px;height:52px;margin:0 auto 10px;border-radius:50%;background:'+OR+';color:#fff}',
'.pbox .pfr{margin:0 0 6px;font:700 22px '+F+';color:'+NV+'}.pbox h1{font:600 22px '+F+';color:'+NV+'}',
'.pbox label{font:400 14px '+F+';color:'+GR+'}.pbox input{border:1px solid #dfe5ec!important;border-radius:12px;font:500 22px '+F+';color:'+NV+'}',
'.pbox .go{border-radius:12px;background:'+OR+'!important;font:600 18px '+F+'}',
'#pown{display:flex!important;align-items:center;justify-content:center;width:100%;min-height:46px;margin:10px 0 0!important;border-radius:12px!important;background:'+BG+'!important;color:'+NV+'!important;text-decoration:none!important;font:400 15px '+F+'!important}',
'.pfoot{font:400 13px '+F+';color:'+GR+'}',
'#kdlg{width:100vw;max-width:100vw;height:100%;max-height:100%;margin:0;border-radius:0;background:'+BG+'}',
'#kdlg .tt{flex-direction:row-reverse;justify-content:flex-end;gap:12px;padding:12px 16px;background:'+BG+';border:0;font:600 20px '+F+';color:'+NV+'}',
'#kdlg #kclose{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border:0;border-radius:12px;background:#fff;box-shadow:'+SH+';color:'+NV+'}',
'#kdlg .tb{padding:4px 16px 24px;max-width:640px;margin:0 auto}#kdlg h3{font:400 18px '+F+';color:'+NV+';margin:18px 0 8px}#kdlg .knote{font:400 14px '+F+';color:'+GR+'}',
'#kdlg .kf{display:grid;gap:8px}#kdlg .kf button[data-k=gen]{min-height:46px;border-radius:12px;background:'+OR+';font:400 16px '+F+'}',
'#kdlg .kr{border:0;border-radius:16px;background:#fff;box-shadow:'+SH+';padding:14px 14px 12px}#kdlg .kr b{font:400 17px '+F+';color:'+NV+'}#kdlg .kr .ks{font:400 13px '+F+';color:'+GR+'}#kdlg .kr .ks.y{color:#23804a}',
'#kdlg .kbtn{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}#kdlg .kbtn button{min-height:42px;border:0;border-radius:12px;background:'+BG+';color:'+NV+';font:400 16px '+F+'}#kdlg .kbtn button.g{background:#fde8e8;color:#c0392b}',
'#kemps{display:grid;gap:10px}#kemps label{display:flex;align-items:center;gap:10px;padding:14px;border:0!important;border-radius:16px;background:#fff;box-shadow:'+SH+';font:400 17px '+F+';color:'+NV+';cursor:pointer}#kemps label:has(input:checked){background:'+PO+'}#kemps input{accent-color:'+OR+'}',
'#kdlg .kbig{min-height:50px;border-radius:12px;background:'+OR+';font:600 17px '+F+'}'
].join('')+'</style>');
})();
document.head.insertAdjacentHTML('beforeend','<style id="pm61">'+'\n/* v61: точная сверка с Фигмой 318:2, экраны 1–3 */\n#plog .pbox{display:flex!important;flex-direction:column;gap:12px;padding:28px 20px 24px!important;border-radius:14px!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;border:0!important}\n#plog .pbox>*{margin:0!important}\n#plog .pbox .plg{width:52px;height:52px;border-radius:50%;background:#e79c6a;color:#fff;display:flex;align-items:center;justify-content:center;align-self:center}\n#plog .pfr{font:800 22px "Exo 2",Arial,sans-serif!important;color:#222f3c!important;text-align:center}\n#plog h1{font:600 22px "Exo 2",Arial,sans-serif!important;color:#222f3c!important;text-align:center;margin-bottom:4px!important}\n#plog #pf{display:flex;flex-direction:column;gap:12px;margin:0}\n#plog #pf label{display:flex;flex-direction:column;gap:6px;font:400 15px "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}\n#plog #pcode{border:1px solid #e3e8ee!important;border-radius:12px!important;padding:12px!important;font:400 22px "Exo 2",Arial,sans-serif!important;box-shadow:none!important;outline:0}\n#plog #pf .go{border:0!important;border-radius:13px!important;background:#e79c6a!important;color:#fff!important;padding:14px 16px!important;min-height:0!important;font:600 18px "Exo 2",Arial,sans-serif!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\n#plog #pown{display:block;width:100%;margin:0!important;border:0!important;border-radius:13px!important;background:#eef1f4!important;color:#222f3c!important;padding:12px 16px!important;font:400 15px "Exo 2",Arial,sans-serif!important;text-decoration:none!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\n#plog #pownm:empty{display:none}\n#plog .pfoot{font:400 13px "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important;text-align:center}\n#kdlg .tt{padding:8px 12px 0!important;font:600 20px "Exo 2",Arial,sans-serif!important}\n#kdlg #kclose{box-shadow:0 0 8px rgba(0,0,0,.09)!important}\n#kdlg .tb{padding:12px 12px 24px!important}\n#kdlg .kf{display:flex!important;flex-direction:column;gap:8px!important}\n#kdlg .kf button[data-k=gen]{height:42px!important;min-height:42px!important;width:100%;border-radius:13px!important;background:#e79c6a!important;color:#fff!important;font:400 15px "Exo 2",Arial,sans-serif!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;padding:0 12px!important}\n#kdlg h3{font:400 18px "Exo 2",Arial,sans-serif!important;color:#222f3c!important;margin:10px 0 10px!important}\n#kdlg .knote{font:400 15px "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}\n#kdlg .kr.kreg{display:flex!important;flex-direction:column;align-items:stretch!important;gap:8px!important;padding:10px 12px!important;border-radius:14px!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;margin:0 0 10px!important}\n#kdlg .kreg .kl{min-width:0}\n#kdlg .kreg .kl b,#kdlg .kreg .kc{font:400 16px "Exo 2",Arial,sans-serif!important;color:#222f3c!important}\n#kdlg .kreg .ks{font:400 13px "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important;margin-top:8px}\n#kdlg .kreg .ks.y{color:#2e8b57!important}\n#kdlg .kreg .kbtn{display:flex!important;gap:8px!important;margin:0!important;width:100%}\n#kdlg .kreg .kbtn button,#kdlg .kreg .kbtn button:not(.g){flex:1 1 0;min-height:0!important;height:auto!important;padding:9px 10px!important;border-radius:12px!important;background:#eef1f4!important;color:#222f3c!important;font:400 15px "Exo 2",Arial,sans-serif!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\n#kdlg .kreg .kbtn button.g{background:#fdeaea!important;color:#d63b3b!important}\n#kdlg .kreg .kmsg:empty{display:none}\n#kdlg.kwho .tt{display:none!important}\n#kdlg.kwho .tb{padding:0 0 24px!important;max-width:none!important}\n#kdlg .kwhd{display:flex;align-items:center;gap:10px;height:60px;padding:0 16px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05)}\n#kdlg .kwhome{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:#fff;box-shadow:0 0 8px rgba(0,0,0,.09);color:#222f3c}\n#kdlg .kwhd span{display:flex;flex-direction:column;line-height:1.2}\n#kdlg .kwhd b{font:800 18px "Exo 2",Arial,sans-serif;color:#222f3c}\n#kdlg .kwhd small{font:400 13px "Exo 2",Arial,sans-serif;color:#5b6b7c}\n#kdlg .kwt{font:600 26px "Exo 2",Arial,sans-serif;color:#222f3c;margin:12px 12px 0}\n#kdlg.kwho .knote{font-size:16px!important;margin:12px!important}\n#kdlg.kwho #kemps{display:flex;flex-direction:column;gap:12px;padding:0 12px}\n#kdlg.kwho #kemps label{display:block;border:0!important;background:#fff;border-radius:14px;padding:16px 18px!important;box-shadow:0 0 5px rgba(0,0,0,.05);font:400 18px "Exo 2",Arial,sans-serif!important;color:#222f3c;cursor:pointer}\n#kdlg.kwho #kemps label.on{background:#fff4ea}\n#kdlg.kwho #kemps input{position:absolute;opacity:0;pointer-events:none}\n#kdlg.kwho #knmw,#kdlg.kwho #kbsave,#kdlg.kwho #kbm{margin:12px!important}\n'+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm61o">'+'\n/* v61: экран 9 «Заказы» по Фигме 318:3 */\n.pm-cab .pvbar{display:flex;align-items:center;gap:12px;padding:8px 0 0;margin:0 -4px 4px}\n.pm-cab .pvbk{display:flex;align-items:center;justify-content:center;width:40px;height:40px;flex:0 0 40px;border:0;border-radius:12px;background:#fff;box-shadow:0 0 8px rgba(0,0,0,.09);color:#222f3c;padding:0;cursor:pointer}\n.pm-cab .pvbar span{font:600 20px "Exo 2",Arial,sans-serif;color:#222f3c}\n.pm-cab #pv-ord .pvtop{margin:0 0 4px!important;padding-top:4px}\n.pm-cab #pv-ord #pvnew{height:50px!important;min-height:50px!important;border:0!important;border-radius:13px!important;background:#e79c6a!important;color:#fff!important;font:600 17px "Exo 2",Arial,sans-serif!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\n.pm-cab #pv-ord .pvchips{display:flex!important;flex-wrap:wrap!important;gap:8px 7px!important;padding:4px 0 8px!important;margin:0!important}\n.pm-cab #pv-ord .pvchips button,.pm-cab #pv-ord .pvchips button[disabled]{display:flex;align-items:center;gap:6px;height:44px!important;min-height:44px!important;padding:0 12px!important;border:0!important;border-radius:12px!important;background:#e4e9f0!important;color:#222f3c!important;opacity:1!important;font:600 16px "Exo 2",Arial,sans-serif!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\n.pm-cab #pv-ord .pvchips button[data-och="6"]{background:#ffe4ec!important}\n.pm-cab #pv-ord .pvchips button.on{background:#222f3c!important;color:#fff!important}\n.pm-cab #pv-ord .pvchips .cn{margin:0!important;opacity:1!important;font:700 15px "Exo 2",Arial,sans-serif;color:#5b6b7c}\n.pm-cab #pv-ord .pvchips button.on .cn{color:#e79c6a}\n.pm-cab .oc,.pm-cab #obody .oc,.pm-cab .oc.open,.pm-cab #obody .oc.open{border:0!important;border-radius:14px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;margin:0 0 10px!important;overflow:hidden}\n.pm-cab .oc .ohd{display:flex!important;flex-direction:column;gap:6px;padding:10px 12px!important}\n.pm-cab .oc .oh1,.pm-cab .oc .oh2{display:flex!important;align-items:center;gap:8px;width:100%;margin:0!important}\n.pm-cab .oc .oh2{align-items:baseline}\n.pm-cab .oc .ocn{flex:1 1 auto;min-width:0;font:400 16px "Exo 2",Arial,sans-serif!important;color:#222f3c!important}\n.pm-cab .oc .opl{padding:4px 10px!important;border-radius:8px!important;background:#e79c6a!important;color:#fff!important;font:700 13px "Exo 2",Arial,sans-serif!important}\n.pm-cab .oc .opl.ok{background:#eef1f4!important;color:#5b6b7c!important}\n.pm-cab .oc .omt{flex:1 1 auto;font:400 13px "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}\n.pm-cab .oc .opr{font:600 15px "Exo 2",Arial,sans-serif!important;color:#222f3c!important;white-space:nowrap}\n.pm-cab .oc .orb{font:400 12px "Exo 2",Arial,sans-serif!important;color:#99a6b2!important;font-style:normal}\n.pm-cab .oc.open .oli{display:flex!important;flex-direction:column;gap:4px;width:100%;margin:0!important;padding:10px 0 0!important;border-top:1px solid #e3e8ee!important;list-style:none;font:400 15px "Exo 2",Arial,sans-serif!important;color:#222f3c!important}\n.pm-cab .oc .oli li{margin:0!important}\n.pm-cab .oc .oli li::before{content:"• "}\n.pm-cab .oc.open .odt{display:block!important;padding:0 12px 10px!important}\n.pm-cab .oc .oact{margin:4px 0 0!important}\n'+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm64">'+'\n/* v64: экран 4 «Найди клиента» и нижняя панель по Фигме 319:6 / 318:127 */\nbody.pm-cab #fk .wrap{padding:16px!important}\nbody.pm-cab #fk .fkh{margin:0 0 6px!important;font:600 24px/1.2 "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important}\nbody.pm-cab #fk .fkp{margin:0 0 12px!important;font:400 14px/1.3 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab #fk .fksr{height:56px;min-height:56px!important;padding:0 14px!important;margin:0 0 12px!important;gap:10px!important;border:1px solid #dbe4ee!important;border-radius:12px!important;background:#fff!important;box-shadow:none!important;color:#5b6b7c}\nbody.pm-cab #fk .fksr svg{width:20px;height:20px}\nbody.pm-cab #fk .fksr input{font:400 19px "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important;padding:0!important}\nbody.pm-cab #fk .fkn{margin:0 0 12px!important;font:400 16px "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important}\nbody.pm-cab #fk .fkcl{gap:8px!important;padding:18px!important;margin:0 0 12px!important;border:0!important;border-radius:14px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\nbody.pm-cab #fk .fkcl b{font:600 20px/1.2 "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important}\nbody.pm-cab #fk .fkcl span{font:300 13px/1.2 "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important}\nbody.pm-cab #pmhi p{font:400 15px/1.3 "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important}\nbody.pm-cab #pmhi{background:#fff4ea!important}\nbody.pm-cab #pmnav{padding:6px!important;gap:6px!important;border:0!important;border-radius:22px!important;background:#fff!important;box-shadow:0 8px 28px rgba(10,31,51,.22)!important}\nbody.pm-cab #pmnav button{min-height:62px!important;gap:2px!important;border-radius:16px!important;background:none!important;color:#5b6b7c!important;box-shadow:none!important;font:700 16px/1.25 "Exo 2",Arial,sans-serif!important}\nbody.pm-cab #pmnav button>span:last-child{font:700 16px/1.25 "Exo 2",Arial,sans-serif!important}\nbody.pm-cab #pmnav button.on{background:#e79c6a!important;color:#fff!important;box-shadow:0 4px 12px rgba(245,135,62,.45)!important}\nbody.pm-cab #pmnav .nic svg{width:26px!important;height:26px!important}\nbody.pm-cab #pmnav .pvn{top:-6px!important;right:-22px!important;min-width:24px!important;height:24px!important;padding:0 6px!important;border:1.4px solid #fff!important;border-radius:12px!important;background:#e3262f!important;color:#fff!important;font:800 12px/21px "Exo 2",Arial,sans-serif!important}\n'+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm65">'+'\n/* v65: экран 5 «Карточка клиента» по Фигме 319:57; нижняя панель: плашка r14 с микротенью */\nbody.pm-cab #fk .fkgo{height:50px;min-height:50px!important;margin:0 0 12px!important;border-radius:13px!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:600 17px "Exo 2",Arial,sans-serif!important}\nbody.pm-cab #pmnav{border-radius:14px!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\nbody.pm-cab #pmnav button.on{box-shadow:0 0 5px rgba(0,0,0,.05)!important}\n'+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm66">'+'\n/* v66: поле поиска без рамки фокуса (правило: без обводок) */\nbody.pm-cab #fk .fksr input,body.pm-cab #fk .fksr input:focus,body.pm-cab #fk .fksr input:focus-visible{outline:none!important;border:0!important;box-shadow:none!important;background:transparent!important}\n'+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm68">'+"\n/* v68: \u044d\u043a\u0440\u0430\u043d\u044b 13\u201313\u0435 \u00ab\u0417\u0430\u0434\u0430\u0447\u0438\u00bb \u043f\u043e \u0424\u0438\u0433\u043c\u0435 */\n/* \u0413\u0440\u0443\u043f\u043f\u0430 B \u2014 \u0424\u0438\u0433\u043c\u0430 13 \u00ab\u0417\u0430\u0434\u0430\u0447\u0438: \u0441\u043f\u0438\u0441\u043e\u043a\u00bb (319:711), 13\u0432 \u00ab5 \u0432\u044b\u0435\u0437\u0434\u043e\u0432\u00bb (348:2),\n   13\u0433 \u00ab\u044f\u0437\u044b\u0447\u043e\u043a \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043d\u043e\u0433\u043e\u00bb (395:2), 13\u0434 \u00ab\u044f\u0437\u044b\u0447\u043e\u043a \u0437\u0430\u043f\u043b\u0430\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u043e\u0433\u043e\u00bb (395:336),\n   13\u0435 \u00ab\u043e\u043a\u043e\u0448\u043a\u043e \u0441 \u043a\u043e\u043d\u0442\u0430\u043a\u0442\u0430\u043c\u0438\u00bb (402:2). \u0422\u043e\u043b\u044c\u043a\u043e CSS, \u0440\u0430\u0437\u043c\u0435\u0442\u043a\u0430 partner.js \u043d\u0435 \u043c\u0435\u043d\u044f\u043b\u0430\u0441\u044c.\n   \u0428\u0430\u043f\u043a\u0430 (#pmhead) \u0438 \u043d\u0438\u0436\u043d\u044f\u044f \u043f\u0430\u043d\u0435\u043b\u044c (#pmnav) \u043d\u0435 \u0442\u0440\u043e\u0433\u0430\u044e\u0442\u0441\u044f. */\n\n/* --- \u044d\u043a\u0440\u0430\u043d: \u0444\u043e\u043d \u0438 \u043f\u043e\u043b\u044f \u043a\u0430\u043a \u0432 \u043c\u0430\u043a\u0435\u0442\u0435 (\u0441\u043f\u0438\u0441\u043e\u043a: px 12) --- */\nbody.pm-cab #pv-task.wrap{padding-top:0!important;padding-left:12px!important;padding-right:12px!important}\nbody.pm-cab #pv-task>.pvtop{display:none!important}\n\n/* --- \u043f\u043b\u0430\u0448\u043a\u0430 \u0441\u043f\u0435\u0446\u0438\u0444\u0438\u043a\u0430\u0446\u0438\u0438 (13) --- */\nbody.pm-cab #tlist .spc{display:grid!important;gap:8px!important;margin:0 0 12px!important;padding:18px 18px 16px!important;border:0!important;border-radius:14px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;text-align:left;outline:none}\nbody.pm-cab #tlist .spc .spn{font:600 20px/1.25 \"Exo 2\",Arial,sans-serif!important;color:#0f1e2e!important;word-break:break-word}\nbody.pm-cab #tlist .spc .spno{display:flex;align-items:center;gap:8px;font:300 13px/1.25 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist .spc .mk{display:inline-flex!important;align-items:center;gap:6px!important;justify-self:start;padding:4px 10px!important;border-radius:99px!important;background:#fff0e2!important;color:#b45309!important;font:400 15px/1.25 \"Exo 2\",Arial,sans-serif!important;white-space:nowrap}\nbody.pm-cab #tlist .spc .mk svg{width:14px;height:14px;flex:none}\nbody.pm-cab #tlist .spc .spf{font:300 13px/1.25 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\n\n/* --- \u043f\u043e\u043b\u043e\u0441\u043a\u0430 \u0432\u044b\u0435\u0437\u0434\u043e\u0432: \u0447\u0451\u0440\u0442\u043e\u0447\u043a\u0438 8px, r4, \u0437\u0430\u0437\u043e\u0440 6px, \u0432\u0441\u0435 \u043e\u0434\u0438\u043d\u0430\u043a\u043e\u0432\u043e\u0439 \u0448\u0438\u0440\u0438\u043d\u044b --- */\nbody.pm-cab #tlist .spc .pg{gap:6px!important;margin:-28px 0!important}\nbody.pm-cab #tlist .spc .pg:has(i.on){margin:-28px 0!important}\nbody.pm-cab #tlist .spc .pg i::after{left:0!important;right:0!important;top:28px;height:8px;border-radius:4px;background:#dbe4ee}\nbody.pm-cab #tlist .spc .pg i.ok::after{background:#3dab6b}\n/* \u043d\u0430\u0436\u0430\u0442\u0430\u044f \u0447\u0451\u0440\u0442\u043e\u0447\u043a\u0430 (13\u0433/13\u0434): 12px, r6; \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043d\u044b\u0439 \u2014 \u0437\u0435\u043b\u0451\u043d\u0430\u044f, \u0437\u0430\u043f\u043b\u0430\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0439 \u2014 \u0440\u043e\u0437\u043e\u0432\u0430\u044f */\nbody.pm-cab #tlist .spc .pg i.on::after{top:26px;height:12px;border-radius:6px;background:#faccd9}\nbody.pm-cab #tlist .spc .pg i.ok.on::after{background:#3dab6b}\n/* 4+ \u0432\u044b\u0435\u0437\u0434\u043e\u0432 (13\u0432): \u0448\u0438\u0440\u0438\u043d\u0430 \u043a\u0430\u043a \u0443 \u0442\u0440\u0451\u0445, \u043f\u043e\u043b\u043e\u0441\u043a\u0430 \u0443\u0445\u043e\u0434\u0438\u0442 \u043f\u043e\u0434 \u043f\u0440\u0430\u0432\u044b\u0439 \u043a\u0440\u0430\u0439 \u043f\u043b\u0430\u0448\u043a\u0438 \u0438 \u043a\u0440\u0443\u0442\u0438\u0442\u0441\u044f */\nbody.pm-cab #tlist .spc .pg.many{margin-right:-18px!important}\nbody.pm-cab #tlist .spc .pg.many i{flex:0 0 calc((100% - 30px) / 3)!important}\nbody.pm-cab #tlist .spc .pg.many i:last-child{margin-right:18px}\n\n/* --- \u044f\u0437\u044b\u0447\u043e\u043a \u0432\u044b\u0435\u0437\u0434\u0430 (13\u0433/13\u0434): \u0434\u0432\u0430 \u0431\u043b\u043e\u043a\u0430 \u0441 \u0437\u0430\u0437\u043e\u0440\u043e\u043c 8px, \u0443\u043a\u0430\u0437\u0430\u0442\u0435\u043b\u044c \u043f\u043e\u0434 \u0447\u0451\u0440\u0442\u043e\u0447\u043a\u043e\u0439 --- */\nbody.pm-cab #tlist .spc .vpop{display:block!important;position:relative!important;margin:8px 0 0!important;padding:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}\nbody.pm-cab #tlist .spc .vpop .vtail{position:absolute;top:-7px;width:16px;height:8px;border:0!important;transform:none!important;background:#fff1f4!important;clip-path:polygon(50% 0,93.3% 100%,6.7% 100%)}\nbody.pm-cab #tlist .spc .vpop.ok .vtail{background:#ecf9f1!important}\n/* \u0431\u043b\u043e\u043a 1: \u0441\u0432\u0435\u0434\u0435\u043d\u0438\u044f (\u0444\u043e\u043d #fff1f4 / #ecf9f1, r14, pt14 pb16 px12, \u0437\u0430\u0437\u043e\u0440 10) */\nbody.pm-cab #tlist .spc .vpop>:not(.vtail):not(.vsh){margin:0!important;padding:0 12px 10px!important;background:#fff1f4}\nbody.pm-cab #tlist .spc .vpop.ok>:not(.vtail):not(.vsh){background:#ecf9f1}\nbody.pm-cab #tlist .spc .vpop>.vph{padding-top:14px!important;border-radius:14px 14px 0 0}\nbody.pm-cab #tlist .spc .vpop>:nth-last-child(2):not(.vtail):not(.vsh),\nbody.pm-cab #tlist .spc .vpop>:last-child:not(.vtail):not(.vsh){padding-bottom:16px!important;border-radius:0 0 14px 14px}\nbody.pm-cab #tlist .spc .vpop>.vph:nth-last-child(2),\nbody.pm-cab #tlist .spc .vpop>.vph:last-child{border-radius:14px}\nbody.pm-cab #tlist .spc .vph{display:flex!important;align-items:center;justify-content:flex-start!important;gap:8px!important}\nbody.pm-cab #tlist .spc .vph b{font:600 16px \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist .spc .vbd{flex:none;padding:3px 8px!important;border-radius:8px!important;background:#fadbe3!important;color:#b24d6b!important;font:500 13px \"Exo 2\",Arial,sans-serif!important}\nbody.pm-cab #tlist .spc .vpop.ok .vbd{background:#ccedd9!important;color:#248c52!important}\nbody.pm-cab #tlist .spc .vpd{display:flex!important;align-items:center;gap:8px!important;font:400 15px \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist .spc .vpd svg,body.pm-cab #tlist .spc .vpp svg{width:16px!important;height:16px!important;flex:none;color:#222f3c!important}\nbody.pm-cab #tlist .spc .vpp{display:flex!important;align-items:center!important;gap:8px!important;color:#222f3c!important}\nbody.pm-cab #tlist .spc .vpp span{display:flex!important;flex-direction:column;gap:0!important;min-width:0}\nbody.pm-cab #tlist .spc .vpp b{font:400 15px \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist .spc .vpp small{display:block;font:300 13px \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\n/* \u0431\u043b\u043e\u043a 2: \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f (\u0444\u043e\u043d #fce3ea / #dcf2e5, r14, pt14 pb16 px12, \u0437\u0430\u0437\u043e\u0440 10) */\nbody.pm-cab #tlist .spc .vpop>.vsh{display:grid!important;gap:10px!important;margin:8px 0 0!important;padding:14px 12px 16px!important;border-radius:14px;background:#fce3ea!important}\nbody.pm-cab #tlist .spc .vpop.ok>.vsh{background:#dcf2e5!important}\nbody.pm-cab #tlist .spc .vpop .vpl{display:grid!important;grid-template-columns:1fr 1fr;gap:8px!important}\nbody.pm-cab #tlist .spc .vpop .vpl.one{grid-template-columns:1fr}\nbody.pm-cab #tlist .spc .vpop .pill{display:flex!important;align-items:center;justify-content:center;gap:6px!important;height:44px!important;min-height:44px!important;padding:0 6px!important;border:0!important;border-radius:12px!important;background:rgba(255,255,255,.65)!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;color:#3a4350!important;font:600 14px \"Exo 2\",Arial,sans-serif!important}\nbody.pm-cab #tlist .spc .vpop .pill svg{width:18px;height:18px;flex:none}\nbody.pm-cab #tlist .spc .vpop .vtk{display:flex!important;align-items:center;justify-content:center;gap:8px!important;height:44px!important;min-height:44px!important;padding:0 6px!important;border:0!important;border-radius:12px!important;background:#5fa97e!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;color:#fff!important;font:600 15px \"Exo 2\",Arial,sans-serif!important}\nbody.pm-cab #tlist .spc .vpop .vtk svg{width:18px;height:18px;flex:none}\nbody.pm-cab #tlist .spc .vpop .vdo{height:44px!important;min-height:44px!important;padding:0 6px!important;border:0!important;border-radius:12px!important;background:#e79c6a!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;color:#fff!important;font:600 16px \"Exo 2\",Arial,sans-serif!important;opacity:1!important}\n/* \u00ab\u0412\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043e\u00bb \u043d\u0435\u0430\u043a\u0442\u0438\u0432\u043d\u0430\u044f (13\u0433) */\nbody.pm-cab #tlist .spc .vpop .vdo:disabled{background:#ecdfd6!important;color:#b2998b!important;box-shadow:none!important;opacity:1!important}\n\n/* --- \u043e\u043a\u043e\u0448\u043a\u043e \u00ab\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u044b \u043a\u043b\u0438\u0435\u043d\u0442\u0430\u00bb (13\u0435) --- */\nbody.pm-cab #tlist .spc .vcon{display:flex!important;flex-direction:column;align-items:stretch;gap:12px!important;margin:0!important;padding:14px 14px 16px!important;border:0!important;border-radius:14px!important;background:#eef3f8!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\nbody.pm-cab #tlist .spc .vcon b{font:600 16px \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist .spc .vcon p{display:flex!important;flex-direction:column;gap:2px!important;margin:0!important;font:400 16px \"Exo 2\",Arial,sans-serif!important;color:#0f1e2e!important;word-break:break-word}\nbody.pm-cab #tlist .spc .vcon small{font:300 13px \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab #tlist .spc .vcon a{color:#0f1e2e!important;text-decoration:none!important}\n.vcon .vct{display:flex;flex-direction:column;gap:0;padding:2px 0}\n.vcon .vct+.vct{margin-top:6px}\n.vcon .vcw{font:300 13px \"Exo 2\",Arial,sans-serif;font-style:normal;color:#5b6b7c}\n"+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm69">'+"\n/* v69: \u044d\u043a\u0440\u0430\u043d\u044b 10\u201312 \u0432\u0438\u0442\u0440\u0438\u043d\u0430 7\u0413, 7\u0413-1, 7\u0413-2 \u043f\u043e \u0424\u0438\u0433\u043c\u0435 */\n/* ==== \u0413\u0440\u0443\u043f\u043f\u0430 A: \u0432\u0438\u0442\u0440\u0438\u043d\u0430 \u043f\u043e \u0424\u0438\u0433\u043c\u0435 318:169 (7\u0413), 318:288 (7\u0413-1), 318:462 (7\u0413-2) ==== */\n/* \u0422\u043e\u043b\u044c\u043a\u043e \u0432\u0438\u0442\u0440\u0438\u043d\u0430 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u0449\u0438\u043a\u0430: body.pm-cab.pm-vit. \u0428\u0430\u043f\u043a\u0443 \u0438 #pmnav \u043d\u0435 \u0442\u0440\u043e\u0433\u0430\u0435\u043c. */\n\n/* --- \u043e\u0431\u0449\u0438\u0439 \u0440\u0438\u0442\u043c: \u043f\u043b\u0430\u0448\u043a\u0430 \u00ab\u0417\u0430\u043a\u0430\u0437 \u043d\u0430\u00bb \u0441\u0440\u0430\u0437\u0443 \u043f\u043e\u0434 \u0448\u0430\u043f\u043a\u043e\u0439, \u043e\u0442\u0441\u0442\u0443\u043f \u0434\u043e \u0442\u043e\u0432\u0430\u0440\u043e\u0432 10px --- */\nbody.pm-cab:not(.pm-lock).pm-vit #vfor .wrap{padding-top:0!important;padding-bottom:10px!important}\nbody.pm-cab:not(.pm-lock).pm-vit:not(.pm-vc) #catalog{padding-top:0!important}\n/* \u0437\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0440\u0430\u0437\u0434\u0435\u043b\u0430 \u0432 \u0424\u0438\u0433\u043c\u0435 \u043d\u0435 \u043f\u043e\u043a\u0430\u0437\u0430\u043d (\u0440\u0430\u0437\u0434\u0435\u043b \u0443\u0436\u0435 \u0441\u0442\u043e\u0438\u0442 \u0432 \u0448\u0430\u043f\u043a\u0435 \u043f\u043e\u0441\u043b\u0435 \u00ab\u0412\u0438\u0442\u0440\u0438\u043d\u0430 |\u00bb) */\nbody.pm-cab:not(.pm-lock).pm-vit:not(.pm-vc) #catalog .res{display:none!important}\n\n/* --- \u043f\u043b\u0430\u0448\u043a\u0430 \u00ab\u0417\u0430\u043a\u0430\u0437 \u043d\u0430\u00bb (318:178) --- */\nbody.pm-cab:not(.pm-lock).pm-vit .vfb{gap:12px!important;padding:12px 16px!important;background:#fff4ea!important;border:0!important;border-radius:14px!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\nbody.pm-cab:not(.pm-lock).pm-vit .vfb>span{display:flex;flex-direction:column;gap:2px;min-width:0}\nbody.pm-cab:not(.pm-lock).pm-vit .vfb small{font:400 13px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab:not(.pm-lock).pm-vit .vfb b{font:600 16px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #vfch{font:600 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#e79c6a!important}\n\n/* --- \u0441\u0435\u0442\u043a\u0430 \u0442\u043e\u0432\u0430\u0440\u043e\u0432: \u043c\u0435\u0436\u0434\u0443 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430\u043c\u0438 10px, \u0442\u0435\u043d\u0438 \u043d\u0435 \u043e\u0431\u0440\u0435\u0437\u0430\u044e\u0442\u0441\u044f --- */\nbody.pm-cab:not(.pm-lock).pm-vit #grid{gap:10px!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .card.vc{margin:0!important;overflow:visible!important;border:0!important;box-shadow:none!important;background:none!important}\n\n/* --- \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u0442\u043e\u0432\u0430\u0440\u0430 (318:184 / 318:206 / 318:240) --- */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vmain{padding:8px 12px!important;background:#fff!important;border:0!important;border-radius:14px!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;overflow:hidden}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vtop{grid-template-columns:88px minmax(0,1fr)!important;gap:10px!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vtop:has(.vadd){gap:12px!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .card .vph{width:88px!important;height:88px!important;border-radius:10px;overflow:hidden}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vph img{width:88px!important;height:88px!important;object-fit:contain;border-radius:10px}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vph .nop{width:88px!important;height:88px!important;border-radius:10px}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .card .vbd .nm{font:400 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .card .buy{margin:3px 0 0!important;padding:0!important}\n\n/* \u0446\u0435\u043d\u0430 (\u0442\u043e\u0432\u0430\u0440 \u043d\u0435 \u0432 \u043a\u043e\u0440\u0437\u0438\u043d\u0435): 15px, \u20bd 12px \u0442\u043e\u0433\u043e \u0436\u0435 \u0446\u0432\u0435\u0442\u0430 */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vpr{margin:0 0 3px!important;font:600 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vpr .vrb{margin-left:4px!important;font:600 12px \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\n/* \u00ab\u0412 \u043a\u043e\u0440\u0437\u0438\u043d\u0443\u00bb 318:245 */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vadd{display:flex;align-items:center;justify-content:center;width:100%;min-height:30px!important;height:auto;padding:6px 18px!important;border:0!important;border-radius:12px!important;background:#e79c6a!important;color:#fff!important;font:600 15px/1.2 \"Exo 2\",Arial,sans-serif!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\n\n/* \u043a\u043e\u043b\u0438\u0447\u0435\u0441\u0442\u0432\u043e 318:188: 132\u00d732, \u043a\u043d\u043e\u043f\u043a\u0438 32\u00d726 */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vq{box-sizing:border-box;width:132px!important;height:32px!important;min-height:32px!important;padding:0 3px!important;background:#fff!important;border:1px solid #dbe4ee!important;border-radius:12px!important;box-shadow:none!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vq button{width:32px!important;height:26px!important;padding:0!important;border:0!important;border-radius:8px!important;background:#e79c6a!important;color:#fff!important;font:700 15px/1 \"Exo 2\",Arial,sans-serif!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vq span{flex:1;min-width:0;padding:0!important;text-align:center;font:600 15px/1 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\n\n/* \u0441\u0442\u0440\u043e\u043a\u0438 \u00ab\u0426\u0435\u043d\u0430 \u0431\u0435\u0437 \u0441\u043a\u0438\u0434\u043a\u0438\u00bb / \u00ab\u0426\u0435\u043d\u0430 \u0441\u043e \u0441\u043a\u0438\u0434\u043a\u043e\u0439\u00bb: \u0441\u0443\u043c\u043c\u044b 15px, \u20bd 12px */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vrw{gap:4px!important;margin:3px 0 0!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vrw>span{gap:4px!important;font:400 13px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vrw .vg,body.pm-cab:not(.pm-lock).pm-vit #grid .vrw .vdf{font:600 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important;border:0!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vrw .vrb{margin-left:4px!important;font:400 12px \"Exo 2\",Arial,sans-serif!important;font-style:normal;color:#8a96a3!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vdp{box-sizing:border-box;width:30px!important;height:28px!important;padding:0 7px!important;border:1px solid #dbe4ee!important;border-radius:9px!important;background:#fff!important;text-align:right!important;font:600 15px \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important;box-shadow:none!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vpc{font:400 13px \"Exo 2\",Arial,sans-serif!important;color:#8a96a3!important}\n\n/* --- \u043f\u043e\u0434\u0432\u0430\u043b \u00ab\u0415\u0441\u0442\u044c \u0430\u043d\u0430\u043b\u043e\u0433\u0438\u00bb 318:230 --- */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vanh{margin:8px -12px -8px!important;border-top:1px solid #e3e8ee!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vah{padding:10px 12px!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vah>span:first-child{gap:8px!important;font:400 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#6b7785!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcn{box-sizing:border-box;width:22px!important;height:22px!important;border:1px solid #2e8b57!important;font:700 13px \"Exo 2\",Arial,sans-serif!important;color:#2e8b57!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vai{font:400 13px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vai b{font:600 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#2e8b57!important;border:0!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vai b .vrb{margin-left:4px!important;font:400 12px \"Exo 2\",Arial,sans-serif!important;color:#8a96a3!important}\n\n/* --- \u043e\u0442\u043a\u0440\u044b\u0442\u044b\u0435 \u0430\u043d\u0430\u043b\u043e\u0433\u0438 7\u0413-1 (318:387 / 318:360): \u0437\u0430\u0437\u043e\u0440 6px, \u043f\u0435\u0440\u0441\u0438\u043a\u043e\u0432\u044b\u0435 \u043f\u043b\u0430\u0448\u043a\u0438 --- */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vanw{gap:6px!important;margin-top:6px!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vap{background:#fff!important;border:0!important;border-radius:14px!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;overflow:hidden}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vat{grid-template-columns:88px minmax(0,1fr)!important;gap:10px!important;padding:8px 12px!important;background:#fff4ea!important;color:#222f3c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vaph{width:88px;height:88px}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vaph img{width:88px!important;height:88px!important;object-fit:contain;border-radius:10px!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vabd{gap:4px!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vatg{font:700 13px/1.2 \"Exo 2\",Arial,sans-serif!important;letter-spacing:.78px;text-transform:uppercase;color:#b45309!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vanm{font:400 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vaa{font:400 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .var{align-items:baseline!important;gap:18px!important;margin-top:2px!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .var>span{font:400 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .var>span b{font:600 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#0f1e2e!important}\n/* \u0446\u0435\u043d\u0430 \u0430\u043d\u0430\u043b\u043e\u0433\u0430: \u0431\u0435\u0437 \u043f\u0443\u043d\u043a\u0442\u0438\u0440\u0430, 15px, \u20bd 12px */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vapp{margin-left:auto;font:600 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important;border:0!important;border-bottom:0!important;text-decoration:none!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vapp .vrb{margin-left:4px!important;font:400 12px \"Exo 2\",Arial,sans-serif!important;color:#8a96a3!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vat .vai{margin-top:2px;text-align:right}\n\n/* --- \u043a\u0430\u043b\u044c\u043a\u0443\u043b\u044f\u0442\u043e\u0440 \u0430\u043d\u0430\u043b\u043e\u0433\u0430 7\u0413-2 (318:562) --- */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vac{display:grid;gap:5px;padding:8px 12px!important;background:#fff!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcr{min-height:26px!important;margin:0!important;gap:8px!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcr>span:first-child{font:400 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcr small{font:300 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcv{gap:0!important;justify-content:flex-end}\n/* \u043f\u043e\u043b\u044f: \u20bd 90px, % 50px, \u0432\u044b\u0441\u043e\u0442\u0430 26, \u0440\u0430\u0434\u0438\u0443\u0441 12 */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vci{box-sizing:border-box;width:90px!important;height:26px!important;padding:0 10px!important;border:1px solid #dbe4ee!important;border-radius:12px!important;background:#fff!important;text-align:right!important;font:600 15px \"Exo 2\",Arial,sans-serif!important;color:#0f1e2e!important;box-shadow:none!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vci[data-cf=dp],body.pm-cab:not(.pm-lock).pm-vit #grid .vci[data-cf=bp]{width:50px!important}\n/* \u0437\u043d\u0430\u0447\u0435\u043d\u0438\u044f \u0431\u0435\u0437 \u043f\u043e\u043b\u044f: \u0442\u0435 \u0436\u0435 \u043a\u043e\u043b\u043e\u043d\u043a\u0438, \u0432\u044b\u0440\u0430\u0432\u043d\u0438\u0432\u0430\u043d\u0438\u0435 \u0432\u043f\u0440\u0430\u0432\u043e */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcv b{display:inline-block;width:90px;text-align:right;font:600 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#0f1e2e;border:0!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcv[data-f=eco] b:first-child{width:50px}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcv b.vred{color:#c0606a!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcv b.vgn{color:#2e8b57!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcv b[data-f=b1]{color:#12a150!important}\n/* \u0437\u043d\u0430\u043a\u0438: \u20bd 12px, % 13px, \u043a\u043e\u043b\u043e\u043d\u043a\u0430 12px, \u0437\u0430\u0437\u043e\u0440 \u043a \u043f\u043e\u043b\u044e 3px, \u043c\u0435\u0436\u0434\u0443 \u043a\u043e\u043b\u043e\u043d\u043a\u0430\u043c\u0438 8px */\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcv .vrb{display:inline-block;width:12px;margin:0 0 0 3px!important;text-align:left;font:400 12px \"Exo 2\",Arial,sans-serif!important;font-style:normal;color:#8a96a3!important}\nbody.pm-cab:not(.pm-lock).pm-vit #grid .vcv .vrb:not(:last-child){margin-right:8px!important;font-size:13px!important}\n\n/* --- \u0442\u0451\u043c\u043d\u0430\u044f \u043a\u043e\u0440\u0437\u0438\u043d\u0430 318:273 --- */\nbody.pm-cab:not(.pm-lock).pm-vit #vcart:not([hidden]){padding:12px 16px 10px!important;border-radius:18px!important;background:#222f3c!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\nbody.pm-cab:not(.pm-lock).pm-vit #vcart .vr{gap:8px!important;margin:0 0 8px!important;font:400 14px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#b8c2cc!important}\nbody.pm-cab:not(.pm-lock).pm-vit #vcart .vr b{font:600 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#fff!important}\nbody.pm-cab:not(.pm-lock).pm-vit #vcart .vt{gap:8px!important;margin-top:0!important;padding-top:8px!important;border-top:1px solid #3a4a5a!important}\nbody.pm-cab:not(.pm-lock).pm-vit #vcart .vt small{font:400 13px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#b8c2cc!important}\nbody.pm-cab:not(.pm-lock).pm-vit #vcart .vt b{font:700 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#fff!important}\nbody.pm-cab:not(.pm-lock).pm-vit #vcart .vrb{margin-left:4px!important;font-size:12px!important;font-weight:inherit!important;font-style:normal;color:inherit!important}\nbody.pm-cab:not(.pm-lock).pm-vit #vcart #vgo{min-height:0!important;padding:13px 22px!important;border:0!important;border-radius:13px!important;background:#e79c6a!important;color:#fff!important;font:600 17px/1.2 \"Exo 2\",Arial,sans-serif!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\n"+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm70">'+"\n/* v70: \u044d\u043a\u0440\u0430\u043d\u044b 13\u0436, 13\u0437, 23, 24 \u0437\u0430\u0434\u0430\u043d\u0438\u0435 \u0438 \u0447\u0430\u0442 \u043f\u043e \u0424\u0438\u0433\u043c\u0435 */\n/* ===== \u0413\u0440\u0443\u043f\u043f\u0430 C: \u0424\u0438\u0433\u043c\u0430 13\u0436 (404:2), 13\u0437 (404:146), 23 (319:1922), 24 (319:2005) ===== */\n/* \u0422\u043e\u043b\u044c\u043a\u043e \u043d\u043e\u0432\u044b\u0435 \u043f\u0440\u0430\u0432\u0438\u043b\u0430. \u0411\u0435\u0437 \u043e\u0434\u0438\u043d\u0430\u0440\u043d\u044b\u0445 \u043a\u0430\u0432\u044b\u0447\u0435\u043a \u0438 \u043e\u0431\u0440\u0430\u0442\u043d\u044b\u0445 \u0441\u043b\u0435\u0448\u0435\u0439: \u043c\u043e\u0436\u043d\u043e \u0432\u0441\u0442\u0430\u0432\u043b\u044f\u0442\u044c \u0432 JS-\u0441\u0442\u0440\u043e\u043a\u0443 \u0432 \u043e\u0434\u0438\u043d\u0430\u0440\u043d\u044b\u0445 \u043a\u0430\u0432\u044b\u0447\u043a\u0430\u0445. */\n\n/* ---------- 13\u0436 \u00ab\u041d\u043e\u0432\u043e\u0435 \u0437\u0430\u0434\u0430\u043d\u0438\u0435\u00bb \u0438 13\u0437 \u00ab\u0417\u0430\u0434\u0430\u043d\u0438\u0435: \u043f\u0435\u0440\u0435\u043f\u0438\u0441\u043a\u0430\u00bb: \u043e\u0431\u0449\u0438\u0439 \u043a\u0430\u0440\u043a\u0430\u0441 ---------- */\nbody.pm-cab #tlist>.scr.tks,body.pm-cab #tlist>.scr.tko{gap:0!important;margin-inline:-4px}\n/* \u043f\u043b\u0430\u0448\u043a\u0430 \u043a\u043b\u0438\u0435\u043d\u0442\u0430 */\nbody.pm-cab #tlist>.tks .cpl.cpx,body.pm-cab #tlist>.tko .cpl.cpx{display:flex!important;flex-direction:column;align-items:flex-start;gap:2px!important;margin:0 0 10px!important;padding:18px!important;border:0!important;border-radius:14px!important;background:#eef3f8!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;cursor:default}\nbody.pm-cab #tlist>.tks .cpl.cpx b,body.pm-cab #tlist>.tko .cpl.cpx b{font:600 19px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#0f1e2e!important}\nbody.pm-cab #tlist>.tks .cpl.cpx span,body.pm-cab #tlist>.tko .cpl.cpx span{font:300 13px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\n/* \u0432\u043a\u043b\u0430\u0434\u043a\u0438: \u043f\u043e\u0434\u0447\u0451\u0440\u043a\u0438\u0432\u0430\u043d\u0438\u0435 \u0432\u043c\u0435\u0441\u0442\u043e \u043e\u0440\u0430\u043d\u0436\u0435\u0432\u043e\u0439 \u043f\u043b\u0430\u0448\u043a\u0438 */\nbody.pm-cab #tlist>.tks .vtabs,body.pm-cab #tlist>.tko .vtabs{display:flex!important;gap:0!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}\nbody.pm-cab #tlist>.tks .vtabs button,body.pm-cab #tlist>.tko .vtabs button{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:6px!important;height:40px!important;min-height:40px!important;padding:0!important;border:0!important;border-bottom:3px solid transparent!important;border-radius:0!important;background:none!important;box-shadow:none!important;font:400 16px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab #tlist>.tks .vtabs button.on,body.pm-cab #tlist>.tko .vtabs button.on{border-bottom-color:#e79c6a!important;font-weight:600!important;color:#d2733a!important}\nbody.pm-cab #tlist>.tks .vtabs button svg,body.pm-cab #tlist>.tko .vtabs button svg{width:16px!important;height:16px!important;flex:0 0 16px}\nbody.pm-cab #tlist>.tks .vtabs button[data-tab=v] svg,body.pm-cab #tlist>.tko .vtabs button[data-tab=v] svg{display:none!important}\n\n/* ---------- 13\u0436 \u00ab\u041d\u043e\u0432\u043e\u0435 \u0437\u0430\u0434\u0430\u043d\u0438\u0435\u00bb: \u0444\u043e\u0440\u043c\u0430 ---------- */\nbody.pm-cab #tlist>.tks .tkf{display:flex!important;flex-direction:column;align-items:stretch;gap:16px!important;margin:0!important;padding:18px!important;border:0!important;border-radius:14px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\nbody.pm-cab #tlist>.tks .tkf .fh{display:flex;align-items:center;gap:6px;margin:0!important;font:600 17px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#0f1e2e!important}\nbody.pm-cab #tlist>.tks .tkf .fh small{margin:0!important;font:300 14px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\n/* \u041a\u043e\u043c\u0443: \u0433\u0430\u043b\u043e\u0447\u043a\u0438 */\nbody.pm-cab #tlist>.tks .tkto{display:flex!important;flex-direction:column;gap:16px!important}\nbody.pm-cab #tlist>.tks .tkto button{display:flex!important;align-items:center;gap:12px!important;min-height:0!important;padding:10px 12px!important;border:0!important;border-radius:12px!important;background:#eef3f8!important;box-shadow:none!important;font:400 17px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important;text-align:left}\nbody.pm-cab #tlist>.tks .tkto button.on{font-weight:600!important;color:#0f1e2e!important}\nbody.pm-cab #tlist>.tks .tkto i{flex:0 0 26px;width:26px!important;height:26px!important;border-radius:7px!important;background:#dfe8f1!important;color:transparent!important}\nbody.pm-cab #tlist>.tks .tkto .on i{background:#e79c6a!important;color:#fff!important}\n/* \u0427\u0442\u043e \u0441\u043b\u0443\u0447\u0438\u043b\u043e\u0441\u044c */\nbody.pm-cab #tlist>.tks #tktx{min-height:82px;padding:12px 14px!important;border:0!important;border-radius:12px!important;background:#eef3f8!important;box-shadow:none!important;font:400 16px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important;outline:0}\nbody.pm-cab #tlist>.tks #tktx::placeholder{color:#8a97a5;opacity:1}\n/* \u0424\u043e\u0442\u043e: \u043a\u0432\u0430\u0434\u0440\u0430\u0442\u044b 72, \u043a\u043d\u043e\u043f\u043a\u0430-\u0441\u043a\u0440\u0435\u043f\u043a\u0430 */\nbody.pm-cab #tlist>.tks .tkph{display:flex!important;flex-wrap:wrap;gap:8px!important;align-items:flex-start}\nbody.pm-cab #tlist>.tks .tkph .fls{display:flex;flex-wrap:wrap;gap:8px!important;margin:0!important}\nbody.pm-cab #tlist>.tks .tkph .fimg img{width:72px!important;height:72px!important;border-radius:12px!important;box-shadow:0 0 5px rgba(0,0,0,.05)}\nbody.pm-cab #tlist>.tks .tkad{width:72px!important;height:72px!important;border-radius:12px!important;background:#eef3f8!important;color:#5b6b7c!important;box-shadow:none!important}\nbody.pm-cab #tlist>.tks .tkad svg{width:22px;height:22px}\n/* \u0421\u0440\u043e\u043a: \u0441\u0435\u0440\u043e\u0435 \u043f\u043e\u043b\u0435, \u00ab\u041d\u0435 \u0443\u043a\u0430\u0437\u0430\u043d\u00bb \u0441\u0432\u0435\u0442\u043b\u044b\u043c */\nbody.pm-cab #tlist>.tks .ccdue.tkdu{min-height:0!important;padding:12px 14px!important;border:0!important;border-radius:12px!important;background:#eef3f8!important;box-shadow:none!important;font:400 16px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist>.tks .ccdue.tkdu span{color:#8a97a5!important}\nbody.pm-cab #tlist>.tks .ccdue.tkdu:has(input:not([value=\"\"])) span{color:#222f3c!important}\n/* \u043e\u0448\u0438\u0431\u043a\u0430 \u0438 \u00ab\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c\u00bb */\nbody.pm-cab #tlist>.tks>.terr{margin:12px 0 0!important}\nbody.pm-cab #tlist>.tks>.bgo{height:52px;min-height:52px!important;margin:12px 0 0!important;padding:0 16px!important;border:0!important;border-radius:14px!important;background:#e79c6a!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:600 18px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#fff!important}\n\n/* ---------- 13\u0437 \u00ab\u0417\u0430\u0434\u0430\u043d\u0438\u0435: \u043f\u0435\u0440\u0435\u043f\u0438\u0441\u043a\u0430\u00bb: \u0441\u0443\u0442\u044c \u0437\u0430\u0434\u0430\u043d\u0438\u044f ---------- */\nbody.pm-cab #tlist>.tko .tkb{display:flex!important;flex-direction:column;align-items:flex-start;gap:12px!important;margin:0!important;padding:18px!important;border:0!important;border-radius:14px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\nbody.pm-cab #tlist>.tko .tkb .tkcs{display:flex;flex-wrap:wrap;align-items:center;gap:6px!important;width:100%}\nbody.pm-cab #tlist>.tko .tkb .tkcs small{font:300 14px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab #tlist>.tko .tkb .tkcs i{font-style:normal;padding:4px 10px!important;border-radius:99px!important;background:#fff0e2!important;font:500 14px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#b45309!important}\nbody.pm-cab #tlist>.tko .tkb .tkbt{display:block;font:600 17px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#0f1e2e!important}\nbody.pm-cab #tlist>.tko .tkb>.fls{display:flex;flex-wrap:wrap;gap:8px!important;margin:0!important}\nbody.pm-cab #tlist>.tko .tkb>.fls .fimg img{width:72px!important;height:72px!important;border-radius:12px!important;box-shadow:0 0 5px rgba(0,0,0,.05)}\nbody.pm-cab #tlist>.tko .tkb .tkm{font:300 13px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\n\n/* ---------- 13\u0437: \u043f\u0435\u0440\u0435\u043f\u0438\u0441\u043a\u0430 ---------- */\nbody.pm-cab #tlist>.tko .chv{display:flex!important;flex-direction:column;gap:10px!important;padding:12px 0 90px!important}\nbody.pm-cab #tlist>.tko .cday span{padding:3px 10px!important;border-radius:99px!important;background:#dfe8f1!important;font:400 12px/1.25 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab #tlist>.tko .cm{display:flex;align-items:flex-end;gap:8px!important;margin:0!important}\nbody.pm-cab #tlist>.tko .av{flex:0 0 26px!important;width:26px!important;height:26px!important;border-radius:13px!important;background:#7c3aed!important;font:600 11px/1.25 \"Exo 2\",Arial,sans-serif!important;color:#fff!important}\nbody.pm-cab #tlist>.tko .av.o{background:#e79c6a!important}\nbody.pm-cab #tlist>.tko .cbb{display:flex!important;flex-direction:column;align-items:flex-start;gap:2px!important;max-width:264px;padding:8px 12px!important;border:0!important;border-radius:16px 16px 16px 4px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:400 15px/1.25 \"Exo 2\",Arial,sans-serif!important;color:#0f1e2e!important;word-break:break-word}\nbody.pm-cab #tlist>.tko .cm.me .cbb{border-radius:16px 16px 4px 16px!important;background:#cfd8e2!important;box-shadow:none!important}\nbody.pm-cab #tlist>.tko .cbb .mtxt{display:block}\nbody.pm-cab #tlist>.tko .cbb small{align-self:stretch;text-align:right;font:600 11px/1.25 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab #tlist>.tko .cbb small.cw{text-align:left;font:400 12px/1.25 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\n/* \u043f\u043e\u043b\u0435 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u044f: \u0441\u043a\u0440\u0435\u043f\u043a\u0430 \u0441\u043b\u0435\u0432\u0430, \u043f\u043e\u043b\u0435, \u0442\u0451\u043c\u043d\u0430\u044f \u00ab\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c\u00bb */\nbody.pm-cab #tlist>.tko .cbar{padding:10px 12px!important;border:0!important;border-radius:16px 16px 0 0!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\nbody.pm-cab #tlist>.tko .cbr{align-items:flex-end;gap:8px!important}\nbody.pm-cab #tlist>.tko .cib{flex:0 0 46px!important;width:46px!important;height:46px!important;border-radius:23px!important;background:#eef3f8!important;color:#5b6b7c!important}\nbody.pm-cab #tlist>.tko .cib svg{width:22px;height:22px}\nbody.pm-cab #tlist>.tko .ctx{min-height:46px!important;max-height:134px!important;padding:12px 16px!important;border:0!important;border-radius:23px!important;background:#eef3f8!important;box-shadow:none!important;font:400 16px/22px \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important;outline:0}\nbody.pm-cab #tlist>.tko .ctx::placeholder{color:#5b6b7c;opacity:1}\nbody.pm-cab #tlist>.tko .csn{flex:0 0 46px!important;width:46px!important;height:46px!important;border:0!important;border-radius:23px!important;background:#222f3c!important;color:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}\nbody.pm-cab #tlist>.tko .csn svg{width:22px;height:22px}\n\n/* ---------- 23 \u00ab\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\u00bb ---------- */\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv){gap:12px!important;margin-inline:-4px}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .cch,body.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .fh{margin:0!important;font:400 16px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\n/* \u043f\u0435\u0440\u0435\u043f\u0438\u0441\u043a\u0430 \u043f\u043e \u043a\u043b\u0438\u0435\u043d\u0442\u0443: \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u044b\u0435 \u0441\u0432\u0435\u0442\u043b\u044b\u0435 \u043f\u043b\u0430\u0448\u043a\u0438 \u0431\u0435\u0437 \u043e\u0431\u0449\u0435\u0439 \u0431\u0435\u043b\u043e\u0439 \u043f\u043e\u0434\u043b\u043e\u0436\u043a\u0438 */\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .ccl{display:flex!important;flex-direction:column;gap:8px!important;margin:-3px!important;padding:3px!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .ccm{display:flex!important;flex-direction:column;gap:4px!important;padding:10px 12px!important;border-radius:14px!important;background:#f3f5f8!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:400 14px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .ccm small{font:400 12px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\n/* \u041a\u043e\u043c\u0443: \u0441\u0435\u0440\u044b\u0435 \u043f\u043b\u0430\u0448\u043a\u0438, \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u0430\u044f \u043e\u0440\u0430\u043d\u0436\u0435\u0432\u0430\u044f; \u043a\u0440\u0443\u0436\u043e\u043a \u0431\u0435\u043b\u044b\u0439, \u0443 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0433\u043e \u043d\u0435 \u0432\u0438\u0434\u0435\u043d */\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .rad{display:flex!important;flex-direction:column;gap:8px!important}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .rad button{display:flex!important;align-items:center;gap:12px!important;min-height:48px!important;padding:14px!important;border:0!important;border-radius:14px!important;background:#e4e9f0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:400 16px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .rad button.on{background:#e79c6a!important}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .rad i{flex:0 0 20px;width:20px!important;height:20px!important;border-radius:50%!important;background:#fff!important;box-shadow:none!important}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .rad .on i{background:transparent!important}\n/* \u0421\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435: \u0431\u0435\u043b\u043e\u0435 \u043f\u043e\u043b\u0435 110, \u0440\u0430\u043c\u043a\u0430 \u043f\u043e \u0424\u0438\u0433\u043c\u0435 */\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) #cctx{min-height:110px;padding:12px 14px!important;border:0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;border-radius:12px!important;background:#fff!important;font:400 15px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important;outline:0}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) #cctx::placeholder{font-weight:600;color:#b8c2cc;opacity:1}\n/* \u041f\u0440\u0438\u043a\u0440\u0435\u043f\u0438\u0442\u044c \u0444\u043e\u0442\u043e: \u0441\u0435\u0440\u0430\u044f \u043a\u043d\u043e\u043f\u043a\u0430 \u0441\u043e \u0441\u043a\u0440\u0435\u043f\u043a\u043e\u0439 18 */\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .bno.ccph{gap:8px!important;height:48px;min-height:48px!important;border:0!important;border-radius:14px!important;background:#e4e9f0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:400 16px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .bno.ccph::before{content:\"\";flex:0 0 18px;width:18px;height:18px;background:currentColor;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M20 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8%27/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M20 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8%27/%3E%3C/svg%3E\") center/contain no-repeat}\n/* \u0421\u0440\u043e\u043a: \u0431\u0435\u043b\u043e\u0435 \u043f\u043e\u043b\u0435 42 \u043f\u043e \u0446\u0435\u043d\u0442\u0440\u0443 */\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .ccdue{box-sizing:border-box;justify-content:center;height:42px;min-height:42px!important;padding:0 14px!important;border:0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;border-radius:12px!important;background:#fff!important;font:400 14px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\n/* \u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0438 \u041e\u0442\u043c\u0435\u043d\u0430 */\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .bgo{min-height:50px!important;padding:10px 16px!important;border:0!important;border-radius:13px!important;background:#e79c6a!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:600 17px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#fff!important}\nbody.pm-cab #tlist>.scr[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]:not(.okv) .bno[data-back]{min-height:50px!important;padding:10px 16px!important;border:0!important;border-radius:13px!important;background:#e4e9f0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:400 17px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\n\n/* ---------- 24 \u00ab\u0421\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435: \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u043e\u00bb ---------- */\nbody.pm-cab #tlist>.okv[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"]{gap:12px!important;margin-inline:-4px}\nbody.pm-cab #tlist>.okv[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"] .okc{width:80px!important;height:80px!important;border-radius:40px!important;background:#e79c6a!important;color:#fff!important}\nbody.pm-cab #tlist>.okv[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"] h3{margin:0!important;font:600 24px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important}\nbody.pm-cab #tlist>.okv[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"] .okw{margin:0!important;font:400 16px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#5b6b7c!important}\nbody.pm-cab #tlist>.okv[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"] .okb{margin-top:-4px!important;padding:16px 18px!important;border:0!important;border-radius:14px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:400 16px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#222f3c!important;text-align:left}\nbody.pm-cab #tlist>.okv[data-ht=\"\u0427\u0430\u0442 \u043a\u043b\u0438\u0435\u043d\u0442\u0430\"] .bgo{margin-top:-4px!important;min-height:50px!important;padding:10px 16px!important;border:0!important;border-radius:13px!important;background:#e79c6a!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:600 17px/1.2 \"Exo 2\",Arial,sans-serif!important;color:#fff!important}\n"+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm71">'+"\n/* v70: \u044d\u043a\u0440\u0430\u043d\u044b 19\u201322, 25, 26 \u043f\u0435\u0440\u0435\u043d\u043e\u0441 \u0438 \u043f\u043e\u0440\u0443\u0447\u0435\u043d\u0438\u044f \u043f\u043e \u0424\u0438\u0433\u043c\u0435 */\n/* ===== \u0413\u0440\u0443\u043f\u043f\u0430 D: \u0424\u0438\u0433\u043c\u0430 19, 20, 21, 22, 25, 26 (\u0443\u0437\u043b\u044b 319:1468, 319:1630, 319:1688, 319:1822, 319:2063, 319:2153) ===== */\n/* \u0422\u043e\u043b\u044c\u043a\u043e \u043d\u043e\u0432\u044b\u0435 \u043f\u0440\u0430\u0432\u0438\u043b\u0430. \u0428\u0430\u043f\u043a\u0443 (#pmhead) \u0438 \u043d\u0438\u0436\u043d\u044e\u044e \u043f\u0430\u043d\u0435\u043b\u044c (#pmnav) \u043d\u0435 \u0442\u0440\u043e\u0433\u0430\u0435\u043c. */\n\n/* \u043f\u043e\u043b\u044f \u044d\u043a\u0440\u0430\u043d\u0430: \u0432 \u0424\u0438\u0433\u043c\u0435 \u0442\u0435\u043b\u043e 12px \u043f\u043e \u0431\u043e\u043a\u0430\u043c */\nbody.pm-cab #pv-task.wrap,body.pm-cab #pv-pr.wrap{padding-left:12px!important;padding-right:12px!important}\n\n/* ---------- 19. \u041f\u0435\u0440\u0435\u043d\u043e\u0441: \u0432\u044b\u0431\u043e\u0440 \u0434\u0430\u0442\u044b (#tlist .scr \u0441 .mvp) ---------- */\nbody.pm-cab #tlist .scr:has(>.mvp){display:flex;flex-direction:column;align-items:stretch;gap:0}\nbody.pm-cab #tlist .mvp{display:flex;flex-direction:column;gap:6px;padding:16px 18px;border:0;border-radius:14px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05)}\nbody.pm-cab #tlist .mvp b{font:400 18px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #tlist .mvp span{font:400 16px/normal \"Exo 2\",Arial,sans-serif;color:#5b6b7c;white-space:nowrap}\nbody.pm-cab #tlist .mvn{margin:0;font:400 16px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\n/* \u043a\u0430\u043b\u0435\u043d\u0434\u0430\u0440\u044c: \u0431\u0435\u043b\u0430\u044f \u043f\u043b\u0430\u0448\u043a\u0430 r14, \u0432\u043d\u0443\u0442\u0440\u0438 10px \u043f\u043e \u0431\u043e\u043a\u0430\u043c, \u0440\u044f\u0434\u044b \u0447\u0435\u0440\u0435\u0437 4px, \u043a\u0440\u0443\u0436\u043a\u0438 44px */\nbody.pm-cab #tlist .cal{position:relative;z-index:1;display:flex;flex-direction:column;gap:4px;padding:16px 10px;border:0;border-radius:14px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05)}\nbody.pm-cab #tlist .calh{display:block;margin:0;font:400 18px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #tlist .calg{display:grid;grid-template-columns:repeat(7,minmax(0,44px));justify-content:space-between;column-gap:0;row-gap:4px}\nbody.pm-cab #tlist .calg .cw{display:flex;align-items:center;justify-content:center;width:100%;height:44px;font:400 13px/normal \"Exo 2\",Arial,sans-serif;color:#5b6b7c;text-align:center}\nbody.pm-cab #tlist .calg .cd{display:flex;align-items:center;justify-content:center;width:100%;max-width:44px;height:auto;aspect-ratio:1/1;padding:0;border:0;border-radius:22px;background:none;outline:0;box-shadow:none;font:600 17px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #tlist .calg .cd.off{background:none;color:#b8c2cc;font-weight:600}\nbody.pm-cab #tlist .calg .cd.tdy{color:#222f3c}\nbody.pm-cab #tlist .calg .cd.tdy.off{color:#99a6b2}\nbody.pm-cab #tlist .calg .cd.old{background:#e4e9f0;outline:0}\nbody.pm-cab #tlist .calg .cd.sel{background:#e79c6a;color:#fff;outline:0}\n/* \u043f\u043e\u0434\u043f\u0438\u0441\u044c \u00ab\u041f\u0443\u043d\u043a\u0442\u0438\u0440\u2026\u00bb \u0432 \u0424\u0438\u0433\u043c\u0435 \u043b\u0435\u0436\u0438\u0442 \u0432\u043d\u0443\u0442\u0440\u0438 \u043a\u0430\u043b\u0435\u043d\u0434\u0430\u0440\u044f; \u0432 \u043a\u043e\u0434\u0435 \u043e\u043d\u0430 \u0438\u0434\u0451\u0442 \u0441\u0440\u0430\u0437\u0443 \u043f\u043e\u0441\u043b\u0435 \u043d\u0435\u0433\u043e \u2014 \u0441\u043a\u043b\u0435\u0438\u0432\u0430\u0435\u043c \u0432 \u043e\u0434\u043d\u0443 \u043f\u043b\u0430\u0448\u043a\u0443 \u0431\u0435\u0437 \u0448\u0432\u0430 */\nbody.pm-cab #tlist .cal:has(+.caln){border-bottom-left-radius:0;border-bottom-right-radius:0;padding-bottom:4px;clip-path:inset(-6px -6px 0 -6px)}\nbody.pm-cab #tlist .cal+.caln{margin:0;padding:0 10px 16px;border-radius:0 0 14px 14px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05);clip-path:inset(0 -6px -6px -6px)}\nbody.pm-cab #tlist .caln{margin:0;font:400 13px/normal \"Exo 2\",Arial,sans-serif;color:#5b6b7c}\nbody.pm-cab #tlist .cal .caln{padding:0;background:none;box-shadow:none}\n/* \u0432\u0440\u0435\u043c\u044f: \u043f\u043e\u043b\u043e\u0441\u043a\u0430 \u0447\u0430\u0441\u043e\u0432, \u043a\u0440\u0443\u0442\u0438\u0442\u0441\u044f \u0432\u043f\u0440\u0430\u0432\u043e */\nbody.pm-cab #tlist .mvh{display:block;font:400 16px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #tlist .hrs{display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;padding:4px 0 4px 2px;scrollbar-width:none;-webkit-overflow-scrolling:touch}\nbody.pm-cab #tlist .hrs::-webkit-scrollbar{display:none}\nbody.pm-cab #tlist .hrs button{flex:0 0 72px;width:72px;height:auto;min-height:0;padding:12px 14px;border:0;border-radius:14px;background:#e4e9f0;box-shadow:0 0 5px rgba(0,0,0,.05);font:600 16px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c;white-space:nowrap}\nbody.pm-cab #tlist .hrs button.on{background:#e79c6a;color:#fff}\nbody.pm-cab #tlist .mvbox{padding:12px 14px;border:0;border-radius:14px;background:#fff4ea;box-shadow:none;font:400 15px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\n/* \u043a\u043d\u043e\u043f\u043a\u0438 19 \u0438 20 */\nbody.pm-cab #tlist .scr:has(>.mvp) .bgo,body.pm-cab #tlist .scr.okv .bgo{display:flex;align-items:center;justify-content:center;width:100%;height:50px;min-height:50px!important;padding:10px 16px;border:0;border-radius:13px!important;background:#e79c6a;box-shadow:0 0 5px rgba(0,0,0,.05);font:600 17px/normal \"Exo 2\",Arial,sans-serif!important;color:#fff;white-space:nowrap}\nbody.pm-cab #tlist .scr:has(>.mvp) .bno{display:flex;align-items:center;justify-content:center;width:100%;height:50px;min-height:50px!important;padding:10px 16px;border:0;border-radius:13px!important;background:#e4e9f0;box-shadow:0 0 5px rgba(0,0,0,.05);font:400 17px/normal \"Exo 2\",Arial,sans-serif!important;color:#222f3c}\n\n/* ---------- 20. \u041f\u0435\u0440\u0435\u043d\u043e\u0441: \u0433\u043e\u0442\u043e\u0432\u043e (#tlist .scr.okv) ---------- */\nbody.pm-cab #tlist .scr.okv{display:flex;flex-direction:column;align-items:center;gap:0;padding-top:24px;text-align:center}\nbody.pm-cab #tlist .okv .okc{display:flex;align-items:center;justify-content:center;width:80px;height:80px;margin:0 0 12px;border-radius:40px;background:#e79c6a;color:#fff}\nbody.pm-cab #tlist .okv .okc svg{width:40px;height:40px}\nbody.pm-cab #tlist .okv h3{width:100%;margin:0 0 12px;font:600 24px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c;text-align:center}\nbody.pm-cab #tlist .okv .okw{margin:0 0 8px;font:400 16px/normal \"Exo 2\",Arial,sans-serif;color:#5b6b7c}\nbody.pm-cab #tlist .okv h3:has(+.okb){margin-bottom:8px}\nbody.pm-cab #tlist .okv .okb{width:100%;box-sizing:border-box;padding:16px 18px;border:0;border-radius:14px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05);font:400 16px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c;text-align:left}\n\n/* ---------- 21, 22. \u0417\u0430\u0434\u0430\u0447\u0438: \u043f\u0435\u0440\u0435\u043d\u0435\u0441\u0451\u043d\u043d\u044b\u0435 \u0441\u0432\u0435\u0440\u0445\u0443 / \u043f\u043e\u0441\u043b\u0435 \u00ab\u0412\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043e\u00bb (#tlist .lst) ---------- */\nbody.pm-cab #tlist .lst>.tg{margin:0 0 12px;font:400 16px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #tlist .lst>.tg.r{margin:0 0 10px;font-weight:600;color:#d63b3b}\n/* \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438: \u043c\u0435\u0436\u0434\u0443 \u043f\u0435\u0440\u0435\u043d\u0435\u0441\u0451\u043d\u043d\u044b\u043c\u0438 10px, \u0434\u0430\u043b\u044c\u0448\u0435 12px */\nbody.pm-cab #tlist .lst>.vc{margin:0 0 12px}\nbody.pm-cab #tlist .lst>.tg.r~.vc{margin:0 0 10px}\nbody.pm-cab #tlist .lst>.tg:not(.r)~.vc,body.pm-cab #tlist .lst>.tg.r~.vc:has(+.tg),body.pm-cab #tlist .lst>.tg.r~.vc:has(+.spc),body.pm-cab #tlist .lst>.tg.r~.vc:has(+.tnote){margin:0 0 12px}\nbody.pm-cab #tlist .lst .vc{border:0;border-radius:14px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05);overflow:hidden}\nbody.pm-cab #tlist .lst .vch{gap:6px;padding:16px 48px 16px 16px}\nbody.pm-cab #tlist .lst .vch .chev{right:16px;width:22px;height:22px;margin-top:-11px;color:#5b6b7c}\nbody.pm-cab #tlist .lst .vhr{gap:8px;flex-wrap:nowrap}\nbody.pm-cab #tlist .lst .vtl{font:400 18px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #tlist .lst .vsb{font:400 13px/normal \"Exo 2\",Arial,sans-serif;color:#5b6b7c}\n/* \u043c\u0435\u0442\u043a\u0438 \u0438 \u0434\u0430\u0442\u0430 \u0432 \u0448\u0430\u043f\u043a\u0435 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 (\u043e\u0431\u0449\u0438\u0435 \u0434\u043b\u044f 21\u201322 \u0438 25\u201326) */\nbody.pm-cab #tlist .lst .bdg,body.pm-cab #pv-pr .bdg{display:inline-flex;align-items:flex-start;padding:4px 8px;border-radius:6px;font:600 12px/normal \"Exo 2\",Arial,sans-serif;white-space:nowrap}\nbody.pm-cab #tlist .lst .bdg.r,body.pm-cab #pv-pr .bdg.r{background:#d63b3b;color:#fff}\nbody.pm-cab #tlist .lst .bdg.t,body.pm-cab #pv-pr .bdg.t{background:#fff4ea;color:#e79c6a}\nbody.pm-cab #pv-pr .bdg.g{background:#2e8b57;color:#fff}\nbody.pm-cab #tlist .lst .whn,body.pm-cab #pv-pr .whn,body.pm-cab #pv-pr .whn.n{font:400 14px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c;white-space:nowrap}\nbody.pm-cab #tlist .lst .whn.r,body.pm-cab #pv-pr .whn.r{font-weight:600;color:#d63b3b}\n/* \u0440\u0430\u0441\u043a\u0440\u044b\u0442\u0430\u044f \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 (\u00ab\u043f\u0440\u043e\u0441\u0442\u044b\u043d\u044f\u00bb) */\nbody.pm-cab #tlist .lst .vsh{display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:16px 14px 14px}\nbody.pm-cab #tlist .lst .vsh p{margin:0;font:400 13px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #tlist .lst .vsh p a{color:#222f3c;text-decoration:none}\nbody.pm-cab #tlist .lst .vpl{display:grid;grid-template-columns:1fr 1fr;gap:8px}\nbody.pm-cab #tlist .lst .vpl.one{grid-template-columns:1fr}\nbody.pm-cab #tlist .lst .vsh .pill{display:flex;align-items:center;justify-content:center;gap:8px;height:44px;min-height:44px;padding:0 10px;border:0;border-radius:12px;background:#fff0e2;box-shadow:0 0 5px rgba(0,0,0,.05);font:600 15px/normal \"Exo 2\",Arial,sans-serif;color:#b45309;white-space:nowrap}\nbody.pm-cab #tlist .lst .vsh .pill svg{flex:0 0 18px;width:18px;height:18px}\nbody.pm-cab #tlist .lst .vsh .vdo{display:flex;align-items:center;justify-content:center;width:100%;height:44px;min-height:44px;border:0;border-radius:12px;background:#e79c6a;box-shadow:0 0 5px rgba(0,0,0,.05);font:600 16px/normal \"Exo 2\",Arial,sans-serif;color:#fff}\n/* \u043f\u043e\u043b\u0435 \u00ab\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439\u00bb (\u043f\u043e\u044f\u0432\u0438\u0442\u0441\u044f, \u0435\u0441\u043b\u0438 \u0432\u0435\u0440\u043d\u0443\u0442\u044c \u0435\u0433\u043e \u0432 \u0440\u0430\u0437\u043c\u0435\u0442\u043a\u0443 \u2014 \u0441\u043c. D.md) */\nbody.pm-cab #tlist .lst .vcl,body.pm-cab #pv-pr .vcl{display:flex;flex-direction:column;gap:8px;font:400 13px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #tlist .lst .vcm,body.pm-cab #pv-pr .vcm{display:block;width:100%;height:64px;min-height:64px;padding:10px 12px;border:0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;border-radius:10px;background:#fff;font:400 14px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c;resize:vertical;box-sizing:border-box}\nbody.pm-cab #tlist .lst .vcm::placeholder,body.pm-cab #pv-pr .vcm::placeholder{font-weight:600;color:#b8c2cc;opacity:1}\n\n/* ---------- 25, 26. \u041f\u043e\u0440\u0443\u0447\u0435\u043d\u0438\u044f: \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u043d\u044b\u0435 / \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u043d\u044b\u0435 (#pv-pr) ---------- */\n/* \u0432\u043a\u043b\u0430\u0434\u043a\u0438: \u0431\u0435\u0437 \u043f\u043b\u0430\u0448\u043a\u0438, \u0430\u043a\u0442\u0438\u0432\u043d\u0430\u044f \u2014 \u043e\u0440\u0430\u043d\u0436\u0435\u0432\u0430\u044f \u0447\u0435\u0440\u0442\u0430 \u0441\u043d\u0438\u0437\u0443 3px */\nbody.pm-cab #pv-pr .vtabs.prtabs{display:flex;gap:0;margin:0 0 12px;padding:0;border:0;border-radius:0;background:none;box-shadow:none}\nbody.pm-cab #pv-pr .prtabs button{flex:1 1 0;min-width:0;height:40px;min-height:40px;padding:10px 0;border:0;border-radius:0;background:none;box-shadow:none;font:400 16px/normal \"Exo 2\",Arial,sans-serif;color:#5b6b7c}\nbody.pm-cab #pv-pr .prtabs button.on{background:none;box-shadow:inset 0 -3px 0 #e79c6a;font-weight:600;color:#d2733a}\n/* \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u043f\u043e\u0440\u0443\u0447\u0435\u043d\u0438\u044f */\nbody.pm-cab #pv-pr .prc,body.pm-cab #pv-pr .prc.open{margin:0 0 12px;padding:0!important;border:0;border-radius:14px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05)!important;overflow:hidden}\nbody.pm-cab #pv-pr .prh{display:flex;flex-direction:column;align-items:stretch;gap:6px;padding:16px}\nbody.pm-cab #pv-pr .prh[role=button]{padding-right:48px}\nbody.pm-cab #pv-pr .prh .chev{position:absolute;right:16px;top:50%;width:22px;height:22px;margin-top:-11px;color:#5b6b7c}\nbody.pm-cab #pv-pr .prh .vhr{gap:8px;flex-wrap:nowrap;margin:0}\nbody.pm-cab #pv-pr .vtl{font:400 18px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #pv-pr .vsb{font:400 13px/normal \"Exo 2\",Arial,sans-serif;color:#5b6b7c}\nbody.pm-cab #pv-pr .prt{margin:0;font:400 14px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #pv-pr .prt p{margin:0}\n/* \u043a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439 \u0438\u0441\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044f (\u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043d\u043e\u0435) */\nbody.pm-cab #pv-pr .prcm{display:flex;flex-direction:column;gap:2px;margin:0;padding:10px;border-radius:10px;background:#e8f5ee;font:400 13px/normal \"Exo 2\",Arial,sans-serif;color:#222f3c}\nbody.pm-cab #pv-pr .prcm small{display:block;font:600 12px/normal \"Exo 2\",Arial,sans-serif;color:#2e8b57}\n/* \u0440\u0430\u0441\u043a\u0440\u044b\u0442\u043e\u0435 \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u043d\u043e\u0435 \u043f\u043e\u0440\u0443\u0447\u0435\u043d\u0438\u0435 */\nbody.pm-cab #pv-pr .vsh{display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:14px 16px 16px}\nbody.pm-cab #pv-pr .vsh .vdo{display:flex;align-items:center;justify-content:center;width:100%;height:44px;min-height:44px;border:0;border-radius:12px;background:#e79c6a;box-shadow:0 0 5px rgba(0,0,0,.05);font:600 16px/normal \"Exo 2\",Arial,sans-serif;color:#fff}\nbody.pm-cab #pv-pr .prn{margin:0;font:400 12px/normal \"Exo 2\",Arial,sans-serif;color:#5b6b7c}\n"+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm71b">'+'\n/* v71: нижняя панель: три кнопки во всю ширину, как в Фигме; подпись «Прикрепить фото» помещается */\nbody.pm-cab #pmnav{display:grid!important;grid-template-columns:repeat(3,1fr)!important}\n/* v2193: все плашки кабинета одной ширины, как в Фигме — 12px от края (Артём 09.12 «расширить плашечки чуть-чуть… к одному шаблону») */\nhtml body.pm-cab .wrap,html body.pm-cab #fk .wrap{padding-left:12px!important;padding-right:12px!important}\nbody.pm-cab #pmnav button{width:100%!important;max-width:none!important;margin:0!important;justify-self:stretch!important}\nbody.pm-cab #tlist .vpl>*{min-width:0;white-space:nowrap;font-size:15px!important;padding-left:8px!important;padding-right:8px!important}\n'+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm72">'+"\n/* \u0417\u0430\u043a\u0430\u0437 \u043d\u0430: \u0434\u0432\u0435 \u0441\u0442\u0440\u043e\u043a\u0438 */\n#vfor .vfb span{display:flex!important;flex-direction:column!important;gap:2px!important;min-width:0}\n#vfor #vforn{font:600 16px \"Exo 2\",sans-serif!important;color:#222f3c!important;line-height:1.25!important}\n#vfors{font:300 13px \"Exo 2\",sans-serif!important;font-style:normal!important;color:#3b4652!important;line-height:1.3!important;display:block}\n#vfors[hidden]{display:none!important}\n"+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm73">'+"\n/* \u041a\u0430\u043b\u0435\u043d\u0434\u0430\u0440\u044c \u043f\u0435\u0440\u0435\u043d\u043e\u0441\u0430: \u0432\u0435\u0441\u044c \u043c\u0435\u0441\u044f\u0446 */\nbody.pm-cab #tlist .calg .cpad{visibility:hidden}\n"+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm74">'+"\n/* \u0428\u0430\u043f\u043a\u0430: \u0434\u043b\u0438\u043d\u043d\u044b\u0439 \u0440\u0430\u0437\u0434\u0435\u043b \u043f\u0435\u0440\u0435\u043d\u043e\u0441\u0438\u0442\u0441\u044f */\nbody.pm-cab:not(.pm-home) #pmhead .pht{display:block!important;white-space:normal!important;overflow:visible!important}\nbody.pm-cab:not(.pm-home) #pmhead .pht b,body.pm-cab:not(.pm-home) #pmhead .pht small{display:inline!important;white-space:normal!important;overflow:visible!important}\nbody.pm-cab #pmhead .pht small:empty{display:none!important}\nbody.pm-cab #tktx{resize:none}\n"+'</style>');

/* v81: нижняя плашка «Нового заказа» — серое матовое стекло, прячется при прокрутке вниз и выезжает при прокрутке вверх */
(function(){
  const S='html body.pm-cab:not(.pm-lock).pm-vit #vcart';
  document.head.insertAdjacentHTML('beforeend','<style id="pm81">'+
  S+':not([hidden]){background:rgba(214,219,225,.62)!important;-webkit-backdrop-filter:blur(18px) saturate(140%);backdrop-filter:blur(18px) saturate(140%);color:#222f3c!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;border:0!important;transition:transform .32s cubic-bezier(.4,0,.2,1),opacity .32s ease;will-change:transform}'+
  S+' .vr{color:#4f5b68!important}'+S+' .vr b{color:#222f3c!important}'+S+' .vt{border-top:1px solid rgba(34,47,60,.12)!important}'+
  S+' .vt small{color:#4f5b68!important}'+S+' .vt b{color:#222f3c!important}'+S+' .vgr{color:#1f8a4c!important}'+
  'html body.pm-cab #pmnav{left:0!important;right:0!important;bottom:0!important;border-radius:16px 16px 0 0!important;padding:4px 8px calc(4px + env(safe-area-inset-bottom,0px))!important;gap:4px!important}'+
  'html body.pm-cab #pmnav button{min-height:48px!important;gap:1px!important;border-radius:12px!important}'+
  'html body.pm-cab #pmnav button>span:last-child{font-size:13px!important;line-height:1.2!important}'+
  'html body.pm-cab #pmnav .nic svg{width:22px!important;height:22px!important}'+
  'html body.pm-cab #pmnav .pvn{top:-5px!important;right:-18px!important;min-width:20px!important;height:20px!important;font-size:11px!important;line-height:17px!important}'+
  'html body.pm-cab.pm-vit #vcart:not([hidden]){bottom:calc(62px + env(safe-area-inset-bottom,0px))!important}'+
  'html body.pm-lock #pmnav{display:none!important}'+
     'html body.pm-cab .pmbtns{grid-auto-flow:row!important;grid-template-columns:1fr 1fr!important}'+
     'html body.pm-cab .oc.open .oli{display:none!important}'+'html body.pm-cab .oc.open .odt{display:block!important}'+/* v2243: «Назад» на «Заказах» есть, как в Фигме 9 (ведёт в каталог) */'html body.pm-cab .oinv.omob tbody tr{margin:0 0 14px!important}html body.pm-cab .oinv.omob td.oe{display:none!important}'+'html body.pm-cab .oc.open .odt>*:not(.oact):not(.otw):not(ol):not(.ots){display:none!important}'+'html body.pm-cab .odt ol .onl{font-weight:600;color:#1F2937;text-decoration:none}html body.pm-cab .odt ol a.onl{text-decoration:underline;text-decoration-color:rgba(31,41,55,.25);text-underline-offset:3px}'+'html body.pm-cab .oinv .onl{font-weight:600;color:#1F2937;text-decoration:none}'+'html body.pm-cab .oinv a.onl{text-decoration:underline;text-decoration-color:rgba(31,41,55,.25);text-underline-offset:3px}'+'html body.pm-cab .oc.open .odt>.otw,html body.pm-cab .oc.open .odt>ol,html body.pm-cab .oc.open .odt>.ots{display:block!important}'+
     '#kdlg #knmw[hidden],#kdlg #kbsave[hidden]{display:none!important}'+
     '#kdlg .kwhome{border-radius:50%!important;background:#e79c6a!important;color:#fff!important;box-shadow:none!important}'+
     '#kdlg .kwhd b{font-weight:400!important}'+
     '#kdlg #knm{border:0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}'+
     'html body.pm-cab.pm-vit.vc-hide #vcart:not([hidden]){transform:translateY(calc(100% + 110px));opacity:0;pointer-events:none;transition:transform .2s ease-in,opacity .2s ease-in!important}'+
  '</style>');
  /* v86: плашка скрыта всегда; видна во время прокрутки и ~1 с после остановки */
  const B=document.body;let ht=0;B.classList.add('vc-hide');
  const hide=()=>{clearTimeout(ht);ht=setTimeout(()=>B.classList.add('vc-hide'),2500)/* v2174: было 0,8 с — «Оформить» не успевали нажать */};
  const show=()=>{B.classList.remove('vc-hide');hide()};
  window.addEventListener('scroll',show,{passive:true});
  document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#vcart'))clearTimeout(ht)},true);
  document.addEventListener('pointerup',e=>{if(e.target.closest&&e.target.closest('#vcart'))hide()},true);
})();
/* ---- v109: «Выйти» в шапке кабинета, видно в каждом профиле; после выхода — ввод кода, затем главная кабинета (там «Коды») ---- */
(function(){
const h=document.querySelector('#pmhead .wrap');if(!h||document.getElementById('pmhx'))return;
h.insertAdjacentHTML('beforeend','<button id="pmhx" type="button">Выйти</button>');/* v2205 (Артём 09.12: «кнопку наверху… переход на сайт, который можно показать клиенту»): витрина franmer-shop.ru с розничными ценами, в той же вкладке */
document.head.insertAdjacentHTML('beforeend','<style id="pm109">#pmhx{display:none}body.pm-cab:not(.pm-lock) #pmhx{display:block;margin-left:auto;flex:0 0 auto;height:40px;padding:0 16px;border:0;border-radius:12px;background:#fff;color:#222f3c;box-shadow:0 0 8px rgba(15,30,46,.07);font:600 15px/40px "Exo 2",Arial,sans-serif;cursor:pointer}body.pm-cab:not(.pm-lock) #pmhead .pht{flex:1 1 auto}#pmcs{display:none}body.pm-cab:not(.pm-lock) #pmcs{display:block;margin-left:auto;flex:0 0 auto;height:40px;padding:0 12px;border-radius:12px;background:#fff;color:#222f3c;box-shadow:0 0 8px rgba(15,30,46,.07);font:500 14px/40px "Exo 2",Arial,sans-serif;text-decoration:none;white-space:nowrap;-webkit-tap-highlight-color:transparent}body.pm-cab:not(.pm-lock) #pmcs+#pmhx{margin-left:8px}</style>');
document.getElementById('pmhx').onclick=()=>{try{['franmer-pview','franmer-pscr'].forEach(k=>sessionStorage.removeItem(k))}catch(e){}const o=document.getElementById('pmout');if(o)o.click();else location.reload()};
})();

/* ---- v116: Фигма 13и–13м «Новое задание», «Кому», «Срок», «Задание отправлено»; 27–30 «Задания» ---- */
(function(){
const T='body.pm-cab #tlist>.tks',F='"Exo 2",Arial,sans-serif',Z='body.pm-cab #pv-pr',K='body.pm-cab #tlist>.okv[data-ht="Задание"]';
document.head.insertAdjacentHTML('beforeend','<style id="pm116">'+[
/* 13и: строки «Кому» и «Срок» со стрелкой, серая подпись под сроком */
T+' .tkrw{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;margin:0;padding:12px 14px;border:0;border-radius:12px;background:#eef3f8;box-shadow:none;font:400 16px/1.2 '+F+';color:#0f1e2e;text-align:left;cursor:pointer}',
T+' .tkrw span{min-width:0}'+T+' .tkrw.ph span{color:#8a97a5}'+T+' .tkrw svg{flex:0 0 20px;width:20px;height:20px;color:#5b6b7c}',
T+' .tknt{margin:0;font:300 14px/1.2 '+F+';color:#5b6b7c}',
T+' #tktx{min-height:82px;resize:none}',
/* 13л: «Другая дата…» — такая же строка с галочкой, внутри невидимый выбор даты */
T+' .tkto .tkoth{position:relative;display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;background:#eef3f8;font:400 17px/1.2 '+F+';color:#5b6b7c;cursor:pointer}',
T+' .tkto .tkoth.on{font-weight:600;color:#0f1e2e}'+T+' .tkoth input{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;opacity:0;cursor:pointer}',
/* 13м: «Задание отправлено» */
K+'{display:flex!important;flex-direction:column;align-items:center;gap:0!important;margin-inline:-4px;padding-top:24px!important}',
K+' .okc{width:80px!important;height:80px!important;border-radius:40px!important;background:#e79c6a!important;color:#fff!important}',
K+' h3{width:100%;margin:12px 0 0!important;font:600 24px/1.2 '+F+'!important;color:#222f3c!important;text-align:center}',
K+' .okw{margin:12px 0 8px!important;font:400 16px/1.2 '+F+'!important;color:#5b6b7c!important;text-align:center}',
K+' .okb{width:100%;box-sizing:border-box;margin:0!important;padding:16px 18px!important;border:0!important;border-radius:14px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:400 16px/1.2 '+F+'!important;color:#222f3c!important;text-align:left}',
K+' .bgo{width:100%;height:50px;min-height:50px!important;margin:0!important;padding:10px 16px!important;border:0!important;border-radius:13px!important;background:#e79c6a!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:600 17px/1.2 '+F+'!important;color:#fff!important}',
/* 27–30: «Задания» */
Z+' .zl{display:flex;flex-direction:column;gap:12px;padding:0 0 16px}',
Z+' .zg{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 4px 0}',
Z+' .zg b{font:600 17px/normal '+F+';color:#d63b3b}'+Z+' .zg.act b{color:#c9733f}'+Z+' .zg.done b{color:#8a97a5}',
Z+' .zg button{margin:0;padding:0;border:0;background:none;box-shadow:none;font:400 15px/normal '+F+';color:#5b6b7c;cursor:pointer}',
Z+' .zc{border:0;border-radius:14px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05);overflow:hidden}'+Z+' .zc.late{background:#fdeded}'+Z+' .zc.done{background:#f7f9fb}'+Z+' .zc.done .zi{opacity:.55}',
Z+' .zi{display:flex;flex-direction:column;align-items:stretch;gap:6px;padding:16px}'+Z+' .zi[role=button]{cursor:pointer}',
Z+' .zh{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
Z+' .zb{display:inline-flex;padding:4px 8px;border-radius:6px;font:600 12px/normal '+F+';color:#fff;white-space:nowrap}'+Z+' .zb.r{background:#d63b3b}'+Z+' .zb.a{background:#e79c6a}'+Z+' .zb.g{background:#2e8b57}',
Z+' .zd{font:600 14px/normal '+F+';color:#222f3c;white-space:nowrap}'+Z+' .zc.late .zd{color:#d63b3b}',
Z+' .zn{font:400 18px/normal '+F+';color:#222f3c}'+Z+' .zs{font:400 13px/normal '+F+';color:#5b6b7c}'+Z+' .zt{font:400 14px/normal '+F+';color:#222f3c;word-break:break-word}'
].join('')+'</style>');
})();
/* «Удалить» у заказов — оранжевая, как «Отправить» (просьба Артёма 07.12) */
document.head.insertAdjacentHTML('beforeend','<style id="pmdel">html body.pm-cab .oact button[data-del],html body.pm-cab .oact button[data-delr],html body.pm-cab button[data-delr]{background:var(--or,#f5873e)!important;color:#fff!important}</style>');

/* скидка в ещё не отправленном заказе — поле, а не текст (Артём 07.12: «скидки нельзя проставить») */
(function(){const r2=v=>Math.round(v*100)/100,rubk=n=>n==null?'—':(Math.round(n*100)%100?(Math.round(n*100)/100).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2}):Math.round(n).toLocaleString('ru-RU')).replace(/\s/g,'\u00a0')+'\u00a0₽';
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('[data-odp]');if(!i)return;const v=i.value.replace(/[^\d.,]/g,'');if(v!==i.value)i.value=v;
  const [no,k]=i.dataset.odp.split('|').map(Number),L=pmOrdersList(),o=L.find(x=>x.no===no);if(!o||o.sent)return;const it=o.items[k];if(!it||it.r==null)return;
  let dp=parseFloat(v.replace(',','.'));dp=isFinite(dp)?Math.min(100,Math.max(0,dp)):0;const g=it.r*it.q;it.dp=dp;it.dr=r2(g*dp/100);it.f=r2(g-it.dr);try{localStorage.setItem('franmer-porders',JSON.stringify(L))}catch(e){}
  const tr=i.closest('tr'),tb=i.closest('table'),oc=i.closest('.oc');if(tr){const c=tr.querySelector('[data-l="Скидка, ₽"]'),sm=tr.querySelector('.osum');if(c)c.textContent=rubk(it.dr);if(sm)sm.textContent=rubk(it.f)}
  const t=oTot(o);if(tb){const f=tb.querySelectorAll('tfoot tr td:last-child');if(f[0])f[0].textContent=rubk(t.g);if(f[1])f[1].textContent=rubk(t.d);if(f[2])f[2].textContent=rubk(t.f)}
  const h=oc&&oc.querySelector('.opr');if(h)h.innerHTML=rubk(t.f).replace(/\s?₽/,'')+'<i class="orb"> ₽</i>'});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.odpe'))e.stopPropagation()},true);
})();
document.head.insertAdjacentHTML('beforeend','<style id="pmodp">html body.pm-cab .oinv .odpe{box-sizing:border-box;width:46px;height:30px;padding:0 6px;border:1px solid #dbe4ee;border-radius:9px;background:#fff;text-align:right;font:600 16px "Exo 2",Arial,sans-serif;color:#222f3c;box-shadow:none}html body.pm-cab .oinv .odpc{font-style:normal;margin-left:4px;color:#8a96a3}</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pmvdp2">html body.pm-cab .vdp{width:40px!important;padding:0 5px!important;font-size:16px!important}</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pmtkrw">html body.pm-cab .tkrw,html body.pm-cab .tkrw.ph{flex:0 0 auto!important;height:auto!important;min-height:43px!important;max-height:none!important;aspect-ratio:auto!important;display:flex!important;border-bottom:0!important} /* v2249: высота строк «Кому»/«Срок» 43 как в Фигме 13и */</style>');

/* экраны 6–8 «Отгрузочные документы» по Фигме 319:97, 319:175, 319:319 */
document.head.insertAdjacentHTML('beforeend','<style id="pmshp">'
+'html body.pm-cab #fkc .shc{margin:18px 4px 10px;font:500 16px "Exo 2",Arial,sans-serif;color:#0f1e2e}'
+'html body.pm-cab #fkc .shno{margin:18px 4px;font:400 16px/1.4 "Exo 2",Arial,sans-serif;color:#5b6b7c}'
+'html body.pm-cab #fkc .shd{margin:0 0 12px;background:#fff;border-radius:14px;box-shadow:0 0 8px rgba(15,30,46,.07);overflow:hidden}'
+'html body.pm-cab #fkc .sht{display:block;width:100%;padding:14px 12px 12px;border:0;background:none;text-align:left;cursor:pointer;font-family:"Exo 2",Arial,sans-serif}'
+'html body.pm-cab #fkc .sht b{display:block;font:400 20px/1.25 "Exo 2",Arial,sans-serif;color:#0f1e2e}'
+'html body.pm-cab #fkc .shp{display:inline-flex;align-items:center;gap:6px;margin:6px 0 0;padding:3px 10px;border-radius:999px;background:#fff0e2;color:#b45309;font:400 14px "Exo 2",Arial,sans-serif}'
+'html body.pm-cab #fkc .shq{display:block;margin:6px 0 0;font:400 12px "Exo 2",Arial,sans-serif;color:#5b6b7c}'
+'html body.pm-cab #fkc .shl{padding:0 8px 8px}'
+'html body.pm-cab #fkc .shi{margin:0 0 8px;padding:12px;border-radius:12px;background:#f3f5f8}'
+'html body.pm-cab #fkc .shn{margin:0;font:400 15px/1.35 "Exo 2",Arial,sans-serif;color:#0f1e2e}'
+'html body.pm-cab #fkc .shr{display:flex;justify-content:space-between;gap:8px;margin:6px 0 0;font:400 12px "Exo 2",Arial,sans-serif;color:#5b6b7c}'
+'html body.pm-cab #fkc .shr span:last-child{color:#0f1e2e}'
+'html body.pm-cab #fkc .sha{display:flex;justify-content:space-between;align-items:center;width:100%;margin:8px 0 0;padding:0;border:0;background:none;cursor:pointer;font:400 12px "Exo 2",Arial,sans-serif;color:#5b6b7c}'
+'html body.pm-cab #fkc .sha .vcn{display:inline-grid;place-items:center;width:16px;height:16px;margin-left:4px;border:1px solid #2e8b57;border-radius:50%;color:#2e8b57;font:600 10px "Exo 2",Arial,sans-serif;font-style:normal}'
+'html body.pm-cab #fkc .sha .vai b{color:#2e8b57;font-weight:700}'
+'html body.pm-cab #fkc .shi.sho{cursor:pointer;-webkit-tap-highlight-color:transparent;outline:none}'
+'html body.pm-cab #fkc .shw{margin:10px -4px 0}'
+'</style>');
/* шапка «Отгрузочные документы | Отгрузки по спецификации»: раздел не наезжает на подраздел, хвост подраздела уходит в многоточие */
document.head.insertAdjacentHTML('beforeend','<style id="pmhd-bc">body.pm-cc #pmhead .pht{display:flex!important;flex-wrap:wrap!important;white-space:normal!important;overflow:visible!important;row-gap:0!important}body.pm-cc #pmhead .pht b{flex:none!important;overflow:visible!important}body.pm-cc #pmhead .pht small{flex:1 1 100%!important;min-width:0!important;overflow:visible!important;text-overflow:clip!important;white-space:normal!important}</style>');

/* «Кто ты?» (Фигма 2): под фамилией — должность из выездов рабочей 1С */
document.head.insertAdjacentHTML('beforeend','<style id="kwr-st">#kemps .kwn{display:flex;flex-direction:column;gap:2px;min-width:0}#kemps .kwr{font-size:13px;font-weight:400;color:#5b6b7c;line-height:1.25}</style>');
document.head.insertAdjacentHTML('beforeend','<style id="zcm-st">.zcm{display:block;margin-top:8px;padding:10px 12px;border-radius:12px;background:#eaf6ef;color:#1f6b43;font-size:14px;line-height:1.35}.zcm small{display:block;font-size:12px;color:#3dab6b;margin-bottom:2px}</style>'); /* Фигма 26/30: комментарий к выполненному поручению */
/* v139: картинки разделов в «Новом заказе» одного размера, как «Обеззараживание и дозирование»: белые поля вокруг товара обрезаются, картинка вписывается целиком (Артём 18:50) */
(function(){
document.head.insertAdjacentHTML('beforeend','<style id="pm139">html body.pm-cab #tiles .ti img{width:58px!important;height:58px!important;max-width:58px!important;max-height:58px!important;object-fit:contain!important}html body.pm-cab #tiles .ti.bq img{width:76px!important;height:48px!important;max-width:none!important;max-height:none!important}</style>');
const trim=im=>{if(im.dataset.tr)return;im.dataset.tr='1';const go=()=>{try{const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)return;const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,w,h).data;let l=w,t=h,r=-1,b=-1;for(let y=0;y<h;y++)for(let k=0;k<w;k++){const o=(y*w+k)*4;if(d[o+3]>20&&(d[o]<238||d[o+1]<238||d[o+2]<238)){if(k<l)l=k;if(k>r)r=k;if(y<t)t=y;if(y>b)b=y}}if(r<l||b<t||(r-l+1>=w-2&&b-t+1>=h-2))return;const c2=document.createElement('canvas');c2.width=r-l+1;c2.height=b-t+1;c2.getContext('2d').drawImage(c,l,t,c2.width,c2.height,0,0,c2.width,c2.height);im.src=c2.toDataURL('image/png')}catch(e){}};if(im.complete&&im.naturalWidth)go();else im.addEventListener('load',go,{once:true})};
/* v2211 (Артём 09.12: «фотографию станции… уменьшить… она больше, чем всё остальное»): шаблон для всех плиток — после обрезки полей картинка получает одинаковую видимую площадь, квадратные не крупнее вытянутых */
const fit=im=>{if(im.closest('.bq'))return;const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)return;const a=w/h,A=58*58*.5;let hh=Math.sqrt(A/a),ww=a*hh;if(ww>58){ww=58;hh=58/a}if(hh>58){hh=58;ww=58*a}im.style.setProperty('width',Math.round(ww)+'px','important');im.style.setProperty('height',Math.round(hh)+'px','important')};
const sz=im=>{if(im.dataset.fz)return;im.dataset.fz='1';im.addEventListener('load',()=>fit(im));if(im.complete)fit(im)};
const scan=()=>document.querySelectorAll('#tiles .ti img').forEach(im=>{sz(im);if(!im.dataset.tr)trim(im)});
new MutationObserver(scan).observe(document.body||document.documentElement,{childList:true,subtree:true});scan();
})();
/* v142: верхняя полоса тегов (Весь каталог, фильтры) не закреплена, уезжает вверх со страницей */
document.head.insertAdjacentHTML('beforeend','<style id="pm142">html body.pm-cab #bar{position:static!important;top:auto!important}</style>');
/* ---- v149: «Заказы» по Фигме 318:3 (кадр 9) и «Найди клиента» из «+ Новый заказ» по Фигме 319:6 (кадр 4) ----
   черновик «Новый заказ №…» скрыт (корзина — в витрине, тёмная плашка «Оформить»), в раскрытом заказе — короткий список «• Товар — N шт.»,
   без большой таблицы и без блока «Своя почта»; «Отправить» и «Удалить» остаются у неотправленного заказа (нужны для работы, просьба Артёма 07.12) */
document.head.insertAdjacentHTML('beforeend','<style id="pm149">'
+'html body.pm-cab #obody .onew{display:none!important}'
+'html body.pm-cab #obody .omail,html body.pm-cab #obody #omailw{display:none!important}'
+'html body.pm-cab #obody .olist{display:flex!important;flex-direction:column!important;gap:10px!important;padding:12px 0!important;border:0!important}'
+'html body.pm-cab #obody .oc{margin:0!important;border:0!important;border-radius:14px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;overflow:hidden}'
+'html body.pm-cab #obody .oc .ohd{display:flex!important;flex-direction:column!important;gap:6px!important;padding:10px 12px!important;border:0!important;background:none!important}'
+'html body.pm-cab #obody .oc .oh1{display:flex!important;align-items:center!important;gap:8px!important;width:100%}'
+'html body.pm-cab #obody .oc .ocn{flex:1 1 auto;min-width:0;font:400 16px/1.25 "Exo 2",Arial,sans-serif!important;color:#222f3c!important;text-align:left}'
+'html body.pm-cab #obody .oc .opl{flex:none;padding:4px 10px!important;border:0!important;border-radius:8px!important;background:#e79c6a!important;color:#fff!important;font:700 13px/1.25 "Exo 2",Arial,sans-serif!important}'
+'html body.pm-cab #obody .oc .opl.ok{background:#eef1f4!important;color:#5b6b7c!important}'
+'html body.pm-cab #obody .oc .oh2{display:flex!important;align-items:baseline!important;gap:8px!important;width:100%}'
+'html body.pm-cab #obody .oc .omt{flex:1 1 auto;min-width:0;text-align:left;font:400 13px/1.25 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}'
+'html body.pm-cab #obody .oc .opr{flex:none;font:600 15px/1.25 "Exo 2",Arial,sans-serif!important;color:#222f3c!important}'
+'html body.pm-cab #obody .oc .orb{font:400 12px "Exo 2",Arial,sans-serif!important;color:#99a6b2!important}'
+'html body.pm-cab #obody .oc.open .oli{display:flex!important;flex-direction:column!important;gap:4px!important;width:100%;margin:0!important;padding:10px 0 0!important;border-top:1px solid #e3e8ee!important;list-style:none!important;text-align:left;font:400 15px/1.25 "Exo 2",Arial,sans-serif!important;color:#222f3c!important}'
+'html body.pm-cab #obody .oc.open .oli li{margin:0!important}'
+'html body.pm-cab #obody .oc.open .oli li::before{content:"• "}'
+'html body.pm-cab #obody .oc.open .odt{display:block!important;padding:0 12px 10px!important;border:0!important;background:none!important}'
+'html body.pm-cab #obody .oc.open .odt>*:not(.oact){display:none!important}'
+'html body.pm-cab #obody .oc .oact{display:flex!important;gap:8px!important;margin:2px 0 0!important;padding:0!important;border:0!important}'
+'html body.pm-cab #obody .oc .oact button{flex:1 1 0;min-height:40px!important;height:40px!important;margin:0!important;padding:0 12px!important;border:0!important;border-radius:12px!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:500 15px "Exo 2",Arial,sans-serif!important}'
+'html body.pm-cab #obody .oc .oact .go{background:#e79c6a!important;color:#fff!important}'
+'html body.pm-cab #obody .oc .oact button[data-del]{background:#eef1f4!important;color:#5b6b7c!important}'
+'html body.pm-cab #obody .ofoc>.b2,html body.pm-cab #obody #ofall,html body.pm-cab #obody #ofall2{min-height:44px!important;border:0!important;border-radius:14px!important;background:#eef1f4!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;color:#5b6b7c!important;font:600 16px "Exo 2",Arial,sans-serif!important}'
/* «Найди клиента» из «+ Новый заказ»: отдельный экран, список заказов на это время скрыт */
+'html body.pm-cab.pm-srch #obody,html body.pm-cab.pm-srch #pv-ord .pvchips{display:none!important}'
+'html body.pm-cab #pvns{margin:4px 0 0!important}'
+'html body.pm-cab #pvns .fkh{margin:8px 0 6px!important;font:600 24px/1.2 "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important}'
+'html body.pm-cab #pvns .fkp{margin:0 0 12px!important;font:400 14px/1.3 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}'
+'html body.pm-cab #pvns .pvnsr{border:0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}'/* v175: без обводки */
+'html body.pm-cab #pvnl{position:static!important;max-height:none!important;overflow:visible!important;margin:12px 0 0!important;padding:0!important;background:none!important;box-shadow:none!important}'
+'html body.pm-cab #pvnl .fkn{margin:0 0 12px!important;font:400 16px "Exo 2",Arial,sans-serif!important;color:#222f3c!important}'
+'html body.pm-cab #pvnl .fkcl{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:8px!important;width:100%;padding:18px!important;margin:0 0 12px!important;border:0!important;border-radius:14px!important;background:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;text-align:left}'
+'html body.pm-cab #pvnl .fkcl b{font:600 20px/1.2 "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important}'
+'html body.pm-cab #pvnl .fkcl span{font:300 13px/1.25 "Exo 2",Arial,sans-serif!important;color:#222f3c!important}'
+'</style>');

/* ---- v151: экраны 7–8 «Накладная: позиции» и «Аналоги под позицией» по Фигме 319:175, 319:319: аналоги под плашкой позиции, как в витрине, цена без пунктира ---- */
document.head.insertAdjacentHTML('beforeend','<style id="pm151">'
+'html body.pm-cab #fkc .shl{display:flex;flex-direction:column;gap:8px;padding:4px 10px 10px}'
+'html body.pm-cab #fkc .shi{margin:0;padding:12px 14px;border-radius:14px;background:#f2f6fa;box-shadow:0 0 5px rgba(0,0,0,.05)}'
+'html body.pm-cab #fkc .shn{font:400 15px/1.25 "Exo 2",Arial,sans-serif;color:#222f3c}'
+'html body.pm-cab #fkc .shr{margin:4px 0 0;font:400 13px "Exo 2",Arial,sans-serif}'
+'html body.pm-cab #fkc .shr span:last-child{color:#222f3c}'
+'html body.pm-cab #fkc .sha{margin:4px 0 0;font:400 13px "Exo 2",Arial,sans-serif}'
+'html body.pm-cab #fkc .shw{display:flex;flex-direction:column;gap:6px;margin:0}'
+'html body.pm-cab.pm-shp #fkc .shw .vap{width:100%}'
+'html body.pm-cab.pm-shp #fkc .shw .vai{font:400 13px/1.2 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vai b{font:600 14px/1.2 "Exo 2",Arial,sans-serif!important;color:#2e8b57!important;border:0!important;text-decoration:none!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vai b .vrb,html body.pm-cab.pm-shp #fkc .shw .vapp .vrb{margin-left:4px!important;font:400 12px "Exo 2",Arial,sans-serif!important;color:#8a96a3!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vap{background:#fff!important;border:0!important;border-radius:14px!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;overflow:hidden}'
+'html body.pm-cab.pm-shp #fkc .shw .vat{grid-template-columns:88px minmax(0,1fr)!important;gap:10px!important;padding:8px 12px!important;background:#fff4ea!important;color:#222f3c!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vaph{width:88px;height:88px}'
+'html body.pm-cab.pm-shp #fkc .shw .vaph img{width:88px!important;height:88px!important;object-fit:contain;border-radius:10px!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vabd{gap:4px!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vatg{font:700 13px/1.2 "Exo 2",Arial,sans-serif!important;letter-spacing:.78px;text-transform:uppercase;color:#b45309!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vanm{font:400 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#222f3c!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vaa{font:400 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}'
+'html body.pm-cab.pm-shp #fkc .shw .var{align-items:baseline!important;gap:18px!important;margin-top:2px!important}'
+'html body.pm-cab.pm-shp #fkc .shw .var>span{font:400 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}'
+'html body.pm-cab.pm-shp #fkc .shw .var>span b{font:600 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vapp{margin-left:auto;font:600 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#222f3c!important;border:0!important;border-bottom:0!important;text-decoration:none!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vapp .vrb{margin-left:4px!important;font:400 12px "Exo 2",Arial,sans-serif!important;color:#8a96a3!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vat .vai{margin-top:2px;text-align:right}'
+'html body.pm-cab.pm-shp #fkc .shw .vac{display:grid;gap:5px;padding:8px 12px!important;background:#fff!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcr{min-height:26px!important;margin:0!important;gap:8px!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcr>span:first-child{font:400 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcr small{font:300 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcv{gap:0!important;justify-content:flex-end}'
+'html body.pm-cab.pm-shp #fkc .shw .vci{box-sizing:border-box;width:90px!important;height:26px!important;padding:0 10px!important;border:1px solid #dbe4ee!important;border-radius:12px!important;background:#fff!important;text-align:right!important;font:600 15px "Exo 2",Arial,sans-serif!important;color:#0f1e2e!important;box-shadow:none!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vci[data-cf=dp],html body.pm-cab.pm-shp #fkc .shw .vci[data-cf=bp]{width:50px!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcv b{display:inline-block;width:90px;text-align:right;font:600 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#0f1e2e;border:0!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcv[data-f=eco] b:first-child{width:50px}'
+'html body.pm-cab.pm-shp #fkc .shw .vcv b.vred{color:#c0606a!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcv b.vgn{color:#2e8b57!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcv b[data-f=b1]{color:#12a150!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcv .vrb{display:inline-block;width:12px;margin:0 0 0 3px!important;text-align:left;font:400 12px "Exo 2",Arial,sans-serif!important;font-style:normal;color:#8a96a3!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcv .vrb:not(:last-child){margin-right:8px!important;font-size:13px!important}'
+'</style>');
/* ---- v159: «Отгрузочные документы» по Фигме 319:97, 319:175, 319:319 (Артём 07.12: «правильно сформированы все эти плашки») ---- */
document.head.insertAdjacentHTML('beforeend','<style id="pm159">'
+'body.pm-cc.pm-shp #pmhead .pht small{flex:0 1 auto!important}'
+'html body.pm-cab.pm-shp #fkc .fkcl{padding:18px 10px!important}'
+'html body.pm-cab.pm-shp #fkc .fkcl span{color:#222f3c!important}'
+'html body.pm-cab #fkc .shc{margin:12px 0;font:400 16px "Exo 2",Arial,sans-serif;color:#222f3c}'
+'html body.pm-cab #fkc .shd{box-shadow:0 0 5px rgba(0,0,0,.05)}'
+'html body.pm-cab #fkc .sht{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px}'
+'html body.pm-cab #fkc .sht b{font:400 20px/1.2 "Exo 2",Arial,sans-serif;color:#0f1e2e}'
+'html body.pm-cab #fkc .shl3{font-style:normal;font-weight:300}'
+'html body.pm-cab #fkc .shp{gap:6px;margin:0;padding:2px 10px;font:300 15px/1.25 "Exo 2",Arial,sans-serif}'
+'html body.pm-cab #fkc .shq{margin:0;font:400 13px "Exo 2",Arial,sans-serif;color:#5b6b7c}'
+'html body.pm-cab #fkc .shl{gap:8px;padding:4px 10px 10px}'
+'html body.pm-cab #fkc .shi{display:flex;flex-direction:column;gap:4px}'
+'html body.pm-cab #fkc .shi.sho{padding-bottom:5px}'
+'html body.pm-cab #fkc .shn,html body.pm-cab #fkc .shr,html body.pm-cab #fkc .sha{margin:0}'
+'html body.pm-cab #fkc .sha{padding-top:2px;border-top:1px solid #e3e8ee}'
+'html body.pm-cab #fkc .sha .shah{display:inline-flex;align-items:center;gap:6px;font:400 13px "Exo 2",Arial,sans-serif;color:#6b7785}'
+'html body.pm-cab #fkc .sha .vcn{margin:0;border-radius:8px;font:700 10px "Exo 2",Arial,sans-serif;font-style:normal}'
+'html body.pm-cab #fkc .sha .vai{font:400 12px "Exo 2",Arial,sans-serif;color:#5b6b7c}'
+'html body.pm-cab #fkc .sha .vai b{margin-left:4px;font:600 13px "Exo 2",Arial,sans-serif;color:#2e8b57;border:0;text-decoration:none}'
+'html body.pm-cab #fkc .sha .vai b .vrb{margin-left:3px;font:400 11px "Exo 2",Arial,sans-serif;font-style:normal;color:#8a96a3}'
+'html body.pm-cab.pm-shp #fkc .shw .vci{font:600 14px "Exo 2",Arial,sans-serif!important}'
+'html body.pm-cab.pm-shp #fkc .shw .vcv b{font:600 14px/1.2 "Exo 2",Arial,sans-serif!important}'
+'</style>');
/* v160: главная кабинета = каталог (Артём 07.12 19:40 и 21:50: «главной странице должна быть каталог, а щас главная страница- поиск клиента»). Клиента ищем только через «Новый заказ»; карточка клиента после выбора — как была. */
document.head.insertAdjacentHTML('beforeend','<style id="pm160">'
+'html body.pm-cab:not(.pm-lock).pm-home:not(.pm-cc) #fks{display:none!important}'
+'html body.pm-cab:not(.pm-lock).pm-home:not(.pm-cc) #fk .wrap{padding-block:0!important}'
+'html body.pm-cab:not(.pm-lock).pm-home:not(.pm-cc) #cats{display:block!important}'
+'</style>');
/* ---- v162: Фигма «Последняя версия макетов». 13н: «Домой» слева вверху, ведёт на главную (каталог); на внутренних экранах шапка «Домой + Назад + Раздел | подраздел» без «Выйти» (оно на главной).
   4б: светлый блок «Установите кабинет на телефон» — белая плашка без обводки, переключатель iPhone/Android, шаги с номерами в кружках.
   Плитки каталога и выбор сотрудника в «Выездах» — без обводок, с очень слабой тенью (Артём: «я обводки не люблю»). ---- */
(function(){
const B=document.body,h=document.querySelector('#pmhead .wrap'),hb=document.getElementById('pmhb');
if(h&&hb&&!document.getElementById('pmhome')){
  hb.insertAdjacentHTML('beforebegin','<button id="pmhome" type="button" aria-label="Домой: каталог"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg><span>Домой</span></button>');
  document.getElementById('pmhome').onclick=()=>{if(window.__PMhomeAll){window.__PMhomeAll();return}window.__PMgo&&window.__PMgo(null);B.classList.remove('pm-cat','pm-vit','pm-vc','pm-cc','pm-shp');window.scrollTo(0,0)}}
/* v165: крошки «Выезды | …» по Фигме 13, 13г, 13д, 13е — по тому, что открыто на экране */
function vsub(){const l=document.querySelector('#tlist .lst[data-ht="Выезды"][data-hs]');if(!l||l.dataset.hs==='Спецификация')return;const p=l.querySelector('.vpop'),s=p?(p.classList.contains('ok')?'Выполненный выезд':'Запланированный'):l.querySelector('.vcon')?'Контакты клиента':'Мои выезды';if(l.dataset.hs!==s){l.dataset.hs=s;window.__PMsync&&window.__PMsync()}}
const pv=document.getElementById('pmview');if(pv)new MutationObserver(vsub).observe(pv,{childList:true,subtree:true});
const w=document.querySelector('#pminst .wrap');
if(w&&!w.querySelector('.pmicard')){const c=document.createElement('div');c.className='pmicard';while(w.firstChild)c.appendChild(w.firstChild);w.appendChild(c)}
const A='html body.pm-cab:not(.pm-lock)',IN=A+':not(.pm-home) ',CC=A+'.pm-cc ',F='"Exo 2",Arial,sans-serif',SH='0 2px 10px rgba(15,31,46,.06),0 0 3px rgba(0,0,0,.03)',T='#0f1e2e',G='#5b6b7c';
document.head.insertAdjacentHTML('beforeend','<style id="pm162">'
+'#pmhome{display:none}'
+IN+'#pmhome,'+CC+'#pmhome{display:inline-flex!important;align-items:center;gap:4px;flex:0 0 auto;height:36px;margin:0;padding:0 10px 0 8px;border:0;border-radius:20px;background:#fff;box-shadow:'+SH+';color:'+T+';font:500 15px/1 '+F+';cursor:pointer;-webkit-tap-highlight-color:transparent}'
+'#pmhome svg{flex:none;width:20px;height:20px;color:#e79c6a}'
+IN+'#pmhead .wrap,'+CC+'#pmhead .wrap{gap:8px!important}'
+IN+'#pmhead .pht,'+CC+'#pmhead .pht{flex:1 1 auto!important;min-width:0!important}'
+IN+'#pmhx,'+CC+'#pmhx,'+IN+'#pmcs,'+CC+'#pmcs{display:none!important}'
+CC+'#pmhead .pht small{flex:0 1 auto!important}'
/* 4б: светлый блок установки */
+A+' .pminst{background:none!important;color:'+T+'!important}'
+A+' .pminst .wrap{display:block!important;padding-block:8px 4px!important}'
+A+' .pmicard{display:grid;gap:14px;padding:16px 18px 18px;border:0;border-radius:14px;background:#fff;box-shadow:'+SH+'}'
+A+' .pmih{display:flex;align-items:center;justify-content:space-between;gap:10px}'
+A+' .pmih b{font:600 17px/1.25 '+F+';color:'+T+'}'
+A+' .pmix{flex:none;margin:0;padding:0 2px;border:0;background:none;color:#8a97a5!important;font:300 24px/1 '+F+';cursor:pointer}'
+A+' .pmios{display:flex;gap:4px;margin:0!important;padding:4px;border-radius:12px;background:#eef3f8}'
+A+' .pmios button{flex:1;margin:0;padding:9px 0;border:0!important;border-radius:10px;background:none!important;color:'+G+'!important;font:400 16px/1.2 '+F+';cursor:pointer}'
+A+' .pmios button.on{background:#fff!important;color:'+T+'!important;font-weight:600;box-shadow:'+SH+'}'
+A+' #pmisteps{display:grid;gap:14px}'
+A+' #pmigo{width:100%;height:48px;margin:0;border:0;border-radius:12px;background:#f5873e;color:#fff;font:600 16px/1 '+F+';cursor:pointer}'
+A+' .pmist{display:grid;gap:10px;margin:0!important;padding:0!important;list-style:none;counter-reset:pmis}'
+A+' .pmist li{position:relative;margin:0!important;padding-left:34px;counter-increment:pmis;font:400 15px/1.35 '+F+';color:'+T+'}'
+A+' .pmist li::before{content:counter(pmis);position:absolute;left:0;top:-2px;width:24px;height:24px;border-radius:12px;background:#fbede3;color:#c9733f;font:600 13px/24px '+F+';text-align:center}'
+A+' .pmist b{font-weight:400}'+A+' .pmist .ic{width:18px;height:18px;vertical-align:-3px}'
+A+' .pminote{margin:0!important;font:300 13px/1.35 '+F+';color:'+G+';opacity:1!important}'
/* без обводок: плитки каталога, выбор сотрудника */
+A+' #tiles .tile{border:0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}'
+A+':not(.pm-home) .pminst,'+A+'.pm-cc .pminst{display:none!important}' /* v164–166: блок установки только на главной (Фигма 4б); на карточке, в отгрузочных и в каталоге заказа его нет (Фигма 5–8, 10) */
+A+' #temp{border:0!important;border-radius:12px!important;background-color:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important;outline:none}'
+'</style>');
})();

/* v169: Фигма 6–8 и 10–12 — в отгрузочных документах и в каталоге заказа внизу горит «Заказы» */
document.head.insertAdjacentHTML('beforeend','<style id="pm169">'+['.pm-vit','.pm-cc.pm-shp'].map(c=>'html body.pm-cab:not(.pm-lock):not(.pm-v)'+c+' #pmnav button[data-v="ord"]').join(',')+'{background:#e79c6a!important;color:#fff!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}</style>');
/* v174: полоска выездов толще — 16px (открытый 22px), зона касания 64px; Фигма 13, 13в–13е, 13н */
document.head.insertAdjacentHTML('beforeend','<style id="pm172">.spc [data-seg]{cursor:pointer}.spc [data-seg]:focus{outline:none}html body .pg i::after{top:24px!important;height:16px!important;border-radius:8px!important}html body .pg i.on::after{top:21px!important;height:22px!important;border-radius:11px!important}</style>');
/* v178: шапка «Раздел | подраздел» всегда в одну строку — иначе длинный подраздел («Выполненный выезд») переносится на узком телефоне и экран прыгает вниз при нажатии на отрезок полоски (Артём, 7 дек) */
document.head.insertAdjacentHTML('beforeend','<style id="pm178">html body.pm-cab:not(.pm-home):not(.pm-cc) #pmhead .pht{display:flex!important;align-items:baseline!important;white-space:nowrap!important;overflow:hidden!important}html body.pm-cab:not(.pm-home):not(.pm-cc) #pmhead .pht b{flex:none!important;white-space:nowrap!important}html body.pm-cab:not(.pm-home):not(.pm-cc) #pmhead .pht small{display:block!important;flex:0 1 auto!important;min-width:0!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}@media (max-width:430px){html body.pm-cab:not(.pm-home):not(.pm-cc) #pmhead .pht b,html body.pm-cab:not(.pm-home):not(.pm-cc) #pmhead .pht small{font-size:17px!important}}</style>');
/* v179: знак FRANMER при загрузке (Артём, 7 дек; Фигма 39). Пустой экран — серый тусклый знак по центру над «Загружаю…».
   Обновление уже загруженного — тянешь страницу вниз от верха, в разрыве сверху знак; отпустил — раздел обновляется заново. */
(function(){
const LD='p.tnote,p.tknt,p.knote,p.cempty,p.shno,#grid>.empty';
const mark=()=>{document.querySelectorAll(LD).forEach(e=>{const on=/^Загружаю/.test((e.textContent||'').trim());if(on!==e.classList.contains('pm-ld'))e.classList.toggle('pm-ld',on)})};
let mt=0;new MutationObserver(()=>{if(mt)return;mt=requestAnimationFrame(()=>{mt=0;mark()})}).observe(document.body,{childList:true,subtree:true,characterData:true});mark();
document.head.insertAdjacentHTML('beforeend','<style id="pm179">'
+'@keyframes pmld{0%,100%{opacity:.32}50%{opacity:.6}}'
+'html body .pm-ld{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:46vh;margin:0!important;text-align:center!important;color:#8a94a0!important;font-size:14px!important}'
+'html body .pm-ld::before{content:"";flex:none;width:150px;height:68px;background:url(ldm.png) center/contain no-repeat;animation:pmld 1.6s ease-in-out infinite}'
+'html body.pm-ptr .pm-ld{min-height:0}html body.pm-ptr .pm-ld::before{display:none}'
+'#pmptr{position:fixed;left:0;right:0;z-index:40;height:0;overflow:hidden;display:flex;align-items:center;justify-content:center;pointer-events:none;background:#e3e8ee}'
+'#pmptr i{display:block;width:110px;height:50px;background:url(ldm.png) center/contain no-repeat;opacity:.5}'
+'#pmptr.go i{animation:pmld 1.6s ease-in-out infinite}'
/* v199: overscroll-behavior на html убран — на iPhone пропадала инерция прокрутки (Артём 08.12) */
+'</style>');
const P=document.createElement('div');P.id='pmptr';P.innerHTML='<i></i>';document.body.appendChild(P);
const top=()=>{const h=document.getElementById('pmhead');const r=h&&h.offsetHeight?h.getBoundingClientRect():null;return r?Math.max(0,r.bottom):0};
let y0=null,x0=0,dy=0,busy=false;
const set=h=>{const hd=document.getElementById('pmhead');if(h>0){if(hd&&hd.offsetHeight){if(hd.nextElementSibling!==P)hd.after(P)}else if(document.body.firstElementChild!==P)document.body.prepend(P)}P.style.height=h+'px';P.querySelector('i').style.opacity=busy?'':Math.min(.5,h/140)};
document.addEventListener('touchstart',e=>{if(busy||e.touches.length!==1||window.scrollY>0)return;const t=e.target;if(t.closest&&t.closest('input,textarea,select,dialog,[contenteditable],.pg'))return;y0=e.touches[0].clientY;x0=e.touches[0].clientX;dy=0},{passive:true});
document.addEventListener('touchmove',e=>{if(y0==null)return;const t=e.touches[0],d=t.clientY-y0,dx=Math.abs(t.clientX-x0);if(window.scrollY>0||d<=0||dx>d){if(dy){dy=0;set(0)}if(d<0||dx>d)y0=null;return}dy=d;set(Math.min(90,d*.5))},{passive:true});
document.addEventListener('touchend',()=>{if(y0==null)return;y0=null;if(dy<140){dy=0;P.style.transition='height .2s';set(0);setTimeout(()=>P.style.transition='',220);return}dy=0;refresh()});
function refresh(){busy=true;document.body.classList.add('pm-ptr');P.classList.add('go');set(64);const pv=window.__PMpv&&window.__PMpv();
  if(!pv){location.reload();return}
  const y=window.scrollY;window.__PMgo&&window.__PMgo(pv);window.scrollTo(0,y);const t0=Date.now();
  const chk=()=>{const left=document.querySelector('.pm-ld');if((!left&&Date.now()-t0>700)||Date.now()-t0>12000){busy=false;P.classList.remove('go');P.style.transition='height .2s';set(0);setTimeout(()=>{P.style.transition='';document.body.classList.remove('pm-ptr')},220);return}setTimeout(chk,250)};setTimeout(chk,300)}
})();
/* v180: счётчик «− В заказе: N +» на карточке — оранжевые кнопки с белыми знаками, без чёрных блоков, как счётчик в Фигме 10–12 (Артём: «дурацкие черные +-») */
document.head.insertAdjacentHTML('beforeend','<style id="pm180">html body.pm-cab .qty{gap:8px!important;border:0!important;background:none!important;overflow:visible!important}html body.pm-cab .qty button{width:52px!important;border:0!important;border-radius:14px!important;background:#e79c6a!important;color:#fff!important;font-weight:600!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}html body.pm-cab .qty span{color:#0f1e2e!important;font-weight:600!important}html body.pm-cab .cl .qty button{width:40px!important;border-radius:10px!important}</style>');

/* v181: полоска выездов — вариант В (кадр 13о), травянистый приглушённый зелёный; кнопку «Задание» не трогаем */
document.head.insertAdjacentHTML('beforeend','<style id="pm181">html body.pm-cab .pg i.ok::after,html body.pm-cab #tlist .spc .pg i.ok::after,html body.pm-cab #tlist .spc .pg i.ok.on::after{background:#4f8f5e!important}html body.pm-cab .vpop.ok,html body.pm-cab #tlist .spc .vpop.ok>:not(.vtail):not(.vsh){background:#ecf3ee!important}html body.pm-cab .vpop.ok .vtail{border-bottom-color:#ecf3ee!important}html body.pm-cab #tlist .spc .vpop.ok .vtail{background:#ecf3ee!important}html body.pm-cab #tlist .spc .vpop.ok>.vsh{background:#dbe9df!important}html body.pm-cab .vpop.ok .vbd,html body.pm-cab #tlist .spc .vpop.ok .vbd{background:#cfe0d3!important;color:#386f46!important}html body.pm-cab .vpop .vpl .pch{color:#4f8f5e!important;background:#e4eee7!important}</style>');

/* v182: счётчик на узкой карточке — кнопки 40px, текст не перекрывается; упор в остаток виден: «1 из 1» и бледный «+» */
document.head.insertAdjacentHTML('beforeend','<style id="pm182">html body.pm-cab .buy{container-type:inline-size}html body.pm-cab .qty span{min-width:0!important;overflow:hidden!important;font-size:15px!important}html body.pm-cab .qty span em,html body.pm-cab .qty span i{font-style:normal}html body.pm-cab .qty.mx button[data-inc]{opacity:.4!important;pointer-events:none!important}/* v2252: «+» бледный и не нажимается, когда в заказе столько же, сколько в наличии — шаблон для каталога, корзины и заказа */@container (max-width:250px){html body.pm-cab .qty{gap:6px!important}html body.pm-cab .qty button{width:40px!important;border-radius:12px!important}html body.pm-cab .qty span em{display:none}}</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm2252">/* v2255: строка дохода в заказе = Фигма 7Г: только «Ваш доход до» + зелёная сумма справа, тонкая серая стрелка; «Сколько я заработаю» и «Твоя цена» убраны, в строке цена для клиента */html body.pm-cab #obody .cl li>.vah.vot{justify-content:flex-end!important}html body.pm-cab #obody .cl li>.vah.vot .vai{font:400 13px/1.2 "Exo 2",Arial,sans-serif!important;color:#5b6b7c!important}html body.pm-cab #obody .cl li>.vah.vot .vai b{font:600 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#2e8b57!important}html body.pm-cab #obody .cl .cr .sum{font:600 15px/1.2 "Exo 2",Arial,sans-serif!important;color:#222f3c!important;white-space:nowrap}/* один шаблон счётчика «− N +» = каталог (Фигма 318:188): в корзине и заказе тот же размер */html body.pm-cab .qty:not(.vq){box-sizing:border-box;display:inline-flex!important;align-items:center!important;justify-content:space-between!important;gap:0!important;flex:0 0 auto;width:132px!important;height:32px!important;min-height:32px!important;padding:0 3px!important;background:#fff!important;border:1px solid #dbe4ee!important;border-radius:12px!important;box-shadow:none!important;overflow:hidden!important}html body.pm-cab .qty:not(.vq) button{width:32px!important;height:26px!important;min-height:26px!important;padding:0!important;border:0!important;border-radius:8px!important;background:#e79c6a!important;color:#fff!important;font:700 15px/1 "Exo 2",Arial,sans-serif!important;box-shadow:none!important}html body.pm-cab .qty:not(.vq) span{flex:1;min-width:0;padding:0!important;text-align:center;font:600 15px/1 "Exo 2",Arial,sans-serif!important;color:#222f3c!important}html body.pm-cab #obody .cl li>.vah,html body.pm-cab #obody .cl li>.vap,html body.pm-cab #obody .cl li>.odl{grid-column:1/-1!important;min-width:0}html body.pm-cab #obody .cl li>.vah{margin-top:4px!important;padding:10px 34px 10px 0!important}html body.pm-cab #obody .cl li>.vah>span:first-child{white-space:nowrap}/* v2252: строка «Сколько я заработаю · Ваш доход до» в черновике заказа стояла в узкой колонке под фото (56 px) — буквы наезжали; теперь на всю ширину, как подвал карточки в каталоге (Фигма 318:230) */html body.pm-cab #vfor .vfb.vfb{background:#faccd9!important;border:0!important;box-shadow:0 0 5px rgba(0,0,0,.05)!important}html body.pm-cab #vfor .vfb.vfb small,html body.pm-cab #vfor .vfb.vfb span>:not(b){color:#b0365a!important}html body.pm-cab #vfor .vfb.vfb b{color:#222f3c!important}html body.pm-cab #vfor #vfch.vfch,html body.pm-cab #vfor .vfb #vfch{color:#b0365a!important}html body.pm-cab #vfor .vfb #vfch{margin-left:auto}html body.pm-cab #vfor .vfb #vfcl{flex:0 0 auto;display:grid;place-items:center;width:32px;height:32px;margin:0 -6px 0 0;padding:0;border:0;border-radius:50%;background:none;color:#b0365a;font:300 26px/1 "Exo 2",Arial,sans-serif;cursor:pointer}/* v2252: плашка «Заказ на …» — тот же розовый, что у нажатого запланированного выезда (#faccd9, текст #b0365a), чтобы клиента было видно сразу (Артём 09.12) */</style>');
/* v2256 (Артём 09.12, звонок): 1) «Ваш доход до» в заказе = белая кнопка-плашка, очень слабая тень по периметру, тонкая серая стрелка справа, без жёлтого; 2) калькулятор везде «выпуклый» — белый, приподнят над большой плашкой мягкой тенью, без линий-разделителей; 3) ячейки % и суммы ₽ во всех калькуляторах в одну колонку, один правый край; 4) поле скидки/дохода при нажатии очищается, ушёл не введя — прежнее значение */
document.head.insertAdjacentHTML('beforeend','<style id="pm2256">'
+'html body.pm-cab #obody .cl li>.vah.vot{box-sizing:border-box;display:flex!important;align-items:center!important;gap:10px!important;width:auto!important;max-width:100%;margin:8px 0 2px auto!important;padding:9px 12px 9px 14px!important;background:#fff!important;background-image:none!important;cursor:pointer;transition:filter .2s ease,transform .2s ease;border:0!important;outline:0!important;border-radius:12px!important;box-shadow:0 0 0 .5px rgba(0,0,0,.04),0 1px 3px rgba(0,0,0,.06),0 2px 8px rgba(0,0,0,.04)!important;justify-content:flex-end!important;position:relative}'
+'html body.pm-cab #obody .cl li>.vah.vot .vach,html body.pm-cab #obody .cl li>.vah.vot svg{color:#a9b3be!important}'+'html body.pm-cab #obody .cl li>.vah.vot .vach{display:flex!important;align-items:center;width:10px;flex:0 0 10px}html body.pm-cab #obody .cl li>.vah.vot .vach svg{display:block;width:10px;height:12px}html body.pm-cab #obody .cl li>.vah.vot[aria-expanded=true] .vach{transform:rotate(90deg)}html body.pm-cab #obody .cl li>.vah.vot:active,html body.pm-cab #obody .cl li>.vah.vot.prs{filter:brightness(.95);transform:scale(.985)}'
+'html body.pm-cab .vac,html body.pm-cab .vap.vown>.vac{box-sizing:border-box;background:#fff!important;border:0!important;outline:0!important;border-radius:12px!important;box-shadow:0 0 2px rgba(0,0,0,.06),0 0 14px rgba(0,0,0,.10)!important;position:relative;z-index:1}'
+'html body.pm-cab .vap>.vac{margin:2px 8px 10px!important}'
+'html body.pm-cab .vap.vown{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:6px 0 4px!important}'
+'html body.pm-cab .vap.vown>.vac{margin:0 2px 6px!important}'
+'html body.pm-cab .vac .vcr{border:0!important;border-top:0!important;border-bottom:0!important;background:transparent!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:6px!important;min-height:30px}'
+'html body.pm-cab .vac .vcr>span:first-child{min-width:0;flex:1 1 auto}'
+'html body.pm-cab .vac .vcv{display:grid!important;grid-template-columns:64px 18px 96px 16px!important;align-items:center!important;justify-content:end!important;column-gap:0!important;flex:0 0 auto!important;white-space:nowrap}'
+'html body.pm-cab .vac .vcv>*{grid-row:1;margin:0!important;min-width:0}'
+'html body.pm-cab .vac .vcv>:nth-last-child(4){grid-column:1}'
+'html body.pm-cab .vac .vcv>:nth-last-child(3){grid-column:2}'
+'html body.pm-cab .vac .vcv>:nth-last-child(2){grid-column:3}'
+'html body.pm-cab .vac .vcv>:last-child{grid-column:4}'
+'html body.pm-cab .vac .vcv>.vci:not(#_a):not(#_b){width:64px!important;min-width:64px!important;height:28px!important;padding:0 6px!important;justify-self:stretch}'
+'html body.pm-cab .vac .vcv>b{width:auto!important;justify-self:end;text-align:right!important}'
+'html body.pm-cab .vac .vcv>b:nth-last-child(4){justify-self:stretch;padding-right:7px!important}'
+'html body.pm-cab .vac .vcv>.vrb{width:auto!important;justify-self:start;padding-left:3px!important;text-align:left!important}'
+'</style>');
(function(){const OK=i=>i&&i.tagName==='INPUT'&&document.body.classList.contains('pm-cab')&&(i.classList.contains('vci')||/^Скидка/.test(i.getAttribute('aria-label')||''));
document.addEventListener('focusin',e=>{const i=e.target;if(!OK(i))return;if(i.value!==''){i.dataset.pv=i.value;i.dataset.pt='';i.value=''}});
document.addEventListener('input',e=>{const i=e.target;if(OK(i)&&i.dataset.pv!=null)i.dataset.pt='1'},true);
document.addEventListener('focusout',e=>{const i=e.target;if(!OK(i)||i.dataset.pv==null)return;const pv=i.dataset.pv,t=i.dataset.pt==='1';delete i.dataset.pv;delete i.dataset.pt;if(i.value.trim()===''){i.value=pv;if(t){i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}}})})();

/* v182: знак загрузки — пульс «тук-тук, пауза» и блик по диагонали из левого верхнего угла в правый нижний; монохромный, тусклый */
document.head.insertAdjacentHTML('beforeend','<style id="pm182l">@keyframes pmhb{0%{transform:scale(1)}12%{transform:scale(1.07)}24%{transform:scale(1)}36%{transform:scale(1.05)}50%,100%{transform:scale(1)}}@keyframes pmgl{0%,15%{background-position:100% 100%,center}75%,100%{background-position:0 0,center}}html body .pm-ld::before,#pmptr i{opacity:.55!important;background:linear-gradient(135deg,rgba(255,255,255,0) 42%,rgba(255,255,255,.95) 50%,rgba(255,255,255,0) 58%) 100% 100%/300% 300% no-repeat,url(ldm.png) center/contain no-repeat!important;-webkit-mask:url(ldm.png) center/contain no-repeat;mask:url(ldm.png) center/contain no-repeat;will-change:transform;animation:pmhb 1.4s ease-in-out infinite,pmgl 2.8s ease-in-out infinite!important}</style>');
/* v183–184: «2 из 2» в одну строку (span был grid — части шли столбиком) */
document.head.insertAdjacentHTML('beforeend','<style id="pm183">html body.pm-cab .qty span{display:flex!important;align-items:center!important;justify-content:center!important;gap:4px;white-space:nowrap!important;text-overflow:clip!important}html body.pm-cab .qty span i{font-size:13px;opacity:.6}</style>');
/* v185: знак при стягивании вниз — отдельной полосой в потоке под шапкой, сдвигает кнопку «+ Новый заказ» и всё ниже, а не ложится поверх */
document.head.insertAdjacentHTML('beforeend','<style id="pm185">#pmptr{position:relative!important;top:auto!important;left:auto;right:auto;z-index:auto!important;width:100%;flex:none}</style>');
/* v186: Артём — FRANMER только большим по центру на пустом экране; при обновлении сверху — полоска «Загружается» с тремя бегущими точками, без логотипа */
(function(){const P=document.getElementById('pmptr');if(!P)return;if(!P.querySelector('.pmlt'))P.insertAdjacentHTML('beforeend','<span class="pmlt">Загружается<b>.</b><b>.</b><b>.</b></span>');
document.head.insertAdjacentHTML('beforeend','<style id="pm186">#pmptr i{display:none!important}#pmptr .pmlt{font:600 14px/1 "Exo 2",Arial,sans-serif;color:#7d8794;letter-spacing:.2px;white-space:nowrap}#pmptr .pmlt b{display:inline-block;width:.4em;font-weight:700;opacity:.2}#pmptr.go .pmlt b{animation:pmdt 1.2s infinite}#pmptr.go .pmlt b:nth-child(2){animation-delay:.2s}#pmptr.go .pmlt b:nth-child(3){animation-delay:.4s}@keyframes pmdt{0%,60%,100%{opacity:.2}30%{opacity:1}}html body.pm-ptr .pm-ld{display:none!important}</style>');})();
/* v187: Артём — при обновлении и слово «Загружается», и крутящиеся песочные часы рядом, одного размера */
(function(){const P=document.getElementById('pmptr');if(!P)return;const t=P.querySelector('.pmlt');if(t&&!P.querySelector('.pmhg'))t.insertAdjacentHTML('beforebegin','<svg class="pmhg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12"/><path d="M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/><path d="M9.5 18.5 12 16l2.5 2.5z" fill="currentColor"/></svg>');
document.head.insertAdjacentHTML('beforeend','<style id="pm187">#pmptr{gap:8px}#pmptr .pmhg{flex:none;color:#7d8794}#pmptr.go .pmhg{animation:pmhgr 1.6s ease-in-out infinite}@keyframes pmhgr{0%,35%{transform:rotate(0)}65%,100%{transform:rotate(180deg)}}</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm189">body.pm-cab #pv-pr .zed{display:grid;grid-template-columns:1fr 1fr;gap:8px}body.pm-cab #pv-pr .zed button{display:flex;align-items:center;justify-content:center;height:44px;min-height:44px;margin:0;padding:0 10px;border:0;border-radius:12px;background:#e4e9f0;box-shadow:0 0 5px rgba(0,0,0,.05);font:600 15px/normal "Exo 2",Arial,sans-serif;color:#222f3c;white-space:nowrap;outline:0}body.pm-cab #pv-pr .zed .zdl{color:#d63b3b}body.pm-cab #pv-pr .zed .zsv{background:#e79c6a;color:#fff}body.pm-cab #pv-pr .zto{display:flex;flex-wrap:wrap;gap:8px}body.pm-cab #pv-pr .zto button{height:40px;min-height:40px;margin:0;padding:0 14px;border:0;border-radius:12px;background:#e4e9f0;box-shadow:0 0 5px rgba(0,0,0,.05);font:600 14px/normal "Exo 2",Arial,sans-serif;color:#222f3c;outline:0}body.pm-cab #pv-pr .zto button.on{background:#e79c6a;color:#fff}body.pm-cab #pv-pr .zin{display:block;width:100%;height:44px;padding:0 12px;border:0!important;border-radius:10px;background:#fff;box-shadow:0 0 5px rgba(0,0,0,.05)!important;font:400 15px/normal "Exo 2",Arial,sans-serif;color:#222f3c;box-sizing:border-box;outline:0}body.pm-cab #pv-pr .zef .vcm{height:88px;min-height:88px}</style>');})();

/* v197: строки заказа в списке как в обычной форме — без точек, «N шт × цена» слева, сумма справа, «Итого» внизу */
document.head.insertAdjacentHTML('beforeend','<style id="pm197">'
+'html body.pm-cab .oc .oli li::before,html body.pm-cab #obody .oc.open .oli li::before{content:none!important}'
+'html body.pm-cab #obody .oc.open .oli{gap:10px!important;padding:12px 0 0!important}'
+'html body.pm-cab .oc .oli li{display:grid!important;gap:2px!important}'
+'html body.pm-cab .oc .oln{font:600 16px/1.25 "Exo 2",Arial,sans-serif;color:#222f3c}'
+'html body.pm-cab .oc .olq{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font:400 15px/1.25 "Exo 2",Arial,sans-serif;color:#5b6b7c}'
+'html body.pm-cab .oc .olq b{flex:none;white-space:nowrap;font:600 16px/1.25 "Exo 2",Arial,sans-serif;color:#222f3c}'
+'html body.pm-cab .oc .old{font-style:normal;color:#e0701f}'
+'html body.pm-cab .oc .oit,html body.pm-cab #obody .oc .oit{display:flex!important;justify-content:space-between;align-items:baseline;gap:10px;width:100%;margin:2px 0 0;padding:10px 0 0;border-top:1px solid #e3e8ee;font:600 17px/1.25 "Exo 2",Arial,sans-serif;color:#222f3c}'
+'html body.pm-cab .oc .oit .opr,html body.pm-cab #obody .oc .oit .opr{font:800 20px/1.25 "Exo 2",Arial,sans-serif!important;color:#222f3c!important;white-space:nowrap}'
+'html body.pm-cab .oc .oit .orb,html body.pm-cab #obody .oc .oit .orb{font:600 16px "Exo 2",Arial,sans-serif!important;color:#222f3c!important}'
+'</style>');
document.head.insertAdjacentHTML('beforeend','<style id="pm205">'+'html body.pm-cab #grid .card.vc .vpr{text-align:right!important}'+'html body.pm-cab #grid .card.vc .vph{position:relative!important;overflow:hidden}'+'html body.pm-cab #grid .card.vc .vph .badge{top:4px!important;left:4px!important;padding:2px 5px!important;font-size:10px!important;line-height:1.2!important;border-radius:4px!important}'+'html body.pm-cab #grid .card.vc .vph .used{top:4px!important;right:auto!important;bottom:auto!important;left:4px!important;padding:2px 5px!important;font-size:10px!important;line-height:1.2!important;border-radius:4px!important}'+'html body.pm-cab #grid .card.vc .vmeta{margin:0 0 2px;font:400 12px/1.25 "Exo 2",Arial,sans-serif;color:#7a8594}'+'html body.pm-cab #grid .card.vc .vstk{margin:4px 0 0;font:600 13px/1.25 "Exo 2",Arial,sans-serif;color:#1d7a3a}'+'html body.pm-cab.pm-srch .cartbar{display:none!important}'+'html body.pm-cab .vci:not(#_a):not(#_b){box-sizing:border-box!important;height:26px!important;padding:0 3px 0 5px!important;border:1px solid #dbe4ee!important;border-radius:5px!important;text-align:right!important;font-variant-numeric:tabular-nums}'+'html body.pm-cab .vci:not(#_a):not(#_b)[data-cf=p],html body.pm-cab .vci:not(#_a):not(#_b)[data-cf=d],html body.pm-cab .vci:not(#_a):not(#_b)[data-cf=b]{width:90px!important;min-width:90px!important}'+'html body.pm-cab .vci:not(#_a):not(#_b)[data-cf=dp],html body.pm-cab .vci:not(#_a):not(#_b)[data-cf=bp]{width:64px!important;min-width:64px!important}'+'html body.pm-cab .vcv:not(#_a):not(#_b) b{box-sizing:border-box!important;display:inline-block!important;width:90px!important;padding:0 4px 0 0!important;text-align:right!important;font-variant-numeric:tabular-nums}'+'html body.pm-cab .vcv:not(#_a):not(#_b)[data-f=eco] b:first-child{width:64px!important}'+'html body.pm-cab .vdp:not(#_a):not(#_b){border-radius:5px!important}'+'</style>');
/* v2174 (Артём 09.12 «Приводи всё к единому»): в кабинете каталог всегда в виде подбора со стеклянной плашкой — старых вертикальных карточек с «Закупкой/Скидкой» нет; на главной и на выборе раздела плашки нет */
(function(){const B=document.body,need=()=>B.classList.contains('pm-cab')&&!B.classList.contains('pm-lock')&&B.classList.contains('pm-cat')&&!B.classList.contains('pm-vit')&&!B.classList.contains('pm-v');
const go=()=>{if(need())B.classList.add('pm-vit')};new MutationObserver(go).observe(B,{attributes:true,attributeFilter:['class']});go();
document.head.insertAdjacentHTML('beforeend','<style id="pm2174">html body.pm-cab #vfor.vf0{display:none!important}html body.pm-cab.pm-home #vcart,html body.pm-cab.pm-vit.pm-vc #vcart,html body.pm-cab.pm-home .cartbar{display:none!important}html body.pm-cab input:focus,html body.pm-cab input:focus-visible,html body.pm-cab textarea:focus,html body.pm-cab textarea:focus-visible,html body.pm-cab [contenteditable]:focus,html body.pm-cab .odp:focus{outline:0!important;box-shadow:none!important;border-color:transparent!important}html body.pm-cab .search:focus-within{border-color:transparent!important;box-shadow:0 0 10px rgba(15,30,46,.10)!important}</style>')})();
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pmnav [data-v]')){window.__PMfromVit=0;document.body.classList.remove('pm-odr')}},true);/* v2176: нижняя панель — путь назад заново */
document.head.insertAdjacentHTML('beforeend','<style id="pm2177t">/* v2177: один шаблон тега (Артём 09.12 «полная каша»): нажатый — тёмный с крестиком, остальные — светлые без крестика */html body.pm-cab #flags .pill{border:0!important;outline:0!important}html body.pm-cab #flags .pill[aria-pressed=true]{background:#222f3c!important;color:#fff!important;box-shadow:0 1px 4px rgba(15,30,46,.12)!important}html body.pm-cab #flags .pill[aria-pressed=true] .cnt{color:rgba(255,255,255,.65)!important}html body.pm-cab #flags .pill b{margin-left:8px!important;font-weight:400!important;color:inherit!important}.vc .nm[data-i]{cursor:pointer}.vinc{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:6px 0 0;font-size:14px;color:#6b7580}.vinc:empty{display:none}.vinc b{color:#1e9b55;font-weight:600;white-space:nowrap}.vinc b .vrb{color:#1e9b55}</style>');
/* v2178: нажатие на плитку раздела больше не прыгает к якорю #catalog (каталог сам уезжал вниз — Артём 09.12 «сразу прокручивается куда-то вниз. Зачем — непонятно») */
if(document.getElementById('tiles'))document.getElementById('tiles').addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="#catalog"]');if(a)e.preventDefault()},true);
/* v2178: в кабинете переход наверх мгновенный — общий app.css даёт html{scroll-behavior:smooth}, и чем ниже был экран, тем дольше и резче его проносило наверх (Артём 09.12 «чем ниже опускаешься, тем сильнее крутит») */
document.head.insertAdjacentHTML('beforeend','<style id="pm2178s">html:has(body.pm-cab),html:has(body.pm-lock){scroll-behavior:auto!important}</style>');
/* v2178: подъём наверх только когда он нужен (Артём 09.12 «не всегда поднимать наверх»): экран и так вверху или начало каталога (поиск/плитки) уже видно — ничего не двигаем; иначе спокойно поднимаем за 0,35 с, одинаково с любой глубины. Прокрутка в другое место (возврат позиции) — как раньше, сразу */
(()=>{const N=window.scrollTo.bind(window);let raf=0;const stop=()=>{if(raf){cancelAnimationFrame(raf);raf=0;document.documentElement.style.scrollBehavior=''}};['touchstart','wheel'].forEach(t=>window.addEventListener(t,stop,{passive:true}));
const seen=()=>{const b=document.body;if(!b.classList.contains('pm-cat'))return false;for(const id of ['q','tiles']){const e=document.getElementById(id);if(e&&e.offsetParent){const t=e.getBoundingClientRect().top;return t>=0&&t<window.innerHeight*.6}}return false};
window.scrollTo=function(a,b){const y=typeof a==='object'&&a?a.top:b;if(!document.body.classList.contains('pm-cab')||y!==0)return N.apply(window,arguments);stop();const y0=window.scrollY;if(y0<2||seen())return;/* v2179: 0,5 с, плавный разгон и торможение; позиция ставится через scrollTop при выключенной плавной прокрутке html (на iPhone behavior:'instant' давал рывок) */const H=document.scrollingElement||document.documentElement,R=document.documentElement,sb=R.style.scrollBehavior;R.style.scrollBehavior='auto';const t0=performance.now(),D=500,st=t=>{const k=Math.min(1,(t-t0)/D),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;H.scrollTop=Math.round(y0*(1-e));if(k<1)raf=requestAnimationFrame(st);else{raf=0;R.style.scrollBehavior=sb}};raf=requestAnimationFrame(st)}})();
/* v2180: быстрый поиск на главном экране каталога — под словом «Каталог», над разделами (Артём: «под словом "каталог" строка поиска… А под строкой поиска уже каталог»). Первая буква переносит в «Весь каталог» с тем же текстом в обычном поиске (ищет по части слова и латиницей: «Тайфу» → Taifun) */
(()=>{const ins=()=>{const h=document.querySelector('#cats .pmcath');if(!h||document.getElementById('pmcq'))return;
h.insertAdjacentHTML('afterend','<label class="pmcs"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="pmcq" type="search" placeholder="Поиск оборудования" autocomplete="off" aria-label="Поиск по каталогу"></label>');
const i=document.getElementById('pmcq'),lb=i.closest('.pmcs');/* v2250: набранный текст не теряется (Артём 09.12: после первой буквы открывался каталог, а дальше буквы пропадали). Пока строка в фокусе, всё набранное целиком переносится в поиск каталога; фокус переходит в поиск каталога, как только он виден */
const fq=(q,n)=>{const L=q.value.length;q.focus();try{q.setSelectionRange(L,L)}catch(e){}if(document.activeElement!==q&&n<10)setTimeout(()=>fq(q,n+1),40)};
i.addEventListener('input',()=>{const v=i.value,q=document.getElementById('q');if(!v.trim())return;const t=document.querySelector('#tiles a.tile.all');if(!t||!q)return;t.click();const B=document.body;B.classList.remove('pm-vc');B.classList.add('pm-cat');window.__PMsync&&window.__PMsync();/* v2251: сразу показываем каталог и в том же нажатии переводим курсор в его поиск — строка на главной прячется вместе с разделами, поэтому держать фокус в ней нельзя */q.value=v;q.dispatchEvent(new Event('input',{bubbles:true}));const x=document.getElementById('qx');if(x)x.hidden=false;i.value='';fq(q,0)});
i.addEventListener('keydown',e=>{if(e.key==='Enter')e.preventDefault()})};
ins();document.addEventListener('DOMContentLoaded',ins);setTimeout(ins,800);
document.head.insertAdjacentHTML('beforeend','<style id="pm2180q">.pmcs{display:flex;align-items:center;gap:10px;height:48px;margin:0 0 14px;padding:0 14px;background:#fff;border:0;border-radius:14px;box-shadow:0 1px 4px rgba(15,30,46,.08);color:#5a6470}.pmcs input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:16px;color:#1d2733}.pmcs input::placeholder{color:#8a939c}.pmcs svg{flex:none;color:#2b6f8f}html body.pm-cat:not(.pm-vc) .pmcs{display:none}</style>')})();
/* v2182: заголовки кабинета тем же начертанием, что «FRANMER» в шапке (Exo 2, обычный 400); размер и цвет прежние (Артём 09.12 «сильно давит… как "Франмер" написан наверху… попробуем, давай») */
document.head.insertAdjacentHTML('beforeend','<style id="pm2182h">html body.pm-cab .pmcath,html body.pm-cab #pmhead .pht b,html body.pm-cab .fkh,html body.pm-cab h1,html body.pm-cab h2,html body.pm-cab h3{font-family:"Exo 2",Arial,sans-serif!important;font-weight:400!important}</style>');
/* v2209 (Артём 09.12: «уберем кнопку Домой, вместо… поставим домик везде… попасть в каталог. И дальше каталога уже никуда не попасть»): один лёгкий серый домик на всех экранах; на каталоге он никуда не ведёт, на сайт только кнопка «Сайт» вверху */
document.head.insertAdjacentHTML('beforeend','<style id="pm2209h">html body #pmhead .phh,html body #pmhome,html body #kdlg #kdhome{flex:0 0 44px!important;width:44px!important;height:44px!important;margin:0 0 0 -8px!important;padding:0!important;border:0!important;border-radius:50%!important;background:none!important;box-shadow:none!important;color:#5b6b7c!important;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}html body #pmhead .phh{cursor:default}html body #pmhome span,html body #kdlg #kdhome span{display:none!important}html body #pmhead .phh svg,html body #pmhome svg,html body #kdlg #kdhome svg{display:block!important;width:26px!important;height:26px!important;color:#5b6b7c!important;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}</style>');
/* v2199: окно «Коды» — та же шапка, что на всех экранах кабинета: «Домой» + «Назад» + «Админ | Коды» (Артём: «приведи всё к одному шаблону») */
(function(){
const d=document.getElementById('kdlg'),kh=document.getElementById('kh'),kc=document.getElementById('kclose');if(!d||!kh||!kc)return;
const MAP={'Коды для входа':'Коды','Коды для менеджеров':'Коды менеджеров','Логин 1С':'Логин 1С'};
kc.insertAdjacentHTML('afterend','<button id="kdhome" type="button" aria-label="Домой: каталог" hidden><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg><span>Домой</span></button>');
const hm=document.getElementById('kdhome');
hm.onclick=()=>{d.close();if(window.__PMhomeAll)window.__PMhomeAll();else if(window.__PMgo)window.__PMgo(null);window.scrollTo(0,0)};
const fix=()=>{const t=kh.textContent.trim(),s=MAP[t];if(s&&!kh.querySelector('b')){kh.classList.add('kbc');kh.innerHTML='<b>Админ</b><small>'+s+'</small>'}else if(!s&&!kh.querySelector('b'))kh.classList.remove('kbc');hm.hidden=!kh.classList.contains('kbc')};
new MutationObserver(fix).observe(kh,{childList:true,characterData:true,subtree:true});fix();
const F='"Exo 2",Arial,sans-serif',SH='0 2px 10px rgba(15,31,46,.06),0 0 3px rgba(0,0,0,.03)';
document.head.insertAdjacentHTML('beforeend','<style id="pm2199k">'
+'html body #kdlg .tt{gap:8px!important;min-height:64px;padding:10px 12px!important;box-sizing:border-box}'
+'html body #kdlg #kdhome{display:inline-flex;align-items:center;gap:4px;flex:0 0 auto;height:36px;margin:0;padding:0 10px 0 8px;border:0;border-radius:20px;background:#fff;box-shadow:'+SH+';color:#0f1e2e;font:500 15px/1 '+F+';cursor:pointer;-webkit-tap-highlight-color:transparent}'
+'html body #kdlg #kdhome[hidden]{display:none}html body #kdlg #kdhome svg{flex:none;width:20px;height:20px;color:#e79c6a}'
+'html body #kdlg #kh.kbc{display:flex;align-items:baseline;min-width:0;white-space:nowrap;overflow:hidden;font:400 20px/1.2 '+F+'}'
+'html body #kdlg #kh.kbc b{font:400 20px/1.2 '+F+';color:#222f3c}'
+'html body #kdlg #kh.kbc small{font:300 20px/1.2 '+F+';color:#222f3c;overflow:hidden;text-overflow:ellipsis}'
+'html body #kdlg[open] #kh.kbc small::before{content:"|";margin:0 6px;font-weight:200;color:#99a6b2}'
+'html body #kdlg:not([open]) #kh.kbc small::before{content:none}'
/* зона нажатия «Домой» и «Назад» не меньше 44 px (вид прежний) */
+'html body #pmhome,html body #pmhb,html body #kdhome,html body #kdlg #kclose{position:relative}'
+'html body #pmhome::after,html body #kdhome::after{content:"";position:absolute;inset:-4px}'
+'html body #pmhb::after,html body #kdlg #kclose::after{content:"";position:absolute;inset:-2px}'
+'</style>');
})();

document.head.insertAdjacentHTML('beforeend','<style id="pmv1">html body.pm-cab .vqr{display:flex;align-items:center;justify-content:space-between;gap:10px}html body.pm-cab .vqr .vqp{font:600 16px "Exo 2",Arial,sans-serif;color:#222f3c;white-space:nowrap}html body.pm-cab .vlt{display:flex;align-items:center;gap:10px;margin:8px 0 2px auto;padding:9px 12px 9px 14px;background:#fff;border:0;outline:0;border-radius:12px;box-shadow:0 0 0 .5px rgba(0,0,0,.04),0 1px 3px rgba(0,0,0,.06),0 2px 8px rgba(0,0,0,.04);font:400 14px "Exo 2",Arial,sans-serif;color:#5b6b7c;cursor:pointer;transition:filter .2s ease,transform .2s ease}html body.pm-cab .vlt b{font:600 15px "Exo 2",Arial,sans-serif;color:#2a8a4a;white-space:nowrap}html body.pm-cab .vlt svg{color:#a9b3be;flex:0 0 10px}html body.pm-cab .vlt[aria-expanded=true] svg{transform:rotate(90deg)}html body.pm-cab .vlt:active,html body.pm-cab .vlt.prs{filter:brightness(.95);transform:scale(.985)}</style>');

/* v2280: плашка «Оригинал» без фото — текст по левому краю (Артём 09.12) */
document.head.insertAdjacentHTML('beforeend','<style id="pm2281">html body.pm-cab #fkc .shw .vap>div.vat:has(>.vaph:empty),html body.pm-cab:not(.pm-lock) #grid .vap>div.vat:has(>.vaph:empty){grid-template-columns:minmax(0,1fr)!important}html body.pm-cab .vap>div.vat>.vaph:empty{display:none!important}</style>');
/* v2282: шапка «Раздел | подраздел» в одну строку на ширине iPhone (уменьшение шрифта, при нехватке — подраздел строкой ниже с многоточием) (Артём 09.12 «Ищи недочёты сам») */
(function(){if(window.__PMfit)return;window.__PMfit=1;
document.head.insertAdjacentHTML('beforeend','<style id="pm2280">html body.pm-cab #pmhead .pht.pmf1 b,html body.pm-cab #pmhead .pht.pmf1 small{font-size:17px!important}html body.pm-cab #pmhead .pht.pmf2 b,html body.pm-cab #pmhead .pht.pmf2 small{font-size:15px!important}html body.pm-cab #pmhead .pht.pmf2{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}</style>');
let q=0;function fit(){q=0;const h=document.querySelector('#pmhead .pht');if(!h)return;const b=h.querySelector('b'),u=h.querySelector('small');h.classList.remove('pmf1','pmf2');if(!b||!u||!u.textContent||!h.offsetWidth)return;
 const bad=()=>u.getBoundingClientRect().top-b.getBoundingClientRect().top>4||h.scrollWidth>h.clientWidth+1||u.scrollWidth>u.clientWidth+1;
 if(!bad())return;h.classList.add('pmf1');if(bad())h.classList.add('pmf2')}
function later(){if(!q)q=requestAnimationFrame(fit)}
function hook(){const h=document.getElementById('pmhead');if(!h){setTimeout(hook,300);return}try{new MutationObserver(later).observe(h,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});new MutationObserver(later).observe(document.body,{attributes:true,attributeFilter:['class']})}catch(e){}later()}
window.addEventListener('resize',later);try{document.fonts&&document.fonts.ready.then(later)}catch(e){}hook()})();

/* v2283: ОДИН шаблон выравнивания отгрузок (оригинал, аналоги, калькулятор). Все отступы и колонки — только переменные --al-* ниже; одна правая вертикаль цен и ₽ на плашках и в калькуляторе = правое поле плашки (строки цены и «Ваш доход до» проходят под колонкой стрелки), подписи в одну строку, % в одной колонке (Артём 09.12 «левые цифры поехали», «И правые»). Проверка перед выпуском: users/chk.js на копии. Больше нигде эти размеры не задавать. */
document.head.insertAdjacentHTML('beforeend','<style id="pmalign">html body.pm-cab.pm-shp #fkc .shw{container-type:inline-size;--al-ph:88px;--al-vg:18px;--al-pad:12px;--al-ch:10px;--al-g:10px;--al-r:var(--al-pad);--al-m:2px;--al-iw:48px;--al-pw:18px;--al-nw:76px;--al-rg:4px;--al-rh:30px}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat.vat.vat{padding-left:var(--al-pad)!important;padding-right:var(--al-pad)!important;column-gap:var(--al-g)!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat:is(button,[data-ocl]).vat.vat{grid-template-columns:var(--al-ph) minmax(0,1fr) var(--al-ch)!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat>.vaph,html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat>.vaph img{width:var(--al-ph)!important;height:var(--al-ph)!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat .var{gap:var(--al-vg)!important}@container (max-width:345px){html body.pm-cab.pm-shp #fkc .shw .vap{--al-ph:72px;--al-vg:10px}}@container (max-width:330px){html body.pm-cab.pm-shp #fkc .shw .vap{--al-nw:62px;--al-iw:42px;--al-pw:12px}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcr.vcr>span:first-child{font-size:14px!important}}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat:is(button,[data-ocl]).vat.vat:has(>.vaph:empty){grid-template-columns:minmax(0,1fr) var(--al-ch)!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>div.vat.vat.vat{padding-right:var(--al-r)!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>div.vat.vat.vat:has(>.vaph:empty){grid-template-columns:minmax(0,1fr)!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat>.vaph:empty{display:none!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap .vach{width:var(--al-ch)!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap .vapp .vrb{margin-left:var(--al-rg)!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat:is(button,[data-ocl])>.vabd>.var,html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat:is(button,[data-ocl])>.vabd>.vai{margin-right:calc(var(--al-pad) - var(--al-r) - var(--al-ch) - var(--al-g))!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac.vac.vac{margin:0 var(--al-m) 6px!important;padding-left:calc(var(--al-pad) - var(--al-m))!important;padding-right:calc(var(--al-r) - var(--al-m))!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcr.vcr{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:6px!important;min-height:var(--al-rh)!important;margin:0!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcr.vcr>span:first-child{flex:1 1 auto!important;min-width:0!important;white-space:nowrap!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv{display:grid!important;grid-template-columns:auto auto!important;justify-content:end!important;align-items:center!important;gap:0!important;column-gap:0!important;flex:0 0 auto!important;white-space:nowrap!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv:has(>:nth-child(4)){grid-template-columns:var(--al-iw) var(--al-pw) var(--al-nw) auto!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>*{grid-row:1!important;margin:0!important;min-width:0!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>:first-child:nth-last-child(2){grid-column:1!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>:last-child:nth-child(2){grid-column:2!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>:first-child:nth-last-child(4){grid-column:1!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>:nth-child(2):nth-last-child(3){grid-column:2!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>:nth-child(3):nth-last-child(2){grid-column:3!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>:last-child:nth-child(4){grid-column:4!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>.vci.vci:not(#_a):not(#_b){width:var(--al-iw)!important;min-width:0!important;justify-self:stretch!important;padding:0 6px!important;box-sizing:border-box!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv:not(#_a):not(#_b)>b{width:auto!important;justify-self:end!important;text-align:right!important;padding:0!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv:not(#_a):not(#_b)>b:first-child:nth-last-child(4){padding-right:6px!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>.vrb:not(:last-child){width:auto!important;justify-self:center!important;padding:0!important;text-align:center!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vcv.vcv>.vrb:last-child{width:auto!important;justify-self:end!important;padding:0 0 0 var(--al-rg)!important;text-align:right!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vac .vtake{box-sizing:border-box!important;width:100%!important;margin-left:0!important;margin-right:0!important}/* v2284: оригинал с фото и ячейкой скидки: промежутки уже, чтобы цена и ₽ не вылезали (Артём 09.12) */html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat:has(>.vaph:not(:empty)) .var:has(>.vod){gap:6px!important}@container (max-width:330px){html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat:has(>.vaph:not(:empty)) .var:has(>.vod){gap:4px!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat:has(>.vaph:not(:empty)) .voi{width:28px!important;padding:0 3px!important}}</style>');
/* 09.12 (Артём: «Делай пробные»): код «Для Клода» — пробный режим. Кнопки работают как у владельца, записи сервер и Google принимают пробно.
   Внизу плашка, чтобы на снимках было видно, что это проба. Под остальными кодами блок сразу выходит и ничего не меняет. */
(function(){const M=window.__PM;if(!M||!M.PU||!M.PU.cl||document.getElementById('pmdry'))return;
document.head.insertAdjacentHTML('beforeend','<style id="pmdrys">#pmdry{position:fixed;left:8px;bottom:8px;z-index:2147483000;max-width:calc(100% - 16px);padding:4px 10px;border-radius:8px;background:#fff4d6;color:#7a5200;font-family:inherit;font-size:12px;line-height:16px;pointer-events:none;opacity:.92}</style>');
const d=document.createElement('div');d.id='pmdry';d.textContent='Проба «Для Клода»: ничего не сохраняется и никуда не уходит';document.body.appendChild(d)})();

/* v2292: «Войти» — видимое нажатие и песочные часы; у владельца нет нижних кнопок на главной (Артём 10.12) */
document.head.insertAdjacentHTML('beforeend','<style id="pm2292">html body #plog #pf .go{transition:transform .08s,filter .08s;-webkit-tap-highlight-color:transparent;display:flex;align-items:center;justify-content:center;gap:10px}html body #plog #pf .go:active:not(:disabled){transform:translateY(1px) scale(.98);filter:brightness(.9)}html body #plog #pf .go.wait{opacity:1;filter:brightness(.95);cursor:progress}html body #plog #pf .go .hg{flex:none;animation:pmhg 1.6s ease-in-out infinite}@keyframes pmhg{0%,40%{transform:rotate(0)}50%,90%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}html body.pm-own #pmbar{display:none!important}</style>');
/* v2293: поле калькулятора аналога очищается по нажатию (Артём 09.12 10:27Z); пустое при выходе — возвращается прежнее значение. Минимальная цена компании чуть приглушена («не прям бледно»). Строка цены на плашках плотнее, чтобы цена не вылезала за общую вертикаль (автопроверка регламента). */
document.addEventListener('focusin',e=>{const i=e.target.closest&&e.target.closest('input.vci[data-ck]');if(!i)return;i.value=''});
document.addEventListener('focusout',e=>{const i=e.target.closest&&e.target.closest('input.vci[data-ck]');if(!i||i.value!=='')return;const o=vCk(i);if(o)vApUpd(o.x,o.a,null)});
document.head.insertAdjacentHTML('beforeend','<style id="pm2293">html body .vac .vcr.vmin>span:first-child,html body .vac .vcr.vmin .vcv b,html body .vac .vcr.vmin .vrb{color:#8693a1!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap>.vat .var.var:not(:has(>.vod)){gap:8px!important}html body.pm-cab.pm-shp #fkc .shw .vap.vap.vap>.vat.vat .var.var.var:has(>.vod){gap:3px!important}html body .vac .vtake.vtake{background:#e3ab88!important}</style>');
/* v2294: калькулятор в корзине — подписи в одну строку, как у калькулятора аналога (Артём 10.12) */document.head.insertAdjacentHTML('beforeend','<style id="pm2294">html body.pm-cab #obody .vown .vcr.vcr>span:first-child{white-space:nowrap!important;flex:1 1 auto!important;min-width:0!important}html body.pm-cab #obody .vown .vcr.vcr{gap:6px!important}html body.pm-cab #obody .vown .vci.vci[data-cf=dp],html body.pm-cab #obody .vown .vci.vci[data-cf=bp]{width:50px!important;min-width:50px!important;padding:0 8px!important}</style>');
