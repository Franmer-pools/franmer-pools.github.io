/* FRANMER 20.12: раздел «Проекты бассейнов» (Артём 20.12 «Да, собирай», макет Maket_razdel_Proekty.png).
   Чаша (каталог franmer.ru) + КП из 1С → фото плана от руки → анкета (читает Claude по ключу «Мозга», Google kind:'pp') →
   «Собрать проект» (сервер /pp/build: PDF и DXF по шаблону + проверка листов). Пока только у владельца (PU.o, не «Для Клода», не просмотр).
   Анкета ничего не угадывает: пустое поле = «нет на фото — впиши», без них кнопка «Собрать проект» не горит. */
(function(){
if(window.__frPp)return;window.__frPp=1;
const M=window.__PM;if(!M||!M.GAS||!window.__FRF)return;
const $=id=>document.getElementById(id);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const me=()=>{const u=M.PU;return u&&u.o&&(!u.cl||window.frIso)&&!u.vw&&u.c?u:null}; /* 21.12: «Для Клода» смотрит страницы инженеров (отправка на сервер там закрыта) */
const BOWLS_URL='pp-bowls.json?v=1';
/* 21.12 Артём: /engineer56 — «вижу все по Сморчков Сергей», /engineer42 — Андреев Илья: «видел только тот список, который был адресован ему».
   На странице инженера новый проект привязывается к нему (поле eng в анкете), история показывает только его проекты. */
const ENG=window.frIsoEng||null;
const SK=()=>'fr_pp_v1:'+((me()||{}).h||'')+(ENG?':'+ENG.id:'');
let S={step:1,bowl:null,kp:null,imgs:[],form:null,edit:{},job:null,res:null},BW=null,busy='',err='';
const save=()=>{try{const o=Object.assign({},S,{imgs:S.imgs.map(i=>({mt:i.mt,v:i.v,b64:i.b64.length<1.2e6?i.b64:''})).filter(i=>i.b64)});localStorage.setItem(SK(),JSON.stringify(o))}catch(e){try{localStorage.setItem(SK(),JSON.stringify(Object.assign({},S,{imgs:[]})))}catch(e2){}}};
const load=()=>{try{const o=JSON.parse(localStorage.getItem(SK())||'null');if(o)S=Object.assign(S,o);if(S.step===1&&!S.cli){S.kp=null;S.bowl=null;S.cs=null}}catch(e){}};

/* ---------- данные ---------- */
const gas=b=>fetch(M.GAS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({kind:'pp',k:(me()||{}).c||''},b))})
  .then(r=>r.json()).catch(()=>({ok:false,message:'Нет связи. Проверь интернет.'}));
const srv=(p,o)=>window.__FRF(p,Object.assign({cache:'no-store'},o||{},{headers:Object.assign({'X-Code':(me()||{}).c||''},(o||{}).headers||{})}))
  .then(r=>r.json().catch(()=>({ok:false,message:'Сервер ответил ошибкой '+r.status}))).catch(()=>({ok:false,message:'Нет связи с сервером.'}));
const oq=p=>srv('/oq?'+new URLSearchParams({p}));
const bowls=()=>BW?Promise.resolve(BW):fetch(BOWLS_URL).then(r=>r.json()).then(j=>(BW=j.bowls||[])).catch(()=>(BW=[]));
/* 29.12: фото чаш из одной таблицы с «Создать КП» (mgr-foto.json): по товару 1С, иначе по модели. Прежние картинки franmer.ru/img/sxema больше не открываются */
let FT=null,FTL=0;
const KUP={'алта':'b1161786-1097-11df-9806-005056ae635f','берген':'b1161788-1097-11df-9806-005056ae635f','брюне':'af0f00fa-b821-11e0-95f7-005056ae635f','ванг':'e1eb9a02-4097-11ee-854a-4ea14262873a','восс':'b116178a-1097-11df-9806-005056ae635f','йовик':'c3949654-cda3-11df-a2ef-005056ae635f','кили':'413abb0c-4db3-11dc-a5e1-00151718189d','молей':'b116178e-1097-11df-9806-005056ae635f','мольде':'b1161790-1097-11df-9806-005056ae635f','рисер':'c394964e-cda3-11df-a2ef-005056ae635f','тенсберг':'c394963c-cda3-11df-a2ef-005056ae635f','ульвик':'b1161792-1097-11df-9806-005056ae635f','утта':'c3949642-cda3-11df-a2ef-005056ae635f','ферде':'c3949648-cda3-11df-a2ef-005056ae635f','фурако':'8731868c-3dd8-11ef-b2bc-005056015ec6','фурако с кожухом':'0d10b430-b5af-11f1-92dc-005056024eef'};
const fnorm=t=>String(t||'').toLowerCase().replace(/ё/g,'е').replace(/o/g,'о').replace(/\s*\+/g,'+').replace(/[-\s]+/g,' ').trim();
const foto=()=>{if(FT||FTL)return;FTL=1;fetch('/users/mgr-foto.json?v=f4').then(r=>r.ok?r.json():0).then(j=>{if(j&&j.k){const m={};Object.keys(j.m||{}).forEach(k=>m[fnorm(k)]=j.m[k]);FT={k:j.k,m};draw()}}).catch(()=>{}).finally(()=>{FTL=0})};
const bpic=(b,ref)=>{if(!FT){foto();return ''}if(ref&&FT.k[ref])return FT.k[ref];if(!b||!b.n)return '';const n=fnorm(b.n);
  return b.kind==='купель'?FT.k[KUP[n]]||'':FT.m[n]||(n==='спа переливного типа'?FT.m['спа переливного типа, с переливным трапом']:'')||''};
