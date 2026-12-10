/* ПРОБНАЯ КОПИЯ (не живой кабинет): виджет расходов «Спросить 1С», профиль и цифры подставлены, кода нет, в Google ничего не уходит */
(function(){var PK='franmer-partner',o=/[?&]p=o/.test(location.search),P=JSON.stringify(o?{n:'Артём (проба)',c:'proba',e:-1,s:1,o:1,r:'o',b:1,cl:0}:{n:'Кожевникова Ксения (проба)',c:'proba',e:-1,s:1,o:0,r:'a',g:'d',b:1,cl:0}),S=Storage.prototype,gi=S.getItem,si=S.setItem;
S.getItem=function(k){if(this===localStorage&&k===PK)return P;return gi.call(this,k)};S.setItem=function(k,x){if(this===localStorage&&k===PK)return;return si.call(this,k,x)};
var of=window.fetch,J=function(x){return Promise.resolve(new Response(JSON.stringify(x),{status:200,headers:{'Content-Type':'application/json'}}))};
var st=o?{ok:true,has:true,cl:1,br:1,brain:'Claude Opus 5.5',aim:0,today:{usd:1.85},max:600,maxusd:5,my:0.62,all:1.85,myq:6,allq:23,qmax:0,mon:41.3,monmax:200,byd:[],bym:[]}
        :{ok:true,has:true,cl:1,brain:'Claude Opus 5.5',aim:0,today:{},max:600,maxusd:5,my:0.41,all:1.85,myq:3,allq:23,qmax:10};
window.fetch=function(u,x){var url=String(u&&u.url?u.url:u);if(/script\.google/.test(url)){var b={};try{b=JSON.parse(x&&x.body||'{}')}catch(e){}
 if(b.a==='state')return J(st);if(b.a==='inb')return J({ok:true,unread:0,list:[]});return J({ok:false,message:'проба'})}
 return of.apply(this,arguments)}})();
