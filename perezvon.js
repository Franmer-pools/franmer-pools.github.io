/* «Перезвоните мне, если не закончу заказ» в корзине (Артём 24.12, 12:52Z: «если человек что-то набил, какие-то контактные данные дал… чтобы мы работали на удержание»).
   Галочка сама не стоит. Без неё с этой страницы ничего не уходит. Снял — на сервере удаляется сразу. Звонит сотрудник, один раз.
   Строка видна, только когда сервер ответил on:true, а он отвечает так, только пока на сайте лежит soglasie-na-zvonok.html с той же редакцией.
   Убрать совсем: убрать ту страницу или этот файл. */
(()=>{
const $=i=>document.getElementById(i),dlg=$('cdlg'),of=$('of'),mail=$('omail');if(!dlg||!of||!mail||!window.__FRF)return;
const T='bk-1',SK='franmer-perezvon',DAY=864e5,DOC='soglasie-na-zvonok.html',TEST=/[?&]test=1(&|$)/.test(location.search);
let ON=false,asked=0,S=null,last='',tm=0,seq=0,line,box,st;
try{S=JSON.parse(localStorage.getItem(SK)||'null');if(!S||!/^[0-9a-f]{32}$/.test(S.r)||!(Date.now()-S.t<14*DAY))S=null}catch(e){S=null}
const keep=()=>{try{S?localStorage.setItem(SK,JSON.stringify(S)):localStorage.removeItem(SK)}catch(e){}};
const cart=()=>{try{return Object.entries(JSON.parse(localStorage.getItem('franmer-cart')||'{}')).filter(e=>e[1]>0).slice(0,60).map(([id,q])=>({id,q}))}catch(e){return[]}};
const net=(p,b,ms)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return window.__FRF(p,b?{method:'POST',keepalive:true,signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}:{cache:'no-store',signal:c.signal}).then(r=>r.json()).finally(()=>clearTimeout(t))};
const phone=()=>{const v=$('ophone').value.trim(),d=v.replace(/\D/g,'');return d.length===11&&/^[78]/.test(d)?v:''};
const say=(t,k)=>{st.textContent=t;st.className='bks'+(k?' '+k:'')};
function build(){line=document.createElement('div');line.className='bk';line.innerHTML='<label class="agr"><input type="checkbox" id="obk"><span>Перезвоните мне, если не закончу заказ</span></label><p class="bkn">Сохраним имя, телефон и корзину на 14 дней. Сотрудник позвонит один раз, будни с 10 до 18. Ставя галочку, вы даёте <a href="'+DOC+'" target="_blank" rel="noopener">согласие на звонок</a>.</p><p class="bks" role="status"></p>';
 const css=document.createElement('style');css.textContent='.of .bk{display:grid;gap:5px;margin:2px 0}.of .bk[hidden]{display:none}.of .bk .agr{margin:0}.of .bk p{margin:0 4px;font-size:12px;font-weight:500;line-height:1.4;color:#4a5872}.of .bk p a{color:#1852aa;font-weight:650;text-underline-offset:2px}.of .bk .bks:empty{display:none}.of .bk .bks{font-size:12.5px;font-weight:650;color:#1852aa}.of .bk .bks.ok{color:#237a3b}.of .bk .bks.no{color:#b3261e}';
 document.head.append(css);box=line.querySelector('input');st=line.querySelector('.bks');(mail.closest('.fw')||mail).closest('label').after(line);
 box.checked=!!S;if(S)say(S.s?'Просьба уже у нас, сотрудник позвонит.':'Корзина сохранена.','ok');
 box.addEventListener('change',()=>{if(box.checked){S={r:Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join(''),t:Date.now()};last='';go()}else off(true)})}
/* новая корзина хранится у нас только после ответа сервера: до него «сохранено» не пишем */
function go(){clearTimeout(tm);if(!S||!box||!box.checked)return;const it=cart();if(!it.length)return off(false);if(S.s)return;
 const p=phone(),n=$('oname').value.trim();if(!p&&!S.k)return say('Укажите телефон, и мы сохраним корзину.');
 const b={rid:S.r,yes:true,text:T,items:it};if(p){b.phone=p;b.name=n}if(TEST)b.test=true;const k=JSON.stringify(b);if(k===last)return;const my=++seq,s=S;last=k;if(!S.k)say('Сохраняю…');
 net('/stock?bk=save',b,12000).catch(()=>null).then(j=>{if(my!==seq||s!==S)return;
  if(j&&j.ok){S.k=1;if(j.sent)S.s=1;keep();return say(j.sent?'Просьба уже у нас, сотрудник позвонит.':'Корзина сохранена.','ok')}
  last='';const w=j&&j.why;if(w==='phone')return say('Проверьте номер телефона.','no');
  /* прежняя запись на сервере есть, не обновилась: о ней и говорим */
  if(S.k&&w!=='stop'&&w!=='off')return;S=null;keep();box.checked=false;
  say(w==='stop'?'По вашей просьбе мы на этот номер не звоним. Позвоните нам сами: +7 (495) 565-32-70.':'Не получилось сохранить. Поставьте галочку ещё раз или позвоните: +7 (495) 565-32-70.','no')})}
function off(byHand){clearTimeout(tm);seq++;const s=S;S=null;keep();last='';if(box)box.checked=false;if(!s)return say('');say(byHand?'Удаляю…':'');
 const my=seq,del=n=>net('/stock?bk=off',{rid:s.r},12000).then(j=>{if(!j||!j.ok)throw 0;if(byHand&&my===seq)say('Удалили, звонить не будем.')}).catch(()=>{if(n)return new Promise(r=>setTimeout(r,3000)).then(()=>del(n-1));
  /* не удалилось: возвращаем галочку, чтобы человек видел правду и мог снять ещё раз */
  if(byHand&&my===seq){S=s;keep();box.checked=true;say('Нет связи, пока не удалили. Снимите галочку ещё раз.','no')}});del(2)}
const soon=()=>{clearTimeout(tm);if(S)tm=setTimeout(go,1500)};
function draw(){const v=ON&&dlg.open&&!of.hidden;if(v&&!line)build();if(line)line.hidden=!ON}
function look(){draw();if(!dlg.open)return;soon();if(Date.now()-asked<6e4)return;asked=Date.now();net('/stock?bk=ready',null,8000).then(j=>{ON=!!(j&&j.on===true&&j.text===T);draw()}).catch(()=>{asked=0})}
new MutationObserver(look).observe(dlg,{attributes:true,attributeFilter:['open']});new MutationObserver(draw).observe(of,{attributes:true,attributeFilter:['hidden']});
/* корзина изменилась: на странице меняется строка «Корзина · 2 шт · …»; опустела (купил или убрал всё) — просьба снимается */
const bt=$('cartbt');let prev=JSON.stringify(cart());if(bt)new MutationObserver(()=>{const c=JSON.stringify(cart());if(c===prev)return;prev=c;if(!S)return;if(c==='[]')off(false);else if(box)soon()}).observe(bt,{childList:true,characterData:true,subtree:true});
for(const i of['oname','ophone'])$(i).addEventListener('input',soon);for(const i of['oname','ophone'])$(i).addEventListener('change',soon);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S&&box&&!S.s)go()});
look();
})();
