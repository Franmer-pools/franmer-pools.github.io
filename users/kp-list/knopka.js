/* FRANMER 30.12: в рабочей зоне кабинета «КП для клиентов» (сразу под «Создать КП»), ниже папка «Экспериментальное КП» и рядом «Комментарии к нему».
   Папка в зелёном обрамлении, пока человек не открыл последнюю версию. Больше ничего в кабинете не меняет */
(function(){if(window.frOv||document.getElementById('frKpk'))return;
var o=window.frIsoOffice?String(window.frIsoOffice):/\/officeR/i.test(location.pathname)?'1':/\/officeSh/i.test(location.pathname)?'2':/[?&]office=([12])/.test(location.search)?RegExp.$1:'';
var q=o?'?of='+o:'',V='',im=window.frIsoOffice||/\/office(R|Sh)/i.test(location.pathname);   /* имитация: там клиентская «Написать» уже работает */
var st=document.createElement('style');st.textContent='#frKpk,#frKpe a{color:#152f4c;text-decoration:none;font-family:"Exo 2",Manrope,Arial,sans-serif;background:#ffffffd9;border-radius:20px;box-shadow:0 2px 10px #123b7014;box-sizing:border-box;-webkit-tap-highlight-color:transparent}'
+'#frKpk{display:flex;align-items:center;justify-content:space-between;margin:12px 0;padding:18px 14px 18px 8px;font-size:19px;line-height:24px;font-weight:700}#frKpk svg{color:#1852aa;flex:none}@media(min-width:601px){#frKpk{padding-left:13px}}'
+'#frKpe{display:grid;grid-template-columns:1.3fr 1fr;gap:12px;margin:12px 0;max-width:420px}#frKpe a{display:flex;flex-direction:column;justify-content:space-between;gap:14px;min-height:124px;padding:14px;font-size:16px;line-height:20px;font-weight:700}#frKpe i{width:42px;height:42px;border-radius:13px;background:#e6f0fd;color:#1852aa;display:grid;place-items:center}'
+'#frKpe a.nov{box-shadow:0 0 0 3px #2fa85a,0 0 18px #2fa85a59}#frKpe a.nov i{background:#e2f5e8;color:#1f8a46}#frKpk:focus-visible,#frKpe a:focus-visible{outline:0;box-shadow:0 0 0 3px #1a52b055}'
+'html.wp15 body .frDesk #frWork.frManagerTabs[data-manager-tab=current]>#frKpk{display:flex!important}html.wp15 body .frDesk #frWork.frManagerTabs[data-manager-tab=current]>#frKpe{display:grid!important}html.wp15 body .frDesk .ofSec:not([hidden])~#frWork.frManagerTabs[data-manager-tab=current]>:is(#frKpk,#frKpe){display:none!important}';
function ic(d){return '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'}
function a(id,h,t){var x=document.createElement('a');if(id)x.id=id;x.href=h;x.innerHTML=t;return x}
function code(){try{return(JSON.parse(localStorage.getItem('franmer-partner')||'null')||{}).c||''}catch(e){return ''}}
var ex;
function mark(){if(!ex)return;fetch('/users/kp-exp/versiya.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){V=j.v;var c=code(),l='';try{l=localStorage.getItem('fr-kp-vid')||''}catch(e){}
 if(l===V)return nov(0);if(!c||!window.__FRF)return nov(1);
 var t=setTimeout(function(){nov(1)},2500);   /* сервер молчит: лучше показать, чем пропустить новинку */
 return window.__FRF('/rectr?kp=vid',{headers:{'X-Code':c},cache:'no-store'}).then(function(r){return r.json()}).then(function(k){clearTimeout(t);var y=!(k&&k.ok&&k.v===V);if(!y)try{localStorage.setItem('fr-kp-vid',V)}catch(e){}nov(y)}).catch(function(){clearTimeout(t);nov(1)})}).catch(function(){})}
function nov(y){ex.classList.toggle('nov',!!y);y?ex.setAttribute('aria-label','Экспериментальное КП, есть изменения'):ex.removeAttribute('aria-label')}
function put(){if(document.getElementById('frKpk'))return;var w=document.getElementById('frWork');if(!w)return;document.head.append(st);
 var k=a('frKpk','/users/kp-list/'+q+(im&&q?'&im=1':''),'<span>КП для клиентов</span>'+ic('<path d="M9.500 6l6 6-6 6"/>')),g=document.createElement('div'),z=document.getElementById('frQuote');g.id='frKpe';
 ex=a('','/users/kp-exp/'+q,'<i>'+ic('<path d="M3.500 7.500a2 2 0 0 1 2-2h4l2 2.500h7a2 2 0 0 1 2 2v7.500a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>')+'</i><span>Экспериментальное КП</span>');
 g.append(ex,a('','/users/kp-exp/komm.html'+q,'<i>'+ic('<path d="M4.500 5.500h15v10.500h-8l-4 3.500v-3.500h-3z"/>')+'</i><span>Комментарии к нему</span>'));
 z&&z.parentNode?z.after(k):w.prepend(k);w.append(g);mark()}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',put):put();
/* вернулся в кабинет после просмотра: обрамление уже погасло */
addEventListener('pageshow',function(e){if(e.persisted)mark()});document.addEventListener('visibilitychange',function(){if(!document.hidden)mark()})})();
