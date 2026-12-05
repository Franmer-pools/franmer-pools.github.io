/* FRANMER: кабинет как приложение. Ничего не кэширует, остатки всегда свежие. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'})).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px Arial,sans-serif;padding:24px;background:#222f3c;color:#fff"><h1>Нет интернета</h1><p>Кабинет FRANMER откроется, когда появится связь.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
