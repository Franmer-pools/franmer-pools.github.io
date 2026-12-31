(function(){
'use strict';
let A,o,body,dock,TOP=null,S;
const NB='\u00a0';
let UID=0;
function scene(n){
 const id='kx'+(++UID),c=13.2,s=7.2,X=(x,y)=>172+(x-y)*c,Y=(x,y,z)=>36+(x+y)*s-(z||0)*14,p=(x,y,z)=>X(x,y).toFixed(1)+','+Y(x,y,z).toFixed(1),
 pg=(P,f,e)=>'<polygon points="'+P.map(a=>p(...a)).join(' ')+'" fill="'+f+'" '+(e||'')+'/>',ln=(P,st,w,e)=>'<polyline points="'+P.map(a=>p(...a)).join(' ')+'" fill="none" stroke="'+st+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+(e||'')+'/>',
 rc=(a,b,c2,d,z)=>[[a,b,z],[c2,b,z],[c2,d,z],[a,d,z]],
 box=(a,b,c2,d,z,h,t,l,r)=>pg([[a,d,z],[c2,d,z],[c2,d,z+h],[a,d,z+h]],l)+pg([[c2,b,z],[c2,d,z],[c2,d,z+h],[c2,b,z+h]],r)+pg(rc(a,b,c2,d,z+h),t);
 const hole=(k,a,b,c2,d,h,w1,w2,fl,inn)=>'<clipPath id="'+id+k+'">'+pg(rc(a,b,c2,d,0),'#000')+'</clipPath><g clip-path="url(#'+id+k+')">'+pg([[a,b,0],[c2,b,0],[c2,b,-h],[a,b,-h]],w1)+pg([[a,b,0],[a,d,0],[a,d,-h],[a,b,-h]],w2)+pg(rc(a,b,c2,d,-h),fl)+(inn||'')+'</g>';
 const tree=(x,y,k)=>{const u=X(x,y),v=Y(x,y,0);return '<ellipse cx="'+u+'" cy="'+v+'" rx="'+11*k+'" ry="'+5*k+'" fill="#4f9a52" opacity=".5"/><rect x="'+(u-1.8*k)+'" y="'+(v-14*k)+'" width="'+3.6*k+'" height="'+14*k+'" rx="1.5" fill="#8a6242"/><circle cx="'+u+'" cy="'+(v-25*k)+'" r="'+14*k+'" fill="#3f9950"/><circle cx="'+(u-5*k)+'" cy="'+(v-29*k)+'" r="'+8*k+'" fill="#5bb868"/>'};
 let g=pg([[0,10,0],[12.5,10,0],[12.5,10,-1.5],[0,10,-1.5]],'#a97c54')+pg([[12.5,0,0],[12.5,10,0],[12.5,10,-1.5],[12.5,0,-1.5]],'#8c6340')+pg([[0,10,0],[12.5,10,0],[12.5,10,-.35],[0,10,-.35]],'#6fb95f')+pg([[12.5,0,0],[12.5,10,0],[12.5,10,-.35],[12.5,0,-.35]],'#5aa54e')+pg(rc(0,0,12.5,10,0),'#8fd37a');
 for(let i=0;i<5;i++)g+=pg(rc(i*2.5,0,i*2.5+1.25,10,0),'#97da83');
 g+=tree(1,1,1.05)+tree(3.3,.6,.75);
 const B=[2.9,3,10.3,7.4],E=[2.3,2.4,10.9,8],peg=(x,y)=>ln([[x,y,0],[x,y,1]],'#d9692b',3);
 if(n<=2){if(n===1)g+=box(8.6,1,10.8,2.4,0,1,'#f7c948','#e0a92c','#c98f1d')+box(9.6,1,10.8,2.4,1,.9,'#fbd971','#cfe6fb','#a9cdee')+ln([[8.6,1.7,1],[7.3,1.7,2.4],[6.4,1.7,1]],'#e0a92c',5)+box(5.9,1.3,6.6,2.1,0,.7,'#8b97a8','#6d7a8c','#5a6677')+ln([[8.7,2.45,0],[10.7,2.45,0]],'#33415a',6);
  if(n===2)g+=pg(rc(...B,0),'#ffffff66')+ln([...rc(...B,0),[B[0],B[1],0]],'#fff',2.4,'stroke-dasharray="7 5"')+ln([...rc(...B,.8),[B[0],B[1],.8]],'#d9692b',1.4);
  if(n===2)for(const [a,b] of rc(...B,0))g+=peg(a,b)}
 else{
  const soil=n<6?(()=>{const u=X(11.7,1.6),v=Y(11.7,1.6,0);return '<path d="M'+(u-30)+' '+(v+4)+'q12-26 28-24t32 22q-30 14-60 2z" fill="#a97c54"/><path d="M'+(u-30)+' '+(v+4)+'q12-26 28-24-4 14-6 27-14 0-22-3z" fill="#bd9068"/>'})():'';
  let dots='';if(n===4)for(let i=0;i<60;i++){const a=E[0]+.2+(i*2.37)%8.2,b=E[1]+.2+(i*1.71)%5.2;dots+='<circle cx="'+X(a,b).toFixed(1)+'" cy="'+Y(a,b,-2).toFixed(1)+'" r="1.7" fill="'+(i%2?'#aeb6c2':'#dfe4ea')+'"/>'}
  const gap=n>=6;
  g+=hole('a',...E,2,gap?'#e6cb93':'#b1845b','#8f6643',n===3?'#9c7049':'#c5ccd6',dots);
  if(gap)g+=pg(rc(...E,0),n>=7?(n>=10?'#e9e4da':'#c3cad4'):'#eed39a');
  if(n===6)for(let i=0;i<46;i++){const t=(i*.618)%1,a=E[0]+t*8.6,b=i%2?E[1]+.12+(i%5)*.09:E[3]-.12-(i%5)*.09;g+='<circle cx="'+X(a,b).toFixed(1)+'" cy="'+Y(a,b,0).toFixed(1)+'" r="1" fill="#d0ac66"/>'}
  if(n>=10){for(let i=1;i<9;i++)g+=ln([[E[0]+i*.955,E[1],0],[E[0]+i*.955,E[1]+.6,0]],'#cfc8ba',1)+ln([[E[0]+i*.955,E[3]-.6,0],[E[0]+i*.955,E[3],0]],'#cfc8ba',1);for(let i=1;i<6;i++)g+=ln([[E[0],E[1]+i*.93,0],[E[0]+.6,E[1]+i*.93,0]],'#cfc8ba',1)+ln([[E[2]-.6,E[1]+i*.93,0],[E[2],E[1]+i*.93,0]],'#cfc8ba',1)}
  if(n>=5){const I=[B[0]+.2,B[1]+.2,B[2]-.2,B[3]-.2];let st='';for(let i=0;i<3;i++){const a=I[0]+i*.62,z=-.5-i*.5;st+=pg(rc(a,I[1],a+.62,I[3],z),['#e6f4ff','#d3eafd','#bfdffb'][i])+pg([[a+.62,I[1],z],[a+.62,I[3],z],[a+.62,I[3],z-.5],[a+.62,I[1],z-.5]],'#9fcbf2')}
   const w=n>=10?pg(rc(...I,-.32),'#39b2ec','opacity=".82"')+[0,1,2,3].map(i=>ln([0,1,2,3,4,5,6].map(k=>[I[0]+.9+i*1.3+k*.32,I[1]+.7+i*.8+(k%2)*.13,-.32]),'#fff',1.4,'opacity=".75"')).join(''):'';
   g+=pg(rc(...B,0),'#fff')+hole('b',...I,1.85,'#8ec5f3','#b4dbfa','#a5d3f8',st+w)}
  if(n===8)g+=pg(rc(E[0]-.1,E[1]-.1,E[2]+.1,E[3]+.1,.3),'#4c79ad')+pg([[E[0]-.1,E[3]+.1,.3],[E[2]+.1,E[3]+.1,.3],[E[2]+.1,E[3]+.1,0],[E[0]-.1,E[3]+.1,0]],'#38618f')+pg([[E[2]+.1,E[1]-.1,.3],[E[2]+.1,E[3]+.1,.3],[E[2]+.1,E[3]+.1,0],[E[2]+.1,E[1]-.1,0]],'#2f5480')+[1,2,3,4].map(i=>ln([[E[0]+i*1.72,E[1],.3],[E[0]+i*1.72,E[3],.3]],'#6d97c6',1.4)).join('');
  if(n>=9){if(n===9)g+=ln([[11.6,2.2,0],[11.6,5,0],[10.3,5,0]],'#2670d6',4)+ln([[11.2,2.2,0],[11.2,4.3,0],[10.3,4.3,0]],'#f08a3c',4);g+=box(10.6,.5,12.1,2,0,2,'#f4f7fb','#cfd9e6','#b3c1d3')+(()=>{const u=X(11.35,2),v=Y(11.35,2,1.1);return '<circle cx="'+u+'" cy="'+v+'" r="4.6" fill="#1f9d57"/>'})()}
  if(n===11){const u=X(6.4,1.2),v=Y(6.4,1.2,0);g+=box(5.2,.9,7.6,1.8,.25,.18,'#fff','#d7e3f2','#c3d3e7')+box(5.2,.9,5.8,1.8,.4,.7,'#fff','#d7e3f2','#c3d3e7')+ln([[8.6,1.3,0],[8.6,1.3,3.6]],'#8a6242',2.6)+'<path d="M'+(X(8.6,1.3)-29)+' '+(Y(8.6,1.3,3.1)+4)+'q29-31 58 0q-29 9-58 0z" fill="#f28c38"/><path d="M'+(X(8.6,1.3)-10)+' '+(Y(8.6,1.3,3.1)+8)+'q4-22 10-27 6 5 10 27-10 1-20 0z" fill="#ffb36b"/>'}
  g+=soil}
 const t=document.createElement('template');t.innerHTML='<svg class="kxsv" viewBox="28 -10 322 238" role="img" aria-label="Рисунок: '+STG[n-1][0]+'">'+g+'</svg>';return t.content.firstChild}
const STG=[['Подготовка объекта','26 апреля','Привезём инструмент и материалы, проверим подъезд для крана','b'],['Разметка','28 апреля','Отметим на участке точное место чаши','b'],['Котлован','30 апреля','Выкопаем яму под чашу и дренаж','b'],['Основание','4 мая','Насыплем и выровняем щебень, на нём стоит чаша','b'],['Установка чаши','12 мая','Кран поставит чашу, выровняем её по уровню','b'],['Обратная засыпка','14 мая','Засыплем песком пространство вокруг чаши и прольём водой','b'],['Бандажный пояс','18 мая','Зальём бетонный пояс, он держит край бассейна','b'],['Укрытие чаши','20 мая','Закроем чашу, чтобы она оставалась чистой до пуска','b'],['Подключение оборудования','24 мая','Подключим насос, фильтр, подогрев и автоматику','m'],['Пусконаладка','28 мая','Нальём воду, запустим и настроим оборудование','m'],['Сдача объекта','31 мая','Покажем, как всем пользоваться, и подпишем акт','e']];
const CUR=6;
const fresh=()=>({mode:'build',in:false,ok5:false,pay2:false,work:false,cart:{},ord:[],req:[],see:new Set(),guest:[['Супруга','Видит фото, этапы и выезды'],['Архитектор','Видит этапы и чертежи']],ch:{Telegram:1,MAX:0,СМС:1},st:0});
const live=()=>S.mode==='live',doneN=()=>live()?11:S.ok5?5:4;
const el=(...a)=>A.el(...a),add=(...a)=>A.add(...a),svg=(...a)=>A.svg(...a),rub=v=>A.rub(v),bt=(...a)=>A.bt(...a);
const btn=(c,f,...k)=>{const b=el('button',null,c);b.onclick=f;return add(b,...k)};
const card=(...k)=>add(el('section',null,'kxc'),...k);
const hd=(t,l,f)=>add(el('div',null,'kxh'),el('h3',t),l?add(btn('kxl',f,el('span',l)),svg('go',15,2.4)):null);
const tag=(t,c)=>el('span',t,'kxt'+(c?' kxt-'+c:''));
const chev=()=>add(el('span',null,'kxg'),svg('go',16,2.2));
const cal=d=>{const [a,b]=d.split(' ');return add(el('span',null,'kxd'),el('b',a),el('small',(b||'').slice(0,3)))};
const ic=k=>add(el('span',null,'kdi'),svg(k,19,1.8));
const row=(lead,t,s,right,f)=>{const b=f?btn('kxr',f):el('div',null,'kxr');return add(b,lead,add(el('span',null,'kxm'),el('b',t),s?el('small',s):null),right||null,f?chev():null)};
const list=(...k)=>add(el('div',null,'kxls'),...k);
const bar=v=>{const b=el('div',null,'kxb'),i=el('i');i.style.width=Math.max(0,Math.min(100,v*100))+'%';b.append(i);return b};
const toast=t=>{o.querySelector('.kxto')?.remove();const n=add(el('div',null,'kxto'),svg('ok',17,2.8),el('span',t));n.setAttribute('role','status');o.append(n);setTimeout(()=>n.remove(),3000)};
const pop=(t,...k)=>{TOP&&TOP.remove();TOP=A.sheet(t,...k);return TOP},off=()=>{TOP&&TOP.remove();TOP=null};
const tile=(k,t,s,f,n)=>{const b=btn('kxf',f,ic(k),el('b',t),el('small',s||''));if(n)b.append(el('i',String(n),'kxn'));return b};
const seg=(L,v,f)=>{const g=el('div',null,'kxs');for(const [k,t] of L){const b=btn('',()=>f(k),el('span',t));b.setAttribute('aria-pressed',String(k===v));g.append(b)}return g};

const nums=L=>{const g=el('div',null,'kx3');for(const [t,v,c] of L)g.append(add(el('div',null,c||''),el('small',t),el('b',v)));return g};
const who=k=>k==='e'?A.WHO(A.ENG[A.K.mg]||'03'):k==='m'?A.WHO('08'):k==='s'?A.WHO('15'):A.WHO('05');
const face=p=>A.pc('t'+p[0],'kxa','');
const SV={n:6,sum:42900,done:2},ONE=()=>SV.sum/SV.n;
function pays(){const a=A.K.sum,b=A.bsum(),h=Math.round(a*.5),q=Math.round(a*.4),w=Math.round(b/2),L=live();
 const P=[{n:1,t:'Аванс за бассейн',v:h,d:'15 марта',ok:1},{n:2,t:'Стройка, первая часть',v:w,d:'23 апреля',ok:1},{n:3,t:'Перед отправкой чаши',v:q,d:'5 мая',ok:1},{n:4,t:'Стройка, вторая часть',v:b-w,d:'17 мая',ok:L||S.pay2,now:!L&&!S.pay2,st:5},{n:5,t:'После пусконаладки',v:a-h-q,d:'28 мая',ok:L,st:10}];
 if(!b){const x=P.find(p=>p.n===4);P.splice(0,5,P[0],{...x,n:2,t:P[2].t,v:q},{...P[4],n:3})}
 if(L)P.push({n:P.length+1,t:'Сервис на год',v:SV.sum,d:'1 июня',ok:1});for(const x of S.ord)P.push({n:x.n,t:'Заказ в магазине',v:x.v,d:x.d,ok:1,ord:x});return P}
const money=()=>{const P=pays(),a=P.reduce((s,x)=>s+x.v,0),k=P.reduce((s,x)=>s+(x.ok?x.v:0),0);return{a,k,l:a-k,now:P.find(x=>x.now)}};
function visits(){const V=[];
 if(live()){V.push({d:'15 июня',w:'10:00',t:'Проверка после запуска',p:'s',ok:1,sv:1,r:'Проверили насос, фильтр и подогрев. Настроили автоматику.'},{d:'20 июля',w:'11:00',t:'Плановое обслуживание',p:'s',ok:1,sv:1,chk:!S.work,r:'Промыли фильтр, почистили чашу, проверили воду.'},{d:'24 августа',w:'10:00',t:'Плановое обслуживание',p:'s',sv:1,r:'Проверим оборудование и воду, промоем фильтр.'},{d:'28 сентября',w:'10:00',t:'Подготовка к зиме',p:'s',sv:1,r:'Понизим уровень воды и защитим оборудование от мороза.'},{d:'20 апреля',w:'10:00',t:'Открытие сезона',p:'s',sv:1,y:1,r:'Запустим оборудование после зимы и подготовим воду.'},{d:'18 мая',w:'10:00',t:'Плановое обслуживание',p:'s',sv:1,y:1,r:'Проверим оборудование и воду, промоем фильтр.'})}
 else V.push({d:'10 марта',w:'12:00',t:'Замер участка',p:'e',ok:1,r:'Осмотрели участок и подъезд, выбрали место для чаши.'},{d:'30 апреля',w:'09:00',t:'Котлован',p:'b',ok:1,st:3},{d:'12 мая',w:'09:00',t:'Установка чаши',p:'b',ok:1,st:5},{d:'14 мая',w:'09:00',t:'Обратная засыпка',p:'b',now:1,st:6},{d:'18 мая',w:'09:00',t:'Бандажный пояс',p:'b',st:7},{d:'24 мая',w:'10:00',t:'Подключение оборудования',p:'m',st:9},{d:'28 мая',w:'10:00',t:'Пусконаладка',p:'m',st:10});
 for(const r of S.req)if(r.live===live())V.push(r);
 const M=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября'],k=v=>M.indexOf(v.d.split(' ')[1])*40+ +v.d.split(' ')[0];return V.map(v=>({...v,k0:(v.y||0)*1000,...(v.st?{r:v.r||STG[v.st-1][2]+'.'}:{}),mv:S['mv'+v.t+v.d],k:k(v)+(v.y||0)*1000})).map(v=>v.mv?{...v,o:v.d,d:v.mv,k:k({d:v.mv})+v.k0}:v).sort((a,b)=>a.k-b.k)}
const nextV=()=>visits().find(v=>!v.ok);
const DG=[['con','Договоры','doc'],['inv','Счета','wal'],['shp','Отгрузочные','truck'],['act','Акты','ok'],['drw','Чертежи','pen'],['war','Гарантия','star']];
function docs(){const L=live(),K=A.K,D=[{g:'con',t:'Коммерческое предложение',d:'№'+NB+K.n,f:()=>go('pool')},{g:'con',t:'Договор на бассейн',d:'12 марта',v:K.sum},{g:'con',t:'Договор на стройку',d:'20 апреля',v:A.bsum()}];
 if(L)D.push({g:'con',t:'Договор на сервис',d:'1 июня',v:SV.sum,to:'service'});
 for(const p of pays())D.push({g:'inv',t:'Счёт № '+p.n+'. '+p.t,d:p.d,v:p.v,p});
 D.push({g:'shp',t:'Накладная на материалы',d:'4 мая',st:4},{g:'shp',t:'Накладная на чашу',d:'12 мая',st:5});if(L)D.push({g:'shp',t:'Накладная на оборудование',d:'24 мая',st:9});for(const x of S.ord)D.push({g:'shp',t:'Накладная на заказ',d:x.d,v:x.v});
 for(let i=0;i<doneN();i++)D.push({g:'act',t:'Акт. '+STG[i][0],d:STG[i][1],st:i+1});if(L){D.push({g:'act',t:'Акт. Сервис',d:'15 июня',to:'visits'});if(S.work)D.push({g:'act',t:'Акт. Сервис',d:'20 июля',to:'visits'})}
 D.push({g:'drw',t:'Место чаши на участке',d:'16 марта',im:'section'},{g:'drw',t:'План котлована',d:'16 марта',st:3},{g:'drw',t:'Схема оборудования',d:'18 марта',st:9});
 if(L)D.push({g:'war',t:'Гарантия на бассейн',d:'31 мая',w:1});return D}
const money0=()=>money().now;
function feed(){const F=[];const n=money0();
 if(live()){if(!S.work)F.push(['tool','Мастер закончил обслуживание','Посмотрите и примите работу',()=>go('visits')]);F.push(['cal','Скоро приедет мастер','24 августа, 10:00',()=>go('visits')],['drop','Проверьте запас химии','Можно заказать одной кнопкой',()=>go('shop')])}
 else{if(!S.ok5)F.push(['ok','Чаша установлена','Посмотрите и примите этап',()=>stage(5)]);if(n)F.push(['wal','Счёт № '+n.n+' ждёт оплаты',rub(n.v)+', до '+n.d,()=>payS(n)]);F.push(['truck','Накладная на чашу в документах','12 мая',()=>go('docs','shp')])}
 return F.map((x,i)=>[...x,S.mode+x[1]])}
const news=()=>feed().filter(x=>!S.see.has(x[4])).length;
function stage(i){const g=STG[i-1],n=doneN(),st=i<=n?'ok':i===5&&!live()?'chk':i===CUR&&!live()?'now':'',P=who(g[3]);
 const t=st==='ok'?tag('Принято','g'):st==='chk'?tag('Ждёт вас','y'):st==='now'?tag('Идёт сейчас','b'):tag('Впереди');
 pop(g[0],add(el('div',null,'kxsc'),scene(i)),add(el('div',null,'kxw'),t,el('span',g[1])),el('p',g[2]+'.'),A.man(P,'Отвечает за этап'),
  st==='chk'?btn('go',()=>{S.ok5=true;off();render();toast('Этап принят, акт в документах')},el('span','Принять этап')):null,
  st==='chk'?bt('Есть замечание',()=>{off();claim(g[0])}):st==='ok'?bt('Открыть акт',()=>{off();go('docs','act')}):null)}
function claim(t){const ta=el('textarea');ta.placeholder='Что нужно исправить';ta.setAttribute('aria-label','Замечание');pop('Замечание',el('p',t+'. Напишите, что не так. Работу не закроем, пока не исправим.'),ta,btn('go',()=>{off();toast('Замечание у инженера проекта')},el('span','Отправить')))}
function payS(p){let m='СБП';const g=el('div',null,'kxch'),L=['СБП','Карта','Счёт для банка'];for(const x of L){const b=btn('',()=>{m=x;for(const y of g.children)y.setAttribute('aria-pressed',String(y===b))},el('span',x));b.setAttribute('aria-pressed',String(x===m));g.append(b)}
 pop('Счёт № '+p.n,add(el('div',null,'kxsum'),el('small',p.t+', до '+p.d),el('b',rub(p.v))),g,btn('go',()=>{S.pay2=true;off();render();toast('Счёт оплачен')},el('span','Оплатить '+rub(p.v))))}
function paper(d){const p=el('div',null,'kxp');add(p,A.logo(),el('b',d.t),el('small',d.d));if(d.im)p.append(A.pc(d.im,'',d.t));else if(d.st&&d.g!=='shp')p.append(scene(d.st));else if(d.w)p.append(nums([['Корпус чаши','35 лет'],['Покрытие','10 лет'],['Страховка','5 лет']]));else p.append(el('i'),el('i'),el('i'),el('i'));if(d.v)p.append(add(el('div',null,'kxpt'),el('span','Сумма'),el('b',rub(d.v))));return p}
function docS(d){if(d.f)return d.f();const p=d.p;pop(d.t,paper(d),p&&p.now?btn('go',()=>payS(p),el('span','Оплатить '+rub(p.v))):null,d.st&&d.g!=='drw'?bt('Посмотреть этап',()=>stage(d.st)):d.to?bt(d.to==='service'?'Сколько осталось по договору':'Посмотреть выезд',()=>{off();go(d.to)}):null,bt('Скачать PDF',()=>{}))}
function visitS(v){const P=v.who?A.WHO(v.who):who(v.p);
 const mv=el('div',null,'kxch');for(const d of [1,2,3].map(i=>{const [a,b]=v.d.split(' ');return +a+i+' '+b}))mv.append(btn('',()=>{S['mv'+v.t+(v.o||v.d)]=d;off();render();toast('Перенесли на '+d)},el('span',d)));mv.hidden=true;
 pop(v.t,add(el('div',null,'kxw'),v.wait?tag('Подбираем время','y'):v.ok?tag(v.chk?'Ждёт вас':'Выполнен',v.chk?'y':'g'):tag(v.now?'Сегодня':'Запланирован','b'),el('span',v.d+', '+v.w)),el('p',v.r),A.man(P,v.who?'Свяжется с вами':v.ok?'Приезжал к вам':'Приедет к вам'),
  v.chk?btn('go',()=>{S.work=true;off();render();toast('Работа принята, акт в документах')},el('span','Принять работу')):null,v.chk?bt('Есть замечание',()=>claim(v.t)):null,
  v.st?bt('Посмотреть этап',()=>stage(v.st)):null,!v.ok&&!v.now&&!v.wait?bt('Перенести',()=>{mv.hidden=!mv.hidden}):null,mv)}
function master(){let w='',d='';const G=(L,f)=>{const g=el('div',null,'kxch');for(const x of L){const b=btn('',()=>{f(x);for(const y of g.children)y.setAttribute('aria-pressed',String(y===b));s.disabled=!(w&&d)},el('span',x));b.setAttribute('aria-pressed','false');g.append(b)}return g},D=live()?['23 августа','25 августа','26 августа']:['19 мая','20 мая','21 мая'];
 const s=btn('go',()=>{S.req.push({live:live(),d,w:'время уточним',t:w,p:'s',who:'21',wait:1,r:'Диспетчер получил заявку и подберёт время.'});off();go('visits');toast('Заявка у диспетчера')},el('span','Вызвать мастера'));s.disabled=true;
 pop('Вызвать мастера',el('b','Что случилось?','kxq'),G(['Мутная вода','Не греет','Шумит насос','Уходит вода','Подготовить к зиме','Другое'],x=>w=x),el('b','Когда удобно?','kxq'),G(D,x=>d=x),s)}
const GD=[[/Т - быстрораств/i,'Быстрый хлор','Таблетки 20 г, 1 кг',1],[/рH-минус гранул/i,'pH-минус','Гранулы, 1,5 кг',1],[/Альба Супер/i,'Против зелени','Альба Супер К, 1 л',1],[/Флокфикс/i,'Прозрачная вода','Флокфикс, 1 л',1],[/Т - таблетки \(200/i,'Долгий хлор','Таблетки 200 г, 1 кг'],[/Хлор Стоп/i,'Хлор Стоп','Если хлора много, 1 кг'],[/Calzestab/i,'Против налёта','Calzestab Eisenex, 1 л'],[/Набор проверки/i,'Тест воды','pH и хлор, 40 таблеток'],[/Кемохлор жидкий/i,'Хлор для автоматики','Жидкий, 28 кг'],[/рН-минус жидкий/i,'pH-минус для автоматики','Жидкий, 28 кг'],[/калий хлористый/i,'Раствор для датчиков','KCL-3M, 100 мл'],[/Щетка для дна/i,'Щётка для дна','«Люксус»']];
const goods=()=>GD.map(([x,t,s,k])=>{const r=A.K.R.find(r=>x.test(r.n));return r&&r.p?{r,t,s,k,id:r.k,v:r.p}:null}).filter(Boolean);
const cartN=()=>Object.values(S.cart).reduce((a,b)=>a+b,0),cartV=()=>goods().reduce((a,g)=>a+(S.cart[g.id]||0)*g.v,0);
function order(){let w='Такси сегодня';const v=cartV(),n=cartN(),L=[['Такси сегодня','car','Курьер на такси привезёт прямо к дому. Цену поездки покажем до заказа.'],[live()?'Привезёт мастер':'Привезёт бригада','tool',live()?'Вместе с выездом 24 августа.':'Вместе с выездом 18 мая.'],['Заберу сам','map','БЦ «Румянцево», Киевское шоссе.']],g=el('div',null,'kxdl'),tx=el('small',L[0][2],'kxdt');
 for(const [t,i,s] of L){const b=btn('',()=>{w=t;tx.textContent=s;for(const y of g.children)y.setAttribute('aria-pressed',String(y===b))},svg(i,22,1.8),el('b',t));b.setAttribute('aria-pressed',String(t===w));g.append(b)}
 pop('Доставка',add(el('div',null,'kxsum'),el('small',n+' '+A.pl(n,'товар','товара','товаров')),el('b',rub(v))),g,tx,btn('go',()=>{const x={n:101+S.ord.length,v,d:live()?'20 августа':'14 мая',w};S.ord.push(x);S.cart={};off();render();track(x)},el('span','Оплатить '+rub(v))))}
function track(x){const T=x.w==='Такси сегодня',L=T?['Заказ оплачен','Собираем на складе','Такси едет к вам','Доставлено']:['Заказ оплачен','Собираем на складе',x.w==='Заберу сам'?'Можно забирать':'Передали с выездом'],u=el('ul',null,'kxtr');L.forEach((t,i)=>u.append(add(el('li',null,i<1?'ok':i===1?'kxcu':''),add(el('i'),i<1?svg('ok',13,3):null),el('span',t))));
 pop('Заказ № '+x.n,u,bt('Счёт и накладная',()=>{off();go('docs','shp')}),btn('go',()=>{off();go('home')},el('span','Готово')))}
const put=(g,d)=>{const n=Math.max(0,(S.cart[g.id]||0)+d);if(n)S.cart[g.id]=n;else delete S.cart[g.id];render(1)};
const PG={
home(){const K=A.K,b=K.R.find(r=>r.bowl),m=money(),v=nextV(),L=live(),n=doneN();
 const sz=/(\d[\d.,]*)\s*[xх×]\s*([\d.,]+)\s*[xх×]\s*([\d.,]+)/i.exec(b?b.n:''),f=x=>A.nq.format(+x.replace(',','.')),nm=b?A.nice(b.n).split(/[ ,]/)[0]:'Бассейн';
 const hero=add(el('div',null,'kxhe'),A.pc(L?'p2':'p1','',''),add(el('div'),tag(L?'Работает':'Строится',L?'g':'b'),el('h2',nm),el('span',sz?f(sz[1])+' × '+f(sz[2])+' м, глубина '+f(sz[3])+' м':'')));hero.setAttribute('role','button');hero.tabIndex=0;hero.onclick=()=>go('pool');hero.onkeydown=e=>{if(e.key==='Enter')go('pool')};
 const now=L?card(hd('Сервис','Подробнее',()=>go('service')),svc(),btn('go',master,svg('tool',18,2),el('span','Вызвать мастера')))
  :card(hd('Стройка','Все этапы',()=>go('build')),add(btn('kxsc kxsb',()=>go('build')),scene(S.ok5?6:5)),add(el('div',null,'kxpr'),el('b','Готово '+n+' из 11'),bar(n/11)),S.ok5?row(add(el('span',null,'kxi kxcu'),svg('clock',16,2.2)),STG[CUR-1][0],'Идёт сейчас',null,()=>stage(CUR)):btn('go',()=>stage(5),el('span','Принять: чаша установлена')),row(add(el('span',null,'kxi'),el('span','7')),'Дальше: '+STG[6][0].toLowerCase(),STG[6][1],null,()=>stage(7)));
 const vis=v?card(hd('Ближайший выезд','Все',()=>go('visits')),add(btn('kxr',()=>visitS(v)),cal(v.d),add(el('span',null,'kxm'),el('b',v.t),el('small',(v.now?'Сегодня, ':'')+v.w)),face(v.who?A.WHO(v.who):who(v.p)))):null;
 const mon=card(hd('Деньги','Все счета',()=>go('money')),nums([['Оплачено',rub(m.k),'g'],['Осталось',rub(m.l)]]),bar(m.k/m.a),m.now?btn('go',()=>payS(m.now),el('span','Оплатить '+rub(m.now.v))):null);
 const D=docs().length,G=el('div',null,'kxfs');
 add(G,tile('bowl','Мой бассейн','Что входит',()=>go('pool')),tile('stone','Стройка',n+' из 11',()=>go('build'),L||S.ok5?0:1),tile('cal','Выезды',visits().filter(x=>!x.ok).length+' впереди',()=>go('visits'),L&&!S.work?1:0),tile('wal','Деньги',m.l?'Есть остаток':'Всё оплачено',()=>go('money'),m.now?1:0),tile('doc','Документы',D+' '+A.pl(D,'файл','файла','файлов'),()=>go('docs')),tile('tool','Сервис',L?'Ещё '+(SV.n-SV.done)+' выезда':'После запуска',()=>go('service')),tile('drop','Магазин','Химия с доставкой',()=>go('shop'),cartN()),tile('cam','Фото','Бассейн и участок',()=>go('photos')),tile('chat','Переписка','Вся команда',()=>A.msgs()),tile('man','Команда','Кто строит',()=>go('team')),tile('gift','Скидка','За друзей',()=>go('friends')),tile('key','Доступ','Для семьи',()=>go('access')));
 return [hero,add(el('div',null,'kx2'),now,add(el('div',null,'kxco'),vis,mon)),el('h3','Все разделы','kxal'),G]},
pool(){const K=A.K,b=K.R.find(r=>r.bowl),x=[];for(const [c,n] of A.SEC){const R=K.R.filter(r=>r.sec===c);if(!R.length)continue;const u=el('div',null,'kxit');
  for(const r of R){const g=goods().find(y=>y.id===r.k);u.append(add(el('div'),A.zoomable(A.ph(r),r),add(el('span',null,'kxm'),el('b',r.n),r.q>1?el('small',A.nq.format(r.q)+(/километр/i.test(r.n)?' км':' шт')):null),g?btn('kxbuy',()=>{S.cart[g.id]=(S.cart[g.id]||0)+1;go('shop')},el('span','Ещё')):null))}
  x.push(A.kac((A.SI[c]||[0,'star'])[1],n,R.length+' '+A.pl(R.length,'позиция','позиции','позиций'),rub(R.reduce((a,r)=>a+r.s,0)),[u]))}
 for(const [i,t,s,v,L] of A.BLD)x.push(A.kac(i,'Стройка: '+t.toLowerCase(),s,rub(v),[A.kbl(L.map(y=>Array.isArray(y)?y[0]:y))]));
 return [card(add(el('div',null,'kxbo'),A.pc('k3d','','Чаша'),add(el('div'),el('h3',b?A.nice(b.n).split(',')[0]:''),el('small','Предложение № '+K.n),add(el('div',null,'kxsum'),el('small','Бассейн под ключ'),el('b',rub(K.sum+A.bsum())))))),el('p','Нажмите плюс, чтобы посмотреть, что внутри','kxpn'),add(el('div',null,'kxac'),...x)]},
build(){const n=doneN(),L=live(),c=L?11:S.ok5?6:5;let sel=S.st||c;const box=el('div',null,'kxsc big'),cap=el('div',null,'kxcp'),g=el('div',null,'kxdots');
 const set=i=>{sel=S.st=i;box.replaceChildren(scene(i));cap.replaceChildren(el('b',i+'. '+STG[i-1][0]),el('small',STG[i-1][2]));[...g.children].forEach((b,k)=>b.setAttribute('aria-current',String(k===i-1)))};
 for(let i=1;i<=11;i++){const b=btn(i<=n?'ok':i===n+1?'kxcu':'',()=>set(i),el('span',String(i)));b.setAttribute('aria-label',STG[i-1][0]);g.append(b)}set(sel);
 const ar=d=>{const b=btn('kxar '+(d<0?'l':'r'),()=>set((sel+d+10)%11+1),svg(d<0?'back':'go',19,2.2));b.setAttribute('aria-label',d<0?'Прошлый этап':'Следующий этап');return b};
 const R=STG.map((s,i)=>{const k=i+1,ok=k<=n,chk=k===5&&!ok,now=k===CUR&&!L;return row(add(el('span',null,'kxi '+(ok?'ok':chk?'chk':now?'kxcu':'')),ok?svg('ok',15,3):el('span',String(k))),s[0],s[1],ok?tag('Принято','g'):chk?tag('Примите','y'):now?tag('Сейчас','b'):null,()=>stage(k))});
 return [card(add(el('div',null,'kxst'),box,ar(-1),ar(1)),cap,g),card(add(el('div',null,'kxpr'),el('b','Готово '+n+' из 11'),bar(n/11)),list(...R)),bt('Фото и 3D-макет',()=>go('photos'),'bt ice')]},
visits(){const V=visits(),a=V.filter(v=>!v.ok),b=V.filter(v=>v.ok).reverse(),r=v=>add(btn('kxr',()=>visitS(v)),cal(v.d),add(el('span',null,'kxm'),el('b',v.t),el('small',v.who?v.w:v.w+', '+who(v.p)[1])),v.chk?tag('Примите','y'):v.ok?tag('Готово','g'):v.now?tag('Сегодня','b'):v.wait?tag('Заявка','y'):null,chev());
 return [card(el('h3','Приедут к вам'),list(...a.map(r))),card(el('h3','Уже были'),list(...b.map(r))),btn('go',master,svg('tool',18,2),el('span','Вызвать мастера'))]},
money(){const m=money(),P=pays();return [card(nums([['Оплачено',rub(m.k),'g'],['Осталось',rub(m.l)]]),bar(m.k/m.a),el('small','Всего '+rub(m.a),'kxsm'),m.now?btn('go',()=>payS(m.now),el('span','Оплатить '+rub(m.now.v))):null),card(el('h3','График и счета'),list(...P.map(p=>row(add(el('span',null,'kxi '+(p.ok?'ok':p.now?'chk':'')),p.ok?svg('ok',15,3):el('span',String(p.n))),p.t,(p.ok?'Оплачен ':'До ')+p.d,el('b',rub(p.v),'kxv'),()=>docS({g:'inv',t:'Счёт № '+p.n,d:p.d,v:p.v,p,to:null}))))),live()?btn('kxln',()=>go('service'),ic('tool'),add(el('span',null,'kxm'),el('b','Деньги на сервис'),el('small','Ещё не потрачено '+rub(SV.sum-SV.done*ONE()))),chev()):null]},
docs(g){const D=docs(),c=S.dg=g||S.dg||'con',G=el('div',null,'kxfs six');for(const [k,t,i] of DG){const n=D.filter(d=>d.g===k).length,b=tile(i,t,n?n+' '+A.pl(n,'файл','файла','файлов'):'После сдачи',()=>{S.dg=k;render(1)});b.setAttribute('aria-pressed',String(k===c));G.append(b)}
 const R=D.filter(d=>d.g===c);return [G,card(el('h3',DG.find(x=>x[0]===c)[1]),R.length?list(...R.map(d=>row(ic(DG.find(x=>x[0]===d.g)[2]),d.t,d.d,d.p?(d.p.ok?tag('Оплачен','g'):d.p.now?tag('Оплатить','y'):null):null,()=>docS(d)))):el('p','Гарантия появится здесь, когда бассейн будет сдан.'))]},
service(){const L=live(),T=el('div',null,'kx3 tr');for(const [n,v] of [[4,28600],[6,42900],[8,57200]])T.append(add(el('div',null,n===SV.n?'on':''),el('small',n+' '+A.pl(n,'выезд','выезда','выездов')),el('b',rub(v)),n===SV.n?el('small','Ваш'):null));
 return [L?null:el('p','Сервис начнётся после запуска бассейна. Вот как он будет выглядеть.','kxno'),card(hd('Договор на сервис','Открыть',()=>docS({t:'Договор на сервис',d:'1 июня',v:SV.sum})),svc(),btn('go',master,svg('tool',18,2),el('span','Вызвать мастера'))),
 add(el('div',null,'kxfs'),tile('cal','Выезды','Когда приедут',()=>{S.mode='live';go('visits')}),tile('drop','Химия','С доставкой',()=>go('shop')),tile('doc','Акты','Что сделали',()=>{S.mode='live';go('docs','act')})),
 card(el('h3','Сколько выездов в год'),T,el('small','Тариф «Необходимый», цена за год без учёта расстояния','kxsm')),
 card(el('h3','Напомним сами'),list(row(ic('drop'),'Проверить воду','Летом раз в неделю'),row(ic('clock'),'Подготовить к зиме','28 сентября'),row(ic('star'),'Открыть сезон','В апреле')))]},
shop(){const G=goods(),k=G.filter(g=>g.k),kv=k.reduce((a,g)=>a+g.v,0),st=g=>{const n=S.cart[g.id]||0;if(!n)return btn('kxad',()=>put(g,1),el('span','В корзину'));const m=btn('',()=>put(g,-1),svg('minus',17,2.4)),p=btn('',()=>put(g,1),svg('plus',17,2.4));m.setAttribute('aria-label','Меньше');p.setAttribute('aria-label','Больше');return add(el('div',null,'kxq2'),m,el('b',String(n)),p)};
 const kit=add(el('section',null,'kxkit'),add(el('div',null,'kxkp'),...k.map(g=>A.ph(g.r,'kxph',30))),add(el('div'),el('h3','Чистая вода'),el('small','Хлор, pH-минус, средство от зелени и для прозрачности')),add(el('div',null,'kxkb'),el('b',rub(kv)),btn('go',()=>{for(const g of k)S.cart[g.id]=Math.max(1,S.cart[g.id]||0);render(1);order()},el('span','Купить набор'))));
 const g=el('div',null,'kxgd');for(const x of G)g.append(add(el('div'),A.zoomable(A.ph(x.r,'kxph',40),x.r),el('b',x.t),el('small',x.s),el('strong',rub(x.v)),st(x)));
 return [kit,...S.ord.slice(-1).map(x=>btn('kxln',()=>track(x),ic('truck'),add(el('span',null,'kxm'),el('b','Заказ № '+x.n),el('small',x.w)),tag('Собираем','b'),chev())),g]},
photos(){const g=el('div',null,'kpg kxpg');for(const [i,t] of [['p1','Вид от дома'],['p2','Вид сбоку'],['p0','Дорожка'],['p3','Зона отдыха'],['s2','Вечером'],['k3d','Чаша в 3D']])g.append(btn('',()=>A.zoom('/kp/a/'+i+'.webp',t,''),A.pc(i,'',t),el('span',t)));return [g,bt('Посмотреть этапы стройки',()=>go('build'),'bt ice')]},
team(){const m=A.DEP[0][2].find(p=>p[1]===A.K.mg),g=el('div',null,'dpg');for(const [n,q,L] of A.DEP){const f=el('span',null,'dpf');for(const p of L.slice(0,3))f.append(A.pc('t'+p[0],'',''));if(L.length>3)f.append(el('i','+'+(L.length-3)));g.append(btn('dp',()=>pop(n,add(el('div',null,'dpl'),...L.map(p=>A.man(p)))),f,el('b',n),el('small',q)))}
 return [card(el('h3','Ваш проект ведут'),m?A.man(m,'Ваш менеджер'):null,A.man(who('e'),'Инженер проекта'),A.man(who('b'),'Строитель'),A.man(who('m'),'Монтажник'),live()?A.man(who('s'),'Специалист сервиса'):null,A.man(A.WHO('21')),btn('go',()=>A.msgs(),svg('chat',18,2),el('span','Написать команде'))),el('h3','Вся компания','kxal'),g]},
friends(){return [add(el('section',null,'kxfr'),svg('gift',34,1.6),el('h3','Подарите другу скидку'),el('p','Друг покупает бассейн по вашей ссылке, и вы оба получаете баллы. Ими можно оплатить химию и сервис.'),btn('go',()=>{},el('span','Скопировать ссылку'))),card(el('h3','Ваши баллы'),nums([['Доступно','12'+NB+'500'],['Друзей пригласили','1']]))]},
access(){return [card(el('h3','Кто видит кабинет'),list(...S.guest.map((x,i)=>row(ic('man'),x[0],x[1],btn('kxbuy',()=>{S.guest.splice(i,1);render(1);toast('Доступ закрыт')},el('span','Закрыть'))))),btn('go',guest,svg('plus',18,2.2),el('span','Дать доступ'))),el('p','Деньги и счета видите только вы, пока сами их не откроете.','kxno')]},
news(){const F=feed(),B=el('div',null,'kxls');const u=F.map(x=>{const n=!S.see.has(x[4]);S.see.add(x[4]);return row(ic(x[0]),x[1],x[2],n?el('i',null,'kxdot'):null,x[3])});for(const k of Object.keys(S.ch)){const w=btn('kxsw',()=>{S.ch[k]=S.ch[k]?0:1;w.setAttribute('aria-checked',String(!!S.ch[k]))},el('span',k),el('i'));w.setAttribute('role','switch');w.setAttribute('aria-checked',String(!!S.ch[k]));B.append(w)}
 return [card(list(...u)),card(el('h3','Куда присылать'),B)]}
};
function guest(){const i=el('input'),T=[['Этапы и фото',1],['Выезды',1],['Документы',0],['Деньги',0]],g=el('div',null,'kxch');i.placeholder='Имя';i.setAttribute('aria-label','Имя');for(const t of T){const b=btn('',()=>{t[1]=!t[1];b.setAttribute('aria-pressed',String(!!t[1]))},el('span',t[0]));b.setAttribute('aria-pressed',String(!!t[1]));g.append(b)}
 pop('Дать доступ',i,el('b','Что показать?','kxq'),g,btn('go',()=>{const w=T.filter(t=>t[1]).map(t=>t[0].toLowerCase()).join(', ');S.guest.push([i.value.trim()||'Гость',w?'Видит: '+w:'Пока ничего не видит']);off();render();toast('Доступ открыт')},el('span','Открыть доступ')))}
function svc(){const d=el('div',null,'kxvs');for(let i=0;i<SV.n;i++)d.append(add(el('i',null,i<SV.done?'ok':''),i<SV.done?svg('ok',14,3):null));const x=SV.done*ONE();return add(el('div',null,'kxsv'),add(el('div',null,'kxpr'),el('b','Осталось '+(SV.n-SV.done)+' выезда из '+SV.n)),d,nums([['Оплачено',rub(SV.sum)],['Потрачено',rub(x)],['Осталось',rub(SV.sum-x),'g']]))}
function login(){const w=el('div',null,'klf'),i=el('input'),b=btn('go',()=>two(i.value),el('span','Получить код')),h=el('p','Введите номер, который вы оставляли менеджеру. Пришлём код в СМС.');i.type='tel';i.inputMode='tel';i.autocomplete='tel';i.placeholder='+7 900 000-00-00';i.setAttribute('aria-label','Номер телефона');b.disabled=true;
 i.oninput=()=>{let d=i.value.replace(/\D/g,'');if(d[0]==='8')d='7'+d.slice(1);if(d&&d[0]!=='7')d='7'+d;d=d.slice(0,11);const m=[d.slice(1,4),d.slice(4,7),d.slice(7,9),d.slice(9,11)];i.value=d?'+7'+(m[0]?' '+m[0]:'')+(m[1]?' '+m[1]:'')+(m[2]?'-'+m[2]:'')+(m[3]?'-'+m[3]:''):'';b.disabled=d.length<11};i.onkeydown=e=>{if(e.key==='Enter'&&!b.disabled)b.click()};
 const two=v=>{const k=el('input',null,'kcd');k.type='text';k.inputMode='numeric';k.autocomplete='one-time-code';k.maxLength=4;k.placeholder='0000';k.setAttribute('aria-label','Код из СМС');h.textContent='Введите код, который пришёл на '+v;k.oninput=()=>{k.value=k.value.replace(/\D/g,'').slice(0,4);if(k.value.length===4)setTimeout(()=>{S.in=true;off();go('home');toast('Вы вошли в кабинет')},300)};w.replaceChildren(k);k.focus()};
 pop('Вход в кабинет',h,add(w,i,b));i.focus({preventScroll:true})}
const NM={pool:'Мой бассейн',build:'Стройка',visits:'Выезды',money:'Деньги',docs:'Документы',service:'Сервис',shop:'Магазин',photos:'Фото',team:'Команда',friends:'Скидка за друзей',access:'Гостевой доступ',news:'Уведомления'};
let R='home',ARG=null,HS=[];
function go(p,a){if(p==='home')HS=[];else if(p!==R)HS.push([R,ARG]);R=p;ARG=a||null;if(p==='build')S.st=0;render()}
function back(){const h=HS.pop()||['home',null];[R,ARG]=h;render()}
function render(keep){const y=body.scrollTop;const pg=PG[R](ARG);ARG=null;const w=el('div',null,'kxin kx-'+R);
 if(R==='home')add(w,add(el('div',null,'kxex'),add(el('div',null,'kxbig'),el('b','Это пример'),el('span','Так будет выглядеть ваш личный кабинет')),seg([['build','Идёт стройка'],['live','После запуска']],S.mode,k=>{S.mode=k;render(1)})));
 else add(w,add(el('div',null,'kxbk'),btn('zx2',back,svg('back',18,2.2)),el('h2',NM[R])));w.querySelector('.kxbk .zx2')?.setAttribute('aria-label','Назад');
 body.replaceChildren(add(w,...pg));body.scrollTop=keep?y:0;chrome()}
function chrome(){const h=o.querySelector('.khd'),n=news(),b=btn('kxbe',()=>go('news'),svg('bell',20,1.8));b.setAttribute('aria-label','Уведомления'+(n?', новых: '+n:''));if(n)b.append(el('i',String(n)));
 const x=btn('zx2',()=>A.close(),svg('x',18,2.2));x.setAttribute('aria-label','Закрыть кабинет');const nm=A.K.cl.trim().split(/\s+/)[0];
 const q=S.in?add(el('span',null,'kxus'),svg('user',17,2),el('span',nm)):btn('kbb',login,svg('user',17,2),el('span','Войти'));h.replaceChildren(A.logo(),add(el('span',null,'hr'),b,q,x));
 dock.replaceChildren();const c=cartN();
 if(R==='shop'&&c){dock.className='kxdk kxck';const z=btn('kxhm',()=>go('home'),svg('home',21,1.9));z.setAttribute('aria-label','Главная');return void add(dock,z,add(el('span',null,'kxm'),el('small',c+' '+A.pl(c,'товар','товара','товаров')),el('b',rub(cartV()))),btn('go',order,el('span','Оформить')))}
 dock.className='kxdk';for(const [k,i,t] of [['home','home','Главная'],['build','stone','Стройка'],['service','tool','Сервис'],['shop','drop','Магазин'],['docs','doc','Документы']]){const b=btn('',()=>go(k),svg(i,21,1.8),el('span',t));if(k===R)b.setAttribute('aria-current','page');if(k==='shop'&&c)b.append(el('i',String(c)));dock.append(b)}}
window.FRKAB=api=>{A=api;S=S||fresh();const I=A.I;I.home=I.home||'<path d="M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5.500h4V20"/>';I.wal='<rect x="3.500" y="6" width="17" height="13" rx="3"/><path d="M3.500 10.500h17M15 15h2.500"/>';I.cal='<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>';I.cam='<path d="M4 8.500A2 2 0 0 1 6 6.500h2l1.500-2h5l1.500 2h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.500" r="3.400"/>';I.gift='<path d="M4.500 11h15v8.500h-15zM3.500 7.500h17V11h-17zM12 7.500v12M12 7.500C9 7.500 7.500 6.500 7.500 5S10.500 3 12 7.500C13.500 3 16.500 3.500 16.500 5S15 7.500 12 7.500z"/>';I.key='<circle cx="8.500" cy="15" r="4"/><path d="M11.500 12L19.500 4M16 7.500l2.500 2.500"/>';I.bell='<path d="M6.500 16.500V11a5.500 5.500 0 0 1 11 0v5.500l1.500 1.500H5zM10 20.500h4"/>';
 R='home';ARG=null;HS=[];o=el('div',null,'kab kx '+(A.wide()?'kw':'km'));body=el('div',null,'kxbd');dock=el('nav',null,'kxdk');dock.setAttribute('aria-label','Разделы кабинета');add(o,el('div',null,'khd'),body,dock);o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Личный кабинет');render();return o};
})();