const bimg=(id,c,a)=>'<img'+(c?' class="'+c+'"':'')+(a||'')+' src="/img/'+id+'.jpg" alt="" onerror="this.remove()">';
const FCAP='<div class="s2" style="margin:4px 0">Цвет на фото показан для примера</div>';
const KPT={cf:/противоток|jet swim|taifun|x-stream|poolstream/i,sk:/^(v 20 )?скиммер/i,jet:/^форсунка (возвратная|подачи)|^дюза: корпус|^дюза \[/i,lt:/^(прожектор|фонарь|светильник)/i,p63:/^труба.*\b63/i,p50:/^труба.*\b50/i};
async function kpLoad(no){
  no=String(no||'').replace(/\D/g,'');if(!no)return {ok:false,message:'Впиши номер КП.'};
  const N=no.padStart(11,'0');
  const r=await oq("Document_ЛФБ_СпецификацияНаБассейн?$filter=Number eq '"+N+"'&$select=Number,Date,Контрагент_Key,МодельЧаши_Key,Запасы/Номенклатура,Запасы/Количество,Запасы/Отменено,Запасы/Раздел&$top=1");
  if(!r||r.ok===false)return {ok:false,message:(r&&r.message)||'1С не ответила.'};
  const d=(r.rows||[])[0];if(!d)return {ok:false,message:'КП № '+no+' в 1С не нашёл.'};
  const lines=(d['Запасы']||[]).filter(x=>!x['Отменено']);
  const keys=[...new Set(lines.map(x=>x['Номенклатура']).concat([d['МодельЧаши_Key']]).filter(k=>k&&!/^0{8}-/.test(k)))];
  const names={};
  for(let i=0;i<keys.length;i+=25){
    const q=await oq('Catalog_Номенклатура?$filter='+keys.slice(i,i+25).map(k=>"Ref_Key eq guid'"+k+"'").join(' or ')+'&$select=Ref_Key,Description,Артикул,ЕдиницаИзмерения_Key,ТипНоменклатуры&$top=25');
    if(!q||q.ok===false)return {ok:false,message:(q&&q.message)||'1С не ответила.'};
    (q.rows||[]).forEach(x=>names[x.Ref_Key]=x)}
  const uk=[...new Set(Object.values(names).map(x=>x['ЕдиницаИзмерения_Key']).filter(k=>k&&!/^0{8}-/.test(k)))],un={};
  if(uk.length){const q=await oq('Catalog_КлассификаторЕдиницИзмерения?$filter='+uk.map(k=>"Ref_Key eq guid'"+k+"'").join(' or ')+'&$select=Ref_Key,Description&$top=25');
    if(q&&q.ok!==false)(q.rows||[]).forEach(x=>un[x.Ref_Key]=x.Description)}
  const cnt={sk:0,jet:0,lt:0,cf:0,p63:0,p50:0};
  const items=lines.map(x=>{const c=names[x['Номенклатура']]||{};return {n:c.Description||'?',a:c['Артикул']||'',u:un[c['ЕдиницаИзмерения_Key']]||'',t:c['ТипНоменклатуры']||'',q:x['Количество'],r:x['Раздел']}});
  items.forEach(it=>{for(const k in KPT)if(KPT[k].test(it.n))cnt[k]+=+it.q||0});
  return {ok:true,kp:{no:no,date:String(d.Date||'').slice(0,10),cl:d['Контрагент_Key']||'',bowl:(names[d['МодельЧаши_Key']]||{}).Description||'',items,cnt}}}
/* 21.12 15:38 Артём: «сначала клиент, потом какая спецификация… одно окошко клиент, второе окошко — все спецификации, сохранённые в 1С.
   У нас их бывает несколько экземпляров… Третье — картинка бассейна из спецификации, которую я выберу… Четвёртое — чертёж…
   пятое — разные привязки: вид сверху, вид сбоку и так далее».
   В 1С один человек часто записан несколькими контрагентами (новый на каждое КП), поэтому клиент = все контрагенты с тем же
   телефоном (или тем же именем, если телефона нет), а его спецификации = спецификации всех этих контрагентов. */
const oqs=t=>String(t).replace(/'/g,"''");
const ph10=t=>[...new Set(String(t||'').split(/[,;]/).map(x=>x.replace(/\D/g,'').slice(-10)).filter(x=>x.length===10))];
const dmy=d=>d?d.split('-').reverse().join('.'):'';
async function cliFind(q){
  q=String(q||'').trim();if(!q)return {ok:false,message:'Впиши имя, телефон или номер КП.'};
  const d=q.replace(/\D/g,'');let flt;
  if(/^[\d\s№#-]+$/.test(q)&&d.length&&d.length<9){   /* номер КП → его клиент */
    const r=await kpLoad(d);if(!r.ok)return r;if(!r.kp.cl||/^0{8}-/.test(r.kp.cl))return {ok:false,message:'В КП № '+d+' не указан клиент.'};
    const c=await oq("Catalog_Контрагенты?$filter=Ref_Key eq guid'"+r.kp.cl+"'&$select=Ref_Key,Description,НомерТелефонаДляПоиска&$top=1");
    if(!c||c.ok===false)return {ok:false,message:(c&&c.message)||'1С не ответила.'};
    const x=(c.rows||[])[0];if(!x)return {ok:false,message:'Клиента из КП № '+d+' в 1С не нашёл.'};
    const p=ph10(x['НомерТелефонаДляПоиска']);
    flt=p.length?"substringof('"+p[0]+"',НомерТелефонаДляПоиска)":"Description eq '"+oqs(x.Description)+"'"}
  else if(d.length>=10&&!/[a-zа-яё]/i.test(q))flt="substringof('"+d.slice(-10)+"',НомерТелефонаДляПоиска)";
  else{const w=q.split(/\s+/).filter(x=>x.length>1).slice(0,3);if(!w.length)return {ok:false,message:'Впиши хотя бы две буквы имени.'};
    flt=w.map(x=>"substringof('"+oqs(x)+"',Description)").join(' and ')}
  const c=await oq('Catalog_Контрагенты?$filter='+flt+' and DeletionMark eq false&$select=Ref_Key,Description,НомерТелефонаДляПоиска&$top=40');
  if(!c||c.ok===false)return {ok:false,message:(c&&c.message)||'1С не ответила.'};
  const cs=c.rows||[];if(!cs.length)return {ok:false,message:'Клиента «'+q+'» в 1С не нашёл.'};
  const sp=[];
  for(let i=0;i<cs.length;i+=15){const r=await oq('Document_ЛФБ_СпецификацияНаБассейн?$filter=('+cs.slice(i,i+15).map(x=>"Контрагент_Key eq guid'"+x.Ref_Key+"'").join(' or ')+
      ') and DeletionMark eq false&$select=Number,Date,Контрагент_Key,МодельЧаши_Key&$top=200');
    if(!r||r.ok===false)return {ok:false,message:(r&&r.message)||'1С не ответила.'};sp.push(...(r.rows||[]))}
  const G={},by={};
  cs.forEach(x=>{const p=ph10(x['НомерТелефонаДляПоиска']),k=p.length?'p'+p[0]:'n'+String(x.Description||'').toLowerCase().replace(/\s+/g,' ').trim();
    const g=G[k]||(G[k]={n:'',ph:p[0]||'',keys:[],specs:[]});g.keys.push(x.Ref_Key);by[x.Ref_Key]={g,n:x.Description||''}});
  sp.forEach(s=>{const o=by[s['Контрагент_Key']];if(!o)return;const no=String(+String(s.Number||'').replace(/\D/g,'')||'');if(!no)return;
    o.g.specs.push({no,date:String(s.Date||'').slice(0,10),bk:s['МодельЧаши_Key']||'',n:o.n})});
  const L=Object.values(G).filter(g=>g.specs.length).map(g=>{g.specs.sort((a,b)=>b.date.localeCompare(a.date));g.n=g.specs[0].n;return g})
    .sort((a,b)=>b.specs[0].date.localeCompare(a.specs[0].date)).slice(0,12);
  if(!L.length)return {ok:false,message:'У клиента «'+q+'» в 1С нет спецификаций.'};
  return {ok:true,list:L}}
async function specNames(specs){   /* название чаши для каждой спецификации клиента */
  const keys=[...new Set(specs.map(x=>x.bk).filter(k=>k&&!/^0{8}-/.test(k)))],nm={};
  for(let i=0;i<keys.length;i+=25){const q=await oq('Catalog_Номенклатура?$filter='+keys.slice(i,i+25).map(k=>"Ref_Key eq guid'"+k+"'").join(' or ')+'&$select=Ref_Key,Description&$top=25');
    if(!q||q.ok===false)return {err:(q&&q.message)||'1С не ответила.'};(q.rows||[]).forEach(x=>nm[x.Ref_Key]=x.Description)}
  return specs.map(x=>({no:x.no,date:x.date,bk:x.bk,bowl:nm[x.bk]||''}))}
/* 21.12: в 1С «Порто+», в каталоге «Порто +» — сравниваем без пробела перед «+», иначе «Порто+» становится «Порто» */
const bnorm=t=>String(t).toLowerCase().replace(/ё/g,'е').replace(/\s*\+/g,'+');
function bowlByName(n){if(!BW||!n)return null;const s=bnorm(n.replace(/^Чаша\s+/i,''));
  return BW.slice().sort((a,b)=>bnorm(b.n).length-bnorm(a.n).length).find(b=>s.startsWith(bnorm(b.n)))||null}
function shrink(file){return new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=()=>no('Фото не открылось.');fr.onload=()=>{const im=new Image();
  im.onerror=()=>no('Фото не открылось (нужен JPG, PNG или HEIC с телефона).');im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');
  c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  ok({mt:'image/jpeg',b64:c.toDataURL('image/jpeg',.85).split(',')[1]})};im.src=fr.result};fr.readAsDataURL(file)})}

