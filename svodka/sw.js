/* Сводка: ничего не хранит, цифры всегда с сервера. Google и Apple передают пустой сигнал, текст уведомления телефон забирает прямо с нашего сервера. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'})).catch(()=>new Response('<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:17px/1.4 -apple-system,Arial,sans-serif;padding:64px 24px;background:#f2f6fc;color:#15243c"><h1 style="font-size:22px">Нет интернета</h1><p>Сводка откроется, когда появится связь.</p><p><a href="./" style="color:#1852aa">Попробовать ещё раз</a></p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
/* что пришло: спрашиваем сервер случайным пропуском этого входа. Говорим номер последнего показанного, получаем всё, чего ещё не показывали */
const box=()=>caches.open(self.SVK_BOX||'franmer-svodka'),get=async k=>{try{const m=await (await box()).match(k);return m?await m.json():null}catch(e){return null}},put=async(k,v)=>{try{await (await box()).put(k,new Response(JSON.stringify(v)))}catch(e){}};
async function kind(p,a){let net=0;if(p)for(const h of p.h){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);
    const r=await fetch(h+'/rectr?svod=kind&a='+a+'&d='+p.d,{cache:'no-store',signal:c.signal});clearTimeout(t);const j=await r.json();if(j.ok)return j;net=1;break}catch(e){}}
  if(p&&!net){   /* сервер молчит, а свой сайт с этого телефона открывается: значит, дело в сервере */
    try{const c=new AbortController();setTimeout(()=>c.abort(),6000);if((await fetch('manifest.webmanifest?t='+Date.now(),{cache:'no-store',signal:c.signal})).ok)return{k:'m',h:'Сервер «Сводки» не отвечает',t:'Цены, заявки и контроль сайтов сейчас могут не работать. Напиши мне.'}}catch(e){}}
  return{k:'e'}}
const OLD={s:['Клиент близко к покупке','klient'],p:['Пришла оплата','oplata','pay'],i:['Выставлен счёт','schet','inv'],b:['Пришла оплата и выставлен счёт','oplata','pay'],v:['Новый посетитель из поиска','sayt','vis']};
const show=(t,b,tag,c,q)=>self.registration.showNotification(t,{body:b,icon:'/svodka/icon-192.png?v=2',badge:'/svodka/icon-192.png?v=2',tag,renotify:!q,silent:!!q,data:{c}});
let LINE=Promise.resolve();   /* два сигнала подряд: по очереди, иначе одно и то же покажем дважды */
self.addEventListener('push',e=>{const f=LINE.then(got,got);LINE=f.catch(()=>{});e.waitUntil(f)});
async function got(){
  if(await (async()=>{try{const b=await box(),m=await b.match('note');if(m){await b.delete('note');return 1}}catch(x){}})())return show('Уведомления включены','Буду писать сразу, как что-то произойдёт.','svodka','');
  const p=await get('dev'),was=await get('seen'),a=was&&p&&was.d===p.d?was.n:-1,j=await kind(p,a),N=(j.N&&j.N.L)||[];
  let n=0;
  if(j.k==='m'&&!(N.length&&/^Загляни/.test(j.h||''))){const m=await get('last'),x=(j.h||'')+(j.t||'');if(!N.length||!m||m.x!==x){await show(String(j.h||'Контроль сайтов').slice(0,70),String(j.t||'').slice(0,170)||'Нажми, чтобы посмотреть.','sayty','ks');await put('last',{x});n++}}
  if(j.N){if(j.N.more){await show('И ещё событий: '+j.N.more,'Все они в «Сводке».','bolshe'+j.N.n,'');n++}
    for(const x of N){await show(String(x.h||'Новое в «Сводке»').slice(0,90),String(x.t||'').slice(0,230)||'Нажми, чтобы посмотреть.','n'+x.n,x.c||'');n++}
    if(p)await put('seen',{d:p.d,n:j.N.n});if(N.length)await put('txt',N[N.length-1])}
  else if(OLD[j.k]){const o=OLD[j.k];await show(o[0],String(j.t||'').slice(0,150)||'Нажми, чтобы посмотреть.',o[1],o[2]||(/^[0-9a-f]{12}$/.test(j.c||'')?j.c:'new'));n++}
  if(!n){const x=await get('txt');   /* всё уже показано прошлым сигналом: айфон требует показать хоть что-то, повторяем последнее без звука */
    return x&&j.N?show(String(x.h).slice(0,90),String(x.t||'').slice(0,230),'n'+x.n,x.c||'',1):show('Новое в «Сводке»','Нажми, чтобы посмотреть.','svodka','')}
}
self.addEventListener('notificationclick',e=>{e.notification.close();const u=self.registration.scope,k=(e.notification.data||{}).c||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.startsWith(u)){c.postMessage(k?{k}:'fresh');return c.focus()}}return self.clients.openWindow(u+(k?'#k='+k:''))}))});
