// Kapı: paroladan anahtar türetir, doğruysa bu cihazda saklar ve siteyi açar.
(async()=>{
const T='/karbon/',$=i=>document.getElementById(i),e=new TextEncoder,yazi=t=>$('d').textContent=t;
const depo=(m,f)=>new Promise((ok,ol)=>{const o=indexedDB.open('karbon-kilit',1);o.onupgradeneeded=()=>o.result.createObjectStore('a');o.onerror=()=>ol(o.error);o.onsuccess=()=>{const t=o.result.transaction('a',m),r=f(t.objectStore('a'));t.oncomplete=()=>{o.result.close();ok(r.result)};t.onerror=()=>ol(t.error)}});
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const dogru=async k=>{const ad=hex(await crypto.subtle.sign('HMAC',k.h,e.encode('ad:index.html'))).slice(0,32),y=await fetch(T+'k/'+ad,{cache:'no-cache'});if(y.status==404)return false;if(!y.ok)throw 0;const v=await y.arrayBuffer();try{await crypto.subtle.decrypt({name:'AES-GCM',iv:v.slice(0,12),additionalData:e.encode(ad)},k.a,v.slice(12));return true}catch{return false}};
const ac=async()=>{await navigator.serviceWorker.register(T+'sw.js',{scope:T,updateViaCache:'none'});const r=await navigator.serviceWorker.ready;await new Promise(ok=>{const c=new MessageChannel;c.port1.onmessage=ok;r.active.postMessage('yenile',[c.port2]);setTimeout(ok,3000)});location.reload()};
if(!window.isSecureContext||!navigator.serviceWorker||!window.indexedDB||!crypto.subtle){$('g').disabled=$('s').disabled=true;yazi('Bu tarayıcı desteklenmiyor. Linki Chrome ya da Safari’de, gizli sekme olmadan açın.');return}
$('f').onsubmit=async o=>{o.preventDefault();$('g').disabled=true;yazi('Açılıyor…');try{
 const p=$('s').value.toLowerCase().replace(/[^a-z0-9]/g,''),m=await crypto.subtle.importKey('raw',e.encode(p),'PBKDF2',false,['deriveBits']);
 const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:Uint8Array.from('6fdb0e091a50e7bad54bc258c8e1c5c8'.match(/../g),x=>parseInt(x,16)),iterations:+'1000000'},m,512);
 const k={a:await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['decrypt']),h:await crypto.subtle.importKey('raw',b.slice(32),{name:'HMAC',hash:'SHA-256'},false,['sign'])};
 if(!await dogru(k)){yazi('Şifre yanlış.');$('g').disabled=false;$('s').select();return}
 await depo('readwrite',s=>s.put(k,'k'));sessionStorage.removeItem('kapi');await ac();
}catch{yazi('Açılamadı. İnternetinizi kontrol edip yeniden deneyin.');$('g').disabled=false}};
// Şifre bu cihazda kayıtlıysa bir kez kendiliğinden açmayı dene
try{const k=await depo('readonly',s=>s.get('k'));if(k&&sessionStorage.getItem('kapi')!=location.pathname&&await dogru(k)){sessionStorage.setItem('kapi',location.pathname);yazi('Açılıyor…');await ac()}}catch{}
})();
