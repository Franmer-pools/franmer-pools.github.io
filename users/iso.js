/* 21.12 Артём: «пусть будет один и тот же пароль… Только нужно, чтобы с этой страницы он сам никуда не уходил. Никаких users.
   И на всех так делай… Полностью изолированные страницы».
   Страница-имитация (/gendir, /engineer, /officeR, /officeSh) остаётся на своём адресе. Вход — тот же код владельца.
   Сам экран берётся из /users/ (один источник, без копий): файл подгружается и встраивается в эту страницу
   с <base href="/users/">, поэтому адрес в строке не меняется. В главный кабинет со страницы перейти нельзя. */
(function(){
'use strict';
/* 21.12 Артём: «чтобы ты видел все кабинеты… под пользователем Claude, чтобы ты их видел и смотрел, что получилось».
   Вход «Для Клода» (cl) открывает каждую страницу-имитацию — только просмотр. Чужие коды по-прежнему не подходят. */
var CF={
 gendir:{doc:'index.html',cl:1,view:{g:'d',re:'(^|\\s)Ксения(\\s|$)',t:'Генеральный директор',w:'Ксении'}},
 /* 21.12 Артём: «/montazh37 — вижу все по Анатолию Березинцеву, /montazh23 — Гунькин Денис, /montazh67 — Гонтарь Иван» */
 montazh37:{doc:'index.html',cl:1,view:{g:'b',re:'Березинцев',t:'Монтажник',w:'Анатолия Березинцева'}},
 montazh23:{doc:'index.html',cl:1,view:{g:'b',re:'Гунькин',t:'Монтажник',w:'Дениса Гунькина'}},
 montazh67:{doc:'index.html',cl:1,view:{g:'b',re:'Гонтар',t:'Монтажник',w:'Ивана Гонтаря'}},
 /* 21.12 Артём: строители = прорабы Лобашов, Федоренко, Алёшин («Взять всех из 1С», «/строитель и рандомная двухзначная цифра»).
    В 1С они специалисты в выездах (СпециалистПоУстановкеБассейнов) — экран как у монтажника: их выезды и бассейны */
 stroitel93:{doc:'index.html',cl:1,view:{g:'t',re:'Лобашов',t:'Строитель',w:'Лобашова'}},
 stroitel13:{doc:'index.html',cl:1,view:{g:'t',re:'Федоренко',t:'Строитель',w:'Федоренко'}},
 stroitel35:{doc:'index.html',cl:1,view:{g:'t',re:'Ал[её]шин',t:'Строитель',w:'Алёшина'}},
 engineer:{doc:'eng.html',cl:1},
 /* 21.12 Артём: «/engineer56 — вижу все по Сморчков Сергей и /engineer42 — вижу все по Андреев Илья» */
 engineer56:{doc:'eng.html',cl:1,eng:{id:'engineer56',n:'Сморчков Сергей'}},
 engineer42:{doc:'eng.html',cl:1,eng:{id:'engineer42',n:'Андреев Илья'}},
 officeR:{doc:'mgr.html',office:1,cl:1},
 officeSh:{doc:'mgr.html',office:2,cl:1}
};
/* Выполняется внутри встроенной страницы до всех её скриптов. */
function init(){
 var I=window.frIso,PK='franmer-partner',LS=window.localStorage;
 window.frIsoEntry=I.entry;
 if(I.view)window.frIsoView=I.view;
 if(I.eng){window.frIsoEng=I.eng;document.addEventListener('DOMContentLoaded',function(){var t=document.querySelector('#enh .t small');if(t)t.textContent='Инженер · '+I.eng.n;t=document.querySelector('#plog .pfr');if(t)t.textContent='Инженер · '+I.eng.n})}
 if(I.office)window.frIsoOffice=I.office;
 /* 21.12 Артём: «вот этот вот экранчик [инженера]… надо брать его за основу», «Все кабинеты» — вид по образцу экрана инженера.
    Только на страницах-имитациях офисов и экранов сотрудников; функции и тексты экранов не меняются. */
 if(I.office||I.view){
  var de=document.documentElement;de.classList.add('iso',I.office?'iso-office':'iso-view');
  var hd=document.head||de;
  [['https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap'],['/users/iso-look.css?v=3']].forEach(function(u){var l=document.createElement('link');l.rel='stylesheet';l.href=u[0];hd.appendChild(l)});
  var el=function(t,c,h){var e=document.createElement(t);e.className=c;e.innerHTML=h;return e};
  var put=function(){
   var q=function(s){return document.querySelector(s)};
   if(I.office){
    var on=I.office===2?'Офис Ш':'Офис Р',top=q('.frDesk .top'),cur=q('#frManagerCurrent'),nav=q('#frManagerLaunch');
    if(top&&!top.querySelector('.isoRole')){var im=top.querySelector('img');var r=el('div','isoRole','<b>FRANMER</b><small>Кабинет офиса</small>');if(im)im.after(r);else top.prepend(r)}
    if(cur&&!q('.isoH'))cur.before(el('div','isoH','<b>'+on+'</b><small>Поиск КП и разделы офиса</small>'));
    if(nav&&!q('.isoL.nav'))nav.before(el('div','isoL nav','Разделы'));
   }else{
    var as=q('#directorTools')||q('#pmasw'),ct=q('.pmcath');
    if(as&&!q('.isoL.as'))as.before(el('div','isoL as wrap','Помощник'));
    if(ct&&!q('.isoL.ct'))ct.before(el('div','isoL ct','Каталог'));
   }
  };
  var n=0,t=setInterval(function(){try{put()}catch(e){}if(++n>60)clearInterval(t)},500);
  document.addEventListener('DOMContentLoaded',function(){try{put()}catch(e){}});
 }
 var ok=function(p){return !!(p&&p.s&&p.o&&!p.vw&&p.c&&p.h&&(I.cl||!p.cl))};
 window.frIsoOk=ok;
 var S=Storage.prototype,gi=S.getItem;
 /* Вход «Для Клода» на инженерных страницах: только смотреть, ничего не отправлять на сервер. */
 if(I.eng||I.entry==='engineer'){var of=window.fetch;window.fetch=function(u,o){var m=String((o&&o.method)||'GET').toUpperCase(),p=null;try{p=JSON.parse(gi.call(LS,PK)||'null')}catch(e){}
  if(m!=='GET'&&p&&p.cl)return Promise.resolve(new Response(JSON.stringify({ok:false,error:'Только просмотр',message:'Только просмотр'}),{status:200,headers:{'Content-Type':'application/json'}}));
  return of.apply(this,arguments)}}
 /* Чужой профиль (не код владельца) на этой странице не открывается — показываем вход. */
  S.getItem=function(k){var v=gi.call(this,k);if(v&&k===PK&&this===LS){var p=null;try{p=JSON.parse(v)}catch(e){}if(!ok(p))return null}return v};
 /* «Выйти» и закрытие просмотра — остаёмся на этом же адресе. */
 window.frIsoExit=function(){
  try{['franmer-pseen','franmer-pview','franmer-padm','franmer-pscr','franmer-pmode'].forEach(function(k){sessionStorage.removeItem(k)})}catch(e){}
  if(I.entry==='engineer'||I.eng){try{LS.removeItem(PK)}catch(e){}}
  else{try{sessionStorage.setItem('fr-iso-closed',I.entry)}catch(e){}}
  location.replace(I.path)
 };
 var BLOCK={'/':1,'/index.html':1,'/users':1,'/users/':1,'/users/index.html':1,'/users/mgr.html':1,'/users/eng.html':1,'/users/closed.html':1,'/users/c1mgr.html':1};
 /* Ссылки в главный кабинет не срабатывают. */
 document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href')||'';if(h.charAt(0)==='#')return;
  var u;try{u=new URL(h,document.baseURI)}catch(x){return}
  if(u.origin===location.origin&&BLOCK[u.pathname]){e.preventDefault()}
 },true);
 /* Ссылки «#…» листают эту же страницу (с <base> они вели бы на /users/). */
 window.addEventListener('click',function(e){
  if(e.defaultPrevented)return;
  var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href')||'';if(h.charAt(0)!=='#')return;
  if(a.target&&a.target!=='_self')return;
  e.preventDefault();
  if(h.length>1)location.hash=h;
 });
}
var CLOSED='<meta name="viewport" content="width=device-width,initial-scale=1"><title>FRANMER</title><style>*{box-sizing:border-box}body{margin:0;background:#eef2f7;color:#192839;font:16px/1.45 "Exo 2",Arial,sans-serif}main{max-width:760px;margin:auto;padding:16px 12px}</style></head><body><main><h2>Кабинет закрыт</h2><p>Можно закрыть эту вкладку.</p></main></body></html>';
var FAIL='<meta name="viewport" content="width=device-width,initial-scale=1"><title>FRANMER</title><style>body{margin:0;background:#eef2f7;color:#192839;font:16px/1.45 Arial,sans-serif}main{max-width:760px;margin:auto;padding:16px 12px}</style></head><body><main><h2>Страница не открылась</h2><p>Нет связи. Обнови страницу.</p></main></body></html>';
window.frIsoStart=function(entry){
 var c=CF[entry];if(!c)return;
 var ss=window.sessionStorage,p=null,closed=false;
 try{closed=ss.getItem('fr-iso-closed')===entry;if(closed)ss.removeItem('fr-iso-closed')}catch(e){}
 if(closed){document.write(CLOSED);return}
 try{p=JSON.parse(localStorage.getItem('franmer-partner')||'null')}catch(e){}
 var ok=!!(p&&p.s&&p.o&&!p.vw&&p.c&&p.h&&(c.cl||!p.cl));
 if(!c.view){try{ss.removeItem('franmer-pseen')}catch(e){}}
 else{try{var v=JSON.parse(ss.getItem('franmer-pseen')||'null');if(v&&!(v.g===c.view.g&&new RegExp(c.view.re,'i').test(v.n||'')))ss.removeItem('franmer-pseen')}catch(e){}} /* экран другого сотрудника с прошлой страницы здесь не показываем */
 var doc=c.view||!ok?'index.html':c.doc;
 var x=new XMLHttpRequest();
 try{x.open('GET','/users/'+doc,false);x.setRequestHeader('Cache-Control','no-cache');x.send()}catch(e){}
 if(x.status!==200||!x.responseText){document.write(FAIL);return}
 var cfg={entry:entry,office:c.office||0,cl:c.cl,view:c.view||null,eng:c.eng||null,path:'/'+entry+'/'};
 var head='<base href="/users/"><script>window.frIso='+JSON.stringify(cfg)+';('+init.toString()+')();<\/script>';
 var html=x.responseText.replace(/<link rel="manifest"[^>]*>/i,'').replace(/<head([^>]*)>/i,function(m){return m+head});
 document.write(html);
};
})();
