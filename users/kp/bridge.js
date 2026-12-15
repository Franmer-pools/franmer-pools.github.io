(function(){if(window.__FRF)return;var H='https:/'+'/vm2612045462.vds.ru',B8=H+':8443',K='fr-b8',KT='fr-tu',of=window.fetch.bind(window),BAD={401:1,404:1,405:1,421:1,502:1,503:1,504:1},GS='https://script.google.com/macros/s/AKfycbwkwFJGMzx2fakoDG8mlBKtMT6h0z2dU0w5IsoudFFoMh-F-V0a2IB55ne48pYEebbtZQ/exec',TR=/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/;
function p8(){try{return Date.now()-(+sessionStorage.getItem(K)||0)<6e5}catch(e){return false}}
function k8(){try{sessionStorage.setItem(K,String(Date.now()))}catch(e){}}
function gt(){try{var v=JSON.parse(sessionStorage.getItem(KT)||'null');if(v&&TR.test(v.u)&&Date.now()-v.t<6e5)return v.u}catch(e){}return ''}
function st(u){try{if(u)sessionStorage.setItem(KT,JSON.stringify({u:u,t:Date.now()}));else sessionStorage.removeItem(KT)}catch(e){}}
function hp(b,ms){var c=new AbortController();setTimeout(function(){c.abort()},ms);return of(b+'/health',{cache:'no-store',signal:c.signal}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j||!j.ok)throw 0;return b})}
var TP=null;function tu(){return TP||(TP=of(GS+'?p=tun',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){var u=j&&j.u;return TR.test(u||'')?u:''}).catch(function(){return ''}).then(function(u){if(!u)TP=null;return u}))}
var DEC=(function(){var t=gt();if(t)return Promise.resolve(t);return new Promise(function(res){var n=0,dn=0;function ok(b){if(!dn){dn=1;if(b===B8)k8();res(b)}}function no(){if(++n<2||dn)return;tu().then(function(u){if(!u)return ok('');hp(u,8000).then(function(b){st(b);ok(b)},function(){ok('')})})}
hp(H,4000).then(ok,no);setTimeout(function(){if(!dn)hp(B8,4000).then(ok,no);else no()},1200)})})();
function vt(p,o,e){return tu().then(function(u){if(!u)throw e;return of(u+p,o).then(function(r){st(u);return r})})}
function ch(p,o){if(p8())return of(B8+p,o).catch(function(e){if(o.signal&&o.signal.aborted)throw e;return vt(p,o,e)});
return of(H+p,o).then(function(r){if(BAD[r.status])throw 0;return r}).catch(function(e){if(o.signal&&o.signal.aborted)throw e;return of(B8+p,o).then(function(r){k8();return r}).catch(function(e2){if(o.signal&&o.signal.aborted)throw e2;return vt(p,o,e2)})})}
window.__FRF=function(p,o){o=o||{};return DEC.then(function(b){if(b&&b!==H)return of(b+p,o).catch(function(e){if(o.signal&&o.signal.aborted)throw e;if(TR.test(b)){st('');TP=null}return ch(p,o)});return ch(p,o)})};
window.__FRbase=function(){return DEC};})();
