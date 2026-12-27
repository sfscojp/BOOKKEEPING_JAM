const CACHE='bkjam-city-empire-v3-20261227';
const FILES=['./','./index.html','./style.css','./questions.js','./engine.js','./scene.js','./app.js','./manifest.json','./icon-192.png','./icon-512.png','./assets/scenes.png','./assets/staff.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bkjam-city-empire-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(event.request,copy))}return res}).catch(()=>event.request.mode==='navigate'?caches.match('./index.html'):Response.error())));
});
