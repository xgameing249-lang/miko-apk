/* MIKO AI native layer: runs only inside the APK (Capacitor). Online website me kuch nahi karta. */
(function(){
var C=window.Capacitor;
if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
var APK_VER=1; /* build.yml isko har build par badal deta hai */
var REMOTE='https://xgameing249-lang.github.io/version.json';
var RELEASES='https://github.com/xgameing249-lang/miko-apk/releases/latest';
var P=C.Plugins||{};
document.documentElement.classList.add('native');
var st=document.createElement('style');st.textContent='#cvScr,.cvDl,#cvDl{display:none!important}';document.head.appendChild(st);
window.APP_VER=APK_VER;
/* version check: online version.json ka "apk" number dekho */
var _f=window.fetch.bind(window);
window.fetch=function(u,o){
 if(typeof u==='string'&&u.indexOf('version.json')===0){
  return _f(REMOTE+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
   var out={version:+j.apk||0,name:j.apk_name||j.name||j.apk,notes:j.apk_notes||j.notes||[],force:!!j.apk_force};
   return new Response(JSON.stringify(out),{headers:{'content-type':'application/json'}});
  });
 }
 return _f(u,o);
};
function toast(m){try{if(window.ED&&ED.toast)return ED.toast(m)}catch(e){}}
/* Update Now -> naya APK download page */
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('#ug');if(!b)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(P.Browser)P.Browser.open({url:RELEASES});else window.open(RELEASES,'_system');
},true);
/* Export download (blob) -> file save + share sheet */
function b64(blob){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1])};r.onerror=rej;r.readAsDataURL(blob)})}
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[download]');
 if(!a||!/^blob:/.test(a.href))return;
 e.preventDefault();e.stopImmediatePropagation();
 var name=a.getAttribute('download')||'miko_export.mp4';
 toast('Save ho raha hai...');
 _f(a.href).then(function(r){return r.blob()}).then(b64).then(function(data){
  return P.Filesystem.writeFile({path:name,data:data,directory:'CACHE'});
 }).then(function(res){
  return P.Share.share({title:name,text:'MIKO AI export',url:res.uri,dialogTitle:'Save / Share'});
 }).catch(function(err){
  if(err&&/cancel/i.test(String(err.message||err)))return;
  toast('Save fail: '+(err&&err.message||err));
 });
},true);
/* status bar chhupao (fullscreen) */
try{if(P.StatusBar)P.StatusBar.hide()}catch(e){}
})();
