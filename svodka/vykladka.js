/* Полоса «Выкладываю товары на сайт» (30.12): сколько товаров свободного склада из списка от 29.12 уже видно на сайте и чего ждут остальные.
   Чисел здесь нет, всё считается при открытии «Сводки». Вышел на сайт: карточка есть в montazh/retail.json и не скрыта. Скрыта до проверки цены: ждёт цену. Карточки нет: чего ждёт, сказано в PLAN.
   Из счёта уходят: кончился на складе до выкладки или снят с продажи. Поэтому полоса не застревает. Ждать больше некого: полосы нет.
   PLAN: метки товаров, не ключи и не названия. g карточка собирается или готова, o не хватает данных, u не решена единица продажи. Ответ склада приходит только по входу.
   Место: под большими папками и в «Неликвиде» (там же, где сумма «Всего»). Убрать: стереть в index.html строку со словом vykladka.js, остальное промолчит. */
(function(){'use strict';
if(window.VYKL)return;
var PLAN={
g:'105ivgh 10ck9f5 10dz0ng 10fhhpa 10obqnc 10zgp38 114k3nx 11ia281 11jfwh6 11pwtk4 135l6nc 13cdoju 13vatbg 13x09t8 14e0957 14gbmr2 14terw6 14tvjdv 15qw0it 15xftkm 162kvgp 1653wuv 16ebwuc 16f6d7s 16pdv33 16z5klq 16zwyy1 1776me3 17b5937 17v4gh5 1833zdm 18k7adt 18x9uua 1907onz 194v63s 195a6lv 19ktjw4 19n76ga 19y28u8 1alp2oe 1b35dh 1b3p20 1b7vtw7 1bf9q7q 1bxo5eo 1cwrupx 1d42wn5 1dalp59 1e4qt84 1ejyoku 1eoc9m9 1er7nxt 1euyzhf 1f3xvys 1f5x9di 1f8bh07 1fqak4k 1gh957w 1glntyv 1gsne7r 1gtuvjc 1gwba0h 1gxyqgw 1gyvemm 1h3azvu 1h5vo4l 1hes2nt 1hpi0ev 1hrd9dc 1j8l7kk 1jivkxz 1jqf4yg 1k4thf3 1ka6c9o 1kgmsk1 1krzt88 1kuvb5s 1lb69nv 1lbz0m6 1lcrn6i 1lkiylm 1lr362j 1m1pqpq 1m71uu3 1mf2wa5 1miglrf 1n1lgsv 1n50wlj 1nae1zc 1ne7xrs 1nfl7gz 1nio14 1npyhbq 1nud9da 1nyxqkd 1o0je8b 1o0p8k 1o8do4a 1o9694q 1o9hmcw 1oe9b99 1oecgr8 1ohlbib 1ol5k78 1p2wuc5 1pdg14s 1pdj6mr 1pi1kp2 1pjglmk 1pl3kj4 1pry1vq 1ptktx3 1pxf8iq 1pzumkc 1q5ixo5 1q8m3ha 1qe7vz2 1qp1zb0 1qy73d0 1rbfn6l 1ri6aqy 1rxhors 1sv3qgw 1t1ejq5 1t2hid9 1te4g6j 1tvc751 1u0gtho 1u32whx 1u474ni 1um3wh9 1vkvmrb 1voefni 1vw4938 1w1trta 1wgzone 1wlgopj 1wxfkhe 1x1c6yg 1x4s84o 1x539o1 1xbro36 1xjfr5p 1xn5z30 1xzu562 1y756gy 1yd41vu 22zntt 2563a8 2e7wcd 2w89zd 3ajlbs 3kpk34 3tkjz2 3yp0pn 52nfhj 5mmmvh 6f2ha3 6i4z8v 6le7kv 6p9mo8 6whmwt 757d8x 77rbvs 7gobys 7lv33f 7nh73y 7wphru 80nv7w 86be3f 8iuy75 985ew7 a2ibla a5bx5k ahjol ao6szo bf36zs bh0jjr bo6asf bq5vl0 bsvbr0 bxewab c9a83k che3o9 cniseh d0gyn6 d3klg db8r6x dfgd9k du6n0p e23ox1 ee6ukn enl8z1 ey61yl f18va9 f2f8se ffsdg1 fz3ut9 g54nt6 gajy63 gci5xf gcngak h2uyut hdhsq2 heyvbn hggkpb hpuxkh i0fs39 i9u4yf ihnrs8 iwcuwj j75s5h jb1nen je3cn3 jf2r12 joesno kexmia ki1rez ki4wwy l20ysx ljq7i1 lm066v lr0l2j lzz431 m20um5 m5zdkt m62j2s m8bxz0 mq1qgq neqayb njonwg ns5qab o8slyo ohv7pf oseozo oyt2e1 pis9rz pzxfxc qd84ht qkn13j qr7ogg r2l9ev rd5cfm rkh6sb ruz4w6 s26z4v s3qo0z s64zkw sf5ama sndguo sowgr9 sya7fq szrvz7 t0mlit tucn5q txb2nd u096l0 uk8dyy uu1lwl uupw06 v5khsw vt2cm1 vzuhbk w5ynyt wji5ed wvmbot xjfxip xwb8wx xwhids y3f4wn y6o9tt ynecal yp0yl7 yqnh7r yuug2c z20i2o z7juoh zbyg4h zrj22f zviabc',
o:'103a9q 10k5rc0 11eml1v 127bhti 14saxbt 14st5bd 16p348t 16tex1z 16u7owv 17ldxv2 17n4jh1 17oyit9 17zv7fw 18bcvrp 193hat6 19oniy5 19vdtss 1afd16q 1aju78j 1bfhm2 1bg3rk7 1bg5c18 1bp3ipe 1cg4547 1d5dt8w 1d8jx8z 1ddhfrf 1dief90 1dm10xn 1dquqyk 1e4nzl 1g1s3h7 1h1i928 1h90wa 1hb53wm 1hbe3f2 1hrs9mp 1hz4vzb 1ir1j3r 1jo88ar 1jwyv98 1k0k8l3 1ktgxch 1lbea5f 1ms2opi 1ndarto 1ngrlaf 1nup310 1o1eqc9 1otgtqu 1p5kqdf 1pl9v5z 1qwo48k 1s89ykr 1s8r4lh 1smz61u 1snnsao 1u831wc 1uj9oqq 1uk8w4o 1vg5kpp 1vhgont 1vtb64r 1w9zhl1 1whrfrv 1wkt0qq 1x42te4 1xq4w94 1y47bf8 25x51v 2v362 2vhb6w 3t167y 43cp3u 4lqy3d 5e4e93 6605vs 6cgnol 6mw592 6s6l6g 7kah9o 99sp99 ae17ht chf3ng f7gtih fe35bx fjnib8 g3mpp6 h88xby h93ag9 hbr0sa hci31m jzdsp8 k15dy9 k9mo66 kpkujh kx5amx no17g7 oienh5 ojpldr osrtcm p5mkm8 p64nsx pue68b pxyiii q1kb34 qeddm9 ra0dv9 tjdrsz tq01mq uj4g0y v7htea vajmfc wf95f1 wipkg8 x7wosa x9vtjc xj7dpp xq6xs xwg17f y6n6m2 yc9k7y',
u:'13m3ww4 15c23iv 16yb48a 1757ft1 1a2h98a 1b4swvi 1bwq1qm 1er2xme 1gb0bgs 1kkjfz1 1l29p54 1lebnmn 1lydexf 1mskati 1mufncg 1o7useo 1plf7ns 1qcktew 1r1tpne 1rgj86s 1ri3bsm 1wpgxni 1x0mdr6 1x5s6l6 1x9ay6i 1xtkuhc 1yl1awk 4x7g7c 4yd7nr 6fdfcw 6l52d6 7ib3rv 8vte01 9ycz45 bz2oty hlrqq4 kjz1vj kqa641 nryflo rf5umi s474b6 tg99ik ucand3 vubbl8 wm8amo'};
var W={},RT=null,AT=0,BUSY=0,TM=0;for(var g in PLAN)PLAN[g].split(' ').forEach(function(m){W[m]=g});
var mt=function(k){var h=2166136261,i;k=String(k).slice(0,8);for(i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),16777619)>>>0;return h.toString(36)};
var css='.vkb:empty{display:none}.lkb .vkb{margin:10px 0 2px}.vkb dl{margin:7px 0 0;font-size:13.5px;line-height:1.35;color:#52627a}.vkb dl div{display:flex;justify-content:space-between;gap:12px;margin:0;padding:3px 0;font-size:13.5px;font-weight:400}.vkb dt{min-width:0}.vkb dd{flex:none;margin:0;font-weight:650;color:#2b3a52}body:has(#d-nl:not([hidden])) .vkm{display:none}';
/* retail: реестр сайта, free: ключи товаров, что сейчас лежат на свободном складе */
function count(retail,free){
  var S={},L={},R={on:0,h:0,g:0,o:0,u:0,x:0},i,m;
  for(i in retail){var e=retail[i],z=!e.off?3:e.why==='цена уточняется'?(e.q===0?1:2):1;   /* 3 видно, 2 ждёт цену, 1 снят или кончился */
    [i].concat(e.ref||[]).forEach(function(k){m=mt(k);if(W[m])S[m]=Math.max(S[m]||0,z)})}
  free.forEach(function(k){L[mt(k)]=1});
  for(m in W)S[m]===3?R.on++:S[m]===2?R.h++:S[m]===1||!L[m]?R.x++:R[W[m]]++;
  R.w=R.h+R.g+R.o+R.u;R.n=R.on+R.w;return R}
var num=function(x){return String(x).replace(/\B(?=(\d{3})+$)/g,'\u00a0')};
function view(){var F=window.LKSV&&LKSV.free&&LKSV.free();var Q=window.POL,R,m,z='';
  if(RT&&F&&F.length){R=count(RT,F);if(Q)Q.keep('vk',R.w&&R.n?R:0)}
  else{m=Q?Q.kept('vk'):0;if(m===0)return'';if(m){R=m.v;z='На '+Q.when(m.t)+' '}
    else return RT&&Q.bad('lk')&&(R=count(RT,[])).on?'<div class="arb"><div><span>Выкладываю товары на сайт</span></div><p>На сайте уже '+num(R.on)+'. Сколько осталось, скажу, когда ответит склад.</p></div>':''}
  if(!R.w||!R.n)return'';var P=Math.min(99,Math.floor(R.on*100/R.n));
  return'<div class="arb"><div><span>Выкладываю товары на сайт</span><b>'+(P||!R.on?P+'%':'меньше 1%')+'</b></div><u role="progressbar" aria-label="Выкладка товаров на сайт" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+P+'"><i style="width:'+Math.max(P,R.on?1:0)+'%"></i></u><p>'+(z?z+'со':'Со')+' свободного склада на сайте '+(z?'было ':'уже ')+num(R.on)+' из '+num(R.n)+'. Остальные ждут:</p><dl>'+
    [['g','карточка готова, скоро появится'],['h','идёт проверка цены'],['o','не хватает фото, цены или ответа склада'],['u','метрами или упаковками, не решено']].map(function(a){return R[a[0]]?'<div><dt>'+a[1]+'</dt><dd>'+num(R[a[0]])+'</dd></div>':''}).join('')+'</dl></div>'}
function fill(){var h=null;document.querySelectorAll('.vkb').forEach(function(e){if(h===null)h=view();if(e._h!==h){e.innerHTML=h;e._h=h}})}
function load(){if(BUSY||RT&&Date.now()-AT<60000)return;BUSY=1;
  fetch('/montazh/retail.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(j&&Object.keys(j).length>50){RT=j;AT=Date.now();TM=0}else throw 0},function(){}).catch(function(){}).then(function(){BUSY=0;fill();
    if(!RT&&TM<3){TM++;setTimeout(load,5000*TM)}})}   /* не открылось: ещё три раза, дальше при обновлении «Сводки» */
function html(main){if(!document.getElementById('vkcss')){var s=document.createElement('style');s.id='vkcss';s.textContent=css;document.head.appendChild(s)}
  setTimeout(function(){fill();load()},0);return'<div class="vkb'+(main?' vkm':'')+'"></div>'}
document.addEventListener('lksv',fill);document.addEventListener('pol',fill);
window.VYKL={html:html,count:count};
})();
