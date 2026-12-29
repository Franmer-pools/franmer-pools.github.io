/* «Оплаты за сервисы»: текст напоминания накануне платежа. Подключён одной строкой в svodkaart/sw.js и в gendir/sw.js, после общего /svodka/sw.js: у /svodka/ этого файла нет.
   Сигнал пустой, текст берём прямо с нашего сервера своим пропуском (его кладёт страница; у /svodkaart и /gendir пропуска разные). Показывает общий показ «Сводки»; если он сам ничего не получил, показываем здесь. */
const ozAsk0=self.ask,OZP=/^\/gendir\//.test(new URL(self.location.href).pathname)?'gd':'art';
async function ozNew(){const p=await get('oz');if(!p||!p.d)return[];const s=await get('ozseen'),a=s&&s.d===p.d?s.n:-1;
  for(const h of p.h&&p.h.length?p.h:HOSTS){const c=new AbortController(),t=setTimeout(()=>c.abort(),4000);
    try{const r=await fetch(h+'/rectr?svod=ozn&p='+OZP+'&a='+a+'&d='+p.d,{cache:'no-store',signal:c.signal});if(r.status===403||r.status===404)return[];const j=await r.json();if(!j.ok)continue;await put('ozseen',{d:p.d,n:j.n});return j.L||[]}catch(e){}finally{clearTimeout(t)}}
  return[]}
self.ask=async function(p,a,w){const [j,L]=await Promise.all([ozAsk0(p,a,w),ozNew().catch(()=>[])]);if(!L.length)return j;
  const X=L.map(x=>({n:'oz'+x.n,h:x.h,t:x.t,c:'oz'}));
  if(j&&j.N){j.N.L=(j.N.L||[]).concat(X);return j}
  for(const x of X)await show(String(x.h).slice(0,90),String(x.t||'').slice(0,230),x.n,'oz');
  return j};