/* ---------- анкета ---------- */
const NEED=['place','deep_end','tech_side','tech_dist','tech_shift','anchors'];
const SIDES=['глубокий торец','мелкий торец','длинная сторона слева','длинная сторона справа'];   // без них проект не собрать
const LAB={place:'Где стоит чаша',deep_end:'Глубокий торец',tech_room:'Техпомещение',tech_side:'Техпомещение со стороны',tech_shift:'Смещение вдоль стороны, м (0 — напротив середины)',tech_shift_dir:'Куда смещение',tech_level:'Техпомещение по высоте',tech_dist:'От чаши до техпомещения, м',
  tech_size:'Место под оборудование',power:'Электропитание',drain:'Куда сброс воды',ground:'Грунт и вода',coping:'Бордюрный камень',season:'Круглый год или сезон',notes:'Другие надписи на листе'};
const val=k=>{const e=S.edit[k];if(e!==undefined)return e;const f=S.form||{};if(k==='tech_shift'&&f[k]!=null)return String(f[k]).replace('.',',');if(k==='tech_dist')return f.tech_dist&&f.tech_dist.m!=null?String(f.tech_dist.m).replace('.',','):'';return f[k]==null?'':String(f[k])};
const sideSel=(attr,v)=>'<select '+attr+'><option value="">— сторона чаши —</option>'+SIDES.map(x=>'<option'+(x===v?' selected':'')+'>'+x+'</option>').join('')+'</select>';
const srcOf=k=>S.edit[k]!==undefined?['вписано','g']:(val(k)?['с фото','b']:['нет на фото','r']);
const anchors=()=>S.edit.anchors||((S.form||{}).anchors||[]);
function missing(){const m=[];NEED.forEach(k=>{if(k==='anchors'){const A=anchors().filter(a=>a.mm);if(!A.length)m.push('привязка чаши');else if(A.some(a=>!a.side))m.push('сторона чаши у привязки')}else if(!val(k).trim())m.push(LAB[k].toLowerCase())});
  const d=parseFloat(val('tech_dist').replace(',','.'));if(val('tech_dist')&&!(d>0&&d<200))m.push('расстояние до техпомещения — число в метрах');
  const sh=parseFloat(val('tech_shift').replace(',','.'));if(val('tech_shift')&&!(sh>=0&&sh<200))m.push('смещение — число в метрах');else if(sh>0&&!val('tech_shift_dir'))m.push('куда смещение');return m}

/* ---------- экран ---------- */
const CSS='#pv-pp{padding-bottom:110px}#pv-pp .pph{margin:6px 0 2px;font-weight:800;font-size:22px;color:#0f1e2e}#pv-pp .pps{color:#5b6b7c;font-size:13px;margin-bottom:10px}'+
'#pv-pp .st{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}#pv-pp .st b{font-size:12px;font-weight:700;padding:5px 10px;border-radius:12px;background:#fff;color:#8a96a3;box-shadow:0 1px 4px rgba(15,31,46,.06)}#pv-pp .st b.on{background:#0f1e2e;color:#fff}'+
'#pv-pp .cs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}#pv-pp .cst{display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;border:0;border-radius:12px;background:#f3f6f9;padding:8px;font:inherit;color:#0f1e2e;cursor:pointer}'+
'#pv-pp .cst img{width:100%;height:70px;object-fit:contain;border-radius:8px;background:#fff}#pv-pp .cst .cse{display:flex;width:100%;height:70px;align-items:center;justify-content:center;font-size:11px;color:#8a96a3;background:#fff;border-radius:8px}'+
'#pv-pp .cst b{font-size:14px;font-weight:700}#pv-pp .cst small{font-size:11px;color:#5b6b7c}'+
'#pv-pp .vw{position:fixed;inset:0;z-index:80;background:rgba(15,30,46,.45);display:flex;align-items:flex-end;justify-content:center}'+
'#pv-pp .vwb{width:100%;max-width:640px;max-height:92vh;overflow:auto;background:#fff;border-radius:18px 18px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom));box-shadow:0 -4px 20px rgba(15,31,46,.12)}'+
'#pv-pp .vwi{display:block;width:100%;height:auto;margin:10px 0;border-radius:12px;background:#f5f8fb}#pv-pp .vwf{display:block;width:100%;height:62vh;border:0;border-radius:12px;margin:10px 0;background:#f5f8fb}'+
'#pv-pp a.bt{text-align:center;text-decoration:none;box-sizing:border-box}'+
'#pv-pp label.bt{box-sizing:border-box;text-align:center}#pv-pp .sl{padding:10px 0;border-top:1px solid #f0f3f6}#pv-pp .sl:first-of-type{border-top:0;padding-top:4px}#pv-pp .sl b{font-size:14px;font-weight:700;color:#0f1e2e}#pv-pp .sl .ph{margin:8px 0 0!important}'+
'#pv-pp .mdl.cad{background:#fff;min-height:120px}#pv-pp .mdl{display:block;width:100%;height:auto;margin:8px 0;border-radius:12px;background:#f5f8fb}'+
'#pv-pp .mdl.ft{max-height:240px;object-fit:contain;background:#fff}'+
'#pv-pp .c{background:#fff;border-radius:16px;padding:12px 14px;margin:0 0 10px;box-shadow:0 0 2px rgba(15,31,46,.03),0 2px 10px rgba(15,31,46,.06)}'+
'#pv-pp .l{font-size:12px;color:#5b6b7c;font-weight:500}#pv-pp .v{font-size:16px;font-weight:700;color:#0f1e2e}#pv-pp .s2{font-size:12px;color:#5b6b7c;font-weight:500}'+
'#pv-pp .row{display:flex;align-items:center;justify-content:space-between;gap:10px}#pv-pp .ln{padding:8px 0;border-top:1px solid #f0f3f6}#pv-pp .ln:first-of-type{border-top:0}'+
'#pv-pp .tg{font-size:11px;font-weight:600;padding:3px 7px;border-radius:10px;white-space:nowrap}#pv-pp .tg.b{background:#e7f0fb;color:#2f6fbf}#pv-pp .tg.s{background:#e6f4ea;color:#2e8b4e}#pv-pp .tg.k{background:#fdefe3;color:#c46824}#pv-pp .tg.r{background:#fdecec;color:#c93a3a}#pv-pp .tg.g{background:#eef1f4;color:#5b6b7c}'+
'#pv-pp input,#pv-pp select,#pv-pp textarea{width:100%;box-sizing:border-box;border:0;background:#eef2f6;border-radius:10px;padding:10px 12px;font:inherit;font-size:15px;color:#0f1e2e;margin-top:4px}'+
'#pv-pp .miss input{background:#fdecec}#pv-pp .a{color:#f5893f;font-weight:700;font-size:13px;background:none;border:0;padding:0;cursor:pointer}'+
'#pv-pp .bt{display:block;width:100%;border:0;border-radius:12px;padding:14px;font:inherit;font-weight:700;font-size:16px;background:#f5893f;color:#fff;cursor:pointer;margin:6px 0}'+
'#pv-pp .bt.s{background:#eef2f6;color:#0f1e2e}#pv-pp .bt:disabled{background:#d6dce3;color:#8c96a2;cursor:default}#pv-pp .hint{text-align:center;font-size:12px;color:#5b6b7c;margin:2px 0 10px}'+
/* 20.12 Артём: фото плана — во всю ширину поля, без пустоты; несколько — одно под другим */'#pv-pp .ph{display:flex!important;flex-direction:column!important;gap:10px!important;margin:8px 0 10px!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;padding:0!important;background:none!important;overflow:visible!important}'+
'#pv-pp .ph>div{position:relative!important;width:100%!important;height:auto!important;margin:0!important}#pv-pp .ph img{display:block!important;width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important;border-radius:12px!important;background:#f5f8fb}'+
'#pv-pp .ph button{position:absolute!important;top:8px!important;right:8px!important;border:0;border-radius:50%;width:34px!important;height:34px!important;padding:0!important;font-size:20px;line-height:34px;background:rgba(15,30,46,.62)!important;color:#fff!important;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.2)}'+
'#pv-pp .bw{display:flex;gap:10px;align-items:center}#pv-pp .bw img{width:92px;height:50px;object-fit:contain;border-radius:8px;background:#f5f8fb}'+
'#pv-pp .er{background:#fdecec;color:#c93a3a;border-radius:12px;padding:10px 12px;margin:0 0 10px;font-size:14px}#pv-pp .wn{background:#fff7e6;color:#8a5a00;border-radius:12px;padding:10px 12px;margin:0 0 10px;font-size:13px}'+
'#pv-pp .pb{height:10px;border-radius:5px;background:#e6ebf1;overflow:hidden;margin:8px 0 4px}#pv-pp .pb i{display:block;height:100%;background:#2e8b4e;border-radius:5px;transition:width .4s}'+
'#pv-pp .ck{background:#f7f9fb;border-radius:12px;padding:10px 12px;margin:8px 0}#pv-pp .ck b{font-weight:700}#pv-pp .sec{font-size:11px;font-weight:700;color:#5b6b7c;letter-spacing:.04em;margin:14px 4px 6px}'+
'#pmnav.n5{grid-template-columns:repeat(5,1fr)!important}#pmnav.n5 button>span:last-child{font-size:12px!important}';
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 12h10M9 9.5h6M9 14.5h6"/></svg>';
function steps(){return '<div class="st">'+['1 Клиент и КП','2 Фото','3 Анкета','4 Проект'].map((t,i)=>'<b class="'+(i<S.step?'on':'')+'">'+t+'</b>').join('')+'</div>'}
function bowlCard(){const b=S.bowl;
  return '<div class="c"><div class="row"><span class="l">Чаша</span><button class="a" data-a="bw">'+(b?'Сменить':'Выбрать')+'</button></div>'+
  (b?'<div class="bw" style="margin-top:6px">'+(bpic(b)?bimg(bpic(b)):'')+'<div><div class="v">'+esc(b.n)+'</div><div class="s2">'+(b.L?b.L+' × '+b.W+' мм':'')+(b.H1?' · '+b.H1+(b.H2&&b.H2!==b.H1?'–'+b.H2:'')+' мм':'')+'</div>'+
    (b.gen?'<span class="tg s">с сайта</span>':'<span class="tg r">чертежи этой чаши ещё не размечены</span>')+'</div></div>':'<div class="s2" style="margin-top:4px">Модели с franmer.ru</div>')+
  (S.pick?'<input id="ppbq" placeholder="Название чаши" autocomplete="off"><div id="ppbl"></div>':'')+'</div>'}
