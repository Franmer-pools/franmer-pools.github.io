/* Сводка: ничего не хранит, цифры всегда с сервера. Google и Apple передают пустой сигнал, текст уведомления телефон забирает прямо с нашего сервера. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'})).catch(()=>new Response('<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:17px/1.4 -apple-system,Arial,sans-serif;padding:64px 24px;background:#f2f6fc;color:#15243c"><h1 style="font-size:22px">Нет интернета</h1><p>Сводка откроется, когда появится связь.</p><p><a href="./" style="color:#1852aa">Попробовать ещё раз</a></p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
/* что пришло: спрашиваем сервер случайным пропуском этого входа. Говорим номер последнего показанного, получаем всё, чего ещё не показывали */
/* Страница на /svodkaart и /gendir кладёт пропуск под адресом /svodka/, а этот файл там работает под своим: ищем под обоими (29.12, из-за этого уведомления приходили без текста) */
const box=()=>caches.open(self.SVK_BOX||'franmer-svodka'),at=async(b,k)=>(await b.match('/svodka/'+k))||(await b.match(k)),
  get=async k=>{try{const m=await at(await box(),k);return m?await m.json():null}catch(e){return null}},put=async(k,v)=>{try{await (await box()).put(k,new Response(JSON.stringify(v)));if(new URL(k,self.location.href).pathname!=='/svodka/'+k)await (await box()).delete('/svodka/'+k)}catch(e){}},
  nap=n=>new Promise(r=>setTimeout(r,n)),HOSTS=['https://vm2612045462.vds.ru','https://vm2612045462.vds.ru:8443'];
/* один вопрос серверу: второй вход пробуем, если первый не ответил за две с половиной секунды. w: почему прошлый раз текста не было, без содержимого */
async function ask(p,a,w){let done=0;const one=async h=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),5000);
    try{const r=await fetch(h+'/rectr?svod=kind&a='+a+'&d='+p.d+(w?'&w='+w:''),{cache:'no-store',signal:c.signal}),j=await r.json();if(r.status===403)j.no=1;else if(!j.ok)throw 0;done=1;return j}finally{clearTimeout(t)}};
  const h=p.h&&p.h.length?p.h:HOSTS;try{return await Promise.any(h.map((x,i)=>i?nap(2500*i).then(()=>{if(done)throw 0;return one(x)}):one(x)))}catch(e){return null}}
async function kind(p,a){
  if(!p){await ask({d:'',h:HOSTS.slice(0,1)},a,'nodev');return{k:'e',why:'nodev'}}
  const w=await get('why');let j=await ask(p,a,w&&w.w);
  if(!j){await nap(2000);j=await ask(p,a,w&&w.w)}
  if(j&&j.no){await put('why',{w:'403'});return{k:'e',why:'403'}}
  if(j){if(w&&w.w)await put('why',{w:''});return j}
  await put('why',{w:'net'});   /* сервер молчит, а свой сайт с этого телефона открывается: значит, дело в сервере */
  try{const c=new AbortController();setTimeout(()=>c.abort(),4000);if((await fetch('manifest.webmanifest?t='+Date.now(),{cache:'no-store',signal:c.signal})).ok)return{k:'m',h:'Сервер «Сводки» не отвечает',t:'Цены, заявки и контроль сайтов сейчас могут не работать. Напиши мне.'}}catch(e){}
  return{k:'e',why:'net'}}
const OLD={s:['Клиент близко к покупке','klient'],p:['Пришла оплата','oplata','pay'],i:['Выставлен счёт','schet','inv'],b:['Пришла оплата и выставлен счёт','oplata','pay'],v:['Новый посетитель из поиска','sayt','vis']};
const show=(t,b,tag,c,q)=>self.registration.showNotification(t,{body:b,icon:'/svodka/icon-192.png?v=2',badge:'/svodka/icon-192.png?v=2',tag,renotify:!q,silent:!!q,data:{c}});
let LINE=Promise.resolve();   /* два сигнала подряд: по очереди, иначе одно и то же покажем дважды */
self.addEventListener('push',e=>{const f=LINE.then(got,got);LINE=f.catch(()=>{});e.waitUntil(f)});
async function got(){
  if(await (async()=>{try{const b=await box(),m=await at(b,'note');if(m){await b.delete('note');await b.delete('/svodka/note');return 1}}catch(x){}})())return show('Уведомления включены','Буду писать сразу, как что-то произойдёт.','svodka','');
  const p=await get('dev'),was=await get('seen'),a=was&&p&&was.d===p.d?was.n:-1,j=await kind(p,a),N=(j.N&&j.N.L)||[];
  let n=0;
  if(j.k==='m'&&!(N.length&&/^Загляни/.test(j.h||''))){const m=await get('last'),x=(j.h||'')+(j.t||'');if(!N.length||!m||m.x!==x){await show(String(j.h||'Контроль сайтов').slice(0,70),String(j.t||'').slice(0,170)||'Нажми, чтобы посмотреть.','sayty','ks');await put('last',{x});n++}}
  if(j.N){if(j.N.more){await show('И ещё событий: '+j.N.more,'Все они в «Сводке».','bolshe'+j.N.n,'');n++}
    for(const x of N){await show(String(x.h||'Новое в «Сводке»').slice(0,90),String(x.t||'').slice(0,230)||'Нажми, чтобы посмотреть.','n'+x.n,x.c||'');n++}
    if(p)await put('seen',{d:p.d,n:j.N.n});if(N.length)await put('txt',N[N.length-1])}
  else if(OLD[j.k]){const o=OLD[j.k];await show(o[0],String(j.t||'').slice(0,150)||'Нажми, чтобы посмотреть.',o[1],o[2]||(/^[0-9a-f]{12}$/.test(j.c||'')?j.c:'new'));n++}
  if(!n){const x=(j.N&&j.N.z)||await get('txt'),q=x?String(x.h).slice(0,90)+(x.t?'. '+String(x.t):''):'';   /* айфон требует показать хоть что-то. Безымянного «новое» не бывает: или последнее событие без звука, или честная причина */
    if(j.N)return x?show(String(x.h).slice(0,90),String(x.t||'').slice(0,230),'n'+x.n,x.c||'',1):show('Новых событий нет','Всё уже показано раньше.','svodka','',1);
    if(j.why==='net')return show('Есть новость, но у телефона нет связи',(q?'До неё было: '+q:'Она откроется в «Сводке», когда связь появится.').slice(0,230),'svodka','');
    return show('Есть новость: открой «Сводку» один раз','Телефон потерял вход. После этого текст снова будет виден прямо здесь.','svodka','')}
}
self.addEventListener('notificationclick',e=>{e.notification.close();const u=self.registration.scope,k=(e.notification.data||{}).c||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.startsWith(u)){c.postMessage(k?{k}:'fresh');return c.focus()}}return self.clients.openWindow(u+(k?'#k='+k:''))}))});
