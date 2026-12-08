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

/* CV STUDIO PRESENTS intro (APK only) */
(function(){
var sp=document.getElementById('splash');if(sp)sp.classList.add('hold');
var css=document.createElement('style');
css.textContent=
'#splash.hold,#splash.hold *{animation-play-state:paused!important}'+
'#cvIn{position:fixed;inset:0;z-index:3100;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(circle at 50% 45%,#1a0f3a 0,#0a0618 50%,#05050c 85%);transition:opacity .5s ease,transform .5s ease;font-family:sans-serif}'+
'#cvIn.out{opacity:0;transform:scale(1.1)}'+
'#cvIn .m{display:flex;align-items:center;gap:0;font:900 86px/1 sans-serif;letter-spacing:2px;position:relative}'+
'#cvIn .m span{display:inline-block;background:linear-gradient(180deg,#fff 10%,#c4b5fd 55%,#22d3ee);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 18px rgba(139,92,246,.7))}'+
'#cvIn .c1{animation:ciL .55s cubic-bezier(.2,.9,.3,1.2) .1s both}'+
'#cvIn .c2{animation:ciR .55s cubic-bezier(.2,.9,.3,1.2) .1s both}'+
'@keyframes ciL{0%{transform:translateX(-160px) rotate(-30deg);opacity:0;filter:blur(8px)}100%{transform:none;opacity:1}}'+
'@keyframes ciR{0%{transform:translateX(160px) rotate(30deg);opacity:0;filter:blur(8px)}100%{transform:none;opacity:1}}'+
'#cvIn .fl{position:absolute;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.9),rgba(167,139,250,.5) 45%,transparent 70%);opacity:0;animation:ciFl .6s ease-out .62s both}'+
'@keyframes ciFl{0%{opacity:.8;transform:scale(1)}100%{opacity:0;transform:scale(9)}}'+
'#cvIn .rg{position:absolute;width:120px;height:120px;border-radius:50%;border:2px solid #22d3ee;opacity:0;animation:ciRg .9s ease-out .62s both}'+
'@keyframes ciRg{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(5)}}'+
'#cvIn .s{margin-top:10px;font:700 22px sans-serif;color:#e9e3ff;opacity:0;animation:ciS 1s cubic-bezier(.2,.8,.3,1) .85s both}'+
'@keyframes ciS{0%{opacity:0;letter-spacing:34px;filter:blur(6px)}100%{opacity:1;letter-spacing:14px;filter:none}}'+
'#cvIn .l{height:2px;width:0;margin-top:14px;background:linear-gradient(90deg,transparent,#8b5cf6,#22d3ee,transparent);animation:ciLn .8s ease 1.2s forwards}'+
'@keyframes ciLn{to{width:min(260px,60vw)}}'+
'#cvIn .p{margin-top:14px;font:600 12px sans-serif;letter-spacing:8px;color:#a8a2cf;opacity:0;animation:ciP .8s ease 1.5s both}'+
'@keyframes ciP{0%{opacity:0;transform:translateY(8px);filter:blur(4px)}100%{opacity:1;transform:none;filter:none}}'+
'#cvIn .sw{position:absolute;top:0;bottom:0;width:90px;left:-120px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.16),transparent);transform:skewX(-18deg);animation:ciSw 1s ease 1.35s forwards}'+
'@keyframes ciSw{to{left:120%}}'+
'#cvIn .sp{position:absolute;width:4px;height:4px;border-radius:50%;opacity:0;animation:ciSp linear infinite}'+
'@keyframes ciSp{0%{transform:translateY(0) scale(.5);opacity:0}20%{opacity:.9}100%{transform:translateY(-70vh) scale(1.3);opacity:0}}'+
'#cvIn small{position:absolute;bottom:12px;font-size:9px;letter-spacing:2px;color:#6b6880;opacity:0;animation:ciP .8s ease 1.8s both}';
document.head.appendChild(css);
var d=document.createElement('div');d.id='cvIn';
d.innerHTML='<div class="m"><span class="c1">C</span><span class="c2">V</span><i class="fl"></i><i class="rg"></i></div><div class="s">STUDIO</div><div class="l"></div><div class="p">PRESENTS</div><div class="sw"></div><small>@cv_edits_mh</small>';
for(var k=0;k<18;k++){var q=document.createElement('i');q.className='sp';q.style.left=(Math.random()*100)+'%';q.style.bottom='-8px';q.style.background=['#a78bfa','#22d3ee','#f472b6'][k%3];q.style.animationDuration=(2+Math.random()*2)+'s';q.style.animationDelay=(Math.random()*1.4)+'s';d.appendChild(q)}
document.body.appendChild(d);
try{if(window.MKSFX){MKSFX.intro();MKSFX.miko(2.45)}}catch(e){}
setTimeout(function(){d.classList.add('out');if(sp)sp.classList.remove('hold')},2450);
setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},3050);
})();
/* animated open splash (APK only) */
(function(){
var sp=document.getElementById('splash');if(!sp)return;
var css=document.createElement('style');
css.textContent=
'#splash{overflow:hidden;background:radial-gradient(circle at 50% 45%,#2b1360 0,#120a2b 45%,#05050c 80%)!important;transition:opacity .55s ease,transform .55s ease!important}'+
'#splash.out{opacity:0;transform:scale(1.12)}'+
'#splash .a{position:relative;width:92px!important;height:92px!important;border-radius:24px!important;border:0!important;background:linear-gradient(145deg,#2a1a5e,#140b30)!important;color:#fff!important;font-size:46px!important;box-shadow:0 0 40px rgba(139,92,246,.55);animation:mkPop .9s cubic-bezier(.2,1.5,.4,1) both,mkGlow 1.8s ease-in-out .9s infinite!important}'+
'#splash .a:before{content:"";position:absolute;inset:-9px;border-radius:30px;background:conic-gradient(from 0deg,#8b5cf6,#22d3ee,#f472b6,#8b5cf6);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));animation:mkSpin 1.6s linear infinite}'+
'#splash .a:after{content:"";position:absolute;inset:-22px;border-radius:40px;border:2px solid rgba(139,92,246,.5);animation:mkRing 1.6s ease-out infinite}'+
'@keyframes mkPop{0%{transform:scale(.2) rotate(-25deg);opacity:0}70%{transform:scale(1.12) rotate(4deg);opacity:1}100%{transform:none;opacity:1}}'+
'@keyframes mkGlow{0%,100%{box-shadow:0 0 28px rgba(139,92,246,.45)}50%{box-shadow:0 0 62px rgba(34,211,238,.75)}}'+
'@keyframes mkSpin{to{transform:rotate(360deg)}}'+
'@keyframes mkRing{0%{transform:scale(.85);opacity:.9}100%{transform:scale(1.6);opacity:0}}'+
'#splash .n{animation:none!important;margin-top:30px!important;display:flex;gap:6px;font-size:28px!important;letter-spacing:0!important;background:none}'+
'#splash .n span{display:inline-block;opacity:0;transform:translateY(18px) scale(.7);background:linear-gradient(180deg,#fff,#c4b5fd);-webkit-background-clip:text;background-clip:text;color:transparent;animation:mkLet .5s cubic-bezier(.2,1.4,.4,1) forwards}'+
'@keyframes mkLet{to{opacity:1;transform:none}}'+
'#splash .tg{margin-top:6px;font-size:11px;letter-spacing:4px;color:#9d94c9;text-transform:uppercase;opacity:0;animation:mkFade .7s ease 1.1s forwards}'+
'@keyframes mkFade{to{opacity:1}}'+
'#splash .b{height:4px!important;margin-top:22px!important;background:#221a3d!important;opacity:0;animation:mkFade .4s ease .6s forwards}'+
'#splash .b i{animation:bar 1.3s cubic-bezier(.3,.7,.3,1) .5s forwards!important;box-shadow:0 0 10px #22d3ee}'+
'#splash small{opacity:.85;margin-top:10px!important}'+
'#splash .pt{position:absolute;bottom:-12px;width:6px;height:6px;border-radius:50%;background:#a78bfa;opacity:0;animation:mkUp linear infinite}'+
'@keyframes mkUp{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:.8}100%{transform:translateY(-110vh) scale(1.2);opacity:0}}';
document.head.appendChild(css);
var n=sp.querySelector('.n');
if(n){var t=n.textContent;n.textContent='';for(var i=0;i<t.length;i++){var c=document.createElement('span');c.textContent=t[i]===' '?' ':t[i];c.style.animationDelay=(.55+i*.07)+'s';n.appendChild(c)}
 var tg=document.createElement('div');tg.className='tg';tg.textContent='AI Video Editor';n.parentNode.insertBefore(tg,n.nextSibling)}
for(var k=0;k<16;k++){var p=document.createElement('i');p.className='pt';p.style.left=(Math.random()*100)+'%';p.style.animationDuration=(2.2+Math.random()*2.2)+'s';p.style.animationDelay=(Math.random()*1.6)+'s';p.style.background=['#a78bfa','#22d3ee','#f472b6'][k%3];sp.appendChild(p)}
/* jab index ka timer opacity 0 kare, saath me zoom-out */
new MutationObserver(function(){if(sp.style.opacity==='0')sp.classList.add('out')}).observe(sp,{attributes:true,attributeFilter:['style']});
})();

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
  var ext=(name.split('.').pop()||'').toLowerCase();
  var mime={mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime',wav:'audio/wav',mp3:'audio/mpeg',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg'}[ext]||'application/octet-stream';
  var share=function(){return P.Share.share({title:name,text:'MIKO AI export',url:res.uri,dialogTitle:'Save / Share'})};
  if(P.MikoGallery&&P.MikoGallery.save){
   return P.MikoGallery.save({path:res.uri,name:name,mime:mime}).then(function(r){
    toast('✅ Phone me save ho gaya: '+(r&&r.folder||'Gallery'));
   },function(e){toast('Gallery save nahi hua, Share se save karo');return share()});
  }
  return share();
 }).catch(function(err){
  if(err&&/cancel/i.test(String(err.message||err)))return;
  toast('Save fail: '+(err&&err.message||err));
 });
},true);
/* status bar chhupao (fullscreen) */
try{if(P.StatusBar)P.StatusBar.hide()}catch(e){}
})();