function cliCard(){const c=S.cli;
  if(c)return '<div class="c"><div class="row"><span class="l">1 · Клиент</span><button class="a" data-a="clx">Сменить</button></div>'+
    '<div class="v" style="margin-top:4px">'+esc(c.n||'Без имени')+'</div><div class="s2">'+(c.ph?'телефон …'+esc(c.ph.slice(-4))+' · ':'')+c.specs.length+' '+(c.specs.length===1?'спецификация':c.specs.length<5?'спецификации':'спецификаций')+' в 1С</div></div>';
  const R=S.cr;
  return '<div class="c"><span class="l">1 · Клиент</span><div class="row" style="margin-top:6px"><input id="ppcl" placeholder="Имя, телефон или № КП" autocomplete="off" value="'+esc(S.cq||'')+'">'+
    '<button class="a" data-a="clf" style="margin-left:8px">'+(busy==='cl'?'Ищу…':'Найти')+'</button></div>'+
    (R?R.map((g,i)=>'<div class="ln row" data-a="clp" data-i="'+i+'" style="cursor:pointer"><div><div class="v" style="font-size:15px">'+esc(g.n||'Без имени')+'</div>'+
      '<div class="s2">'+(g.ph?'…'+esc(g.ph.slice(-4))+' · ':'')+'КП № '+esc(g.specs.map(x=>x.no).slice(0,3).join(', '))+(g.specs.length>3?' и ещё '+(g.specs.length-3):'')+'</div></div><span class="tg g">'+g.specs.length+'</span></div>').join(''):'')+'</div>'}
let CSL=0,BWL=0;
function csCard(){const L=S.cs,c=S.cli,k=S.kp;
  if(!BW&&!BWL){BWL=1;bowls().then(()=>{BWL=0;draw()})}   /* после обновления страницы каталог чаш ещё не загружен — догружаем и перерисовываем плитки */
  if(!L&&!CSL){CSL=1;specNames(c.specs).then(x=>{CSL=0;if(S.cli===c){S.cs=x;save();draw()}})}
  const h='<div class="row"><span class="l">2 · Спецификации клиента</span><span class="s2">'+c.specs.length+'</span></div>';
  if(!L)return '<div class="c">'+h+'<div class="s2" style="margin-top:6px">загружаю из 1С…</div></div>';
  if(L.err)return '<div class="c">'+h+'<div class="er" style="margin-top:6px">'+esc(L.err)+'</div><button class="a" data-a="csr">Повторить</button></div>';
  return '<div class="c">'+h+'<div class="cs">'+
   L.map((x,i)=>{const b=bowlByName(x.bowl),on=k&&k.no===x.no,f=bpic(b,x.bk);
    return '<button class="cst'+(on?' on':'')+'" data-a="csp" data-i="'+i+'">'+(f?bimg(f):'<span class="cse">нет картинки</span>')+
     '<b>'+esc(b?b.n:(x.bowl||'Чаша не указана'))+'</b><small>КП № '+esc(x.no)+(x.date?' · '+esc(dmy(x.date)):'')+'</small></button>'}).join('')+'</div>'+
   (busy==='kp'?'<div class="s2" style="margin-top:8px">беру чашу из спецификации…</div>':k?'':'<div class="s2" style="margin-top:8px">Нажми спецификацию — ниже появится её чаша и чертёж.</div>')+'</div>'}
function modelCard(){const b=S.bowl;
  return '<div class="c"><div class="row"><span class="l">3 · Бассейн из спецификации</span><button class="a" data-a="mv">Открыть</button></div>'+(bpic(b)?bimg(bpic(b),'mdl ft',' data-a="mv"')+FCAP:'')+
  '<div class="v">'+esc(b.n)+'</div><div class="s2">'+(b.L?b.L+' × '+b.W+' мм':'')+(b.H1?' · '+b.H1+(b.H2&&b.H2!==b.H1?'–'+b.H2:'')+' мм':'')+'</div></div>'}
