/* FRANMER: КП в новом дизайне (шаблон «Корсика» v3). Данные только из 1С через наш сервер (/oq). */
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)],money=n=>Math.round(n).toLocaleString('ru-RU')+' ₽',
esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),num=n=>Number(n).toLocaleString('ru-RU',{maximumFractionDigits:2});
const titles=['Чаша','Оборудование рециркуляции','Оборудование подогрева воды','Обеззараживание','Освещение','Уборка чаши','Комплектующие','Бордюрный камень','Монтаж оборудования','Дополнительные услуги'];
const SEC={'Чаша':0,'Рециркуляция':1,'ПодогревВоды':2,'Обеззараживание':3,'Электрооборудование':4,'УборкаЧаши':5,'Комплектующие':6,'Аксессуары':6,'Отделка':7,'МонтажОборудования':8,'ДополнительныеУслуги':9};
const names=['Чаша','Оборудование','Бордюрный камень','Монтаж оборудования','Дополнительные услуги'],colors=['#e1f1fc','#def4ee','#f7eee1','#eae9fa','#e8f1f3'];
const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const Q=new URLSearchParams(location.search);
let PU=null;try{PU=JSON.parse(localStorage.getItem('franmer-partner')||'null')}catch(e){}
const DB=Q.get('db')==='t'||(()=>{try{return localStorage.getItem('fr_db')==='t'}catch(e){return false}})();
/* 20.12 Артём «в истории КП сами КП не грузятся»: страница висела на «Загружаю…», если сервер не отвечал. Теперь ждём 30 с, повторяем один раз, потом пишем ошибку */
function oq1(p){const c=new AbortController();let t;return Promise.race([window.__FRF('/oq?p='+encodeURIComponent(p)+(DB?'&db=t':''),{headers:{'X-Code':PU.c},cache:'no-store',signal:c.signal}).then(r=>r.json()).then(j=>{if(!j||!j.ok)throw new Error(j&&j.message||'Нет ответа 1С');return j.rows}),new Promise((_,rj)=>{t=setTimeout(()=>{c.abort();rj(new Error('сервер не ответил за 30 секунд'))},30000)})]).finally(()=>clearTimeout(t))}
function oq(p){return oq1(p).catch(e=>/30 секунд|Failed to fetch|NetworkError|Load failed/i.test(String(e&&e.message||e))?oq1(p):Promise.reject(e))}
function fail(t){$('kpmsg').textContent=t}
let rows=[[],[],[],[],[],[],[],[],[],[]],fees=[],totals=[];
function lines(i){return '<div class="lines">'+rows[i].map(([t,q,p,d,s])=>'<div class="pos"><div>'+esc(t)+'<small>'+num(q)+' × '+(p?money(p):'цена не указана')+(d>0?'　Скидка '+num(d)+'%':'') /* 20.12 Артём: «Наценку убирай» — клиенту наценку не показываем */+'</small></div><b>'+money(s)+'</b></div>').join('')+'</div>'}
function disclosure(t,c,body,id,k=''){return '<details '+k+' id="'+id+'"><summary><span>'+t+'</span><b>'+money(c)+'</b></summary>'+body+'</details>'}
function sync(){$('expand').textContent=document.querySelector('#blocks details:not([open])')?'Раскрыть всё':'Свернуть всё'}
function expandAll(){let open=!!document.querySelector('#blocks details:not([open])');all('#blocks details').forEach(d=>d.open=open);sync()}
function printOffer(){let ds=all('#blocks details:not([open])');ds.forEach(d=>d.open=true);window.onafterprint=()=>ds.forEach(d=>d.open=false);print()}
function quote(){
 fees=rows.map(r=>r.reduce((a,x)=>a+x[4],0));totals=[fees[0],fees.slice(1,7).reduce((a,b)=>a+b,0),...fees.slice(7)];
 let shown=names.map((t,i)=>i).filter(i=>i===1?rows.slice(1,7).some(r=>r.length):rows[i===0?0:i+5].length);
 $('blocks').innerHTML=shown.map((i,n)=>(i>=2&&shown.indexOf(i)===shown.findIndex(x=>x>=2)?'<small class="additional">Дополнительные работы и комплектация</small>':'')+disclosure(names[i],totals[i],i===1?'<div class="lines">'+titles.slice(1,7).map((s,k)=>rows[k+1].length?disclosure(s,fees[k+1],lines(k+1),'eq'+k):'').join('')+'</div>':lines(i===0?0:i+5),'group'+i,'class="group" style="--bg:'+colors[i]+'"')).join('');
 all('#blocks details').forEach(e=>e.ontoggle=sync);sync()}
