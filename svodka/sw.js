/* Вечерняя сводка: ничего не хранит, цифры всегда с сервера. В пуше нет ни имён, ни сумм, ни телефонов. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'})).catch(()=>new Response('<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:17px/1.4 -apple-system,Arial,sans-serif;padding:64px 24px;background:#f2f6fc;color:#15243c"><h1 style="font-size:22px">Нет интернета</h1><p>Сводка откроется, когда появится связь.</p><p><a href="./" style="color:#1852aa">Попробовать ещё раз</a></p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
/* что пришло: свежий признак у клиента или вечерняя сводка. Спрашиваем сервер случайным пропуском телефона, в ответ только вид и случайная метка карточки */
const box=()=>caches.open('franmer-svodka');
async function kind(){let k='',net=0;try{const m=await (await box()).match('dev');const p=m?await m.json():null;if(p)for(const h of p.h){try{const a=new AbortController(),t=setTimeout(()=>a.abort(),6000);
  const r=await fetch(h+'/rectr?svod=kind&d='+p.d,{cache:'no-store',signal:a.signal});clearTimeout(t);const j=await r.json();if(j.ok)return j;net=1;break}catch(e){}}if(p&&!net){   /* сервер молчит, а свой сайт с этого телефона открывается: значит, дело в сервере */
  try{const a=new AbortController();setTimeout(()=>a.abort(),6000);if((await fetch('manifest.webmanifest?t='+Date.now(),{cache:'no-store',signal:a.signal})).ok)return{k:'m',h:'Сервер «Сводки» не отвечает',t:'Цены, заявки и контроль сайтов сейчас могут не работать. Напиши мне.'}}catch(e){}}}catch(e){}
  const M=(new Date().getUTCHours()+3)%24*60+new Date().getUTCMinutes();return{k:M>=1260&&M<1355?'e':'s'}}
self.addEventListener('push',e=>{e.waitUntil((async()=>{
  let t='Вечерняя сводка готова',b='Нажми, чтобы открыть.',g='svodka',c='';
  let on=false;try{const m=await (await box()).match('note');if(m){await (await box()).delete('note');on=true}}catch(x){}
  if(on){t='Уведомления включены';b='Сводка будет приходить каждый вечер около 21:00.'}
  else{const j=await kind();if(j.k==='m'){t=String(j.h||'Контроль сайтов').slice(0,70);b=String(j.t||'').slice(0,170)||'Нажми, чтобы посмотреть.';g='sayty';c='ks'}else if(j.k==='s'){t='Клиент близко к покупке';b='Нажми, чтобы посмотреть.';g='klient';c=/^[0-9a-f]{12}$/.test(j.c||'')?j.c:'new'}else if(j.k==='p'){t='Пришла оплата';b='Нажми, чтобы посмотреть.';g='oplata';c='pay'}else if(j.k==='i'){t='Выставлен счёт';b='Нажми, чтобы посмотреть.';g='schet';c='inv'}else if(j.k==='b'){t='Пришла оплата и выставлен счёт';b='Нажми, чтобы посмотреть.';g='oplata';c='pay'}else if(j.k==='v'){t='Новый посетитель из поиска';b=String(j.t||'').slice(0,150)||'Нажми, чтобы посмотреть.';g='sayt';c='vis'}}
  await self.registration.showNotification(t,{body:b,icon:'icon-192.png?v=2',badge:'icon-192.png?v=2',tag:g,renotify:true,data:{c}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=self.registration.scope,k=(e.notification.data||{}).c||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.startsWith(u)){c.postMessage(k?{k}:'fresh');return c.focus()}}return self.clients.openWindow(u+(k?'#k='+k:''))}))});