let CAD=null;
function cad(){if(CAD)return;CAD={};fetch('pp-cad/index.json?v=1').then(r=>r.json()).then(j=>{CAD=j||{};draw()}).catch(()=>{})}
function drawCard(){cad();const b=S.bowl,has=b&&CAD&&CAD[b.id];
  return '<div class="c"><div class="row"><span class="l">4 · Чертёж чаши</span>'+(has?'<button class="a" data-a="dv">Открыть</button>':'')+'</div>'+
  (has?'<img class="mdl cad" data-a="dv" src="/users/pp-cad/t/'+b.id+'.png?v=1" alt="Чертёж '+esc(b.n)+'" onerror="this.onerror=null;this.src=\'/users/pp-cad/'+b.id+'.png?v=1\'">':'<div class="s2" style="margin-top:6px">Чертежа этой модели пока нет.</div>')+
  '<div class="row" style="justify-content:flex-start;gap:6px;margin-top:4px"><span class="tg '+(has?'s':'g')+'">PDF: '+(has?'есть':'нет')+'</span><span class="tg g">DWG: нет</span></div></div>'}
/* 21.12 Артём: каждая ячейка открывается нажатием — сначала большое превью, потом при надобности целиком */
let VIEW=null,ORIG={};
function viewBox(){const v=VIEW;if(!v)return '';
  return '<div class="vw" data-a="vx"><div class="vwb" data-a="vstop"><div class="row"><b>'+esc(v.t)+'</b><button class="a" data-a="vx">Закрыть</button></div>'+v.h+
  (v.full?'<a class="bt" href="'+esc(v.full)+'" target="_blank" rel="noopener">'+esc(v.fl||'Открыть полностью')+'</a>':'')+(v.extra||'')+'</div></div>'}
const SLOT=[['top','Вид сверху'],['side','Вид сбоку'],['more','Ещё привязка']];
const slotOf=(x,i)=>x.v||(SLOT[i]||SLOT[2])[0];
function sortImgs(){const o={top:0,side:1,more:2};S.imgs.forEach((x,i)=>{x.v=slotOf(x,i)});S.imgs.sort((a,b)=>o[a.v]-o[b.v])}
function photoCard(){sortImgs();
  return '<div class="c"><div class="row"><span class="l">5 · Привязки</span><span class="s2">фото от руки</span></div>'+
  '<div class="s2" style="margin:4px 0 8px">Сфоткай лист целиком, чтобы были видны все цифры.</div>'+
  SLOT.map(([v,t])=>{const i=S.imgs.findIndex(x=>x.v===v),x=S.imgs[i];
    return '<div class="sl"><div class="row"><b>'+t+'</b>'+(x?'<button class="a" data-a="rm" data-i="'+i+'">Убрать</button>':'')+'</div>'+
     (x?'<div class="ph"><div><img data-a="phv" data-i="'+i+'" src="data:'+x.mt+';base64,'+x.b64+'" alt=""></div></div>':
       '<label class="bt s" style="margin:6px 0 0">Добавить фото<input type="file" accept="image/*" data-a="add" data-v="'+v+'" hidden></label>')+'</div>'}).join('')+'</div>'}
function s1(){const can=S.bowl&&S.bowl.gen&&S.imgs.length&&!busy;
  /* 20.12 Артём «куда дальше нажимать»: причина, почему кнопка не горит, — одной строкой над кнопкой */
  const ok=(BW||[]).filter(b=>b.gen).map(b=>b.n),okt=ok.length?ok.join(', '):'Орлеан';
  const why=busy?'':!S.cli?'Найди клиента: имя, телефон или номер КП':!S.kp||!S.bowl?'Выбери спецификацию клиента':!S.bowl.gen?'Проект пока собирается только для чаши '+okt+'. Чаша «'+S.bowl.n+'» ещё не размечена по схеме (ступени и дно), поэтому дальше не пройти.':!S.imgs.length?'Добавь фото привязок, и кнопка загорится':'';
  return viewBox()+steps()+cliCard()+(S.cli?csCard():'')+(S.bowl?modelCard()+drawCard():'')+photoCard()+
  (why?'<div class="wn" style="font-size:14px">'+esc(why)+'</div>':'')+
  '<button class="bt" data-a="read"'+(can?'':' disabled')+'>'+(busy==='read'?'Claude читает фото…':'Далее →')+'</button>'+
  (can||busy?'<div class="hint">Claude прочитает фото привязок и заполнит анкету</div>':'')}
function fld(k,ta){const s=srcOf(k),miss=NEED.includes(k)&&!val(k).trim();
  if(k==='tech_shift_dir'){const o=/торец/.test(val('tech_side'))?['влево','вправо']:['к глубокому торцу','к мелкому торцу'];
    return '<div class="ln"><div class="row"><span class="l">'+LAB[k]+' <span class="s2">(стоя у мелкого торца лицом к глубокому)</span></span><span class="tg '+s[1]+'">'+s[0]+'</span></div><select data-f="tech_shift_dir"><option value="">—</option>'+o.map(x=>'<option'+(x===val(k)?' selected':'')+'>'+x+'</option>').join('')+'</select></div>'}
  if(k==='tech_side')return '<div class="ln'+(miss?' miss':'')+'"><div class="row"><span class="l">'+LAB[k]+'</span><span class="tg '+s[1]+'">'+s[0]+'</span></div>'+sideSel('data-f="tech_side"',val(k))+'</div>';
  return '<div class="ln'+(miss?' miss':'')+'"><div class="row"><span class="l">'+LAB[k]+'</span><span class="tg '+s[1]+'">'+s[0]+'</span></div>'+
  (ta?'<textarea rows="2" data-f="'+k+'">'+esc(val(k))+'</textarea>':'<input data-f="'+k+'" value="'+esc(val(k))+'"'+(k==='tech_dist'?' inputmode="decimal"':'')+' placeholder="'+(miss?'Впиши':'—')+'">')+'</div>'}
function s2(){const b=S.bowl,k=S.kp,f=S.form||{},A=anchors(),m=missing();
  const r=(l,v,t,c)=>'<div class="ln row"><div><div class="l">'+l+'</div><div class="v">'+esc(v)+'</div></div><span class="tg '+c+'">'+t+'</span></div>';
  return steps()+'<div class="pph">Анкета проекта</div><div class="pps">Claude прочитал фото. Проверь и поправь</div>'+
  ((f.unreadable||[]).length||(f.conflicts||[]).length?'<div class="wn">'+(f.unreadable||[]).map(x=>'Не прочитал: '+esc(x)).concat((f.conflicts||[]).map(x=>'На листе не сходится: '+esc(x))).join('<br>')+'</div>':'')+
  '<div class="sec">ЧАША И ОБОРУДОВАНИЕ</div><div class="c">'+r('Модель',b.n,'с сайта','s')+r('Размер',b.L+' × '+b.W+' мм','с сайта','s')+
   (k?r('Скиммеры · форсунки · прожекторы',k.cnt.sk+' · '+k.cnt.jet+' · '+k.cnt.lt,'из КП','k')+r('Труба ø63 / ø50',k.cnt.p63+' м / '+k.cnt.p50+' м','из КП','k'):'<div class="ln"><span class="tg r">КП не выбрано — оборудование не из чего взять</span></div>')+'</div>'+
  '<div class="sec">С ПЛАНА ОТ РУКИ</div><div class="c">'+fld('place')+fld('deep_end')+
   '<div class="ln'+(A.filter(a=>a.mm).length?'':' miss')+'"><div class="row"><span class="l">Привязки чаши, мм</span><button class="a" data-a="anc">+ ещё</button></div>'+
   (A.length?A.map((a,i)=>'<div class="row" style="gap:6px"><input data-an="'+i+'" data-k="from" value="'+esc(a.from)+'" placeholder="от чего"><input data-an="'+i+'" data-k="to" value="'+esc(a.to)+'" placeholder="до чего"><input data-an="'+i+'" data-k="mm" inputmode="numeric" value="'+(a.mm||'')+'" placeholder="мм" style="max-width:90px"></div>'+sideSel('data-an="'+i+'" data-k="side"',a.side||'')+(a.as_written?'<div class="s2">на листе: '+esc(a.as_written)+'</div>':'')).join(''):'<div class="s2"><span class="tg r">нет на фото</span> Впиши хотя бы одну</div>')+'</div>'+
   fld('tech_room')+fld('tech_side')+fld('tech_dist')+fld('tech_shift')+fld('tech_shift_dir')+fld('tech_level')+fld('tech_size')+fld('power')+fld('drain')+fld('ground')+fld('coping')+fld('season')+fld('notes',1)+'</div>'+
  '<button class="bt" data-a="build"'+(m.length||busy?' disabled':'')+'>Собрать проект</button>'+
  '<div class="hint">'+(m.length?'Заполни: '+esc(m.join(', ')):'Кнопка собирает PDF и DXF по шаблону')+'</div><button class="bt s" data-a="back">Назад к фото</button>'}
