/* FRANMER: кабинет как приложение. Ничего не кэширует, остатки всегда свежие. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'})).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px Arial,sans-serif;padding:24px;background:#222f3c;color:#fff"><h1>Нет интернета</h1><p>Кабинет FRANMER откроется, когда появится связь.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
/* пуш в кабинет: текст забираем с сервера по секрету этого телефона (заказ, задание, сообщение) */
const GAS='https://script.google.com/macros/s/AKfycbwkwFJGMzx2fakoDG8mlBKtMT6h0z2dU0w5IsoudFFoMh-F-V0a2IB55ne48pYEebbtZQ/exec';
self.addEventListener('push',e=>{e.waitUntil((async()=>{let t='FRANMER',b='Новое в кабинете. Откройте, чтобы посмотреть.',u='';
  try{const c=await caches.open('franmer-push'),r=await c.match('ps'),s=r?await r.text():'';if(s){const j=await (await fetch(GAS+'?p=plast&s='+s,{cache:'no-store'})).json();if(j&&j.ok){t=j.t||t;b=j.b||b;u=String(j.u||'').replace(/[^0-9a-zA-Z]/g,'')}}}catch(x){}
  const v=u==='pr'||u==='task'?'#v='+u:'#ord'+(u?'='+u:'');
  await self.registration.showNotification(t,{body:b,icon:'icon-192.png',badge:'icon-192.png',tag:'fr-'+Date.now(),data:{url:'./'+v}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.startsWith(self.registration.scope)&&'navigate' in c){return c.navigate(u).then(w=>(w||c).focus())}}return self.clients.openWindow(u)}))});
