/* FRANMER fx: проверочная копия кабинета (Артём 09.12: «Сразу запасной путь»). Данных в файле нет: их кладут в адрес после #fx= (части складываются: можно открыть отгрузки, потом выезды) (в сеть адрес после # не уходит), дальше они живут только в этой вкладке. Ответы /shipments, /visits, /an берутся из них; остальное — как обычно через Google. */
(function(){var K='fr-fx',D=null;
try{var m=location.hash.match(/^#fx=([A-Za-z0-9_-]+)$/);if(m){var b=m[1].replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';var s=decodeURIComponent(escape(atob(b)));var n=JSON.parse(s),o={};try{o=JSON.parse(sessionStorage.getItem(K)||'{}')||{}}catch(x){}for(var k in n)o[k]=n[k];sessionStorage.setItem(K,JSON.stringify(o));history.replaceState(null,'',location.pathname+location.search)}D=JSON.parse(sessionStorage.getItem(K)||'null')}catch(e){D=null}
function rs(j){return Promise.resolve(new Response(JSON.stringify(j),{status:200,headers:{'Content-Type':'application/json'}}))}
window.__FRF=function(p,o){var u=new URL(p,'https://x.x'),q=u.searchParams,n=u.pathname.replace(/^\//,''),T=D&&D[n];
 if(!T)return Promise.reject(new TypeError('fx: нет данных '+n));
 if(n==='shipments'){var s=String(q.get('s')||'').replace(/\D/g,'').replace(/^0+/,'');return rs(T[s]||{ok:true,list:[]})}
 if(n==='visits'){var k=q.get('s')?'s'+String(q.get('s')).replace(/\D/g,'').replace(/^0+/,''):'e'+(q.get('e')||'');return rs(T[k]||T['*']||{ok:true,tasks:[]})}
 return rs(T)};
window.__FRbase=function(){return Promise.resolve('fx')};})();

/* проверка узкого экрана: fx.html?w=402 — ширина страницы как у iPhone */
(function(){var m=location.search.match(/[?&]w=(\d{3})/);if(!m)return;var w=m[1]+'px',st=document.createElement('style');st.textContent='html{width:'+w+'!important;max-width:'+w+'!important;overflow-x:hidden!important;box-shadow:1px 0 0 #f00}body{width:'+w+'!important;max-width:'+w+'!important}#pmnav{right:auto!important;width:calc('+w+' - 24px)!important}';document.documentElement.appendChild(st)})();