function s3(){const j=S.job||{},R=S.res,p=R?100:Math.max(3,Math.min(97,j.pct||0));
  return steps()+'<div class="pph">'+(R&&R.ok?'Проект готов':'Собираю проект')+'</div><div class="pps">'+esc(S.bowl.n)+(S.kp?' · КП № '+esc(S.kp.no):'')+(R&&R.shifr?' · шифр '+esc(R.shifr):'')+'</div>'+
  '<div class="c"><div class="row"><b>Сборка листов</b><b>'+p+'%</b></div><div class="pb"><i style="width:'+p+'%"></i></div><div class="s2">'+esc(R?(R.sheets||0)+' листов':(j.msg||'Начинаю…'))+'</div></div>'+
  (R&&R.ok?'<div class="c"><div class="row" style="justify-content:flex-start;gap:12px"><span class="tg r" style="font-size:12px;padding:10px 8px">PDF</span><div><div class="v">'+esc(R.name||'Проект.pdf')+'</div><div class="s2">'+(R.sheets||0)+' листов</div></div></div>'+
    '<div class="row" style="gap:8px"><a class="bt" href="'+esc(R.pdf)+'" target="_blank" rel="noopener" style="text-align:center;text-decoration:none">Открыть PDF</a>'+(R.dxf?'<a class="bt s" href="'+esc(R.dxf)+'" target="_blank" rel="noopener" style="text-align:center;text-decoration:none;max-width:110px">DXF</a>':'')+'</div></div>'+
    '<div class="c"><div class="row"><b style="font-size:16px">Проверка листов</b><span class="tg '+((R.checks||[]).length?'r':'s')+'">'+((R.checks||[]).length?(R.checks.length+' замеч.'):'без замечаний')+'</span></div><div class="s2">Программа сверила листы между собой</div>'+
    (R.checks||[]).map((c,i)=>'<div class="ck"><b>'+(i+1)+'. '+esc(c.where||'')+'</b><div class="s2">'+esc(c.text||'')+'</div></div>').join('')+'</div>'+
    '<div class="hint">Исправь в анкете — проект соберётся заново</div><button class="bt s" data-a="back2">Назад к анкете</button><button class="bt s" data-a="new">Новый проект</button><div class="hint">Проект сохранён в «Истории проектов»</div>':
   R&&!R.ok?'<div class="er">'+esc(R.message||'Не собралось.')+'</div><button class="bt s" data-a="back2">Назад к анкете</button>':'')}
function draw(){const P=$('pv-pp');if(!P)return;
  P.innerHTML=(err?'<div class="er">'+esc(err)+'</div>':'')+(S.step===1&&S.hid?histView():S.step===1?'<div class="pph">Проекты бассейнов</div><div class="pps">Новый проект по шаблону FRANMER</div>'+s1()+'<div class="sec">ИСТОРИЯ ПРОЕКТОВ</div>'+histCard():S.step===2?s2():s3());
  if(S.pick)bwList('')}
function bwList(q){const L=$('ppbl');if(!L||!BW)return;q=q.trim().toLowerCase();
  L.innerHTML=BW.filter(b=>!q||b.n.toLowerCase().includes(q)).slice(0,30).map(b=>'<div class="ln row" data-a="bwp" data-id="'+b.id+'" style="cursor:pointer"><div><div class="v" style="font-size:15px">'+esc(b.n)+'</div><div class="s2">'+(b.L||'?')+' × '+(b.W||'?')+' мм'+(b.gen?'':' · чертежи не размечены')+'</div></div><span class="tg '+(b.gen?'s':'g')+'">'+(b.gen?'можно':'позже')+'</span></div>').join('')}


/* ---------- архив ---------- */
const TRU=/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/,B8U='https://vm2612045462.vds.ru:8443';
async function root(){   /* файлы проекта — тем же путём, каким только что прошли данные кабинета: свежий туннель или порт 8443 (метки fr-tu / fr-b8 ставит связь кабинета) */
  let tu=null,b8=0;try{const v=JSON.parse(sessionStorage.getItem('fr-tu')||'null');if(v&&TRU.test(v.u)&&Date.now()-v.t<6e5)tu=v}catch(e){}
  try{b8=+sessionStorage.getItem('fr-b8')||0;if(Date.now()-b8>=6e5)b8=0}catch(e){}
  if(tu&&tu.t>=b8)return tu.u;if(b8)return B8U;
  let b=null;try{b=await window.__FRbase()}catch(e){}return b&&TRU.test(b)?b:B8U}
async function abs(o){const r=await root();['pdf','dxf','photo'].forEach(k=>{if(o[k]&&/^\/pp\/a\/[0-9a-f]{24}\/(out\.pdf|out\.dxf|photo\.jpg)$/.test(o[k]))o[k]=r+o[k];else if(o[k]&&!/^https:/.test(o[k]))o[k]=''});return o}
let HL=null,HI=null;   // список архива и открытый проект (не храним на телефоне — всегда свежие с сервера)
let HLP=false;
async function histLoad(){if(HLP)return;HLP=true;try{const r=await srv('/pp/hist');if(r&&r.ok){let L=r.items||[];
  if(ENG){const keep=[];let i=0;const one=async()=>{while(i<L.length){const x=L[i++];const j=await srv('/pp/hist?'+new URLSearchParams({id:x.id}));
      if(j&&j.ok&&j.job&&j.job.eng&&j.job.eng.id===ENG.id)keep.push(x)}};
    await Promise.all([one(),one(),one(),one()]);L=L.filter(x=>keep.includes(x))}
  for(const x of L)await abs(x);HL=L}else HL={err:(r&&r.message)||'Архив не открылся.'}}finally{HLP=false}if(S.step===1&&!S.hid)draw()}
async function histOpen(id){S.hid=id;HI=null;draw();const r=await srv('/pp/hist?'+new URLSearchParams({id}));
  if(r&&r.ok){await abs(r.item);HI=r}else HI={err:(r&&r.message)||'Проект не открылся.'};draw();window.scrollTo&&window.scrollTo(0,0)}
function histCard(){
  if(HL===null){histLoad();return '<div class="c"><div class="row"><b style="font-size:16px">История проектов</b><span class="s2">загружаю…</span></div></div>'}
  if(HL.err)return '<div class="c"><b style="font-size:16px">История проектов</b><div class="er" style="margin-top:6px">'+esc(HL.err)+'</div></div>';
  return '<div class="c"><div class="row"><b style="font-size:16px">История проектов</b><span class="s2">'+HL.length+'</span></div>'+
   (HL.length?HL.slice(0,S.hall?200:5).map(x=>'<div class="ln row" data-a="ho" data-id="'+esc(x.id)+'" style="cursor:pointer;justify-content:flex-start;gap:10px">'+
     (x.photo?'<img src="'+esc(x.photo)+'" alt="" onerror="this.remove()" style="width:54px;height:40px;object-fit:cover;border-radius:8px;flex:none">':'')+
     '<div style="flex:1;min-width:0"><div class="v" style="font-size:15px">'+esc(x.bowl)+(x.shifr?' · '+esc(x.shifr):'')+'</div><div class="s2">КП № '+esc(x.kp)+' · '+esc(x.at)+'</div></div><span class="a">Открыть</span></div>').join('')+
     (HL.length>5&&!S.hall?'<button class="a" data-a="hall" style="margin-top:6px">Показать все</button>':''):'<div class="s2">Пока пусто. Собранные проекты попадают сюда сами.</div>')+'</div>'}
