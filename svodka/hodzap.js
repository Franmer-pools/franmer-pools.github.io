/* «В работе» до обновления сервера (30.12, Артём: «Я, например, до сих пор не знаю, то ли ты забыл это загрузить, что-то, то ли оно в процессе загрузки… Я должен все в голове держать»).
   Раздел рисует hod.js. Пока сервер отвечает, что такого раздела у него нет (404), список берём из svodka/dela.json. Сервер научился: раздел сам переходит на него и к файлу больше не возвращается.
   dela.json открыт всем: в нём только нейтральные названия доработок «Сводки». Правит его svodka/dela.py. Убрать: стереть строку hodzap.js в index.html. */
(function(){'use strict';
if(window.HODZAP||typeof api!=='function'||typeof LS!=='object')return;
var a0=api,LIVE='sv-hz',SEEN='sv-hzs',J=null,ZAP=false,SS={};
/* состояние -> как его понимает hod.js и что написать */
var W={stoit:['gotovo',''],stavitsya:['ochered','Готово, жду установки на сайт с {}.'],server:['ochered','Готово с {}. Поставлю, когда ответит 1С: до этого сервер не обновляют.'],delayu:['delo','Делаю с {}.'],plan:['plan',''],otvet:['otvet','Ждёт ответа Артёма.'],zhdem:['zhdem','Ждём ответа других.']};
var ts=function(t){return Date.parse(t+':00+03:00')},wh=function(t){var d=t.slice(0,10),h=t.slice(11,16);return(d===D.today?'сегодня':dm(t))+' в '+h};
var who=function(){return GD||(D&&D.u==='d')?'d':'o'};
function seen(){try{return JSON.parse(LS.g(SEEN)||'null')}catch(e){return null}}
function view(){var u=who(),S=seen(),L=[],A=(D.tk||{}).arh;SS={};
  J.L.forEach(function(x){if((x.k||'o').indexOf(u)<0)return;var s=x.s,t=x.t,w;
    if(x.p&&window[x.p]&&s!=='stoit'){s='stoit';t=''}   /* файл этой доработки уже на странице: стоит, даже если список забыли поправить */
    if(!W[s])return;w=s==='otvet'&&u==='o'?'Ждёт твоего ответа.':W[s][1];SS[x.id]=s+t;
    w=w.replace('{}',(t.slice(0,10)===D.today?'':dm(t)+', ')+t.slice(11,16));
    L.push({id:x.id,n:x.n,st:W[s][0],w:w,a:'',sh:null,ad:x.ad||'',cd:t,sd:s==='stoit'?t:'',h:t?Math.max(0,Math.round((Date.now()-ts(t))/36e5)):0,new:S&&S[x.id]!==s+t?1:0})});
  if(!S)LS.s(SEEN,JSON.stringify(SS));
  L.sort(function(a,b){return a.cd<b.cd?1:a.cd>b.cd?-1:0});
  return{ok:true,v:2,u:u,gt:Date.now()/1000,at:J.at,old:Date.now()-ts(J.at)>6*36e5?1:0,L:L,er:[],
    X:u==='o'&&A&&A.on&&A.tot&&A.left?[{id:'arh',n:'Старые звонки в текст',st:A.why?'e':'r',w:A.why||'',p:Math.min(99,Math.floor(A.done*100/A.tot)),d:A.done,t:A.tot}]:[]}}
function zap(r){return fetch('/svodka/dela.json?t='+Date.now(),{cache:'no-store'}).then(function(x){if(!x.ok)throw 0;return x.json()}).then(function(j){if(!j||!Array.isArray(j.L)||!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(j.at))throw 0;J=j;ZAP=true;return view()}).catch(function(){return J&&ZAP?view():r.http===404?{ok:false,http:503,message:'Список дел не открылся. Потяни вниз, чтобы обновить.'}:r})}
api=function(q,o){if(!/^hod(&|$)/.test(q))return a0.apply(this,arguments);
  if(o&&o.body&&ZAP){LS.s(SEEN,JSON.stringify(SS));return Promise.resolve({ok:true})}
  return a0.apply(this,arguments).then(function(r){if(r.ok&&r.L){ZAP=false;LS.s(LIVE,'1');line();return r}
    return r.http===404||LS.g(LIVE)!=='1'&&(r.net||r.http>=500)?zap(r):r})};
/* время списка видно всегда. Старше шести часов: об этом крупно пишет сам раздел */
function line(){var h=document.querySelector('#d-hd .hd'),e=h&&h.querySelector('.hz');if(!h)return;if(!ZAP||!J||Date.now()-ts(J.at)>6*36e5){if(e)e.remove();return}
  var t='Список обновлён '+wh(J.at);if(!e){if(!window.HODSV||!HODSV.get())return;e=document.createElement('p');e.className='n hz';e.style.margin='0 2px 9px';var b=h.querySelector(':scope>.plb');b?b.insertAdjacentElement('afterend',e):h.insertBefore(e,h.firstChild)}if(e.textContent!==t)e.textContent=t}
var g=document.getElementById('pg'),q=0;if(g&&window.MutationObserver)new MutationObserver(function(){if(!q)q=setTimeout(function(){q=0;line()},20)}).observe(g,{childList:true,subtree:true});
window.HODZAP={v:1,on:function(){return ZAP}};
})();
