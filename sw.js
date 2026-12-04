/* Re-Late · Service Worker · local-first, sin telemetría */
const VERSION='relate-v8';
const CORE=['./','./index.html','./offline.html','./manifest.json',
 './icons/icon.svg','./icons/favicon-32.png','./icons/apple-touch-icon-180.png'];

self.addEventListener('install',e=>{
 e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys()
  .then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const same=new URL(req.url).origin===location.origin;
 if(req.mode==='navigate'){
  e.respondWith(fetch(req)
   .then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put('./index.html',c));return r;})
   .catch(()=>caches.match('./index.html').then(r=>r||caches.match('./offline.html'))));
  return;
 }
 if(!same)return;
 e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{
  if(r.ok){const c=r.clone();caches.open(VERSION).then(x=>x.put(req,c));}
  return r;
 }).catch(()=>caches.match('./offline.html'))));
});