function histView(){const h=HI;
  if(!h)return '<button class="bt s" data-a="hback">← К списку</button><div class="c"><span class="s2">Открываю проект…</span></div>';
  if(h.err)return '<button class="bt s" data-a="hback">← К списку</button><div class="er">'+esc(h.err)+'</div>';
  const x=h.item;
  return '<button class="bt s" data-a="hback">← К списку</button><div class="pph">'+esc(x.bowl)+'</div><div class="pps">КП № '+esc(x.kp)+(x.shifr?' · шифр '+esc(x.shifr):'')+' · '+esc(x.at)+'</div>'+
   (x.note?'<div class="wn">'+esc(x.note)+'</div>':'')+
   (x.photo?'<div class="c"><div class="row"><span class="l">Вид сверху (план объекта)</span><a class="a" href="'+esc(x.photo)+'" target="_blank" rel="noopener">Открыть</a></div><a href="'+esc(x.photo)+'" target="_blank" rel="noopener"><img src="'+esc(x.photo)+'" alt="" onerror="this.outerHTML=\'<span class=s2>Фото плана сейчас не открылось. Нажми «Открыть».</span>\'" style="width:100%;border-radius:10px;margin-top:6px;display:block"></a></div>':'')+
   '<div class="c"><div class="row" style="justify-content:flex-start;gap:12px"><span class="tg r" style="font-size:12px;padding:10px 8px">PDF</span><div><div class="v">'+esc(x.name||'Проект.pdf')+'</div><div class="s2">'+(x.sheets||0)+' листов</div></div></div>'+
   '<div class="row" style="gap:8px">'+(x.pdf?'<a class="bt" href="'+esc(x.pdf)+'" target="_blank" rel="noopener" style="text-align:center;text-decoration:none">Открыть PDF</a>':'')+(x.dxf?'<a class="bt s" href="'+esc(x.dxf)+'" target="_blank" rel="noopener" style="text-align:center;text-decoration:none;max-width:110px">DXF</a>':'')+'</div></div>'+
   ((x.checks||[]).length?'<div class="c"><div class="row"><b style="font-size:16px">Проверка листов</b><span class="tg r">'+x.checks.length+' замеч.</span></div>'+x.checks.map((c,i)=>'<div class="ck"><b>'+(i+1)+'. '+esc(c.where||'')+'</b><div class="s2">'+esc(c.text||'')+'</div></div>').join('')+'</div>':'')+
   (h.job?'<button class="bt s" data-a="hedit">Открыть анкету и поправить</button><div class="hint">Проект в архиве не меняется: после правки соберётся новый</div>':'')}
async function histEdit(){const j=HI&&HI.job;if(!j)return;await bowls();
  const b=BW.find(x=>x.id===(j.bowl||{}).id)||null;if(!b){err='Чаши этого проекта нет в каталоге.';draw();return}
  let imgs=[];const ph=HI.item.photo;
  if(ph){try{const bl=await (await fetch(ph)).blob();const b64=await new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result).split(',')[1]);fr.onerror=no;fr.readAsDataURL(bl)});imgs=[{mt:'image/jpeg',b64}]}catch(e){}}
  const F=Object.assign({},j.form||{});F.tech_dist={m:F.tech_dist,as_written:null};
  let kp=j.kp&&j.kp.cnt&&Array.isArray(j.kp.items)?j.kp:null;if(!kp&&j.kp&&j.kp.no){const r=await kpLoad(j.kp.no);if(r&&r.ok)kp=r.kp}
  S={step:2,bowl:b,kp,imgs,form:Object.assign(F,{unreadable:j.unreadable||[],conflicts:j.conflicts||[]}),edit:{},job:null,res:null};
  Object.keys(j.src||{}).forEach(k=>{if(j.src[k]==='вписано'&&j.form&&j.form[k]!=null)S.edit[k]=k==='tech_dist'?String(j.form[k]).replace('.',','):String(j.form[k])});
  save();draw();window.scrollTo&&window.scrollTo(0,0)}

/* ---------- действия ---------- */
async function act(a,el,ev){err='';
  if(a==='bw'){await bowls();S.pick=!S.pick;draw();const q=$('ppbq');if(q)q.focus();return}
  if(a==='bwp'){S.bowl=BW.find(b=>b.id===+el.dataset.id)||null;S.pick=false;save();draw();return}
  if(a==='clf'){const v=($('ppcl')||{}).value||'';S.cq=v;busy='cl';draw();const r=await cliFind(v);busy='';
    if(!r.ok){err=r.message;S.cr=null}else if(r.list.length===1){S.cli=r.list[0];S.cr=null;S.cs=null;S.kp=null;S.bowl=null;await bowls()}else{S.cr=r.list;await bowls()}save();draw();return}
  if(a==='clp'){const g=(S.cr||[])[+el.dataset.i];if(!g)return;S.cli=g;S.cr=null;S.cs=null;S.kp=null;S.bowl=null;await bowls();save();draw();return}
  if(a==='clx'){S.cli=null;S.cr=null;S.cs=null;S.kp=null;S.bowl=null;save();draw();return}
  if(a==='csr'){S.cs=null;draw();return}
  if(a==='vx'){VIEW=null;draw();return}
  if(a==='vstop')return;
  if(a==='csv'){const i=+el.dataset.i,x=(S.cs||[])[i];if(!x)return;const u='kp/?n='+encodeURIComponent(x.no);
    VIEW={t:'Спецификация № '+x.no+(x.date?' от '+x.date.split('-').reverse().join('.'):''),h:'<div class="s2">'+esc(x.bowl||'')+'</div><iframe class="vwf" src="'+esc(u)+'" title="Спецификация"></iframe>',full:u,
      extra:'<button class="bt s" data-a="csp" data-i="'+i+'">Выбрать эту спецификацию</button>'};draw();return}
  if(a==='mv'){const b=S.bowl;if(!b)return;const r=(l,v)=>v?'<div class="ln row"><span class="l">'+l+'</span><b>'+esc(v)+'</b></div>':'';
    const f=bpic(b);VIEW={t:b.n,h:(f?bimg(f,'vwi')+FCAP:'')+r('Длина × ширина',b.L?b.L+' × '+b.W+' мм':'')+r('Глубина',b.H1?b.H1+(b.H2&&b.H2!==b.H1?'–'+b.H2:'')+' мм':'')+r('Объём',b.V?b.V+' м³':'')+r('Масса',b.M?b.M+' кг':''),
      full:f?'/img/'+f+'-b.jpg':'',fl:'Открыть картинку целиком'};draw();return}
  if(a==='dv'){const b=S.bowl;if(!b)return;VIEW={t:'Чертёж: '+b.n,h:'<img class="vwi" src="pp-cad/'+b.id+'.png?v=1" alt=""><div class="s2">По разметке схемы с franmer.ru, ступени ±30–50 мм. DWG-файла нет.</div>',full:'pp-cad/'+b.id+'.pdf?v=1',fl:'Открыть на весь лист (PDF)'};draw();return}
  if(a==='phv'){const i=+el.dataset.i,x=S.imgs[i];if(!x)return;const src='data:'+x.mt+';base64,'+x.b64;
    VIEW={t:(SLOT.find(s=>s[0]===x.v)||SLOT[2])[1],h:'<img class="vwi" src="'+src+'" alt="">',full:ORIG[x.v]||'',fl:'Открыть исходную картинку'};draw();return}
  if(a==='csp'){VIEW=null;const x=(S.cs||[])[+el.dataset.i];if(!x)return;await bowls();
    if(!S.kp||S.kp.no!==x.no){busy='kp';draw();const r=await kpLoad(x.no);busy='';if(!r.ok){err=r.message;draw();return}S.kp=r.kp}
    S.bowl=bowlByName(x.bowl)||{id:0,n:x.bowl||'Чаша не указана',gen:0};save();draw();return}
  if(a==='ho'){histOpen(el.dataset.id);return}
  if(a==='hback'){S.hid=null;HI=null;save();draw();return}
  if(a==='hall'){S.hall=1;draw();return}
  if(a==='hedit'){await histEdit();return}
  if(a==='rm'){const x=S.imgs[+el.dataset.i];if(x)delete ORIG[x.v];S.imgs.splice(+el.dataset.i,1);save();draw();return}
  if(a==='read'){busy='read';draw();
    const r=await gas({a:'read',bowl:{name:S.bowl.n,L:S.bowl.L,W:S.bowl.W},imgs:(sortImgs(),S.imgs.map(x=>({mt:x.mt,b64:x.b64})))});busy='';
    if(!r.ok){err=r.message||'Не прочиталось.';draw();return}
    S.form=r.form;S.edit={};S.step=2;save();draw();window.scrollTo(0,0);return}
  if(a==='anc'){const A=anchors().slice();A.push({from:'',to:'',mm:null,as_written:''});S.edit.anchors=A;save();draw();return}
  if(a==='back'){S.step=1;save();draw();return}
  if(a==='back2'){S.step=2;S.res=null;S.job=null;save();draw();return}
  if(a==='new'){if(!confirm('Начать новый проект? Текущая анкета сотрётся.'))return;S={step:1,bowl:null,kp:null,imgs:[],form:null,edit:{},job:null,res:null};HL=null;save();draw();return}
  if(a==='build'){if(missing().length)return;busy='build';S.step=3;S.res=null;S.job={pct:2,msg:'Отправляю анкету на сервер…'};draw();window.scrollTo(0,0);
    const r=await srv('/pp/build',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload())});
    if(!r.ok){busy='';S.res={ok:false,message:r.message||'Сервер не принял анкету.'};save();draw();return}
    S.job={id:r.id,pct:5,msg:'В очереди'};save();poll();return}}
