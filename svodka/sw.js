/* Вечерняя сводка: ничего не хранит, цифры всегда с сервера. В пуше нет ни имён, ни сумм, ни телефонов. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'})).catch(()=>new Response('<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:17px/1.4 -apple-system,Arial,sans-serif;padding:64px 24px;background:#f2f6fc;color:#15243c"><h1 style="font-size:22px">Нет интернета</h1><p>Сводка откроется, когда появится связь.</p><p><a href="./" style="color:#1852aa">Попробовать ещё раз</a></p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
self.addEventListener('push',e=>{e.waitUntil((async()=>{
  let t='Вечерняя сводка готова',b='Нажми, чтобы открыть.';
  try{const m=await (await caches.open('franmer-svodka')).match('note');if(m){await (await caches.open('franmer-svodka')).delete('note');t='Уведомления включены';b='Сводка будет приходить каждый вечер около 21:00.'}}catch(x){}
  await self.registration.showNotification(t,{body:b,icon:'icon-192.png',badge:'icon-192.png',tag:'svodka',renotify:true,data:{}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.startsWith(u)){c.postMessage('fresh');return c.focus()}}return self.clients.openWindow(u)}))});