async function main(){
 if(!PU||!PU.c)return fail('Откройте КП из виджета: нужен вход в кабинет FRANMER.');
 let n=(Q.get('n')||'').replace(/\D/g,'');if(!n)return fail('Не указан номер спецификации.');
 const N=n.padStart(11,'0');
 const H=(await oq("Document_ЛФБ_СпецификацияНаБассейн?$filter=Number eq '"+N+"' and DeletionMark eq false&$select=Ref_Key,Number,Date,Контрагент_Key,Ответственный_Key,СуммаДокумента&$top=1"))[0];
 if(!H)return fail('Спецификация № '+n+' не найдена в 1С'+(DB?' (тестовая база)':'')+'.');
 const L=(await oq("Document_ЛФБ_СпецификацияНаБассейн_Запасы?$filter=Ref_Key eq guid'"+H.Ref_Key+"'&$select=LineNumber,Раздел,Номенклатура,Содержание,Количество,Цена,ПроцентСкидкиНаценки,Сумма,Отменено&$top=500")).filter(x=>!x.Отменено).sort((a,b)=>a.LineNumber-b.LineNumber);
 const ids=[...new Set(L.map(x=>x.Номенклатура).filter(k=>k&&!/^0{8}-/.test(k)))],NM={};
 for(let i=0;i<ids.length;i+=30){(await oq('Catalog_Номенклатура?$filter='+ids.slice(i,i+30).map(k=>"Ref_Key eq guid'"+k+"'").join(' or ')+'&$select=Ref_Key,Description&$top=30')).forEach(r=>NM[r.Ref_Key]=r.Description)}
 let cl='',mg='';
 try{cl=(await oq("Catalog_Контрагенты(guid'"+H.Контрагент_Key+"')?$select=Description"))[0].Description||''}catch(e){}
 try{mg=(await oq("Catalog_Сотрудники(guid'"+H.Ответственный_Key+"')?$select=Description"))[0].Description||''}catch(e){}
 let full=0,sum=0;
 L.forEach(x=>{const s=SEC[x.Раздел]??6,t=NM[x.Номенклатура]||x.Содержание||'Позиция';rows[s].push([t,x.Количество,x.Цена,x.ПроцентСкидкиНаценки,x.Сумма]);full+=x.Цена*x.Количество;sum+=x.Сумма});
 const grand=H.СуммаДокумента||sum,bowl=(rows[0][0]||[''])[0],mm=bowl.match(/Чаша\s+([^«,(]+?)\s*(«([^»]+)»|,|\(|$)/i),model=mm?mm[1].trim():'Ваш бассейн',color=(bowl.match(/«([^»]+)»/)||[])[1]||'';
 const d=new Date(H.Date),dt=d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear(),nn=String(+H.Number);
 const p=cl.trim().split(/\s+/),org=/^(ООО|ИП|АО|ЗАО|ПАО)$/i.test(p[0]||''),pat=/(вич|вна|ична|оглы|кызы)$/i,first=org||p.length<2?'':pat.test(p[p.length-1])&&p.length===2?p[0]:p[1]; /* 20.12: «Алексей Владимирович» → «Алексей», не отчество */
 document.title=model+' · Персональный проект FRANMER';
 $('num1').textContent=$('num2').textContent=nn;$('model').textContent=model;$('sub').textContent='Композитный бассейн'+(color?' · '+color:'');
 $('cost').textContent=$('grand').textContent=money(grand);$('full').textContent=full>grand?money(full):'';$('date').textContent=dt;
 $('hi').innerHTML=first?'Здравствуйте, <br>'+esc(first)+'!':'Здравствуйте!';
 $('intro').textContent='Мы подобрали для вас «'+model+'»'+(color?' в цвете «'+color+'»':'')+'. Расскажем, что входит в стоимость, покажем готовые бассейны и приедем на участок для замера.';
 $('faces').innerHTML=mg?'<div>'+esc(mg)+'<small>Ваш менеджер</small></div>':'';
 $('benefit').textContent=full>grand?'Экономия по КП '+money(full-grand):'';
 $('terms').textContent=full>grand?'Полная стоимость по КП — '+money(full)+'.':'';
 quote();$('kpmsg').hidden=true;$('kp').hidden=false;
 if(Q.get('print')==='1')setTimeout(printOffer,400)}
main().catch(e=>fail('Не удалось получить данные из 1С: '+(e&&e.message||e)+'. Обновите страницу.'));