function payload(){const f=S.form||{},n=x=>{const d=parseFloat(String(x).replace(',','.'));return isFinite(d)?d:null};
  const F={};Object.keys(LAB).forEach(k=>F[k]=val(k).trim()||null);F.tech_dist=n(val('tech_dist'));F.tech_shift=n(val('tech_shift'));
  F.anchors=anchors().filter(a=>a.mm).map(a=>({from:a.from,to:a.to,mm:+a.mm,side:a.side||''}));
  return {v:1,eng:ENG?{id:ENG.id,n:ENG.n}:undefined,bowl:{id:S.bowl.id,n:S.bowl.n},photo:S.imgs[0]||null,kp:S.kp?{no:S.kp.no,date:S.kp.date,items:S.kp.items,cnt:S.kp.cnt}:null,form:F,
    src:Object.fromEntries(Object.keys(LAB).map(k=>[k,srcOf(k)[0]])),unreadable:f.unreadable||[],conflicts:f.conflicts||[]}}
async function poll(){const j=S.job;if(!j||!j.id)return;
  const r=await srv('/pp/job?'+new URLSearchParams({id:j.id}));
  if(r&&r.ok&&r.done){busy='';const R=r.res||{ok:false,message:'Пустой ответ сервера.'};
    if(R.ok)await abs(R);
    S.res=R;S.job=null;HL=null;save();draw();return}
  if(r&&r.ok===false&&!r.net){busy='';S.res={ok:false,message:r.message||'Сборка остановилась.'};S.job=null;save();draw();return}
  if(r&&r.ok){j.pct=r.pct||j.pct;j.msg=r.msg||j.msg;save()}draw();setTimeout(poll,2500)}

/* ---------- встраивание: вкладка «Проекты» у владельца ---------- */
function mount(){
  if(!me()||$('pv-pp'))return !!$('pv-pp');
  const V=$('pmview'),N=$('pmnav');if(!V||!N)return false;
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  V.insertAdjacentHTML('beforeend','<section id="pv-pp" class="wrap"></section>');
  N.classList.add('n5');N.insertAdjacentHTML('beforeend','<button data-v="pp"><span class="nic">'+ICON+'</span><span>Проекты</span></button>');
  load();
  const P=$('pv-pp');
  P.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.tagName==='INPUT')return;if(t.closest('label'))return;e.preventDefault();act(t.dataset.a,t,e)});
  P.addEventListener('change',async e=>{const t=e.target;if(t.dataset.a!=='add')return;
    const v=t.dataset.v||'more',f=t.files[0];if(f){try{const x=await shrink(f);x.v=v;S.imgs=S.imgs.filter((y,i)=>slotOf(y,i)!==v);S.imgs.push(x);ORIG[v]=URL.createObjectURL(f)}catch(x){err=String(x)}}save();draw()});
  const onIn=e=>{const t=e.target;
    if(t.id==='ppbq'){bwList(t.value);return}
    if(t.dataset.f){S.edit[t.dataset.f]=t.value;save();if(t.dataset.f==='tech_side'||(t.dataset.f==='tech_shift'&&e.type==='change')){draw();return}const b=P.querySelector('[data-a="build"]'),h=b&&b.nextElementSibling,m=missing();if(b){b.disabled=!!m.length;h.textContent=m.length?'Заполни: '+m.join(', '):'Кнопка собирает PDF и DXF по шаблону'}return}
    if(t.dataset.an!=null){const A=anchors().map(a=>Object.assign({},a)),a=A[+t.dataset.an];a[t.dataset.k]=t.dataset.k==='mm'?(parseInt(t.value.replace(/\D/g,''),10)||null):t.value;S.edit.anchors=A;save();
      const b=P.querySelector('[data-a="build"]'),h=b&&b.nextElementSibling,m=missing();if(b){b.disabled=!!m.length;h.textContent=m.length?'Заполни: '+m.join(', '):'Кнопка собирает PDF и DXF по шаблону'}}};
  P.addEventListener('keydown',e=>{if(e.target.id==='ppcl'&&e.key==='Enter'){e.preventDefault();const b=P.querySelector('[data-a="clf"]');if(b)act('clf',b,e)}});
  P.addEventListener('input',onIn);P.addEventListener('change',e=>{if(e.target.tagName==='SELECT')onIn(e)});
  new MutationObserver(()=>{if(P.classList.contains('on')&&!P.dataset.d){P.dataset.d=1;draw();if(S.job&&S.job.id)poll()}if(!P.classList.contains('on'))delete P.dataset.d}).observe(P,{attributes:true,attributeFilter:['class']});
  return true}
if(!mount()){const t=setInterval(()=>{if(mount())clearInterval(t)},400);setTimeout(()=>clearInterval(t),120000)}
window.__frPpTest={get S(){return S},set S(v){S=v},kpLoad,cliFind,missing,payload,bowlByName,draw,act,bowls};
})();
