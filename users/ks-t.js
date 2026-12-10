/* ПРОБНАЯ КОПИЯ (не живой кабинет): экран Ксении для снимка, её профиль подставлен, кода нет, в Google ничего не уходит */
(function(){var PK='franmer-partner',P=JSON.stringify({n:'Кожевникова Ксения (проба)',c:'proba',e:-1,s:1,o:0,r:'a',g:'d',b:1,cl:0}),S=Storage.prototype,gi=S.getItem,si=S.setItem;
S.getItem=function(k){if(this===localStorage&&k===PK)return P;return gi.call(this,k)};S.setItem=function(k,x){if(this===localStorage&&k===PK)return;return si.call(this,k,x)};
var of=window.fetch,J=function(o){return Promise.resolve(new Response(JSON.stringify(o),{status:200,headers:{'Content-Type':'application/json'}}))};
window.fetch=function(u,o){var url=String(u&&u.url?u.url:u);if(/script\.google/.test(url)){var b={};try{b=JSON.parse(o&&o.body||'{}')}catch(e){}
 if(b.a==='state')return J({ok:true,has:true,brain:'Claude Opus 5.5',run:1,aim:0,today:{},max:600,maxusd:5});if(b.a==='inb')return J({ok:true,unread:0,list:[]});return J({ok:false,message:'проба'})}
 return of.apply(this,arguments)}})();
