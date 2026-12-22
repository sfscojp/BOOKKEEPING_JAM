const CACHE="bookkeeping-jam-v2.0.0";
const FILES=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./characters.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("bookkeeping-jam-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=="GET"||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).catch(()=>{if(event.request.mode==="navigate")return caches.match("./index.html");return Response.error()})));
});
